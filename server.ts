import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import * as XLSX from 'xlsx';
import mammoth from 'mammoth';
import JSZip from 'jszip';
import { PDFDocument, StandardFonts, degrees, rgb } from 'pdf-lib';
import {
  AlignmentType,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const MAX_FILES = 8;
const MAX_FILE_BYTES = 15 * 1024 * 1024;
const MODEL_NAME = 'gemini-helium';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '35mb' }));
app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
  if (!err) {
    next();
    return;
  }
  const e = err as { status?: number; statusCode?: number; type?: string; message?: string };
  const status = e.status || e.statusCode || 400;
  if (req.path.startsWith('/api/')) {
    if (e.type === 'entity.too.large' || status === 413) {
      res.status(413).json({ error: 'حجم الطلب أو الملفات كبير جداً. قلل حجم الملفات أو عددها وحاول مجدداً.' });
      return;
    }
    if (e.type === 'entity.parse.failed') {
      res.status(400).json({ error: 'صيغة البيانات المرسلة غير صالحة (JSON).' });
      return;
    }
    res.status(status).json({ error: e.message || 'خطأ في معالجة الطلب على الخادم.' });
    return;
  }
  next(err);
});

interface IncomingFile {
  name: string;
  extension: string;
  mimeType: string;
  size: number;
  base64: string;
}

interface TurnHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

interface PreviousOutputItem {
  filename: string;
  extension: string;
  content: string;
}

interface ProcessRequestBody {
  instruction: string;
  targetFormat?: string;
  files: IncomingFile[];
  history?: TurnHistoryItem[];
  previousOutputs?: PreviousOutputItem[];
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('MISSING_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function sanitizeFilename(name: string, fallback = 'output.txt'): string {
  const cleaned = String(name || '')
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_')
    .trim()
    .slice(0, 120);
  return cleaned || fallback;
}

function isImageMime(mime: string, ext: string): boolean {
  if (['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(mime)) return true;
  return ['png', 'jpg', 'jpeg', 'webp', 'gif'].includes(ext);
}

function resolveImageMime(mime: string, ext: string): string {
  if (ext === 'jpg' || ext === 'jpeg') return 'image/jpeg';
  if (ext === 'png') return 'image/png';
  if (ext === 'webp') return 'image/webp';
  if (ext === 'gif') return 'image/gif';
  return mime || 'image/png';
}

function isAudioMime(mime: string, ext: string): boolean {
  if (mime.startsWith('audio/')) return true;
  return ['mp3', 'wav', 'ogg', 'm4a', 'aac', 'flac', 'webm'].includes(ext);
}

function resolveAudioMime(mime: string, ext: string): string {
  if (mime && mime.startsWith('audio/')) return mime;
  const map: Record<string, string> = {
    mp3: 'audio/mpeg',
    wav: 'audio/wav',
    ogg: 'audio/ogg',
    m4a: 'audio/mp4',
    aac: 'audio/aac',
    flac: 'audio/flac',
    webm: 'audio/webm',
  };
  return map[ext] || 'audio/mpeg';
}

function isPdf(mime: string, ext: string): boolean {
  return mime === 'application/pdf' || ext === 'pdf';
}

function isTextExt(ext: string): boolean {
  const exts = new Set([
    'txt', 'md', 'markdown', 'csv', 'tsv', 'json', 'jsonl', 'xml', 'yaml', 'yml',
    'html', 'htm', 'css', 'scss', 'js', 'jsx', 'mjs', 'cjs', 'ts', 'tsx',
    'py', 'java', 'c', 'cpp', 'h', 'cs', 'go', 'rs', 'php', 'rb', 'swift', 'kt',
    'sql', 'sh', 'bash', 'ps1', 'bat', 'ini', 'cfg', 'conf', 'toml', 'env',
    'log', 'srt', 'vtt', 'svg', 'rtf', 'tex', 'graphql', 'prisma', 'dockerfile',
  ]);
  return exts.has(ext);
}

async function extractReadableFileContent(file: IncomingFile): Promise<{
  text: string;
  metaNote: string;
}> {
  const ext = (file.extension || '').toLowerCase().replace(/^\./, '');
  const buffer = Buffer.from(file.base64, 'base64');

  if (ext === 'docx') {
    const result = await mammoth.extractRawText({ buffer });
    const text = result.value || '';
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    return {
      text: text.slice(0, 120000),
      metaNote: `مستند Word · ${words.toLocaleString('en-US')} كلمة تقريباً`,
    };
  }

  if (ext === 'xlsx' || ext === 'xls' || ext === 'ods') {
    const wb = XLSX.read(buffer, { type: 'buffer' });
    const sheetSummaries: string[] = [];
    const parts: string[] = [];
    for (const sheetName of wb.SheetNames) {
      const sheet = wb.Sheets[sheetName];
      const csv = XLSX.utils.sheet_to_csv(sheet);
      const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' });
      sheetSummaries.push(`${sheetName} (${rows.length} صف)`);
      parts.push(`=== ورقة: ${sheetName} ===\n${csv}`);
    }
    return {
      text: parts.join('\n\n').slice(0, 120000),
      metaNote: `جدول بيانات · ${wb.SheetNames.length} أوراق: ${sheetSummaries.join('، ')}`,
    };
  }

  if (ext === 'zip') {
    const zip = await JSZip.loadAsync(buffer);
    const entryNames = Object.keys(zip.files).filter((k) => !zip.files[k].dir);
    const extractedParts: string[] = [`محتويات الأرشيف (${entryNames.length} ملف):`, ...entryNames.map((n) => `- ${n}`)];
    let budget = 80000;
    for (const entryName of entryNames.slice(0, 20)) {
      if (budget <= 0) break;
      const entryExt = entryName.split('.').pop()?.toLowerCase() || '';
      if (isTextExt(entryExt)) {
        const content = await zip.files[entryName].async('string');
        const slice = content.slice(0, Math.min(budget, 20000));
        extractedParts.push(`\n--- ملف داخل الأرشيف: ${entryName} ---\n${slice}`);
        budget -= slice.length;
      }
    }
    return {
      text: extractedParts.join('\n'),
      metaNote: `أرشيف ZIP · ${entryNames.length} ملف`,
    };
  }

  if (isTextExt(ext) || file.mimeType.startsWith('text/') || file.mimeType === 'application/json' || file.mimeType === 'application/xml') {
    const text = buffer.toString('utf-8');
    const lines = text ? text.split(/\r?\n/).length : 0;
    return {
      text: text.slice(0, 120000),
      metaNote: `${lines.toLocaleString('en-US')} سطر`,
    };
  }

  return {
    text: '',
    metaNote: `${file.mimeType || ext.toUpperCase()}`,
  };
}

function isProbablyArabic(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}

function buildDocxFromMarkdown(content: string): Document {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const children: Array<Paragraph | Table> = [];
  let i = 0;

  const parseInlineRuns = (lineText: string, forceBold = false): TextRun[] => {
    const runs: TextRun[] = [];
    const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(lineText)) !== null) {
      if (match.index > lastIndex) {
        runs.push(
          new TextRun({
            text: lineText.slice(lastIndex, match.index),
            bold: forceBold,
            font: 'Arial',
            size: 24,
            rightToLeft: isProbablyArabic(lineText),
          })
        );
      }
      const token = match[0];
      if (token.startsWith('**') && token.endsWith('**')) {
        runs.push(
          new TextRun({
            text: token.slice(2, -2),
            bold: true,
            font: 'Arial',
            size: 24,
            rightToLeft: isProbablyArabic(token),
          })
        );
      } else if (token.startsWith('`') && token.endsWith('`')) {
        runs.push(
          new TextRun({
            text: token.slice(1, -1),
            font: 'Courier New',
            size: 22,
          })
        );
      } else if (token.startsWith('*') && token.endsWith('*')) {
        runs.push(
          new TextRun({
            text: token.slice(1, -1),
            italics: true,
            bold: forceBold,
            font: 'Arial',
            size: 24,
            rightToLeft: isProbablyArabic(token),
          })
        );
      }
      lastIndex = match.index + token.length;
    }
    if (lastIndex < lineText.length) {
      runs.push(
        new TextRun({
          text: lineText.slice(lastIndex),
          bold: forceBold,
          font: 'Arial',
          size: 24,
          rightToLeft: isProbablyArabic(lineText),
        })
      );
    }
    if (runs.length === 0) {
      runs.push(new TextRun({ text: lineText, bold: forceBold, font: 'Arial', size: 24 }));
    }
    return runs;
  };

  while (i < lines.length) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line) {
      children.push(new Paragraph({ text: '', spacing: { after: 100 } }));
      i += 1;
      continue;
    }

