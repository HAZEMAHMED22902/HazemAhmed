(function () {
  'use strict';

  /* =========================================================
   * 1. CONSTANTS & TRANSLATIONS (AR / EN)
   * ======================================================= */
  const HISTORY_KEY = 'seegha_history_v1';
  const LANG_KEY = 'seegha_lang_v1';
  const MAX_FILES = 8;
  const MAX_FILE_BYTES = 15 * 1024 * 1024;
  const MAX_HISTORY = 20;

  const I18N = {
    ar: {
      brand: 'صِيغَة',
      navWorkspace: 'مساحة العمل',
      navTools: 'أدوات التحويل',
      navHistory: 'السجل',
      navFormats: 'الصيغ المدعومة',
      newFiles: 'ملفات جديدة',
      langSwitch: 'EN',
      footerCredit: 'هذا الموقع تم صنعه باستخدام حازم',
      footerTag: 'صِيغَة · منصة ذكاء اصطناعي للملفات',
      dragTitle: 'أفلت ملفاتك هنا لإضافتها',
      dragSub: 'PDF · Word · Excel · CSV · JSON · صور · صوت · كود · ZIP',
      heroTitle: 'عدّل وحوّل أي ملف بطلب واحد',
      heroSub: 'مساحة عمل ذكاء اصطناعي مخصصة للملفات فقط. ارفع ملفاتك واكتب ما تريده بالضبط — تحويل الصيغة، تعديل المحتوى، الدمج، الاستخراج، التنظيف أو الترجمة.',
      dropTitle: 'اسحب الملفات إلى هنا أو اضغط لاختيارها',
      dropSub: 'PDF · Word · Excel · CSV · JSON · صور · صوت · كود · ZIP — حتى 8 ملفات (15 ميجابايت للملف)',
      landingPlaceholder: 'أو اكتب هنا مباشرة ما تريد إنشاءه أو تعديله (مثال: أنشئ جدول Excel لميزانية مشروع من 10 بنود)...',
      outputFormatLabel: 'الصيغة الناتجة:',
      executeBtn: 'تنفيذ الطلب',
      executingBtn: 'جارٍ التنفيذ...',
      feature1Title: 'تحويل وتعديل شامل',
      feature1Desc: 'ارفع مستند Word أو Excel أو PDF أو صورة أو كود واطلب أي تعديل أو تحويل بصيغة أخرى.',
      feature2Title: 'ملفات حقيقية جاهزة',
      feature2Desc: 'يُنتج ملفات DOCX و XLSX و CSV و JSON و ZIP و PDF فعلية جاهزة للتحميل المباشر أو الطباعة.',
      feature3Title: 'تحويل فوري بدون انتظار',
      feature3Prefix: 'استخدم ',
      feature3Link: 'أدوات التحويل المباشر',
      feature3Suffix: ' لتحويل الصور ودمج ملفات PDF والبيانات وفك ضغط ZIP فوراً.',
      attachedFiles: 'الملفات المرفقة',
      addFile: '+ إضافة ملف',
      noFilesYet: 'لم يُرفق ملف بعد. يمكنك إنشاء ملفات جديدة بالطلب أو إضافة ملف الآن.',
      convertTo: 'تحويل إلى صيغة',
      studioPlaceholder: 'اكتب أي طلب تريده على الملفات (تعديل، تحويل، دمج، ترجمة، تنظيف، استخراج)...',
      quickSuggestions: 'اقتراحات سريعة',
      sessionHistory: 'سجل الطلبات الحالية',
      newSession: 'جلسة جديدة',
      roleUser: 'طلبك',
      roleAssistant: 'صِيغَة',
      tabPreview: 'المعاينة',
      tabRaw: 'المحتوى والتحرير',
      tabDiff: 'المقارنة',
      tabOriginal: 'الملف الأصلي',
      copy: 'نسخ',
      copied: 'تم النسخ',
      continueEditing: 'متابعة التعديل',
      download: 'تحميل',
      downloadAll: (n) => `تحميل الكل (${n})`,
      printPdf: 'طباعة / حفظ PDF',
      processingMsg: 'جارٍ تحليل الملفات وتنفيذ طلبك بدقة...',
      emptyPreview: 'أضف ملفاً أو اكتب ما تريد إنشاءه في اللوحة الجانبية، وستظهر النتيجة الجاهزة للمعاينة والتحميل هنا.',
      emptyOriginal: 'لا يوجد ملف أصلي معروض حالياً.',
      diffUnavailable: 'المقارنة النصية متاحة عندما يكون الملف الأصلي قابلاً للقراءة كنص.',
      manualEditHint: 'يمكنك تعديل المحتوى يدوياً هنا قبل التحميل.',
      searchTable: 'بحث داخل الجدول...',
      toolsTitle: 'أدوات التحويل المباشر',
      toolsSub: '14 أداة تحويل ومعالجة فورية للملفات — مع إمكانية إرسال أي ملف لمساحة الذكاء الاصطناعي للتعديل الحر.',
      chooseFiles: 'اختر الملفات من جهازك',
      changeFiles: 'تغيير الملفات المختارة',
      sendToAi: 'إرسال هذه الملفات لمساحة الذكاء الاصطناعي للتعديل الحر',
      toolPreviewEmptyTitle: 'معاينة الناتج المباشر',
      toolPreviewEmptySub: 'اختر الأداة والملف واضبط الخيارات المطلوبة، ثم اضغط تنفيذ لتحصل على النتيجة.',
      historyTitle: 'سجل العمليات',
      historySub: 'يُحفظ محلياً في متصفحك لإعادة الوصول إلى آخر ملفاتك ومعالجاتك بسرعة.',
      clearHistory: 'مسح السجل',
      searchHistory: 'بحث باسم الملف أو الطلب...',
      filterAll: 'الكل',
      filterAi: 'ذكاء اصطناعي',
      filterDirect: 'تحويل مباشر',
      historyEmpty: 'لا توجد عمليات مسجلة بعد.',
      historyNoMatch: 'لا توجد نتائج مطابقة لبحثك.',
      formatsTitle: 'الصيغ المدعومة',
      formatsSub: 'تجمع منصة صِيغَة بين أدوات تحويل ثنائية فورية ومعالجة ذكية عبر الخادم للتعديل والتحويل الحر بين الصيغ.',
      chatTitle: 'مساعد الدعم الفني',
      chatSub: 'حل المشاكل ومساعدة استخدام صِيغَة',
      chatWelcome: 'أهلاً بك في الدعم الفني لمنصة صِيغَة. إذا واجهت أي مشكلة في رفع الملفات أو تحويلها أو تحميلها، اكتب لي المشكلة وسأساعدك فوراً.',
      chatPlaceholder: 'اكتب مشكلتك أو سؤالك...',
      chatOpenBtn: 'مساعد الدعم',
      chatCloseBtn: 'إغلاق الدعم',
      chatStarters: [
        'ملفي لم يُحوّل أو ظهر خطأ، ما الحل؟',
        'كيف أصدّر ملف Word أو Excel عربي بشكل سليم؟',
        'ما الفرق بين مساحة العمل وأدوات التحويل المباشر؟',
        'ما الصيغ والحدود المسموح بها للملفات؟',
      ],
      catImages: 'الصور والرسومات',
      catPdf: 'مستندات PDF',
      catData: 'البيانات والجداول',
      catText: 'النصوص والأرشيف والأكواد',
    },
    en: {
      brand: 'Seegha',
      navWorkspace: 'Workspace',
      navTools: 'Conversion Tools',
      navHistory: 'History',
      navFormats: 'Formats',
      newFiles: 'New Files',
      langSwitch: 'عربي',
      footerCredit: 'This site was made by Hazem',
      footerTag: 'Seegha · AI Workspace for Files',
      dragTitle: 'Drop your files here to add them',
      dragSub: 'PDF · Word · Excel · CSV · JSON · Images · Audio · Code · ZIP',
      heroTitle: 'Edit and convert any file in one request',
      heroSub: 'An AI workspace dedicated exclusively to files. Upload your files and ask for exactly what you need — conversion, editing, merging, extraction, cleanup, or translation.',
      dropTitle: 'Drag files here or click to browse',
      dropSub: 'PDF · Word · Excel · CSV · JSON · Images · Audio · Code · ZIP — up to 8 files (15 MB each)',
      landingPlaceholder: 'Or describe a new file to generate directly (e.g., create an Excel budget sheet with 10 items)...',
      outputFormatLabel: 'Output format:',
      executeBtn: 'Run Request',
      executingBtn: 'Processing...',
      feature1Title: 'Complete Editing & Conversion',
      feature1Desc: 'Upload Word, Excel, PDF, images, audio, or code and ask for any edit or conversion.',
      feature2Title: 'Real Downloadable Files',
      feature2Desc: 'Generates genuine DOCX, XLSX, CSV, JSON, ZIP, and printable PDF files ready to download.',
      feature3Title: 'Instant Conversion Tools',
      feature3Prefix: 'Use ',
      feature3Link: 'Direct Conversion Tools',
      feature3Suffix: ' to convert images, edit PDFs, transform data, and pack/unpack ZIP files.',
      attachedFiles: 'Attached Files',
      addFile: '+ Add File',
      noFilesYet: 'No files attached yet. You can generate a new file from your prompt or upload one now.',
      convertTo: 'Convert to format',
      studioPlaceholder: 'Ask for any edit, conversion, merge, cleanup, translation, or extraction...',
      quickSuggestions: 'Quick Suggestions',
      sessionHistory: 'Current Session',
      newSession: 'New Session',
      roleUser: 'You',
      roleAssistant: 'Seegha',
      tabPreview: 'Preview',
      tabRaw: 'Raw / Edit',
      tabDiff: 'Diff',
      tabOriginal: 'Original',
      copy: 'Copy',
      copied: 'Copied',
      continueEditing: 'Continue Editing',
      download: 'Download',
      downloadAll: (n) => `Download All (${n})`,
      printPdf: 'Print / Save PDF',
      processingMsg: 'Analyzing your files and executing your request...',
      emptyPreview: 'Attach a file or describe what to generate on the side panel, and your output will appear here.',
      emptyOriginal: 'No original file selected.',
      diffUnavailable: 'Text diff is available when the original file is text-readable.',
      manualEditHint: 'You can manually edit the content here before downloading.',
      searchTable: 'Search table...',
      toolsTitle: 'Direct Conversion Tools',
      toolsSub: '14 real file converters & utilities — with one-click handoff to the AI Workspace.',
      chooseFiles: 'Choose files from your device',
      changeFiles: 'Change selected files',
      sendToAi: 'Send these files to AI Workspace for custom editing',
      toolPreviewEmptyTitle: 'Live Output Preview',
      toolPreviewEmptySub: 'Pick a tool, select your files, adjust the options, and run it.',
      historyTitle: 'History',
      historySub: 'Stored locally in your browser so you can quickly access recent conversions.',
      clearHistory: 'Clear History',
      searchHistory: 'Search by file name or request...',
      filterAll: 'All',
      filterAi: 'AI Studio',
      filterDirect: 'Direct Tool',
      historyEmpty: 'No operations recorded yet.',
      historyNoMatch: 'No matching results found.',
      formatsTitle: 'Supported Formats',
      formatsSub: 'Seegha combines instant binary converters with server-side AI for freeform file editing and conversion.',
      chatTitle: 'Support Assistant',
      chatSub: 'Troubleshooting & help using Seegha',
      chatWelcome: 'Welcome to Seegha support! If you run into any issue uploading, converting, or exporting files, let me know and I will help right away.',
      chatPlaceholder: 'Describe your issue or question...',
      chatOpenBtn: 'Support',
      chatCloseBtn: 'Close Support',
      chatStarters: [
        'My file failed to convert or showed an error. What should I do?',
        'How do I export a properly formatted Word or Excel file?',
        'What is the difference between Workspace and Direct Tools?',
        'What file formats and size limits are supported?',
      ],
      catImages: 'Images & Graphics',
      catPdf: 'PDF Documents',
      catData: 'Data & Spreadsheets',
      catText: 'Text, Archives & Code',
    },
  };

  const TARGET_FORMATS = [
    { value: 'auto', ar: 'تلقائي حسب الطلب', en: 'Auto (based on request)' },
    { value: 'docx', ar: 'Word (.docx)', en: 'Word (.docx)' },
    { value: 'pdf_html', ar: 'PDF قابل للطباعة (.pdf)', en: 'Printable PDF (.pdf)' },
    { value: 'md', ar: 'Markdown (.md)', en: 'Markdown (.md)' },
    { value: 'html', ar: 'صفحة ويب (.html)', en: 'Web Page (.html)' },
    { value: 'txt', ar: 'نص عادي (.txt)', en: 'Plain Text (.txt)' },
    { value: 'xlsx', ar: 'Excel (.xlsx)', en: 'Excel (.xlsx)' },
    { value: 'csv', ar: 'CSV (.csv)', en: 'CSV (.csv)' },
    { value: 'json', ar: 'JSON (.json)', en: 'JSON (.json)' },
    { value: 'xml', ar: 'XML (.xml)', en: 'XML (.xml)' },
    { value: 'yaml', ar: 'YAML (.yaml)', en: 'YAML (.yaml)' },
    { value: 'sql', ar: 'SQL (.sql)', en: 'SQL (.sql)' },
    { value: 'srt', ar: 'ترجمة (.srt)', en: 'Subtitles (.srt)' },
    { value: 'vtt', ar: 'ترجمة ويب (.vtt)', en: 'Web Subtitles (.vtt)' },
    { value: 'svg', ar: 'SVG (.svg)', en: 'SVG (.svg)' },
    { value: 'js', ar: 'JavaScript (.js)', en: 'JavaScript (.js)' },
    { value: 'ts', ar: 'TypeScript (.ts)', en: 'TypeScript (.ts)' },
    { value: 'py', ar: 'Python (.py)', en: 'Python (.py)' },
    { value: 'css', ar: 'CSS (.css)', en: 'CSS (.css)' },
  ];

  const TOOLS = [
    { id: 'image', cat: 'images', ar: 'تحويل وتعديل الصور', en: 'Image Converter', descAr: 'تحويل PNG / JPG / WEBP مع تغيير الأبعاد والضغط والتدوير والفلاتر', descEn: 'Convert PNG / JPG / WEBP with resize, quality, rotate & filters' },
    { id: 'img2pdf', cat: 'images', ar: 'صور إلى PDF', en: 'Images to PDF', descAr: 'دمج صورة واحدة أو عدة صور في ملف PDF مرتّب', descEn: 'Combine one or more images into a single PDF' },
    { id: 'svg2img', cat: 'images', ar: 'SVG إلى PNG / JPG / WEBP', en: 'SVG Rasterizer', descAr: 'تحويل SVG إلى صورة نقطية عالية الدقة حتى 4×', descEn: 'Render SVG files to crisp raster images up to 4x' },
    { id: 'icons', cat: 'images', ar: 'حزمة أيقونات الموقع', en: 'App Icon Pack (ZIP)', descAr: 'توليد أيقونات 16 إلى 512px في أرشيف ZIP واحد', descEn: 'Generate 16px to 512px PNG icons + manifest ZIP' },
    { id: 'pdf', cat: 'pdf', ar: 'دمج وتقسيم وتدوير PDF', en: 'Merge / Split / Rotate PDF', descAr: 'دمج عدة ملفات PDF أو استخراج صفحات محددة وتدويرها', descEn: 'Merge PDFs or extract page ranges and rotate pages' },
    { id: 'text2pdf', cat: 'pdf', ar: 'نص / Markdown إلى PDF', en: 'Text / Markdown to PDF', descAr: 'تحويل أي نص عربي أو إنجليزي إلى PDF قابل للطباعة', descEn: 'Turn text or Markdown into a printable PDF' },
    { id: 'pdfnum', cat: 'pdf', ar: 'ترقيم صفحات PDF', en: 'PDF Page Numbers', descAr: 'إضافة أرقام الصفحات تلقائياً لكل صفحات ملف PDF', descEn: 'Stamp clean page numbers across every PDF page' },
    { id: 'data', cat: 'data', ar: 'CSV / Excel / JSON / YAML / XML', en: 'Data & Sheet Converter', descAr: 'تحويل شامل بين الجداول وملفات البيانات المهيكلة', descEn: 'Convert between Excel, CSV, TSV, JSON, YAML, and XML' },
    { id: 'json', cat: 'data', ar: 'تنسيق وضغط JSON و TypeScript', en: 'JSON Formatter & TS Types', descAr: 'تنسيق وفحص الأخطاء وضغط JSON وتوليد أنواع TypeScript', descEn: 'Format, validate, minify, sort keys & generate TS types' },
    { id: 'diff', cat: 'data', ar: 'مقارنة ملفَين نصيين', en: 'File & Text Diff', descAr: 'مقارنة دقيقة سطراً بسطر وإظهار الإضافات والمحذوفات', descEn: 'Compare two text snippets line by line' },
    { id: 'zip', cat: 'text', ar: 'ضغط وفك أرشيف ZIP', en: 'ZIP Pack & Unpack', descAr: 'ضغط عدة ملفات في أرشيف واحد أو استخراج محتويات أي ZIP', descEn: 'Pack files into a ZIP or unpack any archive' },
    { id: 'base64', cat: 'text', ar: 'تحويل Base64 ⇄ ملف', en: 'Base64 Encoder / Decoder', descAr: 'تحويل أي ملف إلى نص Base64 أو استرجاع ملف من نص Base64', descEn: 'Encode any file to Base64 or decode back to a file' },
    { id: 'mdhtml', cat: 'text', ar: 'Markdown ⇄ HTML', en: 'Markdown ⇄ HTML', descAr: 'تحويل فوري بين Markdown وصفحات HTML مستقلة', descEn: 'Convert bidirectionally between Markdown and HTML' },
    { id: 'textops', cat: 'text', ar: 'أدوات النصوص والترجمات SRT/VTT', en: 'Text & Subtitle Tools', descAr: 'إزالة التكرار، فرز الأسطر، بحث واستبدال، وتحويل SRT ⇄ VTT', descEn: 'Dedupe, sort, trim, replace & SRT ⇄ VTT converter' },
  ];

  const FORMAT_GROUPS = {
    ar: [
      ['المستندات والنصوص', 'PDF · DOCX · MD · TXT · RTF · HTML', 'DOCX حقيقي (RTL) · PDF قابل للطباعة · MD · HTML · TXT', 'استخراج المحتوى، التحويل، التلخيص، التدقيق، ترقيم PDF، الترجمة.'],
      ['الجداول والبيانات', 'XLSX · XLS · CSV · TSV · JSON · XML · YAML · SQL', 'XLSX حقيقي · CSV · TSV · JSON · XML · YAML · TypeScript', 'تنظيف البيانات، حذف التكرار، تحويل مباشر، تنسيق JSON وتوليد أنواع TS.'],
      ['الصور والرسومات', 'PNG · JPG · JPEG · WEBP · GIF · SVG', 'PNG · JPG · WEBP · PDF · أيقونات ZIP · TXT (OCR)', 'تحويل مع الأبعاد والجودة والتدوير، تحويل SVG حتى 4×، حزمة أيقونات.'],
      ['الصوت والترجمات', 'MP3 · WAV · OGG · M4A · SRT · VTT', 'TXT · MD · SRT · VTT · JSON · DOCX', 'تفريغ الصوت بالذكاء الاصطناعي وتحويل SRT ⇄ VTT الفوري.'],
      ['الأكواد البرمجية', 'JS · TS · PY · PHP · GO · RS · JAVA · CPP · CSS', 'أي لغة برمجة · MD · JSON', 'إصلاح الأخطاء، التحويل بين اللغات، الشرح ومقارنة الفروقات.'],
      ['الأرشيف والترميز', 'ZIP · أي ملف لترميز Base64', 'ZIP · Base64 · ملفات مستخرجة', 'ضغط وفك أرشيف ZIP وتحويل Base64 الثنائي.'],
    ],
    en: [
      ['Documents & Text', 'PDF · DOCX · MD · TXT · RTF · HTML', 'Real DOCX · Printable PDF · MD · HTML · TXT', 'Extraction, conversion, summaries, proofreading, PDF page numbers.'],
      ['Data & Spreadsheets', 'XLSX · XLS · CSV · TSV · JSON · XML · YAML · SQL', 'Real XLSX · CSV · TSV · JSON · XML · YAML · TypeScript', 'Cleanup, deduplication, format conversion, JSON formatting & TS types.'],
      ['Images & Graphics', 'PNG · JPG · JPEG · WEBP · GIF · SVG', 'PNG · JPG · WEBP · PDF · Icon Pack ZIP · TXT (OCR)', 'Resize/quality/rotate, SVG up to 4x, icon packs & OCR extraction.'],
      ['Audio & Subtitles', 'MP3 · WAV · OGG · M4A · SRT · VTT', 'TXT · MD · SRT · VTT · JSON · DOCX', 'AI transcription and instant SRT ⇄ VTT subtitle conversion.'],
      ['Source Code', 'JS · TS · PY · PHP · GO · RS · JAVA · CPP · CSS', 'Any language · MD · JSON', 'Bug fixes, cross-language refactoring, docs & line-by-line diffs.'],
      ['Archives & Encoding', 'ZIP · Any file for Base64', 'ZIP · Base64 · Extracted files', 'ZIP pack/unpack and binary Base64 encoding/decoding.'],
    ],
  };

  /* =========================================================
   * 2. APPLICATION STATE
   * ======================================================= */
  const state = {
    lang: loadLang(),
    view: 'workspace',
    inputFiles: [],
    selectedInputId: null,
    outputFiles: [],
    selectedOutputId: null,
    targetFormat: 'auto',
    turns: [],
    followUps: [],
    isProcessing: false,
    errorMsg: null,
    previewTab: 'preview',
    tableQuery: '',
    history: loadHistory(),
    historyFilter: 'all',
    historyQuery: '',
    // Direct tools state
    activeTool: 'image',
    toolFiles: [],
    toolBusy: false,
    toolError: null,
    toolStatus: null,
    toolPreviewHtml: '',
    toolLastTextOutput: null,
    toolState: {
      imgFormat: 'image/webp',
      imgQuality: 0.85,
      imgWidth: '',
      imgHeight: '',
      imgRotate: 0,
      imgFlipH: false,
      imgGrayscale: false,
      svgFormat: 'image/png',
      svgScale: 2,
      pdfMode: 'merge',
      pageRange: '',
      pdfRotate: 0,
      pdfNumPos: 'bottom-center',
      pdfNumStyle: 'ofTotal',
      pdfNumStart: 1,
      pdfTitle: 'document',
      pdfText: '',
      dataTarget: 'xlsx',
      jsonInput: '',
      diffA: '',
      diffB: '',
      zipMode: 'pack',
      zipName: 'archive.zip',
      b64Mode: 'encode',
      b64Prefix: true,
      b64Input: '',
      b64OutName: 'restored_file.bin',
      mdMode: 'md2html',
      mdInput: '',
      textOpsInput: '',
      findText: '',
      replaceText: '',
    },
    // Support chatbot state
    chatOpen: false,
    chatSending: false,
    chatError: null,
    chatMessages: [],
  };

  function tr() {
    return I18N[state.lang];
  }

  function loadLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'ar') return saved;
    } catch (_) {}
    return 'ar';
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveHistory() {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(state.history.slice(0, MAX_HISTORY)));
    } catch (_) {}
  }

  function resetChatWelcome() {
    state.chatMessages = [{ id: 'welcome', role: 'assistant', text: tr().chatWelcome }];
  }
  resetChatWelcome();

  /* =========================================================
   * 3. PURE HELPERS (ESCAPING, FORMAT, DIFF, MARKDOWN, DATA)
   * ======================================================= */
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function genId() {
    return Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
  }

  function getExt(name) {
    const parts = String(name || '').split('.');
    return parts.length < 2 ? '' : parts.pop().toLowerCase();
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
    if (bytes < 1024) return bytes + ' B';
    const kb = bytes / 1024;
    if (kb < 1024) return kb.toFixed(kb >= 100 ? 0 : 1) + ' KB';
    return (kb / 1024).toFixed(2) + ' MB';
  }

  function detectCategory(ext, mime) {
    mime = String(mime || '').toLowerCase();
    if (['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'bmp', 'avif'].includes(ext) || mime.startsWith('image/')) return 'image';
    if (ext === 'pdf' || mime === 'application/pdf') return 'pdf';
    if (['mp3', 'wav', 'ogg', 'm4a', 'aac', 'flac', 'webm'].includes(ext) || mime.startsWith('audio/')) return 'audio';
    if (['xlsx', 'xls', 'ods', 'csv', 'tsv'].includes(ext)) return 'spreadsheet';
    if (['docx', 'doc', 'rtf', 'md', 'markdown', 'tex'].includes(ext)) return 'document';
    if (ext === 'zip' || mime === 'application/zip') return 'archive';
    if (['json', 'jsonl', 'xml', 'yaml', 'yml', 'sql', 'toml', 'ini'].includes(ext)) return 'data';
    if (['js', 'jsx', 'ts', 'tsx', 'py', 'java', 'c', 'cpp', 'cs', 'go', 'rs', 'php', 'rb', 'html', 'htm', 'css', 'sh'].includes(ext)) return 'code';
    return 'text';
  }

  function isTextReadableExt(ext) {
    return ['txt', 'md', 'markdown', 'csv', 'tsv', 'json', 'jsonl', 'xml', 'yaml', 'yml', 'html', 'htm', 'css', 'js', 'jsx', 'ts', 'tsx', 'py', 'java', 'c', 'cpp', 'cs', 'go', 'rs', 'php', 'sql', 'sh', 'ini', 'toml', 'log', 'srt', 'vtt', 'svg', 'rtf'].includes(ext);
  }

  function utf8ToBase64(text) {
    const bytes = new TextEncoder().encode(text);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function base64ToBlob(base64, mimeType) {
    const bin = atob(base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: mimeType || 'application/octet-stream' });
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result || ''));
      r.onerror = () => reject(new Error('Failed to read ' + file.name));
      r.readAsDataURL(file);
    });
  }

  async function safeReadJson(res) {
    const ar = state.lang === 'ar';
    const raw = await res.text();
    const trimmed = raw.trim();
    const looksHtml = trimmed.startsWith('<') || (res.headers.get('content-type') || '').includes('text/html');
    if (looksHtml || !trimmed) {
      if (res.status === 413) {
        throw new Error(ar ? 'حجم الطلب أو الملفات كبير جداً. قلل الحجم أو العدد وحاول مجدداً.' : 'Request payload is too large. Reduce file size or count and try again.');
      }
      if (res.status === 502 || res.status === 503 || res.status === 504) {
        throw new Error(ar ? 'انتهت مهلة الاستجابة من الخادم مؤقتاً. أعد المحاولة بعد لحظات أو قلل حجم الطلب.' : 'The server timed out or is temporarily busy. Please try again in a moment.');
      }
      if (res.status === 404) {
        throw new Error(ar ? 'خدمة الخادم المطلوبة غير متوفرة حالياً (404).' : 'API endpoint not found (404).');
      }
      throw new Error(ar ? `أعاد الخادم استجابة غير متوقعة (HTTP ${res.status}). أعد تحميل الصفحة وحاول مجدداً.` : `Server returned an unexpected HTML response (HTTP ${res.status}). Refresh the page and try again.`);
    }
    try {
      return JSON.parse(trimmed);
    } catch (_) {
      throw new Error(ar ? 'تعذر قراءة رد الخادم بصيغة JSON. أعد المحاولة.' : 'Could not parse server JSON response. Please try again.');
    }
  }

  async function safeReadError(res, fallback) {
    try {
      const d = await safeReadJson(res);
      return d && d.error ? d.error : fallback;
    } catch (e) {
      return e && e.message ? e.message : fallback;
    }
  }

  async function fileToWorkspaceObj(file) {
    const ext = getExt(file.name);
    const mime = file.type || 'application/octet-stream';
    const category = detectCategory(ext, mime);
    const dataUrl = await readFileAsDataUrl(file);
    const comma = dataUrl.indexOf(',');
    const base64 = comma >= 0 ? dataUrl.slice(comma + 1) : dataUrl;

    let textPreview = '';
    let metaNote = '';
    if (isTextReadableExt(ext) || mime.startsWith('text/') || mime === 'application/json') {
      try {
        textPreview = (await file.text()).slice(0, 60000);
        const lines = textPreview ? textPreview.split(/\r?\n/).length : 0;
        metaNote = `${lines} ${state.lang === 'ar' ? 'سطر' : 'lines'}`;
      } catch (_) {}
    } else if (['docx', 'xlsx', 'xls', 'ods', 'zip'].includes(ext)) {
      try {
        const res = await fetch('/api/parse-file', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ file: { name: file.name, extension: ext, mimeType: mime, size: file.size, base64 } }),
        });
        if (res.ok) {
          const parsed = await safeReadJson(res);
          textPreview = parsed.textPreview || '';
          metaNote = parsed.metaNote || '';
        }
      } catch (_) {}
    }

    return {
      id: genId(),
      name: file.name,
      extension: ext || 'bin',
      mimeType: mime,
      size: file.size,
      category,
      base64,
      textPreview,
      dataUrl: ['image', 'audio', 'pdf'].includes(category) ? dataUrl : '',
      metaNote,
    };
  }

  // Safe Markdown -> HTML converter (escapes raw HTML first to prevent XSS!)
  function renderMarkdownSafe(md) {
    const lines = String(md || '').replace(/\r\n/g, '\n').split('\n');
    const out = [];
    let i = 0;

    function inline(txt) {
      let s = escapeHtml(txt);
      s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
      s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
      return s;
    }

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (trimmed.startsWith('```')) {
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          codeLines.push(escapeHtml(lines[i]));
          i++;
        }
        out.push(`<pre class="code-block"><code>${codeLines.join('\n')}</code></pre>`);
        i++;
        continue;
      }

      if (trimmed.startsWith('|') && trimmed.endsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) {
          rows.push(lines[i].trim().slice(1, -1).split('|').map((c) => c.trim()));
          i++;
        }
        const header = rows[0] || [];
        const bodyRows = rows.slice(2);
        out.push(
          `<table><thead><tr>${header.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${bodyRows
            .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
            .join('')}</tbody></table>`
        );
        continue;
      }

      if (!trimmed) {
        i++;
        continue;
      }
      if (trimmed.startsWith('### ')) out.push(`<h3>${inline(trimmed.slice(4))}</h3>`);
      else if (trimmed.startsWith('## ')) out.push(`<h2>${inline(trimmed.slice(3))}</h2>`);
      else if (trimmed.startsWith('# ')) out.push(`<h1>${inline(trimmed.slice(2))}</h1>`);
      else if (/^[-*•]\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
          items.push(`<li>${inline(lines[i].trim().replace(/^[-*•]\s+/, ''))}</li>`);
          i++;
        }
        out.push(`<ul>${items.join('')}</ul>`);
        continue;
      } else if (/^\d+\.\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          items.push(`<li>${inline(lines[i].trim().replace(/^\d+\.\s+/, ''))}</li>`);
          i++;
        }
        out.push(`<ol>${items.join('')}</ol>`);
        continue;
      } else if (trimmed === '---') {
        out.push('<hr />');
      } else {
        out.push(`<p>${inline(line)}</p>`);
      }
      i++;
    }
    return out.join('\n');
  }

  // Pure JS line-by-line diff (LCS)
  function computeLineDiff(aText, bText) {
    const a = String(aText || '').replace(/\r\n/g, '\n').split('\n').slice(0, 600);
    const b = String(bText || '').replace(/\r\n/g, '\n').split('\n').slice(0, 600);
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));

    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }

    const res = [];
    let i = 0;
    let j = 0;
    while (i < m && j < n) {
      if (a[i] === b[j]) {
        res.push({ type: 'same', line: a[i] });
        i++; j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        res.push({ type: 'del', line: a[i] });
        i++;
      } else {
        res.push({ type: 'add', line: b[j] });
        j++;
      }
    }
    while (i < m) res.push({ type: 'del', line: a[i++] });
    while (j < n) res.push({ type: 'add', line: b[j++] });
    return res;
  }

  // Pure JS CSV parser
  function parseCsvRows(text) {
    const rows = [];
    const lines = String(text || '').replace(/\r\n/g, '\n').split('\n').filter((l) => l.length > 0);
    for (const line of lines.slice(0, 200)) {
      const cells = [];
      let cur = '';
      let inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
          if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
          else inQuotes = !inQuotes;
        } else if (ch === ',' && !inQuotes) {
          cells.push(cur); cur = '';
        } else {
          cur += ch;
        }
      }
      cells.push(cur);
      rows.push(cells);
    }
    return rows;
  }

  function parseTableFromOutput(content, ext) {
    const trimmed = String(content || '').trim();
    if (!trimmed) return null;
    if (ext === 'json' || trimmed.startsWith('[') || trimmed.startsWith('{')) {
      try {
        const parsed = JSON.parse(trimmed);
        const list = Array.isArray(parsed)
          ? parsed
          : (Object.values(parsed).find((v) => Array.isArray(v)) || null);
        if (Array.isArray(list) && list.length > 0 && typeof list[0] === 'object' && list[0] !== null) {
          const keys = new Set();
          list.slice(0, 200).forEach((item) => {
            if (item && typeof item === 'object') Object.keys(item).forEach((k) => keys.add(k));
          });
          const headers = Array.from(keys);
          const rows = list.slice(0, 200).map((item) =>
            headers.map((h) => (item[h] == null ? '' : typeof item[h] === 'object' ? JSON.stringify(item[h]) : String(item[h])))
          );
          return { headers, rows };
        }
      } catch (_) {}
    }
    if (['csv', 'tsv', 'xlsx'].includes(ext)) {
      const aoa = parseCsvRows(trimmed);
      if (aoa.length >= 2) {
        return { headers: aoa[0], rows: aoa.slice(1) };
      }
    }
    return null;
  }

  function openPrintablePdf(content, title) {
    const isArabic = /[\u0600-\u06FF]/.test(content);
    const bodyHtml = renderMarkdownSafe(content);
    const iframe = document.createElement('iframe');
    iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
    document.body.appendChild(iframe);
    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(`<!doctype html><html lang="${isArabic ? 'ar' : 'en'}" dir="${isArabic ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet"><style>@page{margin:18mm;}body{font-family:"IBM Plex Sans Arabic",system-ui,sans-serif;line-height:1.75;color:#0f172a;font-size:13pt;}table{width:100%;border-collapse:collapse;margin:12pt 0;}th,td{border:1px solid #cbd5e1;padding:6pt 8pt;text-align:start;}th{background:#f1f5f9;}pre{background:#f1f5f9;padding:10pt;direction:ltr;text-align:left;white-space:pre-wrap;}</style></head><body>${bodyHtml}</body></html>`);
    doc.close();
    setTimeout(() => {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      setTimeout(() => iframe.remove(), 2000);
    }, 450);
  }

  // YAML / XML / TypeScript generators in pure JS
  function toYaml(val, indent = 0) {
    const pad = '  '.repeat(indent);
    if (val === null || val === undefined) return 'null';
    if (typeof val === 'number' || typeof val === 'boolean') return String(val);
    if (typeof val === 'string') {
      return /[\n:"'{}[\],&*#?|<>]/.test(val) || val.trim() !== val || val === '' ? JSON.stringify(val) : val;
    }
    if (Array.isArray(val)) {
      if (!val.length) return '[]';
      return val.map((item) => {
        const s = toYaml(item, indent + 1);
        return typeof item === 'object' && item !== null ? `${pad}- ${s.trimStart()}` : `${pad}- ${s}`;
      }).join('\n');
    }
    const keys = Object.keys(val);
    if (!keys.length) return '{}';
    return keys.map((k) => {
      const v = val[k];
      return v && typeof v === 'object' ? `${pad}${k}:\n${toYaml(v, indent + 1)}` : `${pad}${k}: ${toYaml(v, indent)}`;
    }).join('\n');
  }

  function toXml(data) {
    const cleanTag = (t) => String(t).replace(/[^a-zA-Z0-9_\u0600-\u06FF-]/g, '_') || 'field';
    const build = (val, tag, d) => {
      const pad = '  '.repeat(d);
      const tg = cleanTag(tag);
      if (val == null) return `${pad}<${tg} />`;
      if (Array.isArray(val)) return val.map((x) => build(x, 'item', d)).join('\n');
      if (typeof val === 'object') {
        return `${pad}<${tg}>\n${Object.entries(val).map(([k, v]) => build(v, k, d + 1)).join('\n')}\n${pad}</${tg}>`;
      }
      return `${pad}<${tg}>${escapeHtml(val)}</${tg}>`;
    };
    return `<?xml version="1.0" encoding="UTF-8"?>\n<records>\n${build(data, 'item', 1)}\n</records>`;
  }

  function jsonToTypeScript(jsonText) {
    const parsed = JSON.parse(jsonText);
    const defs = [];
    const cap = (s) => (s.charAt(0).toUpperCase() + s.slice(1)).replace(/[^a-zA-Z0-9]/g, '') || 'Item';
    const infer = (val, name) => {
      if (val === null || val === undefined) return 'null';
      if (Array.isArray(val)) return val.length ? infer(val[0], name + 'Item') + '[]' : 'unknown[]';
      if (typeof val === 'object') {
        const iface = cap(name);
        const body = Object.entries(val).map(([k, v]) => {
          const safe = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
          return `  ${safe}: ${infer(v, k)};`;
        }).join('\n');
        const txt = `export interface ${iface} {\n${body}\n}`;
        if (!defs.includes(txt)) defs.push(txt);
        return iface;
      }
      return typeof val;
    };
    if (Array.isArray(parsed)) {
      defs.push(`export type RootData = ${parsed.length ? infer(parsed[0], 'RootItem') : 'unknown'}[];`);
    } else {
      infer(parsed, 'RootData');
    }
    return defs.join('\n\n');
  }

  function htmlToMd(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const walk = (n) => {
      if (n.nodeType === 3) return n.textContent || '';
      if (n.nodeType !== 1) return '';
      const tag = n.tagName.toLowerCase();
      if (tag === 'script' || tag === 'style') return '';
      const inner = Array.from(n.childNodes).map(walk).join('');
      if (tag === 'h1') return `\n# ${inner.trim()}\n\n`;
      if (tag === 'h2') return `\n## ${inner.trim()}\n\n`;
      if (tag === 'h3') return `\n### ${inner.trim()}\n\n`;
      if (tag === 'p') return `${inner.trim()}\n\n`;
      if (tag === 'br') return '\n';
      if (tag === 'strong' || tag === 'b') return `**${inner}**`;
      if (tag === 'em' || tag === 'i') return `*${inner}*`;
      if (tag === 'code') return n.parentElement?.tagName.toLowerCase() === 'pre' ? inner : `\`${inner}\``;
      if (tag === 'pre') return `\n\`\`\`\n${inner.trim()}\n\`\`\`\n\n`;
      if (tag === 'li') return `- ${inner.trim()}\n`;
      if (tag === 'ul' || tag === 'ol') return `\n${inner}\n`;
      if (tag === 'a') return `[${inner}](${n.getAttribute('href') || ''})`;
      return inner;
    };
    return walk(doc.body).replace(/\n{3,}/g, '\n\n').trim();
  }

  // Canvas image conversion in pure JS
  async function convertImageCanvas(file, opts) {
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error(state.lang === 'ar' ? 'تعذر تحميل الصورة.' : 'Failed to load image.'));
        el.src = url;
      });
      const swapped = opts.rotateDeg % 180 !== 0;
      const w = opts.width > 0 ? opts.width : img.naturalWidth;
      const h = opts.height > 0 ? opts.height : img.naturalHeight;
      const canvas = document.createElement('canvas');
      canvas.width = swapped ? h : w;
      canvas.height = swapped ? w : h;
      const ctx = canvas.getContext('2d');
      if (opts.format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      if (opts.grayscale) ctx.filter = 'grayscale(100%)';
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((opts.rotateDeg * Math.PI) / 180);
      ctx.scale(opts.flipH ? -1 : 1, 1);
      ctx.drawImage(img, -w / 2, -h / 2, w, h);

      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Image export failed'))), opts.format, opts.quality);
      });
      const ext = opts.format === 'image/png' ? 'png' : opts.format === 'image/jpeg' ? 'jpg' : 'webp';
      const base = file.name.replace(/\.[^.]+$/, '');
      return {
        blob,
        filename: `${base}.${ext}`,
        width: canvas.width,
        height: canvas.height,
        dataUrl: canvas.toDataURL(opts.format, opts.quality),
      };
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function getContextualPrompts() {
    if (state.followUps.length > 0 && state.outputFiles.length > 0) return state.followUps;
    const ar = state.lang === 'ar';
    if (state.inputFiles.length === 0) {
      return ar
        ? [
            'أنشئ جدول Excel لميزانية مشروع من 10 بنود مع إجماليات واضحة',
            'أنشئ مستند Word احترافي لخطة عمل مشروع تقني ناشئ',
            'أنشئ ملف JSON جاهز لقائمة منتجات متجر إلكتروني',
            'أنشئ صفحة HTML متكاملة لعرض تقرير شهري',
          ]
        : [
            'Create an Excel budget sheet with 10 items and totals',
            'Create a professional Word business plan for a startup',
            'Generate a JSON product catalog for an online store',
            'Build a styled HTML monthly summary report',
          ];
    }
    const cats = new Set(state.inputFiles.map((f) => f.category));
    const list = [];
    if (cats.has('spreadsheet') || cats.has('data')) {
      list.push(ar ? 'نظّف البيانات واحذف التكرار وحوّل الملف إلى JSON' : 'Clean data, remove duplicates & convert to JSON');
      list.push(ar ? 'أعد تنظيم الجدول في ملف Excel جديد مع ملخص' : 'Reorganize into a new Excel workbook with summary');
    }
    if (cats.has('pdf') || cats.has('document')) {
      list.push(ar ? 'استخرج المحتوى إلى Markdown مع الحفاظ على الجداول' : 'Extract full content to clean Markdown');
      list.push(ar ? 'لخّص أهم النقاط في مستند Word مرتّب' : 'Summarize key points into a Word document');
    }
    if (cats.has('image')) {
      list.push(ar ? 'استخرج كل النصوص الموجودة في الصورة (OCR)' : 'Extract all text from the image (OCR)');
      list.push(ar ? 'حوّل الجداول الظاهرة في الصورة إلى Excel' : 'Convert visible tables into Excel');
    }
    if (cats.has('code')) {
      list.push(ar ? 'راجع الكود وأصلح الأخطاء وأضف توثيقاً' : 'Review code, fix bugs & add docs');
    }
    if (list.length < 3) {
      list.push(ar ? 'ترجم المحتوى كاملاً إلى الإنجليزية' : 'Translate full content to Arabic');
      list.push(ar ? 'حوّل الملف إلى صفحة HTML للطباعة' : 'Convert file to printable HTML');
    }
    return list.slice(0, 4);
  }

  /* =========================================================
   * 4. DOM SHORTCUTS & RENDERING
   * ======================================================= */
  const $ = (id) => document.getElementById(id);

  function applyStaticI18n() {
    const t = tr();
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = state.lang === 'ar' ? 'صِيغَة — ذكاء اصطناعي للملفات' : 'Seegha — AI for Files';
    $('brandBtn').textContent = t.brand;
    $('langToggleBtn').textContent = t.langSwitch;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (typeof t[key] === 'string') el.textContent = t[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (typeof t[key] === 'string') el.setAttribute('placeholder', t[key]);
    });

    const optsHtml = TARGET_FORMATS.map((f) => `<option value="${f.value}" ${state.targetFormat === f.value ? 'selected' : ''}>${escapeHtml(f[state.lang])}</option>`).join('');
    $('landingFormatSelect').innerHTML = optsHtml;
    $('studioFormatSelect').innerHTML = optsHtml;
    $('chatFabLabel').textContent = state.chatOpen ? t.chatCloseBtn : t.chatOpenBtn;
  }

  function switchView(view) {
    state.view = view;
    document.querySelectorAll('.view-section').forEach((sec) => sec.classList.add('hidden'));
    $(`view-${view}`).classList.remove('hidden');

    document.querySelectorAll('.nav-link, .nav-mobile-link').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-view') === view);
    });

    if (view === 'tools') renderToolsView();
    if (view === 'history') renderHistoryView();
    if (view === 'formats') renderFormatsView();
  }

  function addHistoryRecord(summary, inputFiles, outputFiles, mode, instruction) {
    state.history.unshift({
      id: genId(),
      timestamp: Date.now(),
      instruction: instruction || summary,
      summary,
      mode,
      inputFiles: inputFiles.map((f) => ({ name: f.name, size: f.size })),
      outputFiles: outputFiles.map((o) => ({
        filename: o.filename,
        extension: o.extension || getExt(o.filename),
        mimeType: o.mimeType || 'application/octet-stream',
        specialFormat: o.specialFormat || 'text',
        sizeBytes: o.sizeBytes || 0,
        content: o.content && o.content.length < 150000 ? o.content : '',
      })),
    });
    state.history = state.history.slice(0, MAX_HISTORY);
    saveHistory();
  }

  function renderWorkspace() {
    const t = tr();
    const showStudio = state.inputFiles.length > 0 || state.outputFiles.length > 0 || state.turns.length > 0;
    $('workspaceLanding').classList.toggle('hidden', showStudio);
    $('workspaceStudio').classList.toggle('hidden', !showStudio);

    // Quick prompts
    const prompts = getContextualPrompts();
    $('landingQuickPrompts').innerHTML = prompts
      .map((p) => `<button type="button" class="chip-btn" data-prompt="${escapeHtml(p)}">${escapeHtml(p)}</button>`)
      .join('');
    $('landingQuickPrompts').querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        $('landingPromptInput').value = btn.getAttribute('data-prompt') || '';
        $('landingPromptInput').focus();
      });
    });

    $('studioQuickPrompts').innerHTML = prompts.slice(0, 3)
      .map((p) => `<button type="button" class="chip-btn" ${state.isProcessing ? 'disabled' : ''} data-prompt="${escapeHtml(p)}">${escapeHtml(p)}</button>`)
      .join('');
    $('studioQuickPrompts').querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => runAiProcess(btn.getAttribute('data-prompt') || ''));
    });

    // Errors
    const showErr = Boolean(state.errorMsg);
    $('landingError').classList.toggle('hidden', !showErr);
    $('studioError').classList.toggle('hidden', !showErr);
    $('landingError').textContent = state.errorMsg || '';
    $('studioError').textContent = state.errorMsg || '';

    // Run buttons state
    $('landingRunBtn').disabled = state.isProcessing;
    $('landingRunBtn').textContent = state.isProcessing ? t.executingBtn : t.executeBtn;
    $('studioRunBtn').disabled = state.isProcessing;
    $('studioRunBtn').textContent = state.isProcessing ? t.executingBtn : t.executeBtn;

    // Input files list
    $('attachedFilesCount').textContent = `${t.attachedFiles} (${state.inputFiles.length})`;
    if (state.inputFiles.length === 0) {
      $('inputFilesList').innerHTML = `<div style="padding:18px;text-align:center;font-size:12px;color:var(--ink-muted)">${escapeHtml(t.noFilesYet)}</div>`;
    } else {
      $('inputFilesList').innerHTML = state.inputFiles.map((f) => `
        <div class="file-row">
          <button type="button" class="file-row-btn" data-select-input="${f.id}">
            <p class="file-name">${escapeHtml(f.name)}</p>
            <p class="file-meta">${escapeHtml(f.category)} · ${formatBytes(f.size)}${f.metaNote ? ' · ' + escapeHtml(f.metaNote) : ''}</p>
          </button>
          <button type="button" class="icon-btn" data-remove-input="${f.id}" aria-label="Remove">✕</button>
        </div>`).join('');
      $('inputFilesList').querySelectorAll('[data-select-input]').forEach((b) => {
        b.addEventListener('click', () => {
          state.selectedInputId = b.getAttribute('data-select-input');
          state.previewTab = 'original';
          renderPreview();
        });
      });
      $('inputFilesList').querySelectorAll('[data-remove-input]').forEach((b) => {
        b.addEventListener('click', () => {
          const id = b.getAttribute('data-remove-input');
          state.inputFiles = state.inputFiles.filter((x) => x.id !== id);
          if (state.selectedInputId === id) state.selectedInputId = state.inputFiles[0]?.id || null;
          renderWorkspace();
        });
      });
    }

    // Session thread
    $('sessionThreadPanel').classList.toggle('hidden', state.turns.length === 0);
    $('sessionThreadList').innerHTML = state.turns.map((turn) => `
      <div class="thread-item ${turn.role}">
        <div class="thread-item-head">
          <strong>${turn.role === 'user' ? t.roleUser : t.roleAssistant}</strong>
          ${turn.outputCount ? `<span>${turn.outputCount}</span>` : ''}
        </div>
        <div style="white-space:pre-wrap">${escapeHtml(turn.text)}</div>
      </div>`).join('');

    renderPreview();
  }

  function renderPreview() {
    const t = tr();
    const out = state.outputFiles.find((f) => f.id === state.selectedOutputId) || state.outputFiles[0] || null;
    const inp = state.inputFiles.find((f) => f.id === state.selectedInputId) || state.inputFiles[0] || null;

    document.querySelectorAll('#previewTabs .seg-tab').forEach((btn) => {
      const tab = btn.getAttribute('data-tab');
      btn.classList.toggle('active', tab === state.previewTab);
      if (tab === 'diff') btn.disabled = !out || !inp?.textPreview;
      if (tab === 'original') btn.disabled = !inp;
    });

    const showActions = Boolean(out) && state.previewTab !== 'original';
    $('outputActions').classList.toggle('hidden', !showActions);
    if (out) {
      $('downloadOutputBtn').textContent = out.specialFormat === 'pdf_html' ? t.printPdf : `${t.download} .${out.extension}`;
      $('downloadAllZipBtn').classList.toggle('hidden', state.outputFiles.length <= 1);
      $('downloadAllZipBtn').textContent = t.downloadAll(state.outputFiles.length);
    }

    // Multi-file selector bar
    const multi = state.previewTab === 'original' ? state.inputFiles : state.outputFiles;
    if (multi.length > 1) {
      $('multiFileBar').classList.remove('hidden');
      $('multiFileBar').innerHTML = multi.map((f) => {
        const name = f.filename || f.name;
        const active = f.id === (state.previewTab === 'original' ? inp?.id : out?.id);
        return `<button type="button" class="seg-tab ${active ? 'active' : ''}" data-pick="${f.id}" dir="ltr">${escapeHtml(name)}</button>`;
      }).join('');
      $('multiFileBar').querySelectorAll('button').forEach((b) => {
        b.addEventListener('click', () => {
          const id = b.getAttribute('data-pick');
          if (state.previewTab === 'original') state.selectedInputId = id;
          else state.selectedOutputId = id;
          renderPreview();
        });
      });
    } else {
      $('multiFileBar').classList.add('hidden');
    }

    // Metadata bar
    if (out && state.previewTab !== 'original' && !state.isProcessing) {
      const size = out.sizeBytes || new TextEncoder().encode(out.content).length;
      $('outputMetaBar').classList.remove('hidden');
      $('outputMetaBar').innerHTML = `<span dir="ltr" style="font-family:var(--font-mono);color:var(--ink);font-weight:500">${escapeHtml(out.filename)}</span> · <span>${escapeHtml(out.extension.toUpperCase())}</span> · <span style="font-family:var(--font-mono)">${formatBytes(size)}</span>${out.description ? ' · ' + escapeHtml(out.description) : ''}`;
    } else {
      $('outputMetaBar').classList.add('hidden');
    }

    const body = $('previewBody');
    if (state.isProcessing) {
      body.innerHTML = `<div style="padding:24px 0"><div class="spinner-bar" style="width:45%"></div><div class="spinner-bar" style="width:100%"></div><div class="spinner-bar" style="width:82%"></div><div class="spinner-bar" style="height:180px;margin-top:18px"></div><p style="text-align:center;font-size:13px;color:var(--ink-muted)">${escapeHtml(t.processingMsg)}</p></div>`;
      return;
    }

    if (state.previewTab === 'original') {
      if (!inp) { body.innerHTML = `<div class="empty-state">${escapeHtml(t.emptyOriginal)}</div>`; return; }
      body.innerHTML = renderOriginalHtml(inp);
      return;
    }

    if (!out) {
      body.innerHTML = inp ? renderOriginalHtml(inp) : `<div class="empty-state">${escapeHtml(t.emptyPreview)}</div>`;
      return;
    }

    if (state.previewTab === 'raw') {
      body.innerHTML = `<div class="stack-xs"><span class="muted-label">${escapeHtml(t.manualEditHint)}</span><textarea id="rawOutputEditor" class="raw-editor" spellcheck="false"></textarea></div>`;
      const ed = $('rawOutputEditor');
      ed.value = out.content;
      ed.addEventListener('input', () => {
        out.content = ed.value;
        out.sizeBytes = new TextEncoder().encode(ed.value).length;
      });
      return;
    }

    if (state.previewTab === 'diff') {
      if (!inp?.textPreview) { body.innerHTML = `<div class="empty-state">${escapeHtml(t.diffUnavailable)}</div>`; return; }
      const diff = computeLineDiff(inp.textPreview, out.content);
      body.innerHTML = `<div class="diff-box">${diff.map((d) => `<div class="diff-line ${d.type === 'add' ? 'diff-add' : d.type === 'del' ? 'diff-del' : ''}">${d.type === 'add' ? '+ ' : d.type === 'del' ? '- ' : '  '}${escapeHtml(d.line)}</div>`).join('')}</div>`;
      return;
    }

    // Rich preview
    const table = ['csv', 'tsv', 'xlsx', 'json'].includes(out.extension) || out.specialFormat === 'xlsx' || out.specialFormat === 'csv'
      ? parseTableFromOutput(out.content, out.extension)
      : null;

    if (table) {
      const q = state.tableQuery.trim().toLowerCase();
      const rows = q ? table.rows.filter((r) => r.some((c) => c.toLowerCase().includes(q))) : table.rows;
      body.innerHTML = `
        <div class="stack-sm">
          <div class="flex-between">
            <input type="text" id="previewTableSearch" class="input-text" style="max-width:260px;padding:6px 10px;font-size:12px" placeholder="${escapeHtml(t.searchTable)}" value="${escapeHtml(state.tableQuery)}" />
            <span class="muted-label">${rows.length} · ${table.headers.length}</span>
          </div>
          <div class="table-card">
            <table class="data-table">
              <thead><tr><th>#</th>${table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
              <tbody>${rows.slice(0, 150).map((r, idx) => `<tr><td>${idx + 1}</td>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
        </div>`;
      $('previewTableSearch').addEventListener('input', (e) => {
        state.tableQuery = e.target.value;
        renderPreview();
      });
      return;
    }

    if (['md', 'markdown', 'docx', 'pdf'].includes(out.extension) || out.specialFormat === 'docx' || out.specialFormat === 'pdf_html') {
      body.innerHTML = `<div class="prose-preview">${renderMarkdownSafe(out.content)}</div>`;
      return;
    }

    body.innerHTML = `<pre class="code-block">${escapeHtml(out.content)}</pre>`;
  }

  function renderOriginalHtml(file) {
    if (file.category === 'image' && file.dataUrl) {
      return `<div class="preview-center"><img src="${file.dataUrl}" alt="${escapeHtml(file.name)}" class="preview-img" /><span class="file-meta">${escapeHtml(file.name)} · ${formatBytes(file.size)}</span></div>`;
    }
    if (file.category === 'audio' && file.dataUrl) {
      return `<div class="preview-center"><p class="file-name">${escapeHtml(file.name)}</p><audio controls src="${file.dataUrl}" style="width:100%;max-width:420px"></audio></div>`;
    }
    if (file.category === 'pdf' && file.dataUrl) {
      return `<iframe src="${file.dataUrl}" title="${escapeHtml(file.name)}" style="width:100%;height:520px;border:1px solid var(--border);border-radius:8px;"></iframe>`;
    }
    if (file.textPreview) {
      const dir = /[\u0600-\u06FF]/.test(file.textPreview.slice(0, 500)) ? 'rtl' : 'ltr';
      return `<pre class="code-block" style="background:var(--surface-soft);color:var(--ink);border:1px solid var(--border);direction:${dir};text-align:${dir === 'rtl' ? 'right' : 'left'}">${escapeHtml(file.textPreview)}</pre>`;
    }
    return `<div class="empty-state">${escapeHtml(file.name)} · ${formatBytes(file.size)}</div>`;
  }

  async function downloadOutput(out) {
    if (out.specialFormat === 'docx') {
      const res = await fetch('/api/export/docx', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content: out.content, filename: out.filename }) });
      if (!res.ok) throw new Error(await safeReadError(res, 'DOCX export failed'));
      triggerDownload(await res.blob(), out.filename.endsWith('.docx') ? out.filename : out.filename + '.docx');
      return;
    }
    if (out.specialFormat === 'xlsx') {
      const res = await fetch('/api/export/xlsx', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content: out.content, filename: out.filename }) });
      if (!res.ok) throw new Error(await safeReadError(res, 'XLSX export failed'));
      triggerDownload(await res.blob(), out.filename.endsWith('.xlsx') ? out.filename : out.filename + '.xlsx');
      return;
    }
    if (out.specialFormat === 'pdf_html') {
      openPrintablePdf(out.content, out.filename);
      return;
    }
    const isCsv = out.extension === 'csv' || out.specialFormat === 'csv';
    triggerDownload(new Blob([isCsv ? '\uFEFF' + out.content : out.content], { type: out.mimeType || 'text/plain;charset=utf-8' }), out.filename);
  }

  async function runAiProcess(overridePrompt) {
    const inpEl = state.inputFiles.length > 0 || state.turns.length > 0 || state.outputFiles.length > 0 ? $('studioPromptInput') : $('landingPromptInput');
    const prompt = String(overridePrompt ?? inpEl.value).trim();
    if (!prompt || state.isProcessing) return;

    state.isProcessing = true;
    state.errorMsg = null;
    state.turns.push({ id: genId(), role: 'user', text: prompt });
    if (!overridePrompt) inpEl.value = '';
    renderWorkspace();

    try {
      const res = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang: state.lang,
          instruction: prompt,
          targetFormat: state.targetFormat,
          files: state.inputFiles.map((f) => ({ name: f.name, extension: f.extension, mimeType: f.mimeType, size: f.size, base64: f.base64 })),
          history: state.turns.slice(-8).map((x) => ({ role: x.role, text: x.text })),
          previousOutputs: state.outputFiles.slice(0, 3).map((o) => ({ filename: o.filename, extension: o.extension, content: o.content })),
        }),
      });
      const data = await safeReadJson(res);
      if (!res.ok) throw new Error(data.error || 'Request failed');

      const outs = (data.outputFiles || []).map((f) => ({
        id: genId(),
        filename: f.filename,
        extension: f.extension,
        mimeType: f.mimeType,
        content: f.content,
        description: f.description,
        specialFormat: f.specialFormat,
        sizeBytes: new TextEncoder().encode(f.content).length,
      }));
      state.turns.push({ id: genId(), role: 'assistant', text: data.assistantMessage || data.summary, outputCount: outs.length });
      if (outs.length > 0) {
        state.outputFiles = outs;
        state.selectedOutputId = outs[0].id;
        state.previewTab = 'preview';
        state.followUps = data.suggestedFollowUps || [];
        addHistoryRecord(data.summary || prompt, state.inputFiles, outs, 'ai', prompt);
      }
    } catch (err) {
      state.errorMsg = err.message || 'Server error';
    } finally {
      state.isProcessing = false;
      renderWorkspace();
    }
  }

  /* =========================================================
   * 5. DIRECT TOOLS VIEW (ALL 14 REAL WORKING TOOLS)
   * ======================================================= */
  function renderToolsView() {
    const t = tr();
    const ar = state.lang === 'ar';
    const cats = [
      { id: 'images', label: t.catImages },
      { id: 'pdf', label: t.catPdf },
      { id: 'data', label: t.catData },
      { id: 'text', label: t.catText },
    ];

    $('toolsDirectory').innerHTML = cats.map((c) => `
      <div>
        <p class="tool-cat-label">${escapeHtml(c.label)}</p>
        ${TOOLS.filter((x) => x.cat === c.id).map((tool) => `
          <button type="button" class="tool-nav-btn ${state.activeTool === tool.id ? 'active' : ''}" data-tool="${tool.id}">
            ${escapeHtml(ar ? tool.ar : tool.en)}
          </button>`).join('')}
      </div>`).join('');

    $('toolsDirectory').querySelectorAll('[data-tool]').forEach((b) => {
      b.addEventListener('click', () => {
        state.activeTool = b.getAttribute('data-tool');
        state.toolFiles = [];
        state.toolError = null;
        state.toolStatus = null;
        state.toolPreviewHtml = '';
        state.toolLastTextOutput = null;
        renderToolsView();
      });
    });

    const cur = TOOLS.find((x) => x.id === state.activeTool) || TOOLS[0];
    const ts = state.toolState;
    const hidePicker = state.activeTool === 'diff' || (state.activeTool === 'base64' && ts.b64Mode === 'decode');
    const multi = state.activeTool === 'img2pdf' || (state.activeTool === 'pdf' && ts.pdfMode === 'merge') || (state.activeTool === 'zip' && ts.zipMode === 'pack');

    let controlsHtml = `
      <div style="border-bottom:1px solid var(--border-soft);padding-bottom:10px">
        <h2 style="margin:0;font-size:16px">${escapeHtml(ar ? cur.ar : cur.en)}</h2>
        <p style="margin:4px 0 0;font-size:12px;color:var(--ink-muted)">${escapeHtml(ar ? cur.descAr : cur.descEn)}</p>
      </div>`;

    if (!hidePicker) {
      controlsHtml += `
        <input type="file" id="toolFilePicker" ${multi ? 'multiple' : ''} hidden />
        <button type="button" id="toolFileBtn" class="tool-dropzone">
          <span>↑</span>
          <span>${state.toolFiles.length ? t.changeFiles : t.chooseFiles}</span>
        </button>`;
      if (state.toolFiles.length) {
        controlsHtml += `<div class="panel">${state.toolFiles.slice(0, 5).map((f) => `<div class="file-row"><span class="file-name">${escapeHtml(f.name)}</span><span class="file-meta">${formatBytes(f.size)}</span></div>`).join('')}</div>`;
      }
    }

    // Specific tool controls
    switch (state.activeTool) {
      case 'image':
        controlsHtml += `
          <div class="grid-3">
            ${['image/webp', 'image/png', 'image/jpeg'].map((f) => `<button type="button" class="toggle-btn ${ts.imgFormat === f ? 'active' : ''}" data-imgfmt="${f}">${f.replace('image/', '').toUpperCase().replace('JPEG', 'JPG')}</button>`).join('')}
          </div>
          ${ts.imgFormat !== 'image/png' ? `<div class="stack-xs"><div class="flex-between"><span class="muted-label">${ar ? 'الجودة' : 'Quality'}</span><span class="muted-label">${Math.round(ts.imgQuality * 100)}%</span></div><input type="range" id="tImgQ" min="0.2" max="1" step="0.05" value="${ts.imgQuality}" /></div>` : ''}
          <div class="grid-2">
            <input type="number" id="tImgW" class="input-text input-mono" placeholder="${ar ? 'العرض px' : 'Width px'}" value="${escapeHtml(ts.imgWidth)}" />
            <input type="number" id="tImgH" class="input-text input-mono" placeholder="${ar ? 'الارتفاع px' : 'Height px'}" value="${escapeHtml(ts.imgHeight)}" />
          </div>
          <div class="grid-3">
            <button type="button" id="tImgRot" class="toggle-btn">↻ ${ts.imgRotate}°</button>
            <button type="button" id="tImgFlip" class="toggle-btn ${ts.imgFlipH ? 'active' : ''}">${ar ? 'قلب أفقي' : 'Flip H'}</button>
            <button type="button" id="tImgGray" class="toggle-btn ${ts.imgGrayscale ? 'active' : ''}">${ar ? 'أبيض/أسود' : 'Grayscale'}</button>
          </div>
          <button type="button" id="toolRunBtn" class="btn-primary btn-full" ${state.toolFiles.length === 0 || state.toolBusy ? 'disabled' : ''}>${ar ? 'تحويل الصورة' : 'Convert Image'}</button>`;
        break;
      case 'img2pdf':
        controlsHtml += `<button type="button" id="toolRunBtn" class="btn-primary btn-full" ${state.toolFiles.length === 0 || state.toolBusy ? 'disabled' : ''}>${ar ? 'تجميع الصور وتحميل PDF' : 'Create & Download PDF'}</button>`;
        break;
      case 'svg2img':
        controlsHtml += `
          <div class="grid-3">${['image/png', 'image/webp', 'image/jpeg'].map((f) => `<button type="button" class="toggle-btn ${ts.svgFormat === f ? 'active' : ''}" data-svgfmt="${f}">${f.replace('image/', '').toUpperCase().replace('JPEG', 'JPG')}</button>`).join('')}</div>
          <div class="stack-xs"><div class="flex-between"><span class="muted-label">${ar ? 'الدقة' : 'Scale'}</span><span class="muted-label">${ts.svgScale}x</span></div><input type="range" id="tSvgScale" min="1" max="4" step="0.5" value="${ts.svgScale}" /></div>
          <button type="button" id="toolRunBtn" class="btn-primary btn-full" ${state.toolFiles.length === 0 || state.toolBusy ? 'disabled' : ''}>${ar ? 'تحويل SVG' : 'Rasterize SVG'}</button>`;
        break;
      case 'icons':
        controlsHtml += `<button type="button" id="toolRunBtn" class="btn-primary btn-full" ${state.toolFiles.length === 0 || state.toolBusy ? 'disabled' : ''}>${ar ? 'إنشاء حزمة الأيقونات ZIP' : 'Generate Icon Pack ZIP'}</button>`;
        break;
      case 'pdf':
        controlsHtml += `
          <div class="grid-2">
            <button type="button" class="toggle-btn ${ts.pdfMode === 'merge' ? 'active' : ''}" data-pdfmode="merge">${ar ? 'دمج PDF' : 'Merge PDFs'}</button>
            <button type="button" class="toggle-btn ${ts.pdfMode === 'split' ? 'active' : ''}" data-pdfmode="split">${ar ? 'استخراج وتدوير' : 'Extract & Rotate'}</button>
          </div>
          ${ts.pdfMode === 'split' ? `<div class="grid-2"><input type="text" id="tPdfRange" class="input-text input-mono" placeholder="1-3, 5" value="${escapeHtml(ts.pageRange)}" /><select id="tPdfRot" class="select-input"><option value="0" ${ts.pdfRotate === 0 ? 'selected' : ''}>0°</option><option value="90" ${ts.pdfRotate === 90 ? 'selected' : ''}>90°</option><option value="180" ${ts.pdfRotate === 180 ? 'selected' : ''}>180°</option><option value="270" ${ts.pdfRotate === 270 ? 'selected' : ''}>270°</option></select></div>` : ''}
          <button type="button" id="toolRunBtn" class="btn-primary btn-full" ${state.toolFiles.length === 0 || state.toolBusy ? 'disabled' : ''}>${ar ? 'تنفيذ وتحميل PDF' : 'Run & Download PDF'}</button>`;
        break;
      case 'text2pdf':
        controlsHtml += `
          <input type="text" id="tPdfTitle" class="input-text" placeholder="${ar ? 'عنوان المستند' : 'Document title'}" value="${escapeHtml(ts.pdfTitle)}" />
          <textarea id="tPdfText" rows="7" class="textarea textarea-muted" placeholder="${ar ? 'اكتب أو الصق النص أو Markdown...' : 'Paste text or Markdown...'}">${escapeHtml(ts.pdfText)}</textarea>
          <button type="button" id="toolRunBtn" class="btn-primary btn-full">${ar ? 'طباعة / حفظ كـ PDF' : 'Print / Save as PDF'}</button>`;
        break;
      case 'pdfnum':
        controlsHtml += `
          <div class="grid-2">
            <select id="tNumPos" class="select-input">
              <option value="bottom-center" ${ts.pdfNumPos === 'bottom-center' ? 'selected' : ''}>${ar ? 'أسفل الوسط' : 'Bottom center'}</option>
              <option value="bottom-right" ${ts.pdfNumPos === 'bottom-right' ? 'selected' : ''}>${ar ? 'أسفل اليمين' : 'Bottom right'}</option>
              <option value="top-center" ${ts.pdfNumPos === 'top-center' ? 'selected' : ''}>${ar ? 'أعلى الوسط' : 'Top center'}</option>
            </select>
            <select id="tNumStyle" class="select-input">
              <option value="ofTotal" ${ts.pdfNumStyle === 'ofTotal' ? 'selected' : ''}>1 / N</option>
              <option value="simple" ${ts.pdfNumStyle === 'simple' ? 'selected' : ''}>1, 2, 3</option>
            </select>
          </div>
          <button type="button" id="toolRunBtn" class="btn-primary btn-full" ${state.toolFiles.length === 0 || state.toolBusy ? 'disabled' : ''}>${ar ? 'إضافة الأرقام وتحميل PDF' : 'Stamp Numbers & Download'}</button>`;
        break;
      case 'data':
        controlsHtml += `
          <div class="grid-3">${['xlsx', 'csv', 'tsv', 'json', 'yaml', 'xml'].map((f) => `<button type="button" class="toggle-btn ${ts.dataTarget === f ? 'active' : ''}" data-datafmt="${f}">${f.toUpperCase()}</button>`).join('')}</div>
          <button type="button" id="toolRunBtn" class="btn-primary btn-full" ${state.toolFiles.length === 0 || state.toolBusy ? 'disabled' : ''}>${ar ? `تحويل إلى .${ts.dataTarget}` : `Convert to .${ts.dataTarget}`}</button>`;
        break;
      case 'json':
        controlsHtml += `
          <textarea id="tJsonIn" rows="8" class="textarea input-mono" placeholder='{"name": "Seegha"}'>${escapeHtml(ts.jsonInput)}</textarea>
          <div class="grid-2">
            <button type="button" class="btn-primary btn-sm" data-jsonop="format">${ar ? 'تنسيق JSON' : 'Format JSON'}</button>
            <button type="button" class="btn-outline btn-sm" data-jsonop="minify">${ar ? 'ضغط Minify' : 'Minify'}</button>
            <button type="button" class="btn-outline btn-sm" data-jsonop="sort">${ar ? 'ترتيب المفاتيح' : 'Sort Keys'}</button>
            <button type="button" class="btn-outline btn-sm" data-jsonop="ts">JSON → TypeScript</button>
          </div>`;
        break;
      case 'diff':
        controlsHtml += `
          <div class="grid-2">
            <textarea id="tDiffA" rows="7" class="textarea input-mono" placeholder="Original (A)">${escapeHtml(ts.diffA)}</textarea>
            <textarea id="tDiffB" rows="7" class="textarea input-mono" placeholder="Modified (B)">${escapeHtml(ts.diffB)}</textarea>
          </div>
          <button type="button" id="toolRunBtn" class="btn-primary btn-full">${ar ? 'مقارنة الفروقات' : 'Compare Differences'}</button>`;
        break;
      case 'zip':
        controlsHtml += `
          <div class="grid-2">
            <button type="button" class="toggle-btn ${ts.zipMode === 'pack' ? 'active' : ''}" data-zipmode="pack">${ar ? 'ضغط إلى ZIP' : 'Pack ZIP'}</button>
            <button type="button" class="toggle-btn ${ts.zipMode === 'unpack' ? 'active' : ''}" data-zipmode="unpack">${ar ? 'فك ضغط ZIP' : 'Unpack ZIP'}</button>
          </div>
          ${ts.zipMode === 'pack' ? `<input type="text" id="tZipName" class="input-text input-mono" value="${escapeHtml(ts.zipName)}" />` : ''}
          <button type="button" id="toolRunBtn" class="btn-primary btn-full" ${state.toolFiles.length === 0 || state.toolBusy ? 'disabled' : ''}>${ts.zipMode === 'pack' ? (ar ? 'ضغط وتحميل ZIP' : 'Pack & Download') : (ar ? 'فك وعرض المحتوى' : 'Unpack Archive')}</button>`;
        break;
      case 'base64':
        controlsHtml += `
          <div class="grid-2">
            <button type="button" class="toggle-btn ${ts.b64Mode === 'encode' ? 'active' : ''}" data-b64mode="encode">${ar ? 'ملف → Base64' : 'File → Base64'}</button>
            <button type="button" class="toggle-btn ${ts.b64Mode === 'decode' ? 'active' : ''}" data-b64mode="decode">${ar ? 'Base64 → ملف' : 'Base64 → File'}</button>
          </div>
          ${ts.b64Mode === 'encode'
            ? `<label style="font-size:12px;display:flex;align-items:center;gap:6px"><input type="checkbox" id="tB64Pre" ${ts.b64Prefix ? 'checked' : ''} /> ${ar ? 'تضمين ترويسة Data URL' : 'Include Data URL prefix'}</label>`
            : `<input type="text" id="tB64Name" class="input-text input-mono" value="${escapeHtml(ts.b64OutName)}" /><textarea id="tB64In" rows="6" class="textarea input-mono" placeholder="data:image/png;base64,...">${escapeHtml(ts.b64Input)}</textarea>`}
          <button type="button" id="toolRunBtn" class="btn-primary btn-full">${ts.b64Mode === 'encode' ? (ar ? 'تحويل إلى Base64' : 'Encode') : (ar ? 'فك وتحميل الملف' : 'Decode & Download')}</button>`;
        break;
      case 'mdhtml':
        controlsHtml += `
          <div class="grid-2">
            <button type="button" class="toggle-btn ${ts.mdMode === 'md2html' ? 'active' : ''}" data-mdmode="md2html">Markdown → HTML</button>
            <button type="button" class="toggle-btn ${ts.mdMode === 'html2md' ? 'active' : ''}" data-mdmode="html2md">HTML → Markdown</button>
          </div>
          <textarea id="tMdIn" rows="7" class="textarea input-mono" placeholder="# Title">${escapeHtml(ts.mdInput)}</textarea>
          <button type="button" id="toolRunBtn" class="btn-primary btn-full">${ar ? 'تنفيذ التحويل' : 'Convert'}</button>`;
        break;
      case 'textops':
        controlsHtml += `
          <textarea id="tTextIn" rows="6" class="textarea textarea-muted" placeholder="${ar ? 'الصق النص أو ملف SRT/VTT...' : 'Paste text or SRT/VTT...'}">${escapeHtml(ts.textOpsInput)}</textarea>
          <div class="grid-3">
            ${[['dedupe', ar ? 'حذف التكرار' : 'Dedupe'], ['sort-asc', ar ? 'فرز تصاعدي' : 'Sort A-Z'], ['sort-desc', ar ? 'فرز تنازلي' : 'Sort Z-A'], ['trim', ar ? 'إزالة مسافات' : 'Trim'], ['remove-empty', ar ? 'حذف الفارغ' : 'Drop empty'], ['number-lines', ar ? 'ترقيم' : 'Number'], ['upper', 'UPPER'], ['lower', 'lower'], ['srt-to-vtt', 'SRT → VTT'], ['vtt-to-srt', 'VTT → SRT']].map(([op, lb]) => `<button type="button" class="toggle-btn" data-textop="${op}">${lb}</button>`).join('')}
          </div>
          <div style="display:flex;gap:8px">
            <input type="text" id="tFind" class="input-text" style="flex:1" placeholder="${ar ? 'بحث...' : 'Find...'}" value="${escapeHtml(ts.findText)}" />
            <input type="text" id="tRep" class="input-text" style="flex:1" placeholder="${ar ? 'استبدال...' : 'Replace...'}" value="${escapeHtml(ts.replaceText)}" />
            <button type="button" id="tRepBtn" class="btn-dark">${ar ? 'استبدال' : 'Replace'}</button>
          </div>`;
        break;
    }

    if (state.toolFiles.length > 0) {
      controlsHtml += `<button type="button" id="sendToolsToAiBtn" class="btn-outline btn-full btn-sm">${escapeHtml(t.sendToAi)}</button>`;
    }
    if (state.toolError) controlsHtml += `<div class="alert-error">${escapeHtml(state.toolError)}</div>`;
    if (state.toolStatus && !state.toolError) controlsHtml += `<div class="alert-success">${escapeHtml(state.toolStatus)}</div>`;

    $('toolControlsPanel').innerHTML = controlsHtml;
    $('toolOutputPanel').innerHTML = state.toolPreviewHtml || `<div class="empty-state"><strong>${escapeHtml(t.toolPreviewEmptyTitle)}</strong><br/><span>${escapeHtml(t.toolPreviewEmptySub)}</span></div>`;

    bindToolControlEvents();
  }

  function bindToolControlEvents() {
    const ts = state.toolState;
    const ar = state.lang === 'ar';

    $('toolFileBtn')?.addEventListener('click', () => $('toolFilePicker')?.click());
    $('toolFilePicker')?.addEventListener('change', async (e) => {
      state.toolFiles = Array.from(e.target.files || []);
      if (state.toolFiles[0] && ['json', 'mdhtml', 'textops', 'text2pdf'].includes(state.activeTool)) {
        try {
          const txt = await state.toolFiles[0].text();
          if (state.activeTool === 'json') ts.jsonInput = txt;
          if (state.activeTool === 'mdhtml') ts.mdInput = txt;
          if (state.activeTool === 'textops') ts.textOpsInput = txt;
          if (state.activeTool === 'text2pdf') { ts.pdfText = txt; ts.pdfTitle = state.toolFiles[0].name.replace(/\.[^.]+$/, ''); }
        } catch (_) {}
      }
      renderToolsView();
    });

    $('sendToolsToAiBtn')?.addEventListener('click', async () => {
      const objs = await Promise.all(state.toolFiles.slice(0, MAX_FILES).map(fileToWorkspaceObj));
      state.inputFiles = objs;
      state.selectedInputId = objs[0]?.id || null;
      state.outputFiles = [];
      state.previewTab = 'original';
      switchView('workspace');
      renderWorkspace();
    });

    // Option bindings
    document.querySelectorAll('[data-imgfmt]').forEach((b) => b.addEventListener('click', () => { ts.imgFormat = b.getAttribute('data-imgfmt'); renderToolsView(); }));
    $('tImgQ')?.addEventListener('input', (e) => { ts.imgQuality = Number(e.target.value); });
    $('tImgW')?.addEventListener('input', (e) => { ts.imgWidth = e.target.value; });
    $('tImgH')?.addEventListener('input', (e) => { ts.imgHeight = e.target.value; });
    $('tImgRot')?.addEventListener('click', () => { ts.imgRotate = (ts.imgRotate + 90) % 360; renderToolsView(); });
    $('tImgFlip')?.addEventListener('click', () => { ts.imgFlipH = !ts.imgFlipH; renderToolsView(); });
    $('tImgGray')?.addEventListener('click', () => { ts.imgGrayscale = !ts.imgGrayscale; renderToolsView(); });

    document.querySelectorAll('[data-svgfmt]').forEach((b) => b.addEventListener('click', () => { ts.svgFormat = b.getAttribute('data-svgfmt'); renderToolsView(); }));
    $('tSvgScale')?.addEventListener('input', (e) => { ts.svgScale = Number(e.target.value); });

    document.querySelectorAll('[data-pdfmode]').forEach((b) => b.addEventListener('click', () => { ts.pdfMode = b.getAttribute('data-pdfmode'); state.toolFiles = []; renderToolsView(); }));
    $('tPdfRange')?.addEventListener('input', (e) => { ts.pageRange = e.target.value; });
    $('tPdfRot')?.addEventListener('change', (e) => { ts.pdfRotate = Number(e.target.value); });
    $('tPdfTitle')?.addEventListener('input', (e) => { ts.pdfTitle = e.target.value; });
    $('tPdfText')?.addEventListener('input', (e) => { ts.pdfText = e.target.value; });
    $('tNumPos')?.addEventListener('change', (e) => { ts.pdfNumPos = e.target.value; });
    $('tNumStyle')?.addEventListener('change', (e) => { ts.pdfNumStyle = e.target.value; });

    document.querySelectorAll('[data-datafmt]').forEach((b) => b.addEventListener('click', () => { ts.dataTarget = b.getAttribute('data-datafmt'); renderToolsView(); }));
    $('tJsonIn')?.addEventListener('input', (e) => { ts.jsonInput = e.target.value; });
    document.querySelectorAll('[data-jsonop]').forEach((b) => b.addEventListener('click', () => executeJsonOp(b.getAttribute('data-jsonop'))));

    $('tDiffA')?.addEventListener('input', (e) => { ts.diffA = e.target.value; });
    $('tDiffB')?.addEventListener('input', (e) => { ts.diffB = e.target.value; });

    document.querySelectorAll('[data-zipmode]').forEach((b) => b.addEventListener('click', () => { ts.zipMode = b.getAttribute('data-zipmode'); state.toolFiles = []; renderToolsView(); }));
    $('tZipName')?.addEventListener('input', (e) => { ts.zipName = e.target.value; });

    document.querySelectorAll('[data-b64mode]').forEach((b) => b.addEventListener('click', () => { ts.b64Mode = b.getAttribute('data-b64mode'); renderToolsView(); }));
    $('tB64Pre')?.addEventListener('change', (e) => { ts.b64Prefix = e.target.checked; });
    $('tB64Name')?.addEventListener('input', (e) => { ts.b64OutName = e.target.value; });
    $('tB64In')?.addEventListener('input', (e) => { ts.b64Input = e.target.value; });

    document.querySelectorAll('[data-mdmode]').forEach((b) => b.addEventListener('click', () => { ts.mdMode = b.getAttribute('data-mdmode'); renderToolsView(); }));
    $('tMdIn')?.addEventListener('input', (e) => { ts.mdInput = e.target.value; });

    $('tTextIn')?.addEventListener('input', (e) => { ts.textOpsInput = e.target.value; });
    $('tFind')?.addEventListener('input', (e) => { ts.findText = e.target.value; });
    $('tRep')?.addEventListener('input', (e) => { ts.replaceText = e.target.value; });
    document.querySelectorAll('[data-textop]').forEach((b) => b.addEventListener('click', () => executeTextOp(b.getAttribute('data-textop'))));
    $('tRepBtn')?.addEventListener('click', () => {
      if (!ts.findText) return;
      ts.textOpsInput = ts.textOpsInput.split(ts.findText).join(ts.replaceText);
      showTextToolOutput(ts.textOpsInput, 'replaced.txt', 'text/plain;charset=utf-8');
      state.toolStatus = ar ? 'تم الاستبدال.' : 'Replaced.';
      renderToolsView();
    });

    $('toolRunBtn')?.addEventListener('click', () => executeActiveTool());
  }

  function showTextToolOutput(content, filename, mime) {
    state.toolLastTextOutput = { content, filename, mime };
    state.toolPreviewHtml = `
      <div class="stack-sm">
        <div class="flex-between">
          <span class="file-name">${escapeHtml(filename)}</span>
          <div style="display:flex;gap:8px">
            <button type="button" id="toolCopyBtn" class="btn-outline btn-sm">${escapeHtml(tr().copy)}</button>
            <button type="button" id="toolDlTextBtn" class="btn-primary btn-sm">${escapeHtml(tr().download)}</button>
          </div>
        </div>
        <pre class="code-block">${escapeHtml(content)}</pre>
      </div>`;
    setTimeout(() => {
      $('toolCopyBtn')?.addEventListener('click', () => navigator.clipboard.writeText(content));
      $('toolDlTextBtn')?.addEventListener('click', () => triggerDownload(new Blob([content], { type: mime }), filename));
    }, 0);
  }

  function executeJsonOp(mode) {
    const ts = state.toolState;
    state.toolError = null;
    try {
      if (mode === 'ts') {
        const code = jsonToTypeScript(ts.jsonInput);
        showTextToolOutput(code, 'types.ts', 'text/typescript;charset=utf-8');
        state.toolStatus = state.lang === 'ar' ? 'تم توليد واجهات TypeScript.' : 'Generated TypeScript types.';
      } else {
        const parsed = JSON.parse(ts.jsonInput);
        const sort = (v) => Array.isArray(v) ? v.map(sort) : v && typeof v === 'object' ? Object.keys(v).sort().reduce((a, k) => ((a[k] = sort(v[k])), a), {}) : v;
        const out = mode === 'minify' ? JSON.stringify(parsed) : mode === 'sort' ? JSON.stringify(sort(parsed), null, 2) : JSON.stringify(parsed, null, 2);
        ts.jsonInput = out;
        showTextToolOutput(out, 'formatted.json', 'application/json;charset=utf-8');
        state.toolStatus = state.lang === 'ar' ? 'ملف JSON صالح.' : 'Valid JSON.';
      }
    } catch (e) {
      state.toolError = e.message;
    }
    renderToolsView();
  }

  function executeTextOp(op) {
    const ts = state.toolState;
    const lines = ts.textOpsInput.replace(/\r\n/g, '\n').split('\n');
    let out = ts.textOpsInput;
    if (op === 'dedupe') out = Array.from(new Set(lines)).join('\n');
    else if (op === 'sort-asc') out = [...lines].sort((a, b) => a.localeCompare(b)).join('\n');
    else if (op === 'sort-desc') out = [...lines].sort((a, b) => b.localeCompare(a)).join('\n');
    else if (op === 'trim') out = lines.map((l) => l.trim()).join('\n');
    else if (op === 'remove-empty') out = lines.filter((l) => l.trim()).join('\n');
    else if (op === 'number-lines') out = lines.map((l, i) => `${i + 1}. ${l}`).join('\n');
    else if (op === 'upper') out = out.toUpperCase();
    else if (op === 'lower') out = out.toLowerCase();
    else if (op === 'srt-to-vtt') out = 'WEBVTT\n\n' + out.replace(/^WEBVTT\s*/i, '').replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2');
    else if (op === 'vtt-to-srt') out = out.replace(/^WEBVTT[^\n]*\n+/i, '').replace(/(\d{2}:\d{2}:\d{2})\.(\d{3})/g, '$1,$2');
    ts.textOpsInput = out;
    const ext = op === 'srt-to-vtt' ? 'vtt' : op === 'vtt-to-srt' ? 'srt' : 'txt';
    showTextToolOutput(out, `processed.${ext}`, 'text/plain;charset=utf-8');
    renderToolsView();
  }

  async function executeActiveTool() {
    const ts = state.toolState;
    const ar = state.lang === 'ar';
    state.toolBusy = true;
    state.toolError = null;
    state.toolStatus = null;

    try {
      if (state.activeTool === 'image') {
        const file = state.toolFiles[0];
        const res = await convertImageCanvas(file, {
          format: ts.imgFormat, quality: ts.imgQuality,
          width: Number(ts.imgWidth) || 0, height: Number(ts.imgHeight) || 0,
          rotateDeg: ts.imgRotate, flipH: ts.imgFlipH, grayscale: ts.imgGrayscale,
        });
        state.toolPreviewHtml = `<div class="stack-sm"><div class="flex-between"><span class="file-meta">${escapeHtml(res.filename)} · ${res.width}×${res.height} · ${formatBytes(file.size)} → ${formatBytes(res.blob.size)}</span><button type="button" id="dlImgOut" class="btn-primary btn-sm">${escapeHtml(tr().download)}</button></div><div class="preview-center"><img src="${res.dataUrl}" class="preview-img" /></div></div>`;
        state.toolStatus = ar ? `تم تحويل الصورة إلى ${res.filename}` : `Converted to ${res.filename}`;
        addHistoryRecord(state.toolStatus, [file], [{ filename: res.filename, sizeBytes: res.blob.size }], 'direct');
        setTimeout(() => $('dlImgOut')?.addEventListener('click', () => triggerDownload(res.blob, res.filename)), 0);
      } else if (state.activeTool === 'svg2img') {
        const file = state.toolFiles[0];
        const svgUrl = URL.createObjectURL(new Blob([await file.text()], { type: 'image/svg+xml;charset=utf-8' }));
        const img = await new Promise((r, j) => { const el = new Image(); el.onload = () => r(el); el.onerror = j; el.src = svgUrl; });
        const w = Math.round((img.naturalWidth || 512) * ts.svgScale);
        const h = Math.round((img.naturalHeight || 512) * ts.svgScale);
        const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (ts.svgFormat === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); }
        ctx.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(svgUrl);
        const blob = await new Promise((r) => canvas.toBlob(r, ts.svgFormat, 0.92));
        const ext = ts.svgFormat.replace('image/', '').replace('jpeg', 'jpg');
        const fname = `${file.name.replace(/\.[^.]+$/, '')}_${w}x${h}.${ext}`;
        const dataUrl = canvas.toDataURL(ts.svgFormat, 0.92);
        state.toolPreviewHtml = `<div class="stack-sm"><div class="flex-between"><span class="file-meta">${escapeHtml(fname)} · ${w}×${h}</span><button type="button" id="dlImgOut" class="btn-primary btn-sm">${escapeHtml(tr().download)}</button></div><div class="preview-center"><img src="${dataUrl}" class="preview-img" /></div></div>`;
        state.toolStatus = ar ? `تم تحويل SVG بدقة ${w}×${h}` : `Rasterized SVG at ${w}×${h}`;
        setTimeout(() => $('dlImgOut')?.addEventListener('click', () => triggerDownload(blob, fname)), 0);
      } else if (state.activeTool === 'icons') {
        const file = state.toolFiles[0];
        const sizes = [16, 32, 48, 128, 192, 512];
        const packFiles = [];
        for (const s of sizes) {
          const r = await convertImageCanvas(file, { format: 'image/png', quality: 1, width: s, height: s, rotateDeg: 0, flipH: false, grayscale: false });
          const du = r.dataUrl;
          packFiles.push({ name: `icon-${s}x${s}.png`, base64: du.slice(du.indexOf(',') + 1) });
        }
        packFiles.push({ name: 'manifest-icons.json', content: JSON.stringify({ icons: sizes.map((s) => ({ src: `icon-${s}x${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })) }, null, 2) });
        const resp = await fetch('/api/zip/pack', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ zipName: 'icons_pack.zip', files: packFiles }) });
        if (!resp.ok) throw new Error(await safeReadError(resp, 'Icon pack failed'));
        triggerDownload(await resp.blob(), 'icons_pack.zip');
        state.toolStatus = ar ? 'تم إنشاء وتحميل حزمة الأيقونات ZIP.' : 'Generated and downloaded icons_pack.zip.';
      } else if (state.activeTool === 'img2pdf') {
        const imgs = [];
        for (const f of state.toolFiles) {
          const conv = await convertImageCanvas(f, { format: 'image/png', quality: 0.92, width: 0, height: 0, rotateDeg: 0, flipH: false, grayscale: false });
          imgs.push({ mimeType: 'image/png', base64: conv.dataUrl.slice(conv.dataUrl.indexOf(',') + 1) });
        }
        const resp = await fetch('/api/pdf/from-images', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ images: imgs }) });
        if (!resp.ok) throw new Error(await safeReadError(resp, 'Images to PDF failed'));
        triggerDownload(await resp.blob(), 'images_bundle.pdf');
        state.toolStatus = ar ? 'تم تحويل الصور وتحميل PDF.' : 'Images converted to PDF.';
      } else if (state.activeTool === 'pdf') {
        if (ts.pdfMode === 'merge') {
          const payload = [];
          for (const f of state.toolFiles) { const du = await readFileAsDataUrl(f); payload.push({ base64: du.slice(du.indexOf(',') + 1) }); }
          const resp = await fetch('/api/pdf/merge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ files: payload }) });
          if (!resp.ok) throw new Error(await safeReadError(resp, 'Merge failed'));
          triggerDownload(await resp.blob(), 'merged_document.pdf');
          state.toolStatus = ar ? 'تم دمج ملفات PDF وتحميل الملف.' : 'Merged PDFs successfully.';
        } else {
          const f = state.toolFiles[0];
          const du = await readFileAsDataUrl(f);
          const resp = await fetch('/api/pdf/transform', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ base64: du.slice(du.indexOf(',') + 1), pageRange: ts.pageRange, rotateDeg: ts.pdfRotate, filename: f.name.replace(/\.pdf$/i, '') + '_edited.pdf' }) });
          if (!resp.ok) throw new Error(await safeReadError(resp, 'PDF edit failed'));
          triggerDownload(await resp.blob(), f.name.replace(/\.pdf$/i, '') + '_edited.pdf');
          state.toolStatus = ar ? 'تم تعديل PDF وتحميله.' : 'PDF updated and downloaded.';
        }
      } else if (state.activeTool === 'pdfnum') {
        const f = state.toolFiles[0];
        const du = await readFileAsDataUrl(f);
        const resp = await fetch('/api/pdf/number', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ base64: du.slice(du.indexOf(',') + 1), position: ts.pdfNumPos, style: ts.pdfNumStyle, startAt: 1, filename: f.name.replace(/\.pdf$/i, '') + '_numbered.pdf' }) });
        if (!resp.ok) throw new Error(await safeReadError(resp, 'Numbering failed'));
        triggerDownload(await resp.blob(), f.name.replace(/\.pdf$/i, '') + '_numbered.pdf');
        state.toolStatus = ar ? 'تم ترقيم صفحات PDF وتحميله.' : 'Numbered PDF downloaded.';
      } else if (state.activeTool === 'text2pdf') {
        if (!ts.pdfText.trim()) throw new Error(ar ? 'أدخل النص أولاً.' : 'Enter text first.');
        openPrintablePdf(ts.pdfText, ts.pdfTitle || 'document');
        state.toolStatus = ar ? 'تم فتح نافذة الطباعة — اختر حفظ كـ PDF.' : 'Print dialog opened — select Save as PDF.';
      } else if (state.activeTool === 'data') {
        const f = state.toolFiles[0];
        const du = await readFileAsDataUrl(f);
        const ext = getExt(f.name);
        if (ts.dataTarget === 'yaml' || ts.dataTarget === 'xml') {
          let rows;
          if (ext === 'json') {
            let p;
            try { p = JSON.parse(await f.text()); } catch (_) { throw new Error(ar ? 'ملف JSON غير صالح.' : 'Invalid JSON file.'); }
            rows = Array.isArray(p) ? p : [p];
          } else {
            const resp = await fetch('/api/data/convert', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: f.name, extension: ext, base64: du.slice(du.indexOf(',') + 1), target: 'json' }) });
            const d = await safeReadJson(resp);
            if (!resp.ok) throw new Error(d.error || 'Convert failed');
            try { rows = JSON.parse(d.previewText || '[]'); } catch (_) { throw new Error(ar ? 'تعذر تحويل البيانات إلى JSON.' : 'Failed to parse converted JSON data.'); }
          }
          const outText = ts.dataTarget === 'yaml' ? toYaml(rows) : toXml(rows);
          const fname = `${f.name.replace(/\.[^.]+$/, '')}.${ts.dataTarget}`;
          showTextToolOutput(outText, fname, 'text/plain;charset=utf-8');
          triggerDownload(new Blob([outText], { type: 'text/plain;charset=utf-8' }), fname);
        } else {
          const resp = await fetch('/api/data/convert', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: f.name, extension: ext, base64: du.slice(du.indexOf(',') + 1), target: ts.dataTarget }) });
          const d = await safeReadJson(resp);
          if (!resp.ok) throw new Error(d.error || 'Convert failed');
          if (d.previewText) showTextToolOutput(d.previewText, d.filename, d.mimeType);
          const blob = d.base64 ? base64ToBlob(d.base64, d.mimeType) : new Blob([ts.dataTarget === 'csv' ? '\uFEFF' + d.previewText : d.previewText], { type: d.mimeType });
          triggerDownload(blob, d.filename);
        }
        state.toolStatus = ar ? 'تم التحويل وتحميل الملف.' : 'Converted and downloaded.';
      } else if (state.activeTool === 'diff') {
        const diff = computeLineDiff(ts.diffA, ts.diffB);
        state.toolPreviewHtml = `<div class="diff-box">${diff.map((d) => `<div class="diff-line ${d.type === 'add' ? 'diff-add' : d.type === 'del' ? 'diff-del' : ''}">${d.type === 'add' ? '+ ' : d.type === 'del' ? '- ' : '  '}${escapeHtml(d.line)}</div>`).join('')}</div>`;
        state.toolStatus = ar ? 'تمت مقارنة النصين.' : 'Comparison ready.';
      } else if (state.activeTool === 'zip') {
        if (ts.zipMode === 'pack') {
          const payload = [];
          for (const f of state.toolFiles) { const du = await readFileAsDataUrl(f); payload.push({ name: f.name, base64: du.slice(du.indexOf(',') + 1) }); }
          const resp = await fetch('/api/zip/pack', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ zipName: ts.zipName, files: payload }) });
          if (!resp.ok) throw new Error(await safeReadError(resp, 'ZIP failed'));
          triggerDownload(await resp.blob(), ts.zipName.endsWith('.zip') ? ts.zipName : ts.zipName + '.zip');
          state.toolStatus = ar ? 'تم ضغط الملفات وتحميل الأرشيف.' : 'Archive created and downloaded.';
        } else {
          const du = await readFileAsDataUrl(state.toolFiles[0]);
          const resp = await fetch('/api/zip/unpack', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ base64: du.slice(du.indexOf(',') + 1) }) });
          const d = await safeReadJson(resp);
          if (!resp.ok) throw new Error(d.error || 'Unpack failed');
          state.toolPreviewHtml = `<div class="panel">${(d.entries || []).map((e, i) => `<div class="file-row"><span class="file-name">${escapeHtml(e.name)}</span><div style="display:flex;gap:10px;align-items:center"><span class="file-meta">${formatBytes(e.size)}</span><button type="button" class="text-btn-accent" data-zipdl="${i}">${escapeHtml(tr().download)}</button></div></div>`).join('')}</div>`;
          setTimeout(() => {
            document.querySelectorAll('[data-zipdl]').forEach((b) => b.addEventListener('click', () => {
              const entry = d.entries[Number(b.getAttribute('data-zipdl'))];
              triggerDownload(base64ToBlob(entry.base64), entry.name.split('/').pop() || entry.name);
            }));
          }, 0);
        }
      } else if (state.activeTool === 'base64') {
        if (ts.b64Mode === 'encode') {
          const f = state.toolFiles[0];
          const du = await readFileAsDataUrl(f);
          const out = ts.b64Prefix ? du : du.slice(du.indexOf(',') + 1);
          showTextToolOutput(out, `${f.name}.base64.txt`, 'text/plain;charset=utf-8');
        } else {
          let b64 = ts.b64Input.trim();
          let mime = 'application/octet-stream';
          const m = /^data:([^;]+);base64,(.*)$/s.exec(b64);
          if (m) { mime = m[1]; b64 = m[2]; }
          triggerDownload(base64ToBlob(b64.replace(/\s+/g, ''), mime), ts.b64OutName || 'restored.bin');
          state.toolStatus = ar ? 'تم فك Base64 وتحميل الملف.' : 'Decoded and downloaded.';
        }
      } else if (state.activeTool === 'mdhtml') {
        if (ts.mdMode === 'md2html') {
          const html = `<!doctype html><html dir="${/[\u0600-\u06FF]/.test(ts.mdInput) ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><title>Document</title></head><body>\n${renderMarkdownSafe(ts.mdInput)}\n</body></html>`;
          showTextToolOutput(html, 'converted.html', 'text/html;charset=utf-8');
        } else {
          showTextToolOutput(htmlToMd(ts.mdInput), 'converted.md', 'text/markdown;charset=utf-8');
        }
      }
    } catch (err) {
      state.toolError = err.message || 'Operation failed';
    } finally {
      state.toolBusy = false;
      renderToolsView();
    }
  }

  /* =========================================================
   * 6. HISTORY & FORMATS VIEWS
   * ======================================================= */
  function renderHistoryView() {
    const t = tr();
    $('clearHistoryBtn').classList.toggle('hidden', state.history.length === 0);
    const q = state.historyQuery.trim().toLowerCase();
    const list = state.history.filter((rec) => {
      if (state.historyFilter !== 'all' && rec.mode !== state.historyFilter) return false;
      if (!q) return true;
      return (rec.summary || '').toLowerCase().includes(q) || (rec.instruction || '').toLowerCase().includes(q);
    });

    if (!list.length) {
      $('historyContent').innerHTML = `<div class="panel" style="padding:48px;text-align:center;font-size:13.5px;color:var(--ink-muted)">${escapeHtml(state.history.length ? t.historyNoMatch : t.historyEmpty)}</div>`;
      return;
    }

    $('historyContent').innerHTML = `
      <div class="table-card">
        <table class="data-table">
          <thead><tr><th>${state.lang === 'ar' ? 'العملية' : 'Operation'}</th><th>${state.lang === 'ar' ? 'الناتج' : 'Output'}</th><th>${state.lang === 'ar' ? 'الوقت' : 'Time'}</th><th></th></tr></thead>
          <tbody>
            ${list.map((r) => `<tr>
              <td><strong>${escapeHtml(r.summary)}</strong><div class="file-meta">${escapeHtml(r.instruction)}</div></td>
              <td>${(r.outputFiles || []).map((o) => `<span class="file-name" dir="ltr">${escapeHtml(o.filename)}</span>`).join('')}</td>
              <td class="file-meta" style="white-space:nowrap">${new Date(r.timestamp).toLocaleString(state.lang === 'ar' ? 'ar-EG' : 'en-US')}</td>
              <td><button type="button" class="icon-btn" data-delhist="${r.id}">✕</button></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>`;

    $('historyContent').querySelectorAll('[data-delhist]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.getAttribute('data-delhist');
        state.history = state.history.filter((x) => x.id !== id);
        saveHistory();
        renderHistoryView();
      });
    });
  }

  function renderFormatsView() {
    const groups = FORMAT_GROUPS[state.lang];
    const ar = state.lang === 'ar';
    $('formatsTableWrap').innerHTML = `
      <table class="data-table">
        <thead><tr><th>${ar ? 'الفئة' : 'Category'}</th><th>${ar ? 'صيغ الإدخال' : 'Inputs'}</th><th>${ar ? 'صيغ الإخراج' : 'Outputs'}</th><th>${ar ? 'العمليات' : 'Capabilities'}</th></tr></thead>
        <tbody>${groups.map((g) => `<tr><td><strong>${escapeHtml(g[0])}</strong></td><td class="input-mono">${escapeHtml(g[1])}</td><td style="color:var(--accent);font-size:12px">${escapeHtml(g[2])}</td><td style="font-size:12px;color:var(--ink-secondary)">${escapeHtml(g[3])}</td></tr>`).join('')}</tbody>
      </table>`;
  }

  /* =========================================================
   * 7. SUPPORT CHATBOT
   * ======================================================= */
  function renderChat() {
    const t = tr();
    $('chatWindow').classList.toggle('hidden', !state.chatOpen);
    $('chatToggleBtn').setAttribute('aria-expanded', String(state.chatOpen));
    $('chatFabLabel').textContent = state.chatOpen ? t.chatCloseBtn : t.chatOpenBtn;

    let html = state.chatMessages.map((m) => `<div class="chat-bubble ${m.role}">${escapeHtml(m.text)}</div>`).join('');
    if (state.chatMessages.length === 1 && !state.chatSending) {
      html += t.chatStarters.map((q) => `<button type="button" class="chip-btn" data-chatq="${escapeHtml(q)}">${escapeHtml(q)}</button>`).join('');
    }
    if (state.chatSending) html += `<div class="chat-bubble assistant">${state.lang === 'ar' ? 'جارٍ كتابة الرد...' : 'Typing...'}</div>`;
    if (state.chatError) html += `<div class="alert-error">${escapeHtml(state.chatError)}</div>`;

    $('chatMessages').innerHTML = html;
    $('chatMessages').querySelectorAll('[data-chatq]').forEach((b) => b.addEventListener('click', () => sendChat(b.getAttribute('data-chatq'))));
    $('chatMessages').scrollTop = $('chatMessages').scrollHeight;
  }

  async function sendChat(overrideText) {
    const text = String(overrideText ?? $('chatInput').value).trim();
    if (!text || state.chatSending) return;
    state.chatMessages.push({ id: genId(), role: 'user', text });
    if (!overrideText) $('chatInput').value = '';
    state.chatSending = true;
    state.chatError = null;
    renderChat();

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang: state.lang,
          message: text,
          history: state.chatMessages.filter((m) => m.id !== 'welcome').slice(-10).map((m) => ({ role: m.role, text: m.text })),
          context: {
            activeView: state.view,
            inputFileCount: state.inputFiles.length,
            inputFileNames: state.inputFiles.map((f) => f.name),
            outputFileCount: state.outputFiles.length,
            lastError: state.errorMsg || state.toolError || null,
          },
        }),
      });
      const d = await safeReadJson(res);
      if (!res.ok) throw new Error(d.error || 'Chat error');
      state.chatMessages.push({ id: genId(), role: 'assistant', text: d.reply || '' });
    } catch (e) {
      state.chatError = e.message;
    } finally {
      state.chatSending = false;
      renderChat();
    }
  }

  /* =========================================================
   * 8. WIRE EVENTS & INIT
   * ======================================================= */
  async function handleGlobalFiles(fileList) {
    const list = Array.from(fileList || []);
    if (!list.length) return;
    const slots = MAX_FILES - state.inputFiles.length;
    if (slots <= 0) { state.errorMsg = state.lang === 'ar' ? `الحد الأقصى ${MAX_FILES} ملفات.` : `Max ${MAX_FILES} files.`; renderWorkspace(); return; }
    const accepted = list.slice(0, slots);
    if (accepted.some((f) => f.size > MAX_FILE_BYTES)) { state.errorMsg = state.lang === 'ar' ? 'أحد الملفات يتجاوز 15 ميجابايت.' : 'A file exceeds 15 MB limit.'; renderWorkspace(); return; }

    const objs = await Promise.all(accepted.map(fileToWorkspaceObj));
    state.inputFiles.push(...objs);
    if (!state.selectedInputId) state.selectedInputId = objs[0]?.id || null;
    if (!state.outputFiles.length) state.previewTab = 'original';
    switchView('workspace');
    renderWorkspace();
  }

  document.querySelectorAll('.nav-link, .nav-mobile-link').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.getAttribute('data-view')));
  });
  $('brandBtn').addEventListener('click', () => switchView('workspace'));
  $('goToToolsLink').addEventListener('click', () => switchView('tools'));

  $('langToggleBtn').addEventListener('click', () => {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem(LANG_KEY, state.lang); } catch (_) {}
    if (state.chatMessages.length === 1 && state.chatMessages[0].id === 'welcome') resetChatWelcome();
    applyStaticI18n();
    renderWorkspace();
    if (state.view === 'tools') renderToolsView();
    if (state.view === 'history') renderHistoryView();
    if (state.view === 'formats') renderFormatsView();
    renderChat();
  });

  $('newFilesBtn').addEventListener('click', () => {
    const active = state.inputFiles.length || state.outputFiles.length || state.turns.length;
    if (active) {
      state.inputFiles = []; state.selectedInputId = null; state.outputFiles = []; state.selectedOutputId = null;
      state.turns = []; state.followUps = []; state.errorMsg = null; state.previewTab = 'preview';
      switchView('workspace'); renderWorkspace();
    } else {
      $('globalFileInput').click();
    }
  });

  $('landingDropBtn').addEventListener('click', () => $('globalFileInput').click());
  $('studioAddFileBtn').addEventListener('click', () => $('globalFileInput').click());
  $('globalFileInput').addEventListener('change', (e) => { handleGlobalFiles(e.target.files); e.target.value = ''; });

  $('landingFormatSelect').addEventListener('change', (e) => { state.targetFormat = e.target.value; $('studioFormatSelect').value = state.targetFormat; });
  $('studioFormatSelect').addEventListener('change', (e) => { state.targetFormat = e.target.value; $('landingFormatSelect').value = state.targetFormat; });

  $('landingRunBtn').addEventListener('click', () => runAiProcess());
  $('studioRunBtn').addEventListener('click', () => runAiProcess());
  $('resetSessionBtn').addEventListener('click', () => $('newFilesBtn').click());

  document.querySelectorAll('#previewTabs .seg-tab').forEach((btn) => {
    btn.addEventListener('click', () => { state.previewTab = btn.getAttribute('data-tab'); renderPreview(); });
  });

  $('copyOutputBtn').addEventListener('click', async () => {
    const out = state.outputFiles.find((f) => f.id === state.selectedOutputId) || state.outputFiles[0];
    if (!out) return;
    await navigator.clipboard.writeText(out.content);
    $('copyOutputBtn').textContent = tr().copied;
    setTimeout(() => { $('copyOutputBtn').textContent = tr().copy; }, 1600);
  });

  $('chainOutputBtn').addEventListener('click', () => {
    const out = state.outputFiles.find((f) => f.id === state.selectedOutputId) || state.outputFiles[0];
    if (!out) return;
    state.inputFiles = [{
      id: genId(), name: out.filename, extension: out.extension, mimeType: out.mimeType,
      size: out.sizeBytes || out.content.length, category: detectCategory(out.extension, out.mimeType),
      base64: utf8ToBase64(out.content), textPreview: out.content, metaNote: '',
    }];
    state.selectedInputId = state.inputFiles[0].id;
    state.outputFiles = []; state.selectedOutputId = null; state.previewTab = 'original';
    renderWorkspace();
  });

  $('downloadOutputBtn').addEventListener('click', async () => {
    const out = state.outputFiles.find((f) => f.id === state.selectedOutputId) || state.outputFiles[0];
    if (!out) return;
    try { await downloadOutput(out); } catch (e) { state.errorMsg = e.message; renderWorkspace(); }
  });

  $('downloadAllZipBtn').addEventListener('click', async () => {
    try {
      const resp = await fetch('/api/zip/pack', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ zipName: 'seegha_files.zip', files: state.outputFiles }) });
      if (!resp.ok) throw new Error(await safeReadError(resp, 'ZIP failed'));
      triggerDownload(await resp.blob(), 'seegha_files.zip');
    } catch (e) { state.errorMsg = e.message; renderWorkspace(); }
  });

  // History controls
  $('historySearchInput').addEventListener('input', (e) => { state.historyQuery = e.target.value; renderHistoryView(); });
  document.querySelectorAll('#historyFilterTabs .seg-tab').forEach((b) => {
    b.addEventListener('click', () => {
      state.historyFilter = b.getAttribute('data-filter');
      document.querySelectorAll('#historyFilterTabs .seg-tab').forEach((x) => x.classList.toggle('active', x === b));
      renderHistoryView();
    });
  });
  $('clearHistoryBtn').addEventListener('click', () => { state.history = []; saveHistory(); renderHistoryView(); });

  // Chatbot controls
  $('chatToggleBtn').addEventListener('click', () => { state.chatOpen = !state.chatOpen; renderChat(); });
  $('chatCloseBtn').addEventListener('click', () => { state.chatOpen = false; renderChat(); });
  $('chatResetBtn').addEventListener('click', () => { resetChatWelcome(); state.chatError = null; renderChat(); });
  $('chatSendBtn').addEventListener('click', () => sendChat());
  $('chatInput').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat(); } });

  // Drag and drop on window
  window.addEventListener('dragover', (e) => { e.preventDefault(); $('dragOverlay').classList.remove('hidden'); });
  window.addEventListener('dragleave', (e) => { if (e.target === $('dragOverlay')) $('dragOverlay').classList.add('hidden'); });
  window.addEventListener('drop', (e) => { e.preventDefault(); $('dragOverlay').classList.add('hidden'); if (e.dataTransfer?.files?.length) handleGlobalFiles(e.dataTransfer.files); });

  // Boot
  applyStaticI18n();
  renderWorkspace();
  renderChat();
})();
