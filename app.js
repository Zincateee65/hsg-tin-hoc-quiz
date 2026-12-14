/* ==========================================================================
   HSG Tin Học Quiz — Application Logic (Vanilla ES6+, XSS-safe DOM rendering)
   - Loads window.TOPIC1 .. window.TOPIC7 via <script> (zero fetch/import)
   - Preserves data/, answers, scoring, and 2-2-4-2-2-6-6 matrix ratio
   - Auto-saves & restores active Mock Exam and Practice sessions on reload
   - Renders math powers/subscripts (e.g. 2^7 -> 2⁷, 1011₂) with math typography
   - Renders inline functions, HTML tags, SQL/code tokens & block syntax highlight
     strictly via DOM createElement + textContent (HTML tags shown as literal text)
   - Full keyboard navigation, focus trap modals, ARIA states & non-color badges
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'hsg_tin_hoc_quiz_state_v2';
  const SESSION_KEY = 'hsg_tin_hoc_quiz_active_sessions_v1';
  const LETTERS = ['A', 'B', 'C', 'D'];

  const TOPIC_META = [
    {
      id: 'topic1',
      globalVar: 'TOPIC1',
      code: 'Aᶜˢ (Lớp 10)',
      title: 'Biểu diễn thông tin',
      shortTitle: 'Biểu diễn thông tin',
      grade: 'Lớp 10',
      examCount: 2,
      examPoints: 0.5,
      color: '#1d4ed8',
      description: 'Hệ nhị phân và ứng dụng; phép toán AND, OR, NOT, XOR trên bit/dãy bit; đổi nhị phân ↔ thập phân.',
      subs: {
        'nhi-phan-ung-dung': 'Hệ nhị phân và ứng dụng',
        'phep-toan-bit': 'Phép toán AND, OR, NOT, XOR',
        'doi-co-so': 'Đổi nhị phân ↔ thập phân'
      }
    },
    {
      id: 'topic2',
      globalVar: 'TOPIC2',
      code: 'B (Lớp 10)',
      title: 'Mạng máy tính và Internet',
      shortTitle: 'Mạng & Internet',
      grade: 'Lớp 10',
      examCount: 2,
      examPoints: 0.5,
      color: '#0e7490',
      description: 'Nguy cơ trên Internet & phòng tránh; bảo vệ dữ liệu cá nhân; phòng vệ bắt nạt trên mạng; học liệu mở.',
      subs: {
        'nguy-co-internet': 'Nguy cơ Internet & phòng tránh',
        'bao-ve-du-lieu': 'Bảo vệ dữ liệu cá nhân',
        'bat-nat-mang': 'Phòng vệ bắt nạt trên mạng',
        'hoc-lieu-mo': 'Nguồn học liệu mở'
      }
    },
    {
      id: 'topic3',
      globalVar: 'TOPIC3',
      code: 'F (Lớp 10)',
      title: 'Lập trình cơ bản (Python)',
      shortTitle: 'Lập trình Python',
      grade: 'Lớp 10',
      examCount: 4,
      examPoints: 1.0,
      color: '#6d28d9',
      description: 'Cấu trúc rẽ nhánh, cấu trúc lặp, khai báo chương trình con và gọi thư viện chuẩn bằng ngôn ngữ Python.',
      subs: {
        're-nhanh': 'Cấu trúc rẽ nhánh',
        'lap': 'Cấu trúc lặp',
        'chuong-trinh-con-thu-vien': 'Chương trình con & thư viện'
      }
    },
    {
      id: 'topic4',
      globalVar: 'TOPIC4',
      code: 'A (Lớp 11)',
      title: 'Máy tính và xã hội tri thức',
      shortTitle: 'Máy tính & XHTT',
      grade: 'Lớp 11',
      examCount: 2,
      examPoints: 0.5,
      color: '#047857',
      description: 'Phép toán nhị phân với mạch logic (SVG); thông số cơ bản thiết bị số; lưu trữ trực tuyến đám mây.',
      subs: {
        'mach-logic': 'Mạch logic (SVG)',
        'thiet-bi-so': 'Thông số thiết bị số',
        'luu-tru-dam-may': 'Lưu trữ đám mây'
      }
    },
    {
      id: 'topic5',
      globalVar: 'TOPIC5',
      code: 'D (Lớp 10+11)',
      title: 'Đạo đức, pháp luật và văn hóa số',
      shortTitle: 'Đạo đức & Pháp luật',
      grade: 'Lớp 10 & 11',
      examCount: 2,
      examPoints: 0.5,
      color: '#b45309',
      description: 'Pháp luật CNTT/Chuyển đổi số, An ninh mạng, Bảo vệ dữ liệu cá nhân, Sở hữu trí tuệ (2025) & văn hóa ứng xử.',
      subs: {
        'phap-luat': 'Pháp luật CNTT, ANM, SHTT',
        'van-hoa-ung-xu': 'Văn hóa ứng xử trên mạng'
      }
    },
    {
      id: 'topic6',
      globalVar: 'TOPIC6',
      code: 'F (Lớp 11)',
      title: 'Giới thiệu các hệ cơ sở dữ liệu',
      shortTitle: 'Cơ sở dữ liệu & SQL',
      grade: 'Lớp 11',
      examCount: 6,
      examPoints: 1.5,
      color: '#b91c1c',
      description: 'Mô hình quan hệ; khóa chính & ràng buộc; liên kết & khóa ngoài; truy vấn SELECT...FROM...WHERE; kiến trúc & bảo mật.',
      subs: {
        'mo-hinh-quan-he': 'Mô hình quan hệ & thao tác',
        'khoa-chinh-rang-buoc': 'Khóa chính & ràng buộc',
        'lien-ket-khoa-ngoai': 'Liên kết & khóa ngoài',
        'truy-van-sql': 'Truy vấn SELECT...FROM...WHERE',
        'kien-truc-bao-mat': 'Kiến trúc & bảo mật CSDL'
      }
    },
    {
      id: 'topic7',
      globalVar: 'TOPIC7',
      code: 'F (Lớp 12)',
      title: 'Tạo trang web (HTML5 & CSS)',
      shortTitle: 'Tạo trang web',
      grade: 'Lớp 12',
      examCount: 6,
      examPoints: 1.5,
      color: '#c2410c',
      description: 'Cấu trúc HTML5; văn bản, liên kết, danh sách; đa phương tiện; bảng & iframe; biểu mẫu; thuộc tính & bộ chọn CSS.',
      subs: {
        'cau-truc-html': 'Cấu trúc HTML5',
        'van-ban-lien-ket-danh-sach': 'Văn bản, liên kết, danh sách',
        'da-phuong-tien': 'Đa phương tiện',
        'bang-iframe': 'Bảng & iframe',
        'bieu-mau': 'Biểu mẫu (form)',
        'thuoc-tinh-css': 'Thuộc tính CSS cơ bản',
        'selector-css': 'Bộ chọn tag, class, id'
      }
    }
  ];

  const DIFF_LABELS = {
    1: 'Hiểu — Cơ bản',
    2: 'Hiểu — Khá',
    3: 'Hiểu — Khó'
  };

  const LANG_LABELS = {
    python: 'Python',
    cpp: 'C++',
    sql: 'SQL',
    html: 'HTML5',
    css: 'CSS'
  };

  /* -------------------- LOAD GLOBAL TOPIC ARRAYS -------------------- */
  function loadTopics() {
    const topics = [];
    const allQuestions = [];
    const qMap = new Map();

    TOPIC_META.forEach((meta) => {
      const arr = Array.isArray(window[meta.globalVar]) ? window[meta.globalVar] : [];
      const normalized = arr.map((q) => ({
        ...q,
        topic: meta.id
      }));
      const topicObj = { ...meta, questions: normalized };
      topics.push(topicObj);
      normalized.forEach((q) => {
        allQuestions.push(q);
        qMap.set(q.id, q);
      });
    });

    return { topics, allQuestions, qMap };
  }

  const { topics: TOPICS, allQuestions: ALL_QUESTIONS, qMap: QUESTION_MAP } = loadTopics();
  const TOPIC_MAP = new Map(TOPICS.map((t) => [t.id, t]));

  /* -------------------- STATE & PERSISTENCE -------------------- */
  function defaultState() {
    return {
      version: 2,
      settings: {
        theme: 'light',
        fontScale: 1,
        instantFeedback: true,
        shufflePractice: true
      },
      progress: {},
      starred: [],
      wrongPool: [],
      examHistory: []
    };
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return defaultState();
      const parsed = JSON.parse(saved);
      const base = defaultState();
      return {
        ...base,
        ...parsed,
        settings: { ...base.settings, ...(parsed.settings || {}) },
        progress: parsed.progress || {},
        starred: Array.isArray(parsed.starred) ? parsed.starred : [],
        wrongPool: Array.isArray(parsed.wrongPool) ? parsed.wrongPool : [],
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : []
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not save state to localStorage', e);
    }
  }

  /* -------------------- SESSION RUNTIME STATE -------------------- */
  let currentView = 'dashboard';

  const practice = {
    active: false,
    items: [],
    index: 0,
    answers: {},
    flagged: new Set(),
    instant: true,
    submitted: false,
    title: 'Phiên luyện tập'
  };

  const exam = {
    status: 'setup', // 'setup' | 'active' | 'result'
    items: [],
    index: 0,
    answers: {},
    flagged: new Set(),
    durationSec: 45 * 60,
    remainingSec: 45 * 60,
    startedAt: null,
    timerId: null,
    reviewFilter: 'all',
    lastResult: null
  };

  let reviewTab = 'wrong';
  let pendingSubmitAction = null;
  let activeModalId = null;
  let lastFocusedElement = null;

  /* -------------------- ACTIVE SESSION DRAFT PERSISTENCE -------------------- */
  function serializeItems(items) {
    return items.map((it) => ({
      id: it.q.id,
      optOrder: it.optOrder
    }));
  }

  function deserializeItems(rawList) {
    if (!Array.isArray(rawList)) return [];
    const out = [];
    rawList.forEach((entry) => {
      if (!entry || !QUESTION_MAP.has(entry.id)) return;
      const q = QUESTION_MAP.get(entry.id);
      const order = Array.isArray(entry.optOrder) && entry.optOrder.length === 4
        ? entry.optOrder.slice()
        : [0, 1, 2, 3];
      const correctIdx = order.indexOf(q.answer);
      if (correctIdx === -1) return;
      out.push({
        q,
        optOrder: order,
        displayOptions: order.map((origIdx) => q.options[origIdx]),
        correctIdx
      });
    });
    return out;
  }

  function saveSessionDrafts() {
    try {
      const payload = {
        currentView,
        savedAt: Date.now(),
        practice: practice.active ? {
          active: true,
          items: serializeItems(practice.items),
          index: practice.index,
          answers: practice.answers,
          flagged: Array.from(practice.flagged),
          instant: practice.instant,
          submitted: practice.submitted,
          title: practice.title
        } : null,
        exam: exam.status !== 'setup' ? {
          status: exam.status,
          items: serializeItems(exam.items),
          index: exam.index,
          answers: exam.answers,
          flagged: Array.from(exam.flagged),
          durationSec: exam.durationSec,
          remainingSec: exam.remainingSec,
          startedAt: exam.startedAt,
          reviewFilter: exam.reviewFilter,
          lastResult: exam.lastResult
        } : null
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
    } catch (e) {
      console.warn('Could not save active session draft', e);
    }
  }

  function restoreSessionDrafts() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;

      if (parsed.practice && parsed.practice.active) {
        const items = deserializeItems(parsed.practice.items);
        if (items.length > 0) {
          practice.active = true;
          practice.items = items;
          practice.index = Math.min(Math.max(0, parsed.practice.index || 0), items.length - 1);
          practice.answers = parsed.practice.answers || {};
          practice.flagged = new Set(Array.isArray(parsed.practice.flagged) ? parsed.practice.flagged : []);
          practice.instant = Boolean(parsed.practice.instant);
          practice.submitted = Boolean(parsed.practice.submitted);
          practice.title = parsed.practice.title || 'Phiên luyện tập';
        }
      }

      if (parsed.exam && (parsed.exam.status === 'active' || parsed.exam.status === 'result')) {
        const items = deserializeItems(parsed.exam.items);
        if (items.length > 0) {
          exam.status = parsed.exam.status;
          exam.items = items;
          exam.index = Math.min(Math.max(0, parsed.exam.index || 0), items.length - 1);
          exam.answers = parsed.exam.answers || {};
          exam.flagged = new Set(Array.isArray(parsed.exam.flagged) ? parsed.exam.flagged : []);
          exam.durationSec = Number(parsed.exam.durationSec) || 0;
          exam.remainingSec = typeof parsed.exam.remainingSec === 'number' ? parsed.exam.remainingSec : exam.durationSec;
          exam.startedAt = parsed.exam.startedAt || Date.now();
          exam.reviewFilter = parsed.exam.reviewFilter || 'all';
          exam.lastResult = parsed.exam.lastResult || null;
        }
      }

      const validViews = ['dashboard', 'practice', 'exam', 'review'];
      if (validViews.includes(parsed.currentView)) {
        return parsed.currentView;
      }
      return null;
    } catch {
      return null;
    }
  }

  /* -------------------- HELPERS -------------------- */
  const $ = (id) => document.getElementById(id);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildSessionItem(q, shouldShuffleOptions) {
    const order = shouldShuffleOptions ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3];
    const correctIdx = order.indexOf(q.answer);
    return {
      q,
      optOrder: order,
      displayOptions: order.map((origIdx) => q.options[origIdx]),
      correctIdx
    };
  }

  function formatScore(num) {
    return num.toFixed(2).replace('.', ',');
  }

  function formatTime(sec) {
    if (sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function announceSR(msg) {
    const sr = $('srStatus');
    if (!sr) return;
    sr.textContent = '';
    setTimeout(() => {
      sr.textContent = msg;
    }, 30);
  }

  function showToast(msg) {
    const container = $('toastContainer');
    const toast = el('div', 'toast', msg);
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 2800);
  }

  function getSubLabel(topicId, subKey) {
    const t = TOPIC_MAP.get(topicId);
    if (t && t.subs && t.subs[subKey]) return t.subs[subKey];
    return subKey || '';
  }

  /* ==========================================================================
     SAFE RICH TEXT TOKENIZER (MATH + INLINE CODE + HTML TAGS + FUNCTIONS)
     Strictly uses createElement + textContent — NEVER uses innerHTML on text!
     ========================================================================== */
  const SUBSCRIPT_MAP = {
    '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
    '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9'
  };

  const BRAND_WORDS_SKIP = new Set([
    'MySQL', 'SQLite', 'PostgreSQL', 'JavaScript', 'TypeScript', 'PowerPoint',
    'YouTube', 'TikTok', 'Facebook', 'OneDrive', 'iCloud', 'GitHub', 'GitLab',
    'ChatGPT', 'Windows', 'MacBook', 'iPhone', 'iPad', 'Android', 'LibreOffice',
    'WordPress', 'Cloudflare', 'VietNam', 'LinkedIn', 'WhatsApp', 'ZaloPay', 'VNPay'
  ]);

  const DB_TABLES_AND_KEYWORDS = new Set([
    'SELECT', 'FROM', 'WHERE', 'INSERT', 'UPDATE', 'DELETE', 'UNIQUE', 'DISTINCT',
    'BETWEEN', 'VALUES', 'HAVING', 'LIMIT', 'True', 'False', 'None', 'elif',
    'return', 'import', 'break', 'continue', 'lambda', 'global',
    'NHACSI', 'BANNHAC', 'BANTHUAM', 'CASI', 'DOCGIA', 'PHIEUMUON', 'CUONSACH',
    'LOPHOC', 'HOCVIEN', 'KHACHHANG', 'DONHANG', 'CHITIET_DH', 'SANPHAM',
    'BENHNHAN', 'THANHVIEN', 'PHIM', 'SINHVIEN', 'HOCSINH', 'MONHOC', 'DIEM',
    'NHANVIEN', 'PHONGBAN', 'HOADON', 'SACH', 'TACGIA', 'NXB'
  ]);

  // Combined Unicode-aware token pattern:
  // 1. Backticks: `...`
  // 2. HTML tags / angle-bracket placeholders: <!DOCTYPE html>, <html>...</html>, <input type="text">, <danh sách cột>
  // 3. Math power expressions: 2^7, 2^10, 2^n, 2^(n + 1), 10^9
  // 4. Radix numbers with Unicode subscripts: 101011₂, (1011)₂, FF₁₆
  // 5. Subscripted math variables: P_1, A_0
  // 6. ASCII Function calls & Table schemas: print(n), range(1, 5), pow(2, 3), BANTHUAM(idBanthuam, idBannhac)
  // 7. Inline code expressions with operators: n % 2 == 0, 15 % 2 = 1 != 0, diem >= 8.0, n = n // 2, 0 AND 0 = 0
  // 8. Multi-word SQL / Python constructs: PRIMARY KEY, FOREIGN KEY, NOT NULL, ORDER BY, GROUP BY, INNER JOIN, LEFT JOIN, INSERT INTO, DELETE FROM, CREATE TABLE, ALTER TABLE, DROP TABLE, if-elif-else
  // 9. CSS inline declarations in web topic: color: red, font-size: 16px, border-collapse: collapse
  // 10. Code identifiers (snake_case, camelCase/PascalCase DB fields, or known DB table/SQL/Python keywords)
  const RICH_TOKEN_REGEX = new RegExp(
    [
      '(`[^`\\n]+`)',
      '(<!DOCTYPE\\s+[^<>\\n]{1,60}>|<\\/?[A-Za-z][A-Za-z0-9-]*(?:\\s+[^<>\\n]{1,90})?\\/?>|<[À-ỹA-Za-z][^<>\\n]{1,45}>)',
      '(?<![\\p{L}\\p{N}_])(\\([A-Za-z0-9+\\-*/\\s]{1,16}\\)|[A-Za-z0-9]+)\\^(\\([^()\\n]{1,20}\\)|\\{[^{}\\n]{1,20}\\}|-?[A-Za-z0-9]+)',
      '(?<![\\p{L}\\p{N}_])(\\([0-9A-Fa-f]+\\)|[0-9A-Fa-f]+)([₀₁₂₃₄₅₆₇₈₉]+)',
      '(?<![\\p{L}\\p{N}_])([A-Z])_([0-9]+)(?![\\p{L}\\p{N}_])',
      '(?<![\\p{L}\\p{N}_])([A-Za-z_][A-Za-z0-9_.]*\\((?:[^()\\n]{0,80}|\\([^()\\n]{0,40}\\))\\))',
      '(?<![\\p{L}\\p{N}_])((?:[A-Za-z_][A-Za-z0-9_]*|\\d+)\\s+(?:AND|OR|XOR)\\s+(?:[A-Za-z_][A-Za-z0-9_]*|\\d+)(?:\\s*=\\s*\\d+)?)',
      '(?<![\\p{L}\\p{N}_])([A-Za-z0-9_-]+(?:\\.[A-Za-z]{2,5})+)(?![\\p{L}\\p{N}_])',
      '(?<![\\p{L}\\p{N}_])((?:[A-Za-z_][A-Za-z0-9_]*|\\d+(?:\\.\\d+)?)\\s*(?:==|!=|<=|>=|\\/\\/|\\*\\*|%|\\+=|-=|\\*=|\\/=)\\s*(?:[A-Za-z_][A-Za-z0-9_]*|-?\\d+(?:\\.\\d+)?|\'[^\'\\n]{0,30}\'|"[^"\\n]{0,30}")(?:\\s*(?:==|!=|<=|>=|\\/\\/|\\*\\*|%|\\+|-|\\*|=)\\s*(?:[A-Za-z_][A-Za-z0-9_]*|-?\\d+(?:\\.\\d+)?))*(?!\\^)|(?!(?:KB|MB|GB|TB|Byte|bit|Hz|MHz|GHz|bps|Mbps|Gbps)\\b)[A-Za-z_][A-Za-z0-9_]*\\s*=\\s*(?:[A-Za-z_][A-Za-z0-9_]*|-?\\d+(?:\\.\\d+)?|\'[^\'\\n]{0,30}\'|"[^"\\n]{0,30}")(?:\\s*(?:\\/\\/|\\*\\*|%|\\+|-|\\*)\\s*(?:[A-Za-z_][A-Za-z0-9_]*|-?\\d+(?:\\.\\d+)?))*(?!\\^))',
      '(?<![\\p{L}\\p{N}_])(PRIMARY\\s+KEY|FOREIGN\\s+KEY|NOT\\s+NULL|ORDER\\s+BY|GROUP\\s+BY|INNER\\s+JOIN|LEFT\\s+JOIN|RIGHT\\s+JOIN|INSERT\\s+INTO|DELETE\\s+FROM|CREATE\\s+TABLE|ALTER\\s+TABLE|DROP\\s+TABLE|if-elif-else)(?![\\p{L}\\p{N}_])',
      '(?<![\\p{L}\\p{N}_-])((?:color|background-color|background|font-size|font-family|font-weight|font-style|text-align|text-decoration|line-height|margin|padding|border|border-collapse|display|width|height|list-style-type)\\s*:\\s*[A-Za-z0-9#%.,\\-\\s]{1,28}?)(?=[;,.\\)\\s]|$)',
      '(?<![\\p{L}\\p{N}_])([A-Za-z][A-Za-z0-9]*_[A-Za-z0-9_]+|[a-z]+[A-Z][A-Za-z0-9]*|[A-Z][a-z]+[A-Z][A-Za-z0-9]*|[A-Z_]{2,}|True|False|None|elif|return|import|break|continue)(?![\\p{L}\\p{N}_])'
    ].join('|'),
    'gu'
  );

  function buildMathSegment(fragmentText) {
    // Render letters like n, k, x as italic <var>, numbers/operators as plain text inside math-expr
    const frag = document.createDocumentFragment();
    const parts = String(fragmentText).split(/([A-Za-z]+)/g);
    parts.forEach((p) => {
      if (!p) return;
      if (/^[A-Za-z]$/.test(p)) {
        frag.appendChild(el('var', '', p));
      } else {
        frag.appendChild(document.createTextNode(p));
      }
    });
    return frag;
  }

  function buildPowerMathNode(baseRaw, expRaw) {
    const wrap = el('span', 'math-expr');
    wrap.appendChild(buildMathSegment(baseRaw));
    const sup = document.createElement('sup');
    let cleanExp = expRaw;
    if ((cleanExp.startsWith('(') && cleanExp.endsWith(')')) ||
        (cleanExp.startsWith('{') && cleanExp.endsWith('}'))) {
      cleanExp = cleanExp.slice(1, -1);
    }
    sup.appendChild(buildMathSegment(cleanExp));
    wrap.appendChild(sup);
    return wrap;
  }

  function buildRadixMathNode(numPart, subDigitsUnicode) {
    const wrap = el('span', 'math-expr');
    wrap.appendChild(document.createTextNode(numPart));
    const sub = document.createElement('sub');
    const converted = Array.from(subDigitsUnicode).map((ch) => SUBSCRIPT_MAP[ch] || ch).join('');
    sub.textContent = converted;
    wrap.appendChild(sub);
    return wrap;
  }

  function buildSubscriptVarNode(varChar, subNum) {
    const wrap = el('span', 'math-expr');
    wrap.appendChild(el('var', '', varChar));
    const sub = document.createElement('sub');
    sub.textContent = subNum;
    wrap.appendChild(sub);
    return wrap;
  }

  function appendLegacyRichText(container, text) {
    const str = String(text || '');
    if (!str) return;

    let lastIndex = 0;
    RICH_TOKEN_REGEX.lastIndex = 0;
    let match;

    while ((match = RICH_TOKEN_REGEX.exec(str)) !== null) {
      const matchStart = match.index;
      const full = match[0];

      // Check group 15 (identifier candidate) before flushing preceding text
      if (match[15] !== undefined) {
        const ident = match[15];
        const isSnake = ident.includes('_');
        const isMixedCase = /[a-z][A-Z]/.test(ident);
        const isKnownKeyword = DB_TABLES_AND_KEYWORDS.has(ident);
        if (BRAND_WORDS_SKIP.has(ident) || (!isSnake && !isMixedCase && !isKnownKeyword)) {
          // Keep as normal prose text!
          continue;
        }
      }

      if (matchStart > lastIndex) {
        container.appendChild(document.createTextNode(str.slice(lastIndex, matchStart)));
      }

      if (match[1] !== undefined) {
        container.appendChild(el('code', 'inline-code', match[1].slice(1, -1)));
      } else if (match[2] !== undefined) {
        container.appendChild(el('code', 'inline-code', match[2]));
      } else if (match[3] !== undefined && match[4] !== undefined) {
        container.appendChild(buildPowerMathNode(match[3], match[4]));
      } else if (match[5] !== undefined && match[6] !== undefined) {
        container.appendChild(buildRadixMathNode(match[5], match[6]));
      } else if (match[7] !== undefined && match[8] !== undefined) {
        container.appendChild(buildSubscriptVarNode(match[7], match[8]));
      } else if (match[9] !== undefined) {
        container.appendChild(el('code', 'inline-code', match[9]));
      } else if (match[10] !== undefined) {
        container.appendChild(el('code', 'inline-code', match[10]));
      } else if (match[11] !== undefined) {
        // Filename e.g. index.html, BangDiem.pdf.exe
        container.appendChild(el('code', 'inline-code', match[11]));
      } else if (match[12] !== undefined) {
        // Operator expression e.g. n % 2 == 0, 15 % 2 = 1 != 0, or math assignment F = 1
        if (/^[A-Za-z]\s*(?:=|>=|<=|<|>)\s*-?\d+$/i.test(match[12].trim())) {
          const mSpan = el('span', 'math-expr');
          mSpan.appendChild(buildMathSegment(match[12]));
          container.appendChild(mSpan);
        } else {
          container.appendChild(el('code', 'inline-code', match[12]));
        }
      } else if (match[13] !== undefined) {
        container.appendChild(el('code', 'inline-code', match[13]));
      } else if (match[14] !== undefined) {
        container.appendChild(el('code', 'inline-code', match[14]));
      } else {
        container.appendChild(el('code', 'inline-code', full));
      }

      lastIndex = matchStart + full.length;
    }

    if (lastIndex < str.length) {
      container.appendChild(document.createTextNode(str.slice(lastIndex)));
    }
  }

  // Markdown-like inline code and LaTeX math are segmented before the legacy
  // technical tokenizer, so code containing `$` can never become a math span.
  const INLINE_TOKEN_REGEX = /`[^`\n]*`|\$(?!\$)[^$\n]+\$(?!\$)/g;
  let mathTypesetQueued = false;
  function appendRichText(container, text) {
    const str = String(text || '');
    if (!str) return;
    const segments = [...str.matchAll(INLINE_TOKEN_REGEX)];
    if (!segments.length) {
      appendLegacyRichText(container, str);
      return;
    }
    let cursor = 0;
    for (const segment of segments) {
      const token = segment[0];
      const at = segment.index;
      if (at > cursor) appendLegacyRichText(container, str.slice(cursor, at));
      if (token.startsWith('`')) {
        container.appendChild(el('code', 'inline-code', token.slice(1, -1)));
      } else {
        const math = el('span', 'tex-math', token);
        container.appendChild(math);
        mathTypesetQueued = true;
      }
      cursor = at + token.length;
    }
    if (cursor < str.length) appendLegacyRichText(container, str.slice(cursor));
    if (mathTypesetQueued && window.MathJax?.typesetPromise) {
      mathTypesetQueued = false;
      requestAnimationFrame(() => window.MathJax.typesetPromise([container]).catch(() => {}));
    }
  }

  // The page may render the first screen before deferred MathJax finishes loading.
  window.addEventListener('load', () => {
    if (window.MathJax?.typesetPromise) {
      window.MathJax.typesetPromise(Array.from(document.querySelectorAll('.tex-math'))).catch(() => {});
    }
  }, { once: true });

  /* ==========================================================================
     SAFE CODE BLOCK SYNTAX HIGHLIGHTER (DOM-ONLY, ZERO innerHTML)
     Supports Python, C++, SQL, HTML5, CSS while preserving exact indentation
     ========================================================================== */
  const CODE_KEYWORDS = {
    python: new Set([
      'and', 'as', 'assert', 'break', 'class', 'continue', 'def', 'del', 'elif',
      'else', 'except', 'False', 'finally', 'for', 'from', 'global', 'if', 'import',
      'in', 'is', 'lambda', 'None', 'nonlocal', 'not', 'or', 'pass', 'raise',
      'return', 'True', 'try', 'while', 'with', 'yield'
    ]),
    cpp: new Set([
      'auto', 'bool', 'break', 'case', 'char', 'class', 'const', 'continue', 'default',
      'do', 'double', 'else', 'false', 'float', 'for', 'if', 'include', 'int', 'long',
      'namespace', 'new', 'nullptr', 'public', 'private', 'return', 'short', 'signed',
      'sizeof', 'static', 'std', 'string', 'struct', 'switch', 'true', 'typedef',
      'unsigned', 'using', 'vector', 'void', 'while'
    ]),
    sql: new Set([
      'SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'NOT', 'IN', 'IS', 'NULL', 'AS',
      'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'ON', 'GROUP', 'BY', 'HAVING',
      'ORDER', 'ASC', 'DESC', 'LIMIT', 'OFFSET', 'DISTINCT', 'BETWEEN', 'LIKE',
      'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE', 'TABLE',
      'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'UNIQUE', 'CHECK', 'DEFAULT',
      'ALTER', 'DROP', 'ADD', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'INT', 'VARCHAR',
      'CHAR', 'DATE', 'FLOAT', 'DECIMAL', 'TEXT'
    ]),
    css: new Set([
      '!important', '@media', '@keyframes', 'from', 'to', 'hover', 'focus', 'active',
      'nth-child', 'root'
    ])
  };

  function appendHighlightedLine(lineEl, lineText, rawLang) {
    const lang = String(rawLang || 'python').trim().toLowerCase();
    if (!lineText) {
      lineEl.appendChild(document.createTextNode(''));
      return;
    }

    if (lang === 'html') {
      const htmlRe = /(<!--[\s\S]*?-->)|(<\/?[A-Za-z!][A-Za-z0-9-]*(?:\s+[^<>]*)?>)/g;
      let last = 0;
      let m;
      while ((m = htmlRe.exec(lineText)) !== null) {
        if (m.index > last) {
          lineEl.appendChild(document.createTextNode(lineText.slice(last, m.index)));
        }
        if (m[1]) {
          lineEl.appendChild(el('span', 'tok-com', m[1]));
        } else if (m[2]) {
          // Highlight tag name vs attributes safely
          const tagStr = m[2];
          const partsRe = /^(<\/?[A-Za-z!][A-Za-z0-9-]*)([\s\S]*?)(\/?>)$/;
          const pm = partsRe.exec(tagStr);
          if (!pm) {
            lineEl.appendChild(el('span', 'tok-tag', tagStr));
          } else {
            lineEl.appendChild(el('span', 'tok-tag', pm[1]));
            const attrChunk = pm[2];
            const attrRe = /([A-Za-z_:][A-Za-z0-9_.:-]*)(\s*=\s*)("[^"]*"|'[^']*'|[^\s"'>]+)?/g;
            let aLast = 0;
            let am;
            while ((am = attrRe.exec(attrChunk)) !== null) {
              if (am.index > aLast) {
                lineEl.appendChild(document.createTextNode(attrChunk.slice(aLast, am.index)));
              }
              lineEl.appendChild(el('span', 'tok-attr', am[1]));
              if (am[2]) lineEl.appendChild(document.createTextNode(am[2]));
              if (am[3]) lineEl.appendChild(el('span', 'tok-str', am[3]));
              aLast = am.index + am[0].length;
            }
            if (aLast < attrChunk.length) {
              lineEl.appendChild(document.createTextNode(attrChunk.slice(aLast)));
            }
            lineEl.appendChild(el('span', 'tok-tag', pm[3]));
          }
        }
        last = m.index + m[0].length;
      }
      if (last < lineText.length) {
        lineEl.appendChild(document.createTextNode(lineText.slice(last)));
      }
      return;
    }

    const kwSet = CODE_KEYWORDS[lang] || CODE_KEYWORDS.python;
    const isSql = lang === 'sql';
    let commentPattern = '#.*$';
    if (lang === 'sql') commentPattern = '--.*$|\\/\\*[\\s\\S]*?\\*\\/';
    else if (lang === 'cpp') commentPattern = '\\/\\/.*$|\\/\\*[\\s\\S]*?\\*\\/|#.*$';
    else if (lang === 'css') commentPattern = '\\/\\*[\\s\\S]*?\\*\\/';

    const tokRe = new RegExp(
      `(${commentPattern})|("(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*')|\\b(\\d+(?:\\.\\d+)?)\\b|\\b([A-Za-z_][A-Za-z0-9_]*)\\b`,
      'g'
    );

    let last = 0;
    let m;
    while ((m = tokRe.exec(lineText)) !== null) {
      if (m.index > last) {
        lineEl.appendChild(document.createTextNode(lineText.slice(last, m.index)));
      }
      if (m[1]) {
        lineEl.appendChild(el('span', 'tok-com', m[1]));
      } else if (m[2]) {
        lineEl.appendChild(el('span', 'tok-str', m[2]));
      } else if (m[3]) {
        lineEl.appendChild(el('span', 'tok-num', m[3]));
      } else if (m[4]) {
        const word = m[4];
        const lookup = isSql ? word.toUpperCase() : word;
        const nextChar = lineText[m.index + word.length];
        if (kwSet.has(lookup)) {
          lineEl.appendChild(el('span', 'tok-kw', word));
        } else if (nextChar === '(') {
          lineEl.appendChild(el('span', 'tok-fn', word));
        } else if (lang === 'css') {
          lineEl.appendChild(el('span', 'tok-attr', word));
        } else {
          lineEl.appendChild(document.createTextNode(word));
        }
      }
      last = m.index + m[0].length;
    }
    if (last < lineText.length) {
      lineEl.appendChild(document.createTextNode(lineText.slice(last)));
    }
  }

  function buildCodeBlockElement(codeText, lang) {
    const codeWrap = el('div', 'code-block-wrap');
    const header = el('div', 'code-block-header');
    const normalizedLines = codeText.replace(/\r\n/g, '\n').split('\n');
    header.appendChild(el('span', '', LANG_LABELS[lang] || (lang ? lang.toUpperCase() : 'CODE')));
    header.appendChild(el('span', '', `${normalizedLines.length} dòng`));

    const pre = document.createElement('pre');
    pre.tabIndex = 0;
    pre.setAttribute('aria-label', `Khối mã nguồn ${LANG_LABELS[lang] || lang || ''}`);
    const codeEl = document.createElement('code');

    normalizedLines.forEach((lineStr, idx) => {
      const lineSpan = el('span', 'code-line');
      const ln = el('span', 'code-ln', String(idx + 1));
      ln.setAttribute('aria-hidden', 'true');
      lineSpan.appendChild(ln);
      appendHighlightedLine(lineSpan, lineStr, lang || 'python');
      if (idx < normalizedLines.length - 1) {
        lineSpan.appendChild(document.createTextNode('\n'));
      }
      codeEl.appendChild(lineSpan);
    });

    pre.appendChild(codeEl);
    codeWrap.appendChild(header);
    codeWrap.appendChild(pre);
    return codeWrap;
  }

  /* -------------------- PROGRESS TRACKING -------------------- */
  function recordAnswer(item, chosenDisplayIdx) {
    const q = item.q;
    const isCorrect = chosenDisplayIdx === item.correctIdx;
    const origChoice = item.optOrder[chosenDisplayIdx];
    const prev = state.progress[q.id] || { attempts: 0, wrongCount: 0 };

    state.progress[q.id] = {
      lastChoiceOrig: origChoice,
      isCorrect,
      attempts: prev.attempts + 1,
      wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
      updatedAt: Date.now()
    };

    if (!isCorrect) {
      if (!state.wrongPool.includes(q.id)) state.wrongPool.push(q.id);
    } else {
      const idx = state.wrongPool.indexOf(q.id);
      if (idx !== -1) state.wrongPool.splice(idx, 1);
    }

    saveState();
    updateNavBadge();
  }

  function toggleStar(qId) {
    const idx = state.starred.indexOf(qId);
    if (idx === -1) {
      state.starred.push(qId);
      showToast('Đã thêm vào danh sách câu đánh dấu sao');
      announceSR('Đã đánh dấu sao câu hỏi');
    } else {
      state.starred.splice(idx, 1);
      showToast('Đã bỏ đánh dấu sao');
      announceSR('Đã bỏ đánh dấu sao câu hỏi');
    }
    saveState();
    updateNavBadge();
  }

  function isStarred(qId) {
    return state.starred.includes(qId);
  }

  function updateNavBadge() {
    const total = state.wrongPool.length;
    const badge = $('navReviewBadge');
    if (total > 0) {
      badge.textContent = String(total);
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }
  }

  /* -------------------- VIEW NAVIGATION -------------------- */
  function switchView(viewName, skipScroll) {
    currentView = viewName;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach((b) => {
      const isAct = b.dataset.view === viewName;
      b.classList.toggle('active', isAct);
      if (isAct) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    const target = $(`view-${viewName}`);
    if (target) target.classList.add('active');

    if (viewName === 'dashboard') renderDashboard();
    if (viewName === 'practice') {
      if (practice.active) {
        $('practiceFilterPanel').hidden = true;
        $('practiceWorkspace').hidden = false;
        renderPracticeCurrent();
      } else {
        $('practiceFilterPanel').hidden = false;
        $('practiceWorkspace').hidden = true;
        updatePracticeMatchCount();
      }
    }
    if (viewName === 'exam') {
      if (exam.status === 'active') {
        $('examSetupView').hidden = true;
        $('examResultView').hidden = true;
        $('examActiveView').hidden = false;
        renderExamCurrent();
      } else if (exam.status === 'result' && exam.lastResult) {
        renderExamResult();
      } else {
        renderExamSetup();
      }
    }
    if (viewName === 'review') renderReviewView();

    saveSessionDrafts();
    if (!skipScroll) {
      window.scrollTo({ top: 0 });
    }
  }

  /* -------------------- SAFE DOM QUESTION CARD RENDERER -------------------- */
  function buildQuestionCardElement(item, opts) {
    const {
      number,
      total,
      selectedChoice,
      reveal,
      readOnly,
      onChoose
    } = opts;

    const q = item.q;
    const topic = TOPIC_MAP.get(q.topic);
    const frag = document.createDocumentFragment();

    // 1. Metadata bar
    const metaBar = el('div', 'q-meta');
    const metaLeft = el('div', 'q-meta-left');
    metaLeft.appendChild(el('span', 'q-number', `Câu ${number}${total ? ' / ' + total : ''}`));
    if (topic) metaLeft.appendChild(el('span', 'pill pill-accent', topic.code));
    metaLeft.appendChild(el('span', `pill pill-diff-${q.difficulty}`, DIFF_LABELS[q.difficulty] || `Mức ${q.difficulty}`));
    if (q.sub) metaLeft.appendChild(el('span', 'pill pill-neutral', getSubLabel(q.topic, q.sub)));
    if (q.lang && LANG_LABELS[q.lang]) metaLeft.appendChild(el('span', 'pill pill-neutral', LANG_LABELS[q.lang]));
    if (q.svg) metaLeft.appendChild(el('span', 'pill pill-svg', 'Sơ đồ SVG'));

    metaBar.appendChild(metaLeft);
    metaBar.appendChild(el('span', 'q-id-tag', q.id));
    frag.appendChild(metaBar);

    // 2. Question prompt (Rich formatted via safe DOM nodes!)
    const promptEl = el('div', 'q-prompt');
    appendRichText(promptEl, q.question);
    frag.appendChild(promptEl);

    // 3. Code block (Safe DOM syntax highlighter with line numbers & horizontal scroll)
    if (q.code && q.code.trim() !== '') {
      frag.appendChild(buildCodeBlockElement(q.code, q.lang));
    }

    // 4. Inline SVG diagram (ONLY trusted field using innerHTML!)
    if (q.svg && q.svg.trim() !== '') {
      const stage = el('div', 'svg-stage');
      stage.innerHTML = q.svg;
      frag.appendChild(stage);
    }

    // 5. Options list (with non-color status badges + ARIA states + rich formatting)
    const hasSelected = typeof selectedChoice === 'number';
    const isCorrect = hasSelected && selectedChoice === item.correctIdx;
    const isPureCodeOpt = (q.lang === 'python' || q.lang === 'cpp' || q.lang === 'sql' || q.lang === 'html' || q.lang === 'css') &&
      item.displayOptions.every((o) => o.includes('\n') || /^(SELECT |INSERT |UPDATE |DELETE |CREATE |def |for |while |if |<[a-zA-Z!/])/i.test(o.trim()));

    const optList = el('div', 'options-list');
    optList.setAttribute('role', 'group');
    optList.setAttribute('aria-label', `Các phương án trả lời cho câu ${number}`);

    item.displayOptions.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const classes = ['option-btn'];
      let statusTag = null;

      if (reveal) {
        if (idx === item.correctIdx) {
          classes.push('correct');
          statusTag = el('span', 'option-status-tag tag-correct', hasSelected && idx === selectedChoice ? '✓ Đáp án đúng (Bạn chọn)' : '✓ Đáp án đúng');
        } else if (hasSelected && idx === selectedChoice) {
          classes.push('wrong');
          statusTag = el('span', 'option-status-tag tag-wrong', '✕ Chưa đúng (Bạn chọn)');
        }
      } else if (hasSelected && idx === selectedChoice) {
        classes.push('selected');
        statusTag = el('span', 'option-status-tag tag-selected', '● Đã chọn');
      }

      btn.className = classes.join(' ');
      if (!readOnly) {
        btn.setAttribute('aria-pressed', String(hasSelected && idx === selectedChoice));
      } else {
        btn.disabled = true;
      }

      btn.appendChild(el('span', 'option-letter', LETTERS[idx]));

      const contentCol = el('span', 'option-content');
      const textSpan = el('span', isPureCodeOpt ? 'option-text is-code-opt' : 'option-text');
      if (isPureCodeOpt) {
        textSpan.textContent = optText;
      } else {
        appendRichText(textSpan, optText);
      }
      contentCol.appendChild(textSpan);
      if (statusTag) contentCol.appendChild(statusTag);
      btn.appendChild(contentCol);

      if (!readOnly && typeof onChoose === 'function') {
        btn.addEventListener('click', () => onChoose(idx));
      }
      optList.appendChild(btn);
    });
    frag.appendChild(optList);

    // 6. Explanation & Source (Rich formatted via safe DOM nodes!)
    if (reveal) {
      const expBox = el('div', 'explanation-box' + (hasSelected ? (isCorrect ? ' exp-correct' : ' exp-wrong') : ''));
      const statusTitle = hasSelected
        ? (isCorrect
          ? `✓ Chính xác! Đáp án đúng là ${LETTERS[item.correctIdx]}`
          : `✕ Chưa đúng (bạn chọn ${LETTERS[selectedChoice]}). Đáp án đúng là ${LETTERS[item.correctIdx]}`)
        : `ⓘ Chưa trả lời — Đáp án đúng là ${LETTERS[item.correctIdx]}`;

      expBox.appendChild(el('div', 'explanation-title', statusTitle));
      const expBody = el('div', 'explanation-body');
      appendRichText(expBody, q.explanation || '');
      expBox.appendChild(expBody);
      if (q.source) {
        expBox.appendChild(el('div', 'explanation-source', `Căn cứ / Nguồn: ${q.source}`));
      }
      frag.appendChild(expBox);
    }

    return frag;
  }

  /* -------------------- PALETTE BUTTON HELPER (NON-COLOR + ARIA) -------------------- */
  function buildPaletteButton(index, stateInfo, onClick) {
    const { isCurrent, isFlagged, status } = stateInfo;
    // status: 'unanswered' | 'answered' | 'correct' | 'wrong'
    const btn = el('button', 'pal-btn');
    btn.type = 'button';
    if (isCurrent) {
      btn.classList.add('current');
      btn.setAttribute('aria-current', 'step');
    }
    if (status === 'answered') btn.classList.add('answered');
    if (status === 'correct') btn.classList.add('correct');
    if (status === 'wrong') btn.classList.add('wrong');

    btn.appendChild(el('span', 'pal-num', String(index + 1)));

    let markChar = '';
    let statusLabel = 'Chưa trả lời';
    if (status === 'correct') {
      markChar = '✓';
      statusLabel = 'Trả lời đúng';
    } else if (status === 'wrong') {
      markChar = '✕';
      statusLabel = 'Trả lời sai';
    } else if (status === 'answered') {
      markChar = '•';
      statusLabel = 'Đã chọn đáp án';
    }

    if (markChar) {
      const markEl = el('span', 'pal-mark', markChar);
      markEl.setAttribute('aria-hidden', 'true');
      btn.appendChild(markEl);
    }

    if (isFlagged) {
      const flagEl = el('span', 'pal-flag', '⚑');
      flagEl.setAttribute('aria-hidden', 'true');
      btn.appendChild(flagEl);
    }

    const labelParts = [`Câu ${index + 1}`, statusLabel];
    if (isCurrent) labelParts.push('Đang xem');
    if (isFlagged) labelParts.push('Đã gắn cờ xem lại');
    btn.setAttribute('aria-label', labelParts.join(', '));

    btn.addEventListener('click', onClick);
    return btn;
  }

  /* -------------------- DASHBOARD RENDER -------------------- */
  function renderResumeBanner() {
    const banner = $('resumeSessionBanner');
    if (!banner) return;
    banner.textContent = '';

    if (exam.status === 'active' && exam.items.length > 0) {
      banner.hidden = false;
      const answered = Object.keys(exam.answers).length;
      const timeStr = exam.durationSec > 0 ? ` • Còn ${formatTime(exam.remainingSec)}` : '';
      const info = el('div', 'resume-banner-info');
      info.appendChild(el('strong', '', 'Đang có bài Thi thử 24 câu chưa nộp'));
      info.appendChild(el('span', 'muted', `Đã trả lời ${answered}/${exam.items.length} câu (đang ở câu ${exam.index + 1})${timeStr}`));

      const acts = el('div', 'resume-banner-actions');
      const resumeBtn = el('button', 'btn btn-primary btn-sm', 'Tiếp tục làm bài thi →');
      resumeBtn.type = 'button';
      resumeBtn.addEventListener('click', () => switchView('exam'));
      acts.appendChild(resumeBtn);

      banner.append(info, acts);
      return;
    }

    if (practice.active && !practice.submitted && practice.items.length > 0) {
      banner.hidden = false;
      const answered = Object.keys(practice.answers).length;
      const info = el('div', 'resume-banner-info');
      info.appendChild(el('strong', '', `Phiên luyện tập đang mở: ${practice.title}`));
      info.appendChild(el('span', 'muted', `Đã làm ${answered}/${practice.items.length} câu (đang ở câu ${practice.index + 1})`));

      const acts = el('div', 'resume-banner-actions');
      const resumeBtn = el('button', 'btn btn-primary btn-sm', 'Tiếp tục luyện tập →');
      resumeBtn.type = 'button';
      resumeBtn.addEventListener('click', () => switchView('practice'));
      acts.appendChild(resumeBtn);

      banner.append(info, acts);
      return;
    }

    banner.hidden = true;
  }

  function renderDashboard() {
    renderResumeBanner();

    const totalBank = ALL_QUESTIONS.length;
    const answeredIds = Object.keys(state.progress).filter((id) => QUESTION_MAP.has(id));
    const answeredCount = answeredIds.length;
    const correctCount = answeredIds.filter((id) => state.progress[id].isCorrect).length;
    const accuracy = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;
    const pctDone = totalBank ? Math.round((answeredCount / totalBank) * 100) : 0;
    const bestExam = state.examHistory.length
      ? Math.max(...state.examHistory.map((h) => h.score))
      : null;

    const statsEl = $('dashboardStats');
    statsEl.textContent = '';
    const tiles = [
      { label: 'Tiến độ ngân hàng', val: `${answeredCount} / ${totalBank}`, sub: `Hoàn thành ${pctDone}% toàn kho`, color: '' },
      { label: 'Tỉ lệ làm đúng', val: `${accuracy}%`, sub: `${correctCount} câu đúng gần nhất`, color: 'var(--success)' },
      { label: 'Cần ôn lại / Đánh dấu', val: `${state.wrongPool.length} / ${state.starred.length}`, sub: `${state.wrongPool.length} câu sai • ${state.starred.length} sao`, color: 'var(--warning)' },
      { label: 'Điểm thi thử cao nhất', val: bestExam !== null ? `${formatScore(bestExam)} / 6,0` : '—', sub: `${state.examHistory.length} lần thi thử`, color: 'var(--primary-text)' }
    ];
    tiles.forEach((t) => {
      const tile = el('div', 'stat-tile');
      tile.appendChild(el('span', 'stat-label', t.label));
      const v = el('span', 'stat-value', t.val);
      if (t.color) v.style.color = t.color;
      tile.appendChild(v);
      tile.appendChild(el('span', 'stat-sub', t.sub));
      statsEl.appendChild(tile);
    });

    $('bankTotalMeta').textContent = `Tổng ngân hàng: ${totalBank} câu hỏi trắc nghiệm (mức Hiểu)`;

    // 7 Topic Cards
    const grid = $('topicsGrid');
    grid.textContent = '';
    TOPICS.forEach((t) => {
      const qs = t.questions;
      const total = qs.length;
      let done = 0, right = 0, wrong = 0, stars = 0, svgCnt = 0;
      qs.forEach((q) => {
        if (q.svg) svgCnt++;
        if (state.starred.includes(q.id)) stars++;
        if (state.wrongPool.includes(q.id)) wrong++;
        const p = state.progress[q.id];
        if (p) {
          done++;
          if (p.isCorrect) right++;
        }
      });
      const pct = total ? Math.round((done / total) * 100) : 0;
      const acc = done ? Math.round((right / done) * 100) : 0;

      const card = el('article', 'topic-card');
      card.style.setProperty('--topic-bar', t.color);

      const top = el('div', 'topic-card-top');
      const left = el('div');
      left.appendChild(el('span', 'topic-code', t.code));
      left.appendChild(el('h3', '', t.title));
      top.appendChild(left);
      top.appendChild(el('span', 'topic-weight', `${t.examCount} câu • ${formatScore(t.examPoints)}đ`));
      card.appendChild(top);

      card.appendChild(el('p', 'topic-desc', t.description));

      const progBox = el('div');
      const metrics = el('div', 'topic-metrics');
      metrics.style.marginBottom = '6px';
      metrics.appendChild(el('span', '', `Đã làm: ${done}/${total} (${pct}%)`));
      metrics.appendChild(el('span', '', `Đúng: ${done ? acc + '%' : '—'}`));
      progBox.appendChild(metrics);

      const track = el('div', 'progress-track');
      track.setAttribute('role', 'progressbar');
      track.setAttribute('aria-label', `Tiến độ chủ đề ${t.title}`);
      track.setAttribute('aria-valuemin', '0');
      track.setAttribute('aria-valuemax', String(total));
      track.setAttribute('aria-valuenow', String(done));
      const fill = el('div', 'progress-fill');
      fill.style.width = `${pct}%`;
      track.appendChild(fill);
      progBox.appendChild(track);
      card.appendChild(progBox);

      const footer = el('div', 'topic-card-footer');
      footer.appendChild(el('span', 'topic-footer-meta', `${svgCnt ? svgCnt + ' SVG • ' : ''}${wrong} sai • ${stars} sao`));

      const btn = el('button', 'btn btn-primary btn-sm', 'Luyện ngay →');
      btn.type = 'button';
      btn.setAttribute('aria-label', `Luyện ngay chủ đề ${t.title}`);
      btn.addEventListener('click', () => {
        $('filterTopic').value = t.id;
        populateSubFilter(t.id);
        $('filterSub').value = 'all';
        $('filterDifficulty').value = 'all';
        $('filterLang').value = 'all';
        $('filterStatus').value = 'all';
        startPracticeSession();
        switchView('practice');
      });
      footer.appendChild(btn);
      card.appendChild(footer);

      grid.appendChild(card);
    });

    // Matrix Summary Table
    const tbody = $('matrixSummaryBody');
    tbody.textContent = '';
    TOPICS.forEach((t) => {
      const tr = document.createElement('tr');
      const td1 = document.createElement('td');
      td1.textContent = `${t.code}: ${t.shortTitle}`;
      const td2 = document.createElement('td');
      td2.textContent = t.grade;
      const td3 = el('td', 'num', String(t.examCount));
      const td4 = el('td', 'num', formatScore(t.examPoints));
      tr.append(td1, td2, td3, td4);
      tbody.appendChild(tr);
    });

    // Exam History
    const histEl = $('examHistoryList');
    const clearBtn = $('btnClearHistory');
    histEl.textContent = '';
    if (!state.examHistory.length) {
      clearBtn.hidden = true;
      histEl.appendChild(el('div', 'empty-state', 'Chưa có bài thi thử nào. Hãy thử sức với đề chuẩn 24 câu (6,0 điểm)!'));
    } else {
      clearBtn.hidden = false;
      state.examHistory.slice(0, 6).forEach((h) => {
        const dt = new Date(h.date);
        const dateStr = `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}/${dt.getFullYear()} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
        const row = el('div', 'history-item');
        const info = el('div');
        info.appendChild(el('strong', '', `${h.correctCount}/${h.total} câu đúng`));
        info.appendChild(el('div', 'history-meta', `${dateStr} • Làm trong ${formatTime(h.durationUsedSec || 0)}`));
        row.appendChild(info);
        row.appendChild(el('div', 'history-score', `${formatScore(h.score)} / 6,00đ`));
        histEl.appendChild(row);
      });
    }
  }

  /* -------------------- MODE 1: PRACTICE -------------------- */
  function initFilterOptions() {
    const topicSelect = $('filterTopic');
    const revSelect = $('reviewTopicFilter');
    topicSelect.textContent = '';
    revSelect.textContent = '';

    topicSelect.appendChild(new Option(`Tất cả 7 chủ đề (${ALL_QUESTIONS.length} câu)`, 'all'));
    revSelect.appendChild(new Option('Tất cả 7 chủ đề', 'all'));

    TOPICS.forEach((t) => {
      topicSelect.appendChild(new Option(`${t.code} — ${t.title} (${t.questions.length} câu)`, t.id));
      revSelect.appendChild(new Option(`${t.code} — ${t.title}`, t.id));
    });

    populateSubFilter('all');
    $('chkInstantFeedback').checked = state.settings.instantFeedback;
    $('chkShufflePractice').checked = state.settings.shufflePractice;
  }

  function populateSubFilter(topicId) {
    const subSelect = $('filterSub');
    subSelect.textContent = '';
    subSelect.appendChild(new Option('Tất cả nhóm kiến thức', 'all'));

    const list = topicId === 'all' ? TOPICS : TOPICS.filter((t) => t.id === topicId);
    list.forEach((t) => {
      Object.entries(t.subs).forEach(([key, label]) => {
        const cnt = t.questions.filter((q) => q.sub === key).length;
        const text = topicId === 'all' ? `[${t.code}] ${label} (${cnt})` : `${label} (${cnt} câu)`;
        subSelect.appendChild(new Option(text, `${t.id}::${key}`));
      });
    });
  }

  function getFilteredPracticeQuestions() {
    const topicVal = $('filterTopic').value;
    const subVal = $('filterSub').value;
    const diffVal = $('filterDifficulty').value;
    const langVal = $('filterLang').value;
    const statusVal = $('filterStatus').value;

    return ALL_QUESTIONS.filter((q) => {
      if (topicVal !== 'all' && q.topic !== topicVal) return false;
      if (subVal !== 'all') {
        const [tId, sKey] = subVal.split('::');
        if (q.topic !== tId || q.sub !== sKey) return false;
      }
      if (diffVal !== 'all' && String(q.difficulty) !== diffVal) return false;
      if (langVal !== 'all') {
        if (langVal === 'svg') {
          if (!q.svg) return false;
        } else if (q.lang !== langVal) {
          return false;
        }
      }
      if (statusVal === 'unanswered' && state.progress[q.id]) return false;
      if (statusVal === 'wrong' && !state.wrongPool.includes(q.id)) return false;
      if (statusVal === 'starred' && !state.starred.includes(q.id)) return false;
      return true;
    });
  }

  function updatePracticeMatchCount() {
    const matched = getFilteredPracticeQuestions();
    $('practiceMatchCount').textContent = `Tìm thấy ${matched.length} câu hỏi phù hợp với bộ lọc hiện tại.`;
  }

  function startPracticeSession(customQuestions, customTitle) {
    let list = customQuestions ? customQuestions.slice() : getFilteredPracticeQuestions();
    if (!list.length) {
      showToast('Không có câu hỏi nào phù hợp bộ lọc. Hãy thử điều chỉnh lại!');
      return;
    }

    const shouldShuffle = $('chkShufflePractice').checked;
    if (shouldShuffle) list = shuffle(list);

    if (!customQuestions) {
      const limitVal = $('filterLimit').value;
      if (limitVal !== 'all') list = list.slice(0, parseInt(limitVal, 10));
    }

    practice.active = true;
    practice.items = list.map((q) => buildSessionItem(q, shouldShuffle));
    practice.index = 0;
    practice.answers = {};
    practice.flagged = new Set();
    practice.instant = $('chkInstantFeedback').checked;
    practice.submitted = false;
    practice.title = customTitle || buildPracticeTitle();

    $('practiceFilterPanel').hidden = true;
    $('practiceWorkspace').hidden = false;
    $('pracSummaryBanner').hidden = true;
    renderPracticeCurrent();
    saveSessionDrafts();
  }

  function buildPracticeTitle() {
    const topicVal = $('filterTopic').value;
    if (topicVal === 'all') return 'Luyện tập tổng hợp';
    const t = TOPIC_MAP.get(topicVal);
    return t ? `${t.code} — ${t.shortTitle}` : 'Luyện tập';
  }

  function renderPracticeCurrent() {
    const item = practice.items[practice.index];
    if (!item) return;

    const total = practice.items.length;
    const chosen = practice.answers[item.q.id];
    const hasChosen = typeof chosen === 'number';
    const reveal = practice.submitted || (practice.instant && hasChosen);
    const readOnly = practice.submitted || (practice.instant && hasChosen);
    const answeredCnt = Object.keys(practice.answers).length;

    $('pracSessionLabel').textContent = practice.title;
    $('pracProgressText').textContent = `Câu ${practice.index + 1} / ${total} • Đã làm ${answeredCnt}/${total}`;
    $('btnPracSubmitBatch').hidden = practice.instant || practice.submitted;

    const progBar = $('pracProgressBar');
    const progFill = $('pracProgressFill');
    if (progBar && progFill) {
      const pct = total ? Math.round((answeredCnt / total) * 100) : 0;
      progBar.setAttribute('aria-valuemax', String(total));
      progBar.setAttribute('aria-valuenow', String(answeredCnt));
      progFill.style.width = `${pct}%`;
    }

    const card = $('pracQuestionCard');
    card.textContent = '';
    card.appendChild(buildQuestionCardElement(item, {
      number: practice.index + 1,
      total,
      selectedChoice: chosen,
      reveal,
      readOnly,
      onChoose: handlePracticeChoose
    }));

    $('btnPracPrev').disabled = practice.index === 0;
    $('btnPracNext').disabled = practice.index === total - 1;

    const starred = isStarred(item.q.id);
    $('btnPracStar').textContent = starred ? '★ Đã đánh dấu sao' : '☆ Đánh dấu sao';
    $('btnPracStar').setAttribute('aria-pressed', String(starred));

    const flagged = practice.flagged.has(item.q.id);
    $('btnPracFlag').textContent = flagged ? '⚑ Đã gắn cờ' : '⚑ Gắn cờ';
    $('btnPracFlag').setAttribute('aria-pressed', String(flagged));

    renderPracticePalette();
  }

  function handlePracticeChoose(displayIdx) {
    const item = practice.items[practice.index];
    if (!item || practice.submitted) return;
    if (practice.instant && typeof practice.answers[item.q.id] === 'number') return;

    practice.answers[item.q.id] = displayIdx;
    if (practice.instant) {
      recordAnswer(item, displayIdx);
      const isRight = displayIdx === item.correctIdx;
      announceSR(isRight
        ? `Bạn chọn ${LETTERS[displayIdx]}. Chính xác!`
        : `Bạn chọn ${LETTERS[displayIdx]}. Chưa đúng, đáp án đúng là ${LETTERS[item.correctIdx]}.`);
    } else {
      announceSR(`Đã chọn phương án ${LETTERS[displayIdx]} cho câu ${practice.index + 1}`);
    }
    renderPracticeCurrent();
    saveSessionDrafts();
  }

  function requestSubmitPracticeBatch() {
    if (practice.submitted) return;
    openSubmitCheckDialog({
      modeTitle: 'Nộp phiên luyện tập & chấm điểm',
      items: practice.items,
      answers: practice.answers,
      flagged: practice.flagged,
      onJump: (idx) => {
        practice.index = idx;
        renderPracticeCurrent();
        saveSessionDrafts();
      },
      onConfirm: finalizePracticeBatch
    });
  }

  function finalizePracticeBatch() {
    practice.submitted = true;
    let right = 0, answered = 0;
    practice.items.forEach((item) => {
      const c = practice.answers[item.q.id];
      if (typeof c === 'number') {
        answered++;
        recordAnswer(item, c);
        if (c === item.correctIdx) right++;
      }
    });

    const total = practice.items.length;
    const pct = total ? Math.round((right / total) * 100) : 0;
    const banner = $('pracSummaryBanner');
    banner.hidden = false;
    banner.textContent = '';

    const left = el('div');
    left.appendChild(el('strong', '', `Kết quả phiên luyện tập: ${right} / ${total} câu đúng (${pct}%)`));
    left.appendChild(el('div', 'muted', `Đã trả lời ${answered}/${total} câu. Nhấn từng số câu ở bảng bên để xem lời giải chi tiết.`));

    const newBtn = el('button', 'btn btn-primary btn-sm', 'Luyện phiên mới');
    newBtn.type = 'button';
    newBtn.addEventListener('click', () => {
      practice.active = false;
      $('practiceWorkspace').hidden = true;
      $('practiceFilterPanel').hidden = false;
      updatePracticeMatchCount();
      saveSessionDrafts();
    });

    banner.append(left, newBtn);
    renderPracticeCurrent();
    saveSessionDrafts();
    showToast(`Đã nộp phiên luyện tập: ${right}/${total} câu đúng!`);
  }

  function renderPracticePalette() {
    const answeredCnt = Object.keys(practice.answers).length;
    $('pracPaletteStat').textContent = `${answeredCnt}/${practice.items.length} đã làm`;
    const pal = $('pracPalette');
    pal.textContent = '';

    practice.items.forEach((item, i) => {
      const c = practice.answers[item.q.id];
      const hasC = typeof c === 'number';
      let status = 'unanswered';
      if (practice.submitted || (practice.instant && hasC)) {
        if (hasC) status = c === item.correctIdx ? 'correct' : 'wrong';
      } else if (hasC) {
        status = 'answered';
      }

      const btn = buildPaletteButton(i, {
        isCurrent: i === practice.index,
        isFlagged: practice.flagged.has(item.q.id),
        status
      }, () => {
        practice.index = i;
        renderPracticeCurrent();
        saveSessionDrafts();
        announceSR(`Chuyển đến câu ${i + 1}`);
      });
      pal.appendChild(btn);
    });
  }

  /* -------------------- MODE 2: MOCK EXAM (24 QUESTIONS — 6.0 PTS) -------------------- */
  function renderExamSetup() {
    $('examSetupView').hidden = false;
    $('examActiveView').hidden = true;
    $('examResultView').hidden = true;

    const wrap = $('examMatrixPreview');
    wrap.textContent = '';
    TOPICS.forEach((t) => {
      const card = el('div', 'matrix-mini-card');
      card.style.setProperty('--topic-bar', t.color);
      card.appendChild(el('strong', '', `${t.code} • ${t.shortTitle}`));
      card.appendChild(el('span', '', `${t.examCount} câu (${formatScore(t.examPoints)}đ) • Kho: ${t.questions.length} câu`));
      wrap.appendChild(card);
    });
  }

  // Strictly preserves the original 2-2-4-2-2-6-6 question picking & difficulty stratification
  function pickQuestionsForTopic(topic, count, mixMode) {
    const pool = topic.questions.slice();
    if (mixMode === 'random') return shuffle(pool).slice(0, count);

    const d1 = shuffle(pool.filter((q) => q.difficulty === 1));
    const d2 = shuffle(pool.filter((q) => q.difficulty === 2));
    const d3 = shuffle(pool.filter((q) => q.difficulty === 3));

    const chosen = [];
    const pick = (arr, n) => {
      for (let i = 0; i < n && arr.length; i++) chosen.push(arr.pop());
    };

    if (mixMode === 'hard') {
      const n3 = Math.max(1, Math.round(count * 0.4));
      pick(d3, n3);
      pick(d2, count - n3);
    } else {
      if (count === 2) {
        pick(d1, 1);
        pick(Math.random() < 0.7 ? d2 : d3, 1);
      } else if (count === 4) {
        pick(d1, 1);
        pick(d2, 2);
        pick(d3, 1);
      } else if (count === 6) {
        pick(d1, 2);
        pick(d2, 3);
        pick(d3, 1);
      } else {
        const n1 = Math.round(count * 0.3);
        const n3 = Math.round(count * 0.2);
        pick(d1, n1);
        pick(d2, count - n1 - n3);
        pick(d3, n3);
      }
    }

    const usedIds = new Set(chosen.map((q) => q.id));
    const rest = shuffle(pool.filter((q) => !usedIds.has(q.id)));
    while (chosen.length < count && rest.length) chosen.push(rest.pop());
    return chosen;
  }

  function beginMockExam() {
    const minutes = parseInt($('examDurationSelect').value, 10);
    const mixMode = $('examDifficultyMix').value;

    const pickedAll = [];
    TOPICS.forEach((t) => {
      pickedAll.push(...pickQuestionsForTopic(t, t.examCount, mixMode));
    });

    if (!pickedAll.length) {
      showToast('Ngân hàng câu hỏi chưa được nạp!');
      return;
    }

    exam.status = 'active';
    exam.items = shuffle(pickedAll).map((q) => buildSessionItem(q, true));
    exam.index = 0;
    exam.answers = {};
    exam.flagged = new Set();
    exam.durationSec = minutes * 60;
    exam.remainingSec = minutes * 60;
    exam.startedAt = Date.now();
    exam.reviewFilter = 'all';
    exam.lastResult = null;

    $('examSetupView').hidden = true;
    $('examResultView').hidden = true;
    $('examActiveView').hidden = false;

    startExamTimer();
    renderExamCurrent();
    saveSessionDrafts();
    showToast(`Bắt đầu đề thi thử ${exam.items.length} câu (thang 6,0 điểm)!`);
    announceSR(`Đã bắt đầu đề thi thử ${exam.items.length} câu.`);
  }

  function startExamTimer() {
    if (exam.timerId) clearInterval(exam.timerId);
    const timerBox = $('examTimerBox');
    const display = $('examTimerDisplay');
    timerBox.classList.remove('warning');

    if (exam.durationSec === 0) {
      display.textContent = 'Không giới hạn';
      return;
    }

    if (exam.remainingSec <= 300) timerBox.classList.add('warning');
    display.textContent = formatTime(exam.remainingSec);

    exam.timerId = setInterval(() => {
      exam.remainingSec--;
      display.textContent = formatTime(exam.remainingSec);
      if (exam.remainingSec <= 300) timerBox.classList.add('warning');
      saveSessionDrafts();

      if (exam.remainingSec <= 0) {
        clearInterval(exam.timerId);
        exam.timerId = null;
        closeModal('confirmSubmitModal');
        showToast('Hết giờ làm bài! Hệ thống tự động nộp bài.');
        finalizeMockExam();
      }
    }, 1000);
  }

  function renderExamCurrent() {
    const item = exam.items[exam.index];
    if (!item) return;

    const total = exam.items.length;
    const chosen = exam.answers[item.q.id];
    const answeredCount = Object.keys(exam.answers).length;

    $('examAnsweredCount').textContent = `${answeredCount} / ${total} câu`;
    $('examFlagCount').textContent = `${exam.flagged.size} gắn cờ`;

    const progBar = $('examProgressBar');
    const progFill = $('examProgressFill');
    if (progBar && progFill) {
      const pct = total ? Math.round((answeredCount / total) * 100) : 0;
      progBar.setAttribute('aria-valuemax', String(total));
      progBar.setAttribute('aria-valuenow', String(answeredCount));
      progFill.style.width = `${pct}%`;
    }

    const card = $('examQuestionCard');
    card.textContent = '';
    card.appendChild(buildQuestionCardElement(item, {
      number: exam.index + 1,
      total,
      selectedChoice: chosen,
      reveal: false,
      readOnly: false,
      onChoose: (idx) => {
        exam.answers[item.q.id] = idx;
        renderExamCurrent();
        saveSessionDrafts();
        announceSR(`Đã chọn phương án ${LETTERS[idx]} cho câu ${exam.index + 1}`);
      }
    }));

    $('btnExamPrev').disabled = exam.index === 0;
    $('btnExamNext').disabled = exam.index === total - 1;

    const starred = isStarred(item.q.id);
    $('btnExamStar').textContent = starred ? '★ Đã đánh dấu sao' : '☆ Đánh dấu sao';
    $('btnExamStar').setAttribute('aria-pressed', String(starred));

    const flagged = exam.flagged.has(item.q.id);
    $('btnExamFlag').textContent = flagged ? '⚑ Đã gắn cờ xem lại' : '⚑ Gắn cờ xem lại';
    $('btnExamFlag').setAttribute('aria-pressed', String(flagged));

    const pal = $('examPalette');
    pal.textContent = '';
    exam.items.forEach((it, i) => {
      const hasAns = typeof exam.answers[it.q.id] === 'number';
      const btn = buildPaletteButton(i, {
        isCurrent: i === exam.index,
        isFlagged: exam.flagged.has(it.q.id),
        status: hasAns ? 'answered' : 'unanswered'
      }, () => {
        exam.index = i;
        renderExamCurrent();
        saveSessionDrafts();
        announceSR(`Chuyển đến câu ${i + 1}`);
      });
      pal.appendChild(btn);
    });
  }

  /* -------------------- ACCESSIBLE PRE-SUBMIT CHECK DIALOG -------------------- */
  function openSubmitCheckDialog(cfg) {
    const { modeTitle, items, answers, flagged, onJump, onConfirm } = cfg;
    const total = items.length;
    const unansweredIndices = [];
    const flaggedIndices = [];

    items.forEach((it, idx) => {
      if (typeof answers[it.q.id] !== 'number') unansweredIndices.push(idx);
      if (flagged.has(it.q.id)) flaggedIndices.push(idx);
    });

    const answeredCount = total - unansweredIndices.length;
    $('confirmSubmitTitle').textContent = modeTitle || 'Kiểm tra trước khi nộp bài';

    const body = $('confirmSubmitBody');
    body.textContent = '';

    const summaryP = el('p', '');
    summaryP.style.marginTop = '0';
    if (unansweredIndices.length > 0) {
      summaryP.textContent = `Bạn đã trả lời ${answeredCount}/${total} câu — còn ${unansweredIndices.length} câu bỏ trống. Nhấn vào số câu bên dưới để quay lại bổ sung trước khi nộp:`;
    } else if (flaggedIndices.length > 0) {
      summaryP.textContent = `Bạn đã trả lời đủ ${total}/${total} câu, nhưng còn ${flaggedIndices.length} câu đang gắn cờ xem lại:`;
    } else {
      summaryP.textContent = `Bạn đã hoàn thành đầy đủ ${total}/${total} câu hỏi và không còn câu nào gắn cờ. Bạn có chắc chắn muốn nộp bài để chấm điểm ngay?`;
    }
    body.appendChild(summaryP);

    if (unansweredIndices.length > 0) {
      const grp = el('div', 'submit-check-group');
      grp.appendChild(el('h4', '', `Câu bỏ trống (${unansweredIndices.length} câu):`));
      const chips = el('div', 'jump-chips');
      unansweredIndices.forEach((qIdx) => {
        const chip = el('button', 'jump-chip', `Câu ${qIdx + 1}`);
        chip.type = 'button';
        chip.setAttribute('aria-label', `Chuyển tới câu ${qIdx + 1} đang bỏ trống`);
        chip.addEventListener('click', () => {
          closeModal('confirmSubmitModal', true);
          onJump(qIdx);
        });
        chips.appendChild(chip);
      });
      grp.appendChild(chips);
      body.appendChild(grp);
    }

    if (flaggedIndices.length > 0) {
      const grp = el('div', 'submit-check-group');
      grp.appendChild(el('h4', '', `Câu gắn cờ xem lại (${flaggedIndices.length} câu):`));
      const chips = el('div', 'jump-chips');
      flaggedIndices.forEach((qIdx) => {
        const chip = el('button', 'jump-chip', `⚑ Câu ${qIdx + 1}`);
        chip.type = 'button';
        chip.setAttribute('aria-label', `Chuyển tới câu ${qIdx + 1} đang gắn cờ xem lại`);
        chip.addEventListener('click', () => {
          closeModal('confirmSubmitModal', true);
          onJump(qIdx);
        });
        chips.appendChild(chip);
      });
      grp.appendChild(chips);
      body.appendChild(grp);
    }

    pendingSubmitAction = onConfirm;
    openModal('confirmSubmitModal');
  }

  function requestFinishMockExam() {
    if (exam.status !== 'active') return;
    openSubmitCheckDialog({
      modeTitle: 'Kiểm tra bài thi thử trước khi nộp',
      items: exam.items,
      answers: exam.answers,
      flagged: exam.flagged,
      onJump: (idx) => {
        exam.index = idx;
        renderExamCurrent();
        saveSessionDrafts();
      },
      onConfirm: finalizeMockExam
    });
  }

  // Strictly preserves the original 0.25 pt/question scoring & topic breakdown logic
  function finalizeMockExam() {
    if (exam.timerId) {
      clearInterval(exam.timerId);
      exam.timerId = null;
    }

    const total = exam.items.length;
    const durationUsedSec = exam.durationSec > 0
      ? Math.max(1, exam.durationSec - exam.remainingSec)
      : Math.round((Date.now() - (exam.startedAt || Date.now())) / 1000);

    let correctCount = 0;
    const byTopic = {};
    TOPICS.forEach((t) => {
      byTopic[t.id] = { topicId: t.id, correct: 0, total: 0 };
    });

    exam.items.forEach((item) => {
      const q = item.q;
      const c = exam.answers[q.id];
      if (byTopic[q.topic]) byTopic[q.topic].total++;
      if (typeof c === 'number') {
        recordAnswer(item, c);
        if (c === item.correctIdx) {
          correctCount++;
          if (byTopic[q.topic]) byTopic[q.topic].correct++;
        }
      } else if (!state.wrongPool.includes(q.id)) {
        state.wrongPool.push(q.id);
      }
    });

    const score = correctCount * 0.25;
    const result = {
      date: Date.now(),
      score,
      correctCount,
      total,
      durationUsedSec,
      breakdown: Object.values(byTopic)
    };

    state.examHistory.unshift(result);
    if (state.examHistory.length > 30) state.examHistory = state.examHistory.slice(0, 30);
    saveState();
    updateNavBadge();

    exam.status = 'result';
    exam.lastResult = result;
    saveSessionDrafts();
    renderExamResult();
    window.scrollTo({ top: 0 });
    announceSR(`Đã nộp bài thi thử. Đạt ${formatScore(score)} trên 6,00 điểm, đúng ${correctCount} trên ${total} câu.`);
  }

  function renderExamResult() {
    $('examSetupView').hidden = true;
    $('examActiveView').hidden = true;
    $('examResultView').hidden = false;

    const res = exam.lastResult;
    if (!res) {
      renderExamSetup();
      return;
    }
    const pct = Math.round((res.correctCount / res.total) * 100);
    let rankText = 'Cần ôn củng cố nền tảng theo chủ đề';
    if (res.score >= 5.5) rankText = 'Xuất sắc — Nắm vững kiến thức toàn ma trận!';
    else if (res.score >= 4.75) rankText = 'Giỏi — Nền tảng tốt, cần rà thêm vài câu mức Khá/Khó';
    else if (res.score >= 3.75) rankText = 'Khá — Hãy luyện tập thêm các chủ đề còn hổng';

    const hero = $('examResultHero');
    hero.textContent = '';

    const left = el('div');
    left.appendChild(el('span', 'pill pill-accent', 'Kết quả Thi thử Chuẩn Ma trận (6,0 điểm)'));
    const h2 = el('h2', '', rankText);
    h2.style.margin = '8px 0 4px';
    left.appendChild(h2);
    const p = el('p', 'muted', `Đúng ${res.correctCount}/${res.total} câu (${pct}%) • Thời gian làm bài: ${formatTime(res.durationUsedSec)}`);
    p.style.margin = '0 0 16px';
    left.appendChild(p);

    const btnRow = el('div');
    btnRow.style.display = 'flex';
    btnRow.style.gap = '10px';
    btnRow.style.flexWrap = 'wrap';
    const newBtn = el('button', 'btn btn-primary', 'Làm đề thi thử mới');
    newBtn.type = 'button';
    newBtn.addEventListener('click', () => {
      exam.status = 'setup';
      exam.items = [];
      exam.lastResult = null;
      saveSessionDrafts();
      renderExamSetup();
    });
    const backBtn = el('button', 'btn btn-secondary', '← Về Tổng quan');
    backBtn.type = 'button';
    backBtn.addEventListener('click', () => switchView('dashboard'));
    btnRow.append(newBtn, backBtn);
    left.appendChild(btnRow);

    const circle = el('div', 'score-circle');
    circle.appendChild(el('div', 'score-big', formatScore(res.score)));
    circle.appendChild(el('div', 'score-sub', '/ 6,00 điểm'));

    hero.append(left, circle);

    // Sync filter buttons active/aria-pressed
    $('examReviewFilter').querySelectorAll('.seg-btn').forEach((b) => {
      const isAct = b.dataset.rfilter === exam.reviewFilter;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-pressed', String(isAct));
    });

    // Breakdown by 7 topics
    const bdWrap = $('examTopicBreakdown');
    bdWrap.textContent = '';
    res.breakdown.forEach((b) => {
      const t = TOPIC_MAP.get(b.topicId);
      if (!t) return;
      const ratio = b.total ? Math.round((b.correct / b.total) * 100) : 0;
      const pts = b.correct * 0.25;
      const maxPts = b.total * 0.25;

      const row = el('div', 'breakdown-row');
      const col1 = el('div');
      col1.appendChild(el('strong', '', `${t.code}: ${t.shortTitle}`));
      const badgeWrap = el('div');
      badgeWrap.style.marginTop = '4px';

      let badgeClass = 'pill pill-status-good';
      let badgeText = '✓ Vững';
      let barColor = 'var(--success-solid)';
      if (ratio < 60) {
        barColor = 'var(--danger-solid)';
        badgeClass = 'pill pill-status-bad';
        badgeText = '✕ Cần ôn gấp';
      } else if (ratio < 85) {
        barColor = 'var(--warning-solid)';
        badgeClass = 'pill pill-status-warn';
        badgeText = '! Cần rèn thêm';
      }
      badgeWrap.appendChild(el('span', badgeClass, badgeText));
      col1.appendChild(badgeWrap);

      const bar = el('div', 'breakdown-bar');
      const barFill = el('div', 'breakdown-bar-fill');
      barFill.style.width = `${ratio}%`;
      barFill.style.background = barColor;
      bar.appendChild(barFill);

      const col3 = el('div');
      col3.style.textAlign = 'right';
      col3.appendChild(el('strong', '', `${b.correct}/${b.total} câu`));
      const ptsEl = el('div', 'muted', `${formatScore(pts)} / ${formatScore(maxPts)}đ`);
      ptsEl.style.fontSize = '0.8125rem';
      col3.appendChild(ptsEl);

      const col4 = el('div');
      const trainBtn = el('button', 'btn btn-outline btn-sm', 'Luyện chủ đề');
      trainBtn.type = 'button';
      trainBtn.addEventListener('click', () => {
        $('filterTopic').value = t.id;
        populateSubFilter(t.id);
        $('filterSub').value = 'all';
        $('filterDifficulty').value = 'all';
        $('filterLang').value = 'all';
        $('filterStatus').value = 'all';
        startPracticeSession();
        switchView('practice');
      });
      col4.appendChild(trainBtn);

      row.append(col1, bar, col3, col4);
      bdWrap.appendChild(row);
    });

    renderExamReviewList();
  }

  function renderExamReviewList() {
    const f = exam.reviewFilter;
    const filtered = exam.items
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        if (f === 'wrong') return exam.answers[item.q.id] !== item.correctIdx;
        if (f === 'flagged') return exam.flagged.has(item.q.id);
        return true;
      });

    const container = $('examReviewList');
    container.textContent = '';
    if (!filtered.length) {
      container.appendChild(el('div', 'empty-state', 'Không có câu hỏi nào trong mục lọc này.'));
      return;
    }

    filtered.forEach(({ item, idx }) => {
      const box = el('div', 'review-item-card');
      box.appendChild(buildQuestionCardElement(item, {
        number: idx + 1,
        total: exam.items.length,
        selectedChoice: exam.answers[item.q.id],
        reveal: true,
        readOnly: true
      }));
      container.appendChild(box);
    });
  }

  /* -------------------- MODE 3: REVIEW (WRONG & STARRED) -------------------- */
  function getReviewPoolIds() {
    const topicVal = $('reviewTopicFilter').value;
    const rawIds = reviewTab === 'wrong' ? state.wrongPool : state.starred;
    return rawIds.filter((id) => {
      const q = QUESTION_MAP.get(id);
      if (!q) return false;
      if (topicVal !== 'all' && q.topic !== topicVal) return false;
      return true;
    });
  }

  function renderReviewView() {
    $('countWrongTab').textContent = String(state.wrongPool.length);
    $('countStarTab').textContent = String(state.starred.length);

    const ids = getReviewPoolIds();
    const container = $('reviewItemsContainer');
    container.textContent = '';

    if (!ids.length) {
      container.appendChild(el('div', 'empty-state',
        reviewTab === 'wrong'
          ? 'Tuyệt vời! Hiện không có câu làm sai nào trong mục này.'
          : 'Chưa có câu hỏi nào được đánh dấu sao. Nhấn "☆ Đánh dấu sao" (hoặc phím S) khi luyện tập.'
      ));
      return;
    }

    ids.forEach((id, idx) => {
      const q = QUESTION_MAP.get(id);
      const item = buildSessionItem(q, false);
      const prog = state.progress[id];
      const box = el('div', 'review-item-card');
      box.appendChild(buildQuestionCardElement(item, {
        number: idx + 1,
        total: ids.length,
        selectedChoice: prog ? prog.lastChoiceOrig : undefined,
        reveal: true,
        readOnly: true
      }));

      const actRow = el('div');
      actRow.style.marginTop = '12px';
      actRow.style.display = 'flex';
      actRow.style.justifyContent = 'flex-end';
      const rmBtn = el('button', 'btn btn-ghost btn-sm', reviewTab === 'wrong' ? '✓ Đánh dấu đã nắm vững' : '✕ Bỏ đánh dấu sao');
      rmBtn.type = 'button';
      rmBtn.addEventListener('click', () => {
        if (reviewTab === 'wrong') {
          state.wrongPool = state.wrongPool.filter((x) => x !== id);
          showToast('Đã chuyển câu ra khỏi danh sách làm sai');
        } else {
          state.starred = state.starred.filter((x) => x !== id);
          showToast('Đã bỏ đánh dấu sao');
        }
        saveState();
        updateNavBadge();
        renderReviewView();
      });
      actRow.appendChild(rmBtn);
      box.appendChild(actRow);
      container.appendChild(box);
    });
  }

  /* -------------------- THEME, FONT, ACCESSIBLE MODALS, BACKUP -------------------- */
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    const moon = $('iconMoon');
    const sun = $('iconSun');
    if (moon && sun) {
      moon.hidden = isDark;
      sun.hidden = !isDark;
    }
    const toggleBtn = $('btnThemeToggle');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute('aria-label', isDark ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối');
    }
    state.settings.theme = isDark ? 'dark' : 'light';
    saveState();
  }

  function applyFontScale(scale) {
    const clamped = Math.max(0.88, Math.min(1.28, Number(scale.toFixed(2))));
    document.documentElement.style.setProperty('--quiz-font-scale', clamped);
    state.settings.fontScale = clamped;
    saveState();
    announceSR(`Tỉ lệ cỡ chữ câu hỏi: ${Math.round(clamped * 100)}%`);
  }

  function getFocusableElements(root) {
    if (!root) return [];
    return Array.from(
      root.querySelectorAll('button:not([disabled]), [href], input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter((elNode) => !elNode.hidden && elNode.offsetParent !== null);
  }

  function openModal(id) {
    const modal = $(id);
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.hidden = false;
    activeModalId = id;
    const focusables = getFocusableElements(modal);
    if (focusables.length > 0) {
      focusables[0].focus();
    }
  }

  function closeModal(id, skipRestoreFocus) {
    const modal = $(id);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (activeModalId === id) activeModalId = null;
    if (!skipRestoreFocus && lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function exportProgressJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const d = new Date();
    const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    a.href = url;
    a.download = `hsg-tin-hoc-progress-${stamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Đã xuất tệp sao lưu tiến độ (.json)!');
  }

  function importProgressJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object' || typeof parsed.progress !== 'object') throw new Error('Invalid');
        state = {
          ...defaultState(),
          ...parsed,
          settings: { ...defaultState().settings, ...(parsed.settings || {}) },
          starred: Array.isArray(parsed.starred) ? parsed.starred : [],
          wrongPool: Array.isArray(parsed.wrongPool) ? parsed.wrongPool : [],
          examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : []
        };
        saveState();
        applyTheme(state.settings.theme);
        applyFontScale(state.settings.fontScale);
        updateNavBadge();
        renderDashboard();
        closeModal('backupModal');
        showToast('Đã khôi phục tiến độ học tập thành công!');
      } catch {
        showToast('Tệp JSON không hợp lệ hoặc bị hỏng!');
      }
    };
    reader.readAsText(file);
  }

  /* -------------------- EVENT WIRING -------------------- */
  function bindEvents() {
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
    $('brandHome').addEventListener('click', () => switchView('dashboard'));

    $('dashStartExam').addEventListener('click', () => switchView('exam'));
    $('dashStartPractice').addEventListener('click', () => switchView('practice'));
    $('dashReviewWrong').addEventListener('click', () => {
      reviewTab = 'wrong';
      $('reviewTabSwitch').querySelectorAll('.seg-btn').forEach((b) => {
        const isAct = b.dataset.rtab === 'wrong';
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-pressed', String(isAct));
      });
      switchView('review');
    });
    $('btnClearHistory').addEventListener('click', () => {
      if (!window.confirm('Xóa toàn bộ lịch sử các lần thi thử?')) return;
      state.examHistory = [];
      saveState();
      renderDashboard();
    });

    $('filterTopic').addEventListener('change', (e) => {
      populateSubFilter(e.target.value);
      updatePracticeMatchCount();
    });
    ['filterSub', 'filterDifficulty', 'filterLang', 'filterStatus'].forEach((id) => {
      $(id).addEventListener('change', updatePracticeMatchCount);
    });
    $('chkInstantFeedback').addEventListener('change', (e) => {
      state.settings.instantFeedback = e.target.checked;
      saveState();
    });
    $('chkShufflePractice').addEventListener('change', (e) => {
      state.settings.shufflePractice = e.target.checked;
      saveState();
    });

    $('btnStartPracticeSession').addEventListener('click', () => startPracticeSession());
    $('btnPracResetFilter').addEventListener('click', () => {
      practice.active = false;
      $('practiceWorkspace').hidden = true;
      $('practiceFilterPanel').hidden = false;
      updatePracticeMatchCount();
      saveSessionDrafts();
    });
    $('btnPracSubmitBatch').addEventListener('click', requestSubmitPracticeBatch);
    $('btnPracPrev').addEventListener('click', () => {
      if (practice.index > 0) {
        practice.index--;
        renderPracticeCurrent();
        saveSessionDrafts();
        announceSR(`Câu ${practice.index + 1}`);
      }
    });
    $('btnPracNext').addEventListener('click', () => {
      if (practice.index < practice.items.length - 1) {
        practice.index++;
        renderPracticeCurrent();
        saveSessionDrafts();
        announceSR(`Câu ${practice.index + 1}`);
      }
    });
    $('btnPracStar').addEventListener('click', () => {
      const item = practice.items[practice.index];
      if (!item) return;
      toggleStar(item.q.id);
      renderPracticeCurrent();
    });
    $('btnPracFlag').addEventListener('click', () => {
      const item = practice.items[practice.index];
      if (!item) return;
      if (practice.flagged.has(item.q.id)) {
        practice.flagged.delete(item.q.id);
        announceSR('Đã bỏ gắn cờ');
      } else {
        practice.flagged.add(item.q.id);
        announceSR('Đã gắn cờ câu hỏi');
      }
      renderPracticeCurrent();
      saveSessionDrafts();
    });

    $('btnBeginExam').addEventListener('click', beginMockExam);
    $('btnSubmitExam').addEventListener('click', requestFinishMockExam);
    $('btnSubmitExamSide').addEventListener('click', requestFinishMockExam);
    $('btnExamPrev').addEventListener('click', () => {
      if (exam.index > 0) {
        exam.index--;
        renderExamCurrent();
        saveSessionDrafts();
        announceSR(`Câu ${exam.index + 1}`);
      }
    });
    $('btnExamNext').addEventListener('click', () => {
      if (exam.index < exam.items.length - 1) {
        exam.index++;
        renderExamCurrent();
        saveSessionDrafts();
        announceSR(`Câu ${exam.index + 1}`);
      }
    });
    $('btnExamStar').addEventListener('click', () => {
      const item = exam.items[exam.index];
      if (!item) return;
      toggleStar(item.q.id);
      renderExamCurrent();
    });
    $('btnExamFlag').addEventListener('click', () => {
      const item = exam.items[exam.index];
      if (!item) return;
      if (exam.flagged.has(item.q.id)) {
        exam.flagged.delete(item.q.id);
        announceSR('Đã bỏ gắn cờ xem lại');
      } else {
        exam.flagged.add(item.q.id);
        announceSR('Đã gắn cờ xem lại');
      }
      renderExamCurrent();
      saveSessionDrafts();
    });
    $('examReviewFilter').addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      exam.reviewFilter = btn.dataset.rfilter;
      $('examReviewFilter').querySelectorAll('.seg-btn').forEach((b) => {
        const isAct = b === btn;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-pressed', String(isAct));
      });
      renderExamReviewList();
      saveSessionDrafts();
    });

    $('reviewTabSwitch').addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      reviewTab = btn.dataset.rtab;
      $('reviewTabSwitch').querySelectorAll('.seg-btn').forEach((b) => {
        const isAct = b === btn;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-pressed', String(isAct));
      });
      renderReviewView();
    });
    $('reviewTopicFilter').addEventListener('change', renderReviewView);
    $('btnPracticeReviewSet').addEventListener('click', () => {
      const ids = getReviewPoolIds();
      if (!ids.length) { showToast('Danh sách trống!'); return; }
      const qs = ids.map((id) => QUESTION_MAP.get(id)).filter(Boolean);
      startPracticeSession(qs, reviewTab === 'wrong' ? 'Ôn lại câu làm sai' : 'Ôn lại câu đánh dấu sao');
      switchView('practice');
    });
    $('btnClearReviewSet').addEventListener('click', () => {
      const label = reviewTab === 'wrong' ? 'câu làm sai' : 'câu đánh dấu sao';
      if (!window.confirm(`Xóa toàn bộ danh sách ${label}?`)) return;
      if (reviewTab === 'wrong') state.wrongPool = [];
      else state.starred = [];
      saveState();
      updateNavBadge();
      renderReviewView();
    });

    $('btnThemeToggle').addEventListener('click', () => applyTheme(state.settings.theme === 'dark' ? 'light' : 'dark'));
    $('btnFontDec').addEventListener('click', () => applyFontScale(state.settings.fontScale - 0.08));
    $('btnFontReset').addEventListener('click', () => applyFontScale(1));
    $('btnFontInc').addEventListener('click', () => applyFontScale(state.settings.fontScale + 0.08));

    $('btnConfirmSubmitNow').addEventListener('click', () => {
      const fn = pendingSubmitAction;
      pendingSubmitAction = null;
      closeModal('confirmSubmitModal', true);
      if (typeof fn === 'function') fn();
    });

    $('btnBackupModal').addEventListener('click', () => openModal('backupModal'));
    $('btnShortcuts').addEventListener('click', () => openModal('shortcutsModal'));
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((bg) => {
      bg.addEventListener('click', (e) => {
        if (e.target === bg) closeModal(bg.id);
      });
    });

    $('btnExportJson').addEventListener('click', exportProgressJson);
    $('btnTriggerImport').addEventListener('click', () => $('inputImportJson').click());
    $('inputImportJson').addEventListener('change', (e) => {
      importProgressJson(e.target.files[0]);
      e.target.value = '';
    });
    $('btnResetAllData').addEventListener('click', () => {
      if (!window.confirm('Bạn có chắc chắn muốn xóa toàn bộ tiến độ học tập?')) return;
      if (exam.timerId) clearInterval(exam.timerId);
      practice.active = false;
      exam.status = 'setup';
      exam.items = [];
      exam.lastResult = null;
      localStorage.removeItem(SESSION_KEY);
      state = defaultState();
      saveState();
      applyTheme(state.settings.theme);
      applyFontScale(state.settings.fontScale);
      updateNavBadge();
      closeModal('backupModal');
      switchView('dashboard');
      showToast('Đã đặt lại toàn bộ tiến độ.');
    });

    // Global Keyboard Navigation, Modal Focus Trap & Quiz Shortcuts
    document.addEventListener('keydown', (e) => {
      // 1. If a modal is open, enforce focus trap & Escape to close
      if (activeModalId) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeModal(activeModalId);
          return;
        }
        if (e.key === 'Tab') {
          const modal = $(activeModalId);
          const focusables = getFocusableElements(modal);
          if (focusables.length > 0) {
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }
        return;
      }

      const tag = ((e.target && e.target.tagName) || '').toLowerCase();
      if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
      if (e.ctrlKey || e.altKey || e.metaKey) return;

      if (e.key === '?') {
        e.preventDefault();
        openModal('shortcutsModal');
        return;
      }

      const inPractice = currentView === 'practice' && practice.active;
      const inExam = currentView === 'exam' && exam.status === 'active';
      if (!inPractice && !inExam) return;

      const key = e.key.toLowerCase();
      let optIdx = -1;
      if (key === '1' || key === 'a') optIdx = 0;
      else if (key === '2' || key === 'b') optIdx = 1;
      else if (key === '3' || key === 'c') optIdx = 2;
      else if (key === '4' || key === 'd') optIdx = 3;

      if (optIdx !== -1) {
        e.preventDefault();
        if (inPractice) handlePracticeChoose(optIdx);
        else {
          const item = exam.items[exam.index];
          if (item) {
            exam.answers[item.q.id] = optIdx;
            renderExamCurrent();
            saveSessionDrafts();
            announceSR(`Đã chọn phương án ${LETTERS[optIdx]} cho câu ${exam.index + 1}`);
          }
        }
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (inPractice && practice.index > 0) {
          practice.index--;
          renderPracticeCurrent();
          saveSessionDrafts();
          announceSR(`Câu ${practice.index + 1}`);
        } else if (inExam && exam.index > 0) {
          exam.index--;
          renderExamCurrent();
          saveSessionDrafts();
          announceSR(`Câu ${exam.index + 1}`);
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (inPractice && practice.index < practice.items.length - 1) {
          practice.index++;
          renderPracticeCurrent();
          saveSessionDrafts();
          announceSR(`Câu ${practice.index + 1}`);
        } else if (inExam && exam.index < exam.items.length - 1) {
          exam.index++;
          renderExamCurrent();
          saveSessionDrafts();
          announceSR(`Câu ${exam.index + 1}`);
        }
      } else if (key === 's') {
        e.preventDefault();
        if (inPractice) $('btnPracStar').click();
        else $('btnExamStar').click();
      } else if (key === 'f') {
        e.preventDefault();
        if (inPractice) $('btnPracFlag').click();
        else $('btnExamFlag').click();
      }
    });
  }

  function init() {
    applyTheme(state.settings.theme);
    applyFontScale(state.settings.fontScale);
    initFilterOptions();
    bindEvents();
    updateNavBadge();

    const restoredView = restoreSessionDrafts();
    if (exam.status === 'active') {
      startExamTimer();
    }
    if (restoredView) {
      switchView(restoredView, true);
    } else {
      renderDashboard();
      updatePracticeMatchCount();
    }
  }

  init();
})();