    // Markdown table detection
    if (line.startsWith('|') && line.endsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) {
        tableLines.push(lines[i].trim());
        i += 1;
      }
      const parsedRows = tableLines
        .filter((_, idx) => idx !== 1)
        .map((rowStr) =>
          rowStr
            .slice(1, -1)
            .split('|')
            .map((cell) => cell.trim())
        );
      if (parsedRows.length > 0) {
        const tableRows = parsedRows.map((cells, rIdx) => {
          return new TableRow({
            children: cells.map((cellText) => {
              const rtl = isProbablyArabic(cellText);
              return new TableCell({
                shading: rIdx === 0 ? { fill: 'EEF1F5' } : undefined,
                children: [
                  new Paragraph({
                    bidirectional: rtl,
                    alignment: rtl ? AlignmentType.RIGHT : AlignmentType.LEFT,
                    children: parseInlineRuns(cellText, rIdx === 0),
                  }),
                ],
              });
            }),
          });
        });
        children.push(
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: tableRows,
          })
        );
        children.push(new Paragraph({ text: '', spacing: { after: 120 } }));
        continue;
      }
    }

    const rtl = isProbablyArabic(line);
    const alignment = rtl ? AlignmentType.RIGHT : AlignmentType.LEFT;

    if (line.startsWith('# ')) {
      const text = line.slice(2).trim();
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          bidirectional: rtl,
          alignment,
          spacing: { before: 240, after: 140 },
          children: [new TextRun({ text, bold: true, size: 36, font: 'Arial', rightToLeft: rtl })],
        })
      );
    } else if (line.startsWith('## ')) {
      const text = line.slice(3).trim();
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          bidirectional: rtl,
          alignment,
          spacing: { before: 200, after: 120 },
          children: [new TextRun({ text, bold: true, size: 30, font: 'Arial', rightToLeft: rtl })],
        })
      );
    } else if (line.startsWith('### ')) {
      const text = line.slice(4).trim();
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_3,
          bidirectional: rtl,
          alignment,
          spacing: { before: 160, after: 100 },
          children: [new TextRun({ text, bold: true, size: 26, font: 'Arial', rightToLeft: rtl })],
        })
      );
    } else if (/^[-*•]\s+/.test(line)) {
      const text = line.replace(/^[-*•]\s+/, '');
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          bidirectional: rtl,
          alignment,
          spacing: { after: 80 },
          children: parseInlineRuns(text),
        })
      );
    } else if (/^\d+\.\s+/.test(line)) {
      children.push(
        new Paragraph({
          bidirectional: rtl,
          alignment,
          spacing: { after: 80 },
          children: parseInlineRuns(line),
        })
      );
    } else if (line === '---' || line === '***') {
      children.push(
        new Paragraph({
          border: { bottom: { color: 'CBD2DC', space: 1, style: 'single', size: 6 } },
          spacing: { before: 120, after: 120 },
          text: '',
        })
      );
    } else {
      children.push(
        new Paragraph({
          bidirectional: rtl,
          alignment,
          spacing: { after: 120, line: 340 },
          children: parseInlineRuns(rawLine),
        })
      );
    }

    i += 1;
  }

  return new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
          },
        },
        children,
      },
    ],
  });
}

function buildXlsxBuffer(content: string): Buffer {
  const wb = XLSX.utils.book_new();
  const trimmed = content.trim();

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        const ws = parsed.length > 0 && Array.isArray(parsed[0])
          ? XLSX.utils.aoa_to_sheet(parsed)
          : XLSX.utils.json_to_sheet(parsed);
        XLSX.utils.book_append_sheet(wb, ws, 'البيانات');
        return XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' }) as Buffer;
      }
      if (parsed && typeof parsed === 'object') {
        const keys = Object.keys(parsed);
        const allArrays = keys.length > 0 && keys.every((k) => Array.isArray(parsed[k]));
        if (allArrays) {
          for (const key of keys) {
            const arr = parsed[key];
            const ws = arr.length > 0 && Array.isArray(arr[0])
              ? XLSX.utils.aoa_to_sheet(arr)
              : XLSX.utils.json_to_sheet(arr);
            XLSX.utils.book_append_sheet(wb, ws, key.slice(0, 31) || 'Sheet');
          }
          return XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' }) as Buffer;
        }
        const ws = XLSX.utils.json_to_sheet([parsed]);
        XLSX.utils.book_append_sheet(wb, ws, 'البيانات');
        return XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' }) as Buffer;
      }
    } catch {
      // Fallback to CSV parsing below
    }
  }

  const parsedWb = XLSX.read(trimmed, { type: 'string' });
  const firstSheetName = parsedWb.SheetNames[0];
  if (firstSheetName) {
    XLSX.utils.book_append_sheet(wb, parsedWb.Sheets[firstSheetName], 'البيانات');
  } else {
    const ws = XLSX.utils.aoa_to_sheet([['النص'], ...trimmed.split('\n').map((l) => [l])]);
    XLSX.utils.book_append_sheet(wb, ws, 'البيانات');
  }
  return XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' }) as Buffer;
}

const SYSTEM_INSTRUCTION = `أنت "صِيغَة"، مساعد ذكاء اصطناعي متخصص في الملفات فقط (File AI Studio).
مهمتك الوحيدة هي تنفيذ طلبات المستخدم على ملفاته: تحويل الصيغ، التعديل الحر، التنظيف، الترجمة، الاستخراج، التلخيص، الدمج، المقارنة، إعادة الهيكلة، تحويل الكود، إصلاح البيانات، تحويل الصور/PDF/الصوت إلى نصوص أو جداول أو JSON أو Markdown، وأي مهمة مرتبطة بالملفات يطلبها المستخدم.

قواعد أساسية صارمة:
1. التخصص في الملفات فقط: إذا كان طلب المستخدم لا علاقة له إطلاقاً بالملفات أو تحويلها أو تعديلها أو استخراج البيانات منها (مثل دردشة عامة أو أسئلة ترفيهية عشوائية بدون ملفات)، اضبط isFileRelated على false، وأجب باختصار ولطف باللغة العربية موضحاً أنك متخصص في معالجة وتحويل وتعديل الملفات فقط، واجعل outputFiles مصفوفة فارغة [].
2. نفّذ ما يطلبه المستخدم بدقة كاملة دون اختصار أو حذف محتوى من الملفات إلا إذا طلب التلخيص أو التصفية. لا تكتب "..." أو "(باقي البيانات كما هي)" أبداً — أرجع الملف المعدّل أو المحوّل كاملاً وجاهزاً للتحميل.
3. اللغة: اجعل summary و assistantMessage و description و suggestedFollowUps باللغة العربية الواضحة والمهنية (مع الحفاظ على أسماء الصيغ التقنية والملفات الإنجليزية). اما محتوى الملف الناتج فالتزم باللغة التي طلبها المستخدم أو لغة الملف الأصلي.
4. الصيغ الخاصة للتوليد الثنائي الحقيقي (specialFormat):
   - إذا طلب المستخدم أو كان المستهدف ملف Word (.docx): اضبط specialFormat على "docx" و extension على "docx" واجعل content بصيغة Markdown منظمة جداً (عناوين # و ## و ###، قوائم -، جداول Markdown |..|..|، فقرات واضحة) ليتم تحويله إلى ملف .docx حقيقي منسّق ويدعم العربية RTL.
   - إذا طلب المستخدم أو كان المستهدف ملف Excel (.xlsx): اضبط specialFormat على "xlsx" و extension على "xlsx" واجعل content نص JSON صالح (إما مصفوفة كائنات JSON [{...}] لورقة واحدة، أو كائن JSON يضم عدة أوراق {"الورقة الأولى": [...], "الملخص": [...]}) أو CSV نظيف ليتم تحويله إلى ملف .xlsx حقيقي متعدد الأوراق.
   - إذا طلب المستخدم ملف CSV: اضبط specialFormat على "csv" و extension على "csv" واجعل content بصيغة CSV قياسية بترميز UTF-8.
   - إذا طلب المستخدم ملف PDF قابل للطباعة (.pdf): اضبط specialFormat على "pdf_html" و extension على "pdf" واجعل content مستند Markdown منسقاً بشكل كامل واحترافي ليُعرض كصفحة جاهزة للطباعة والحفظ كـ PDF بخط عربي سليم 100%.
   - لباقي الصيغ (json, md, html, txt, xml, yaml, sql, srt, vtt, svg, js, ts, py, css, rtf إلخ): اضبط specialFormat على "text" وأرجع المحتوى الخام النقي مباشرة دون إحاطته بعلامات \`\`\` code fences.
5. إذا طلب المستخدم أكثر من ملف (مثلاً فصل البيانات إلى ملفين أو إنتاج ملف تلخيص + ملف بيانات)، يمكنك إرجاع عدة عناصر في outputFiles.
6. اقترح في suggestedFollowUps ثلاثة طلبات متابعة عملية وقصيرة ومناسبة تماماً للملف الناتج.
7. استخدم أسماء ملفات آمنة وواضحة ومناسبة للطلب.`;

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    isFileRelated: {
      type: 'boolean',
      description: 'Whether the request is related to creating, editing, converting, extracting, analyzing, or transforming files.',
    },
    summary: {
      type: 'string',
      description: 'Short one-line Arabic summary of what was performed on the file(s).',
    },
    assistantMessage: {
      type: 'string',
      description: 'Clear Arabic explanation of the changes, conversions, assumptions, or polite redirection if not file-related.',
    },
    outputFiles: {
      type: 'array',
      description: 'Complete downloadable files generated for the user. Never truncate content.',
      items: {
        type: 'object',
        properties: {
          filename: { type: 'string', description: 'Safe filename including extension, e.g. report_edited.json' },
          extension: { type: 'string', description: 'Lowercase file extension without dot, e.g. json, csv, docx, xlsx, md, html, txt, pdf' },
          mimeType: { type: 'string', description: 'Standard MIME type for the output file' },
          content: { type: 'string', description: 'Complete raw text content (or clean JSON/CSV for xlsx, clean Markdown for docx/pdf_html). Do not wrap in markdown code fences.' },
          description: { type: 'string', description: 'Short Arabic description of this output file.' },
          specialFormat: {
            type: 'string',
            enum: ['text', 'docx', 'xlsx', 'csv', 'pdf_html'],
            description: 'Use docx for Word, xlsx for Excel, csv for CSV, pdf_html for printable PDF, text for everything else.',
          },
        },
        required: ['filename', 'extension', 'mimeType', 'content', 'description', 'specialFormat'],
      },
    },
    suggestedFollowUps: {
      type: 'array',
      items: { type: 'string' },
      description: 'Three concise Arabic follow-up edit/conversion suggestions.',
    },
  },
  required: ['isFileRelated', 'summary', 'assistantMessage', 'outputFiles', 'suggestedFollowUps'],
};

function mapGeminiError(error: unknown): { status: number; message: string } {
  const errObj = error as { status?: number; message?: string; code?: string } | undefined;
  const rawMessage = String(errObj?.message || error || '');

  if (rawMessage === 'MISSING_API_KEY') {
    return {
      status: 500,
      message: 'مفتاح API غير متوفر في بيئة الخادم. تأكد من إعداده من لوحة Secrets في الإعدادات.',
    };
  }
  if (rawMessage.includes('PERMISSION_DENIED') || rawMessage.includes('API_KEY_INVALID') || errObj?.status === 403) {
    return {
      status: 403,
      message: 'تعذر التحقق من مفتاح API. يُرجى مراجعة المفتاح المحدد في لوحة Settings > Secrets.',
    };
  }
  if (rawMessage.includes('RESOURCE_EXHAUSTED') || errObj?.status === 429) {
    return {
      status: 429,
      message: 'تم تجاوز حد الاستخدام الحالي مؤقتاً. انتظر قليلاً ثم أعد المحاولة.',
    };
  }
  if (rawMessage.includes('NOT_FOUND') || errObj?.status === 404) {
    return {
      status: 404,
      message: 'النموذج المطلوب غير متاح حالياً.',
    };
  }
  return {
    status: 500,
    message: `حدث خطأ أثناء معالجة الملف: ${rawMessage.slice(0, 180)}`,
  };
}

app.post('/api/parse-file', async (req: Request, res: Response) => {
  try {
    const file = req.body?.file as IncomingFile | undefined;
    if (!file || !file.base64 || !file.name) {
      res.status(400).json({ error: 'بيانات الملف غير مكتملة.' });
      return;
    }
    const approxBytes = Math.ceil((file.base64.length * 3) / 4);
    if (approxBytes > MAX_FILE_BYTES) {
      res.status(413).json({ error: 'حجم الملف يتجاوز الحد المسموح به (15 ميجابايت).' });
      return;
    }
    const parsed = await extractReadableFileContent(file);
    res.json({
      textPreview: parsed.text.slice(0, 35000),
      metaNote: parsed.metaNote,
    });
  } catch (error) {
    res.status(500).json({
      error: `تعذر قراءة الملف: ${error instanceof Error ? error.message : 'خطأ غير معروف'}`,
    });
  }
});

app.post('/api/export/docx', async (req: Request, res: Response) => {
  try {
    const content = String(req.body?.content || '');
    const rawName = sanitizeFilename(req.body?.filename || 'document.docx', 'document.docx');
    const filename = rawName.toLowerCase().endsWith('.docx') ? rawName : `${rawName.replace(/\.[^.]+$/, '')}.docx`;

    const doc = buildDocxFromMarkdown(content);
    const buffer = await Packer.toBuffer(doc);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`);
    res.send(buffer);
  } catch (error) {
    res.status(500).json({
      error: `تعذر إنشاء ملف Word: ${error instanceof Error ? error.message : 'خطأ غير معروف'}`,
    });
  }
});

app.post('/api/export/xlsx', async (req: Request, res: Response) => {
  try {
    const content = String(req.body?.content || '');
    const rawName = sanitizeFilename(req.body?.filename || 'spreadsheet.xlsx', 'spreadsheet.xlsx');
    const filename = rawName.toLowerCase().endsWith('.xlsx') ? rawName : `${rawName.replace(/\.[^.]+$/, '')}.xlsx`;

    const buffer = buildXlsxBuffer(content);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`);
    res.send(buffer);
  } catch (error) {
    res.status(500).json({
      error: `تعذر إنشاء ملف Excel: ${error instanceof Error ? error.message : 'خطأ غير معروف'}`,
    });
  }
});

// Binary PDF tools for pure HTML/CSS/JS frontend
app.post('/api/pdf/merge', async (req: Request, res: Response) => {
  try {
    const files = Array.isArray(req.body?.files) ? req.body.files : [];
    if (files.length < 2) {
      res.status(400).json({ error: 'أضف ملفَي PDF على الأقل للدمج.' });
      return;
    }
    const merged = await PDFDocument.create();
    for (const f of files.slice(0, 12)) {
      const buf = Buffer.from(String(f.base64 || ''), 'base64');
      const doc = await PDFDocument.load(buf);
      const copied = await merged.copyPages(doc, doc.getPageIndices());
      copied.forEach((p) => merged.addPage(p));
    }
    const out = await merged.save();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="merged_document.pdf"`);
    res.send(Buffer.from(out));
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'PDF merge failed' });
  }
});

app.post('/api/pdf/transform', async (req: Request, res: Response) => {
  try {
    const base64 = String(req.body?.base64 || '');
    const pageRangeStr = String(req.body?.pageRange || '').trim();
    const rotateDeg = Number(req.body?.rotateDeg || 0);
    const filename = sanitizeFilename(req.body?.filename || 'edited.pdf', 'edited.pdf');

    const srcDoc = await PDFDocument.load(Buffer.from(base64, 'base64'));
    const total = srcDoc.getPageCount();
    const indices: number[] = [];

    if (!pageRangeStr) {
      for (let i = 0; i < total; i += 1) indices.push(i);
    } else {
      for (const part of pageRangeStr.split(',')) {
        const p = part.trim();
        if (p.includes('-')) {
          const [a, b] = p.split('-').map((n) => parseInt(n.trim(), 10));
          if (!Number.isNaN(a) && !Number.isNaN(b)) {
            const start = Math.max(1, Math.min(a, b));
            const end = Math.min(total, Math.max(a, b));
            for (let k = start; k <= end; k += 1) indices.push(k - 1);
          }
        } else {
          const n = parseInt(p, 10);
          if (!Number.isNaN(n) && n >= 1 && n <= total) indices.push(n - 1);
        }
      }
    }

    if (indices.length === 0) {
      res.status(400).json({ error: `نطاق الصفحات غير صحيح (${total} صفحة).` });
      return;
    }

    const outDoc = await PDFDocument.create();
    const copied = await outDoc.copyPages(srcDoc, indices);
    copied.forEach((page) => {
      if (rotateDeg !== 0) {
        page.setRotation(degrees((page.getRotation().angle + rotateDeg) % 360));
      }
      outDoc.addPage(page);
    });
    const out = await outDoc.save();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`);
    res.send(Buffer.from(out));
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'PDF transform failed' });
  }
});

app.post('/api/pdf/number', async (req: Request, res: Response) => {
  try {
    const base64 = String(req.body?.base64 || '');
    const position = String(req.body?.position || 'bottom-center');
    const style = String(req.body?.style || 'ofTotal');
    const startAt = Math.max(1, Number(req.body?.startAt || 1));
    const filename = sanitizeFilename(req.body?.filename || 'numbered.pdf', 'numbered.pdf');

    const doc = await PDFDocument.load(Buffer.from(base64, 'base64'));
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const pages = doc.getPages();
    const total = pages.length;

    pages.forEach((page, idx) => {
      const { width, height } = page.getSize();
      const num = startAt + idx;
      const text = style === 'ofTotal' ? `${num} / ${startAt + total - 1}` : `${num}`;
      const fontSize = 10;
      const textWidth = font.widthOfTextAtSize(text, fontSize);
      let x = (width - textWidth) / 2;
      let y = 24;
      if (position === 'bottom-right') {
        x = width - textWidth - 32;
      } else if (position === 'top-center') {
        y = height - 28;
      }
      page.drawText(text, { x, y, size: fontSize, font, color: rgb(0.28, 0.33, 0.41) });
    });

    const out = await doc.save();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`);
    res.send(Buffer.from(out));
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'PDF numbering failed' });
  }
});

app.post('/api/pdf/from-images', async (req: Request, res: Response) => {
  try {
    const images = Array.isArray(req.body?.images) ? req.body.images : [];
    if (images.length === 0) {
      res.status(400).json({ error: 'أضف صورة واحدة على الأقل.' });
      return;
    }
    const doc = await PDFDocument.create();
    for (const img of images.slice(0, 20)) {
      const bytes = Buffer.from(String(img.base64 || ''), 'base64');
      const mime = String(img.mimeType || 'image/png').toLowerCase();
      const embedded = mime.includes('png') ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
      const page = doc.addPage([embedded.width, embedded.height]);
      page.drawImage(embedded, { x: 0, y: 0, width: embedded.width, height: embedded.height });
    }
    const out = await doc.save();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="images_bundle.pdf"');
    res.send(Buffer.from(out));
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'Images to PDF failed' });
  }
});

app.post('/api/zip/pack', async (req: Request, res: Response) => {
  try {
    const files = Array.isArray(req.body?.files) ? req.body.files : [];
    const rawZipName = sanitizeFilename(req.body?.zipName || 'archive.zip', 'archive.zip');
    const zipName = rawZipName.toLowerCase().endsWith('.zip') ? rawZipName : `${rawZipName}.zip`;
    const zip = new JSZip();

    for (const f of files.slice(0, 40)) {
      const name = sanitizeFilename(f.name || f.filename || 'file.txt', 'file.txt');
      if (f.base64) {
        zip.file(name, String(f.base64), { base64: true });
      } else if (f.specialFormat === 'docx') {
        const doc = buildDocxFromMarkdown(String(f.content || ''));
        const buf = await Packer.toBuffer(doc);
        zip.file(name.toLowerCase().endsWith('.docx') ? name : `${name}.docx`, buf);
      } else if (f.specialFormat === 'xlsx') {
        const buf = buildXlsxBuffer(String(f.content || ''));
        zip.file(name.toLowerCase().endsWith('.xlsx') ? name : `${name}.xlsx`, buf);
      } else {
        const isCsv = name.toLowerCase().endsWith('.csv');
        zip.file(name, isCsv ? `\uFEFF${String(f.content || '')}` : String(f.content || ''));
      }
    }

    const buffer = await zip.generateAsync({ type: 'nodebuffer' });
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(zipName)}`);
    res.send(buffer);
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'ZIP pack failed' });
  }
});

app.post('/api/zip/unpack', async (req: Request, res: Response) => {
  try {
    const base64 = String(req.body?.base64 || '');
    if (!base64) {
      res.status(400).json({ error: 'بيانات الأرشيف مفقودة.' });
      return;
    }
    const zip = await JSZip.loadAsync(Buffer.from(base64, 'base64'));
    const names = Object.keys(zip.files).filter((k) => !zip.files[k].dir).slice(0, 50);
    const entries: Array<{ name: string; size: number; base64: string }> = [];
    for (const name of names) {
      const buf = await zip.files[name].async('nodebuffer');
      entries.push({ name, size: buf.length, base64: buf.toString('base64') });
    }
    res.json({ entries });
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'ZIP unpack failed' });
  }
});

app.post('/api/data/convert', async (req: Request, res: Response) => {
  try {
    const base64 = String(req.body?.base64 || '');
    const ext = String(req.body?.extension || '').toLowerCase();
    const target = String(req.body?.target || 'xlsx').toLowerCase();
    const baseName = sanitizeFilename(String(req.body?.name || 'data').replace(/\.[^.]+$/, ''), 'data');

    let rows: Array<Record<string, unknown>> = [];
    const buf = Buffer.from(base64, 'base64');

    if (ext === 'json') {
      const parsed = JSON.parse(buf.toString('utf-8'));
      rows = Array.isArray(parsed) ? parsed : [parsed];
    } else {
      const wb = XLSX.read(buf, { type: 'buffer' });
      const first = wb.SheetNames[0];
      rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(wb.Sheets[first], { defval: '' });
    }

    if (target === 'xlsx') {
      const outWb = XLSX.utils.book_new();
      const ws = XLSX.utils.json_to_sheet(rows);
      XLSX.utils.book_append_sheet(outWb, ws, 'Data');
      const outBuf = XLSX.write(outWb, { type: 'buffer', bookType: 'xlsx' }) as Buffer;
      res.json({
        filename: `${baseName}.xlsx`,
        mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        base64: outBuf.toString('base64'),
        previewText: XLSX.utils.sheet_to_csv(ws),
        rowCount: rows.length,
      });
      return;
    }

    const ws = XLSX.utils.json_to_sheet(rows);
    if (target === 'csv' || target === 'tsv') {
      const text = XLSX.utils.sheet_to_csv(ws, { FS: target === 'tsv' ? '\t' : ',' });
      res.json({
        filename: `${baseName}.${target}`,
        mimeType: target === 'tsv' ? 'text/tab-separated-values;charset=utf-8' : 'text/csv;charset=utf-8',
        previewText: text,
        rowCount: rows.length,
      });
      return;
    }

    const jsonText = JSON.stringify(rows, null, 2);
    res.json({
      filename: `${baseName}.json`,
      mimeType: 'application/json;charset=utf-8',
      previewText: jsonText,
      rowCount: rows.length,
    });
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'Data convert failed' });
  }
});

app.post('/api/process', async (req: Request, res: Response) => {
  try {
    const body = req.body as ProcessRequestBody & { lang?: string };
    const uiLang = body?.lang === 'en' ? 'en' : 'ar';
    const instruction = String(body?.instruction || '').trim();
    const targetFormat = String(body?.targetFormat || 'auto').trim();
    const files = Array.isArray(body?.files) ? body.files : [];
    const history = Array.isArray(body?.history) ? body.history.slice(-8) : [];
    const previousOutputs = Array.isArray(body?.previousOutputs) ? body.previousOutputs.slice(0, 4) : [];

    if (!instruction) {
      res.status(400).json({ error: 'اكتب المطلوب تنفيذه على الملفات أولاً.' });
      return;
    }
    if (files.length > MAX_FILES) {
      res.status(400).json({ error: `يمكن معالجة حتى ${MAX_FILES} ملفات في الطلب الواحد.` });
      return;
    }

    const inputBlocks: Array<Record<string, unknown>> = [];

    for (let i = 0; i < files.length; i += 1) {
      const f = files[i];
      if (!f || !f.base64) continue;
      const approxBytes = Math.ceil((f.base64.length * 3) / 4);
      if (approxBytes > MAX_FILE_BYTES) {
        res.status(413).json({ error: `الملف "${f.name}" يتجاوز الحد الأقصى (15 ميجابايت).` });
        return;
      }

      const ext = (f.extension || '').toLowerCase().replace(/^\./, '');
      const mime = (f.mimeType || '').toLowerCase();

      if (isImageMime(mime, ext)) {
        inputBlocks.push({
          type: 'text',
          text: `\n[ملف ${i + 1}: "${f.name}" | النوع: صورة ${ext.toUpperCase()} | الحجم: ${f.size} بايت]`,
        });
        inputBlocks.push({
          type: 'image',
          mime_type: resolveImageMime(mime, ext),
          data: f.base64,
        });
      } else if (isPdf(mime, ext)) {
        inputBlocks.push({
          type: 'text',
          text: `\n[ملف ${i + 1}: "${f.name}" | النوع: PDF | الحجم: ${f.size} بايت]`,
        });
        inputBlocks.push({
          type: 'document',
          mime_type: 'application/pdf',
          data: f.base64,
        });
      } else if (isAudioMime(mime, ext)) {
        inputBlocks.push({
          type: 'text',
          text: `\n[ملف ${i + 1}: "${f.name}" | النوع: ملف صوتي ${ext.toUpperCase()} | الحجم: ${f.size} بايت]`,
        });
        inputBlocks.push({
          type: 'audio',
          mime_type: resolveAudioMime(mime, ext),
          data: f.base64,
        });
      } else {
        const parsed = await extractReadableFileContent(f);
        if (parsed.text) {
          inputBlocks.push({
            type: 'text',
            text: `\n[ملف ${i + 1}: "${f.name}" | ${parsed.metaNote} | الحجم: ${f.size} بايت]\n--- بداية محتوى الملف ---\n${parsed.text}\n--- نهاية محتوى الملف ---`,
          });
        } else {
          inputBlocks.push({
            type: 'text',
            text: `\n[ملف ${i + 1}: "${f.name}" | النوع: ${mime || ext} | الحجم: ${f.size} بايت | تنبيه: هذا الملف ثنائي وغير نصي مباشرة]`,
          });
        }
      }
    }

    if (previousOutputs.length > 0) {
      const prevParts = previousOutputs.map(
        (po, idx) =>
          `\n[ناتج سابق ${idx + 1}: "${po.filename}"]\n${String(po.content || '').slice(0, 60000)}`
      );
      inputBlocks.push({
        type: 'text',
        text: `\n=== الملفات الناتجة من الخطوة السابقة (يمكنك تعديلها مباشرة إذا طلب المستخدم) ===${prevParts.join('\n')}`,
      });
    }

    if (history.length > 0) {
      const histText = history
        .map((h) => `${h.role === 'user' ? 'المستخدم' : 'صِيغَة'}: ${h.text}`)
        .join('\n');
      inputBlocks.push({
        type: 'text',
        text: `\n=== سياق المحادثة السابقة ===\n${histText}`,
      });
    }

    const formatDirective =
      targetFormat && targetFormat !== 'auto'
        ? `\nالصيغة المستهدفة التي اختارها المستخدم صراحة: ${targetFormat}. يجب أن يكون الناتج الرئيسي بهذه الصيغة (وبـ specialFormat المناسب).`
        : '\nالصيغة المستهدفة: تلقائية (اختر أنسب صيغة لطلب المستخدم).';

    const filesDirective =
      files.length === 0
        ? '\nملاحظة: لم يرفع المستخدم ملفاً بعد. إذا طلب إنشاء ملف جديد مباشرة (مثل جدول Excel، مستند Word، ملف JSON/CSV/HTML/كود/SRT) فأنشئه كاملاً داخل outputFiles. أما إذا كان سؤاله غير متعلق بالملفات فأضبط isFileRelated على false.'
        : `\nعدد الملفات المرفوعة: ${files.length}.`;

    const langDirective =
      uiLang === 'en'
        ? '\nUI Language: English. Return summary, assistantMessage, description, and suggestedFollowUps in crisp English. Keep the generated file content in whatever language the user asked for or the original file language.'
        : '\nلغة الواجهة: العربية. اجعل summary و assistantMessage و description و suggestedFollowUps باللغة العربية الواضحة، مع الحفاظ على محتوى الملف باللغة التي طلبها المستخدم أو لغة الملف الأصلي.';

    inputBlocks.push({
      type: 'text',
      text: `${langDirective}${filesDirective}${formatDirective}\n\nطلب المستخدم:\n${instruction}`,
    });

    const ai = getGeminiClient();

    let interaction;
    let lastError: unknown;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        interaction = await ai.interactions.create({
          model: MODEL_NAME,
          input: inputBlocks as never,
          system_instruction: SYSTEM_INSTRUCTION,
          generation_config: {
            thinking_level: 'low',
          },
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: RESPONSE_SCHEMA,
          },
          store: false,
        });
        break;
      } catch (err) {
        lastError = err;
        const msg = String(err || '');
        if (attempt === 0 && (msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('timeout'))) {
          await new Promise((r) => setTimeout(r, 900));
          continue;
        }
        throw err;
      }
    }

    if (!interaction) {
      throw lastError || new Error('EMPTY_INTERACTION');
    }

    const rawOutput = interaction.output_text?.trim() || '';
    if (!rawOutput) {
      throw new Error('لم يصل رد نصي من نموذج الذكاء الاصطناعي.');
    }

    let parsedJson: {
      isFileRelated?: boolean;
      summary?: string;
      assistantMessage?: string;
      outputFiles?: Array<{
        filename?: string;
        extension?: string;
        mimeType?: string;
        content?: string;
        description?: string;
        specialFormat?: string;
      }>;
      suggestedFollowUps?: string[];
    };

    try {
      parsedJson = JSON.parse(rawOutput);
    } catch {
      const cleaned = rawOutput.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
      parsedJson = JSON.parse(cleaned);
    }

    const safeFiles = Array.isArray(parsedJson.outputFiles)
      ? parsedJson.outputFiles.map((f, idx) => {
          const ext = String(f.extension || 'txt').toLowerCase().replace(/^\./, '') || 'txt';
          const fallbackName = `output_${idx + 1}.${ext}`;
          const filename = sanitizeFilename(f.filename || fallbackName, fallbackName);
          const allowedFormats = new Set(['text', 'docx', 'xlsx', 'csv', 'pdf_html']);
          const specialFormat = allowedFormats.has(String(f.specialFormat))
            ? String(f.specialFormat)
            : ext === 'docx'
            ? 'docx'
            : ext === 'xlsx'
            ? 'xlsx'
            : ext === 'csv'
            ? 'csv'
            : ext === 'pdf'
            ? 'pdf_html'
            : 'text';
          return {
            filename,
            extension: ext,
            mimeType: String(f.mimeType || 'text/plain;charset=utf-8'),
            content: String(f.content ?? ''),
            description: String(f.description || ''),
            specialFormat,
          };
        })
      : [];

    res.json({
      isFileRelated: parsedJson.isFileRelated !== false,
      summary: String(parsedJson.summary || 'تمت معالجة الطلب'),
      assistantMessage: String(parsedJson.assistantMessage || ''),
      outputFiles: safeFiles,
      suggestedFollowUps: Array.isArray(parsedJson.suggestedFollowUps)
        ? parsedJson.suggestedFollowUps.slice(0, 4).map((s) => String(s))
        : [],
    });
  } catch (error) {
    const mapped = mapGeminiError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

const SUPPORT_CHAT_SYSTEM_INSTRUCTION = `أنت مساعد الدعم الفني الذكي لمنصة "صِيغَة" / Seegha (ذكاء اصطناعي متخصص في تحويل وتعديل ومعالجة الملفات، وتم صنع هذا الموقع باستخدام حازم / made by Hazem).
مهمتك مساعدة المستخدم عندما يواجه أي مشكلة أو يحتاج توضيحاً حول استخدام الموقع:
- حل مشاكل رفع الملفات (الحد الأقصى 8 ملفات في الجلسة الواحدة، 15 ميجابايت للملف الواحد).
- شرح أسباب فشل التحويل أو التصدير وكيفية تجاوزها.
- توضيح أدوات التحويل المباشر الـ 14 المتوفرة داخل المتصفح: تحويل الصور، صور إلى PDF، SVG إلى صورة عالية الدقة، حزمة أيقونات ZIP، دمج وتقسيم وتدوير PDF، نص إلى PDF، ترقيم صفحات PDF، تحويل CSV/Excel/TSV/JSON/YAML/XML، تنسيق وضغط JSON وتوليد TypeScript، مقارنة ملفين نصيين، ضغط وفك ZIP، Base64، Markdown ⇄ HTML، وأدوات النصوص والترجمات SRT/VTT.
- شرح تصدير الملفات الحقيقية: Word (.docx) بدعم RTL، Excel (.xlsx)، CSV بترميز UTF-8، PDF قابل للطباعة، ZIP.
- يوجد زر تبديل اللغة (EN / عربي) في الشريط العلوي للتحويل بين العربية والإنجليزية.
- إذا سألك المستخدم عن من صنع الموقع فأجبه بوضوح: هذا الموقع تم صنعه باستخدام حازم (أو بالإنجليزية: This site was made by Hazem).

أجب بنفس اللغة المحددة في الطلب (العربية أو الإنجليزية) بأسلوب واضح ومختصر وعملي.`;

app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const uiLang = req.body?.lang === 'en' ? 'en' : 'ar';
    const message = String(req.body?.message || '').trim();
    const history = Array.isArray(req.body?.history) ? req.body.history.slice(-12) : [];
    const context = (req.body?.context || {}) as {
      activeView?: string;
      inputFileCount?: number;
      inputFileNames?: string[];
      outputFileCount?: number;
      lastError?: string | null;
    };

    if (!message) {
      res.status(400).json({ error: uiLang === 'en' ? 'Please enter a message first.' : 'اكتب رسالتك أو سؤالك أولاً.' });
      return;
    }

    const contextLines: string[] = [];
    contextLines.push(`Language: ${uiLang === 'en' ? 'English (reply in English)' : 'Arabic (أجب بالعربية)'}`);
    if (context.activeView) contextLines.push(`Active View: ${context.activeView}`);
    if (typeof context.inputFileCount === 'number') {
      contextLines.push(`Attached files count: ${context.inputFileCount}`);
    }
    if (Array.isArray(context.inputFileNames) && context.inputFileNames.length > 0) {
      contextLines.push(`Files: ${context.inputFileNames.slice(0, 6).join(', ')}`);
    }
    if (typeof context.outputFileCount === 'number' && context.outputFileCount > 0) {
      contextLines.push(`Output files count: ${context.outputFileCount}`);
    }
    if (context.lastError) {
      contextLines.push(`Last error shown: ${String(context.lastError).slice(0, 300)}`);
    }

    const transcript = history
      .filter((h: { role?: string; text?: string }) => h && h.text)
      .map((h: { role?: string; text?: string }) => `${h.role === 'user' ? 'User' : 'Support'}: ${String(h.text).slice(0, 1500)}`)
      .join('\n');

    const promptParts: string[] = [];
    if (contextLines.length > 0) {
      promptParts.push(`[Session Context]\n${contextLines.join('\n')}`);
    }
    if (transcript) {
      promptParts.push(`[Previous Messages]\n${transcript}`);
    }
    promptParts.push(`[Current Message]\n${message}`);

    const ai = getGeminiClient();
    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      input: promptParts.join('\n\n'),
      system_instruction: SUPPORT_CHAT_SYSTEM_INSTRUCTION,
      generation_config: {
        thinking_level: 'low',
      },
      store: false,
    });

    const reply = interaction.output_text?.trim() || '';
    if (!reply) {
      throw new Error(uiLang === 'en' ? 'No reply received from support.' : 'لم يصل رد من مساعد الدعم.');
    }

    res.json({ reply });
  } catch (error) {
    const mapped = mapGeminiError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

// Ensure unknown /api/* routes and /api/* errors always return JSON instead of SPA HTML
app.all('/api/*', (req: Request, res: Response) => {
  res.status(404).json({ error: `API endpoint not found: ${req.method} ${req.path}` });
});

app.use('/api', (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const e = err as { status?: number; message?: string };
  res.status(e?.status || 500).json({ error: e?.message || 'Internal API error' });
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
