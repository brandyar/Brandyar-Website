import type {
  AiToolItem,
  AudienceTabItem,
  AutomationActionItem,
  AutomationTriggerItem,
  BilingualText,
  DeploymentMatrixRow,
  DeploymentModeItem,
  FaqItem,
  FlowStepItem,
  McpToolItem,
  ModuleDetailItem,
  OnboardingTemplateItem,
  PlatformKey,
  ReplacedToolItem,
  StorefrontThemeItem,
} from '../types/brandyar';

export const CLOUD_APP_URL = 'https://my.brandyar.com';

export const PLATFORM_META: Record<
  PlatformKey,
  {
    name: BilingualText;
    shortName: BilingualText;
    arch: BilingualText;
    ext: string;
    requirement: BilingualText;
  }
> = {
  'windows-x86_64': {
    name: { fa: 'ویندوز ۶۴ بیتی', en: 'Windows 64-bit' },
    shortName: { fa: 'ویندوز', en: 'Windows' },
    arch: { fa: 'فایل نصب Setup (x64)', en: '64-bit Setup (.exe)' },
    ext: '.exe',
    requirement: { fa: 'ویندوز ۱۰ و ۱۱ (۶۴ بیتی)', en: 'Windows 10 / 11 (64-bit)' },
  },
  'darwin-aarch64': {
    name: { fa: 'مک (Apple Silicon)', en: 'macOS (Apple Silicon)' },
    shortName: { fa: 'مک Silicon', en: 'macOS M1 to M4' },
    arch: { fa: 'تراشه‌های M1 تا M4 (.dmg)', en: 'M1 / M2 / M3 / M4 (.dmg)' },
    ext: '.dmg',
    requirement: { fa: 'macOS 12 به بالا (Apple Silicon)', en: 'macOS 12+ (Apple Silicon)' },
  },
  'darwin-x86_64': {
    name: { fa: 'مک (Intel)', en: 'macOS (Intel)' },
    shortName: { fa: 'مک Intel', en: 'macOS Intel' },
    arch: { fa: 'پردازنده اینتل (.dmg)', en: 'Intel x86_64 (.dmg)' },
    ext: '.dmg',
    requirement: { fa: 'macOS 12 به بالا (Intel)', en: 'macOS 12+ (Intel)' },
  },
  'linux-x86_64': {
    name: { fa: 'لینوکس (AppImage)', en: 'Linux (AppImage)' },
    shortName: { fa: 'لینوکس', en: 'Linux' },
    arch: { fa: 'فایل اجرایی amd64', en: 'amd64 AppImage' },
    ext: '.AppImage',
    requirement: { fa: 'Ubuntu / Debian / Fedora (x64)', en: 'Ubuntu / Debian / Fedora (x64)' },
  },
};

export const ARCHITECTURE_STATS: { value: BilingualText; label: BilingualText }[] = [
  {
    value: { fa: '۱۴ بخش امکانات', en: '14 Feature Areas' },
    label: { fa: 'قابل فعال و غیرفعال‌سازی در هر زمان بدون حذف اطلاعات', en: 'Toggleable anytime with zero data loss' },
  },
  {
    value: { fa: '۱۲ بخش مالی', en: '12 Finance Tools' },
    label: { fa: 'حسابداری دوبل کامل، خزانه‌داری، چک صیادی و مالیات', en: 'Double-entry accounting, treasury, checks & tax' },
  },
  {
    value: { fa: '۴ مدل استقرار', en: '4 Editions' },
    label: { fa: 'رایگان آفلاین، پرو آفلاین، کلود و استقرار اختصاصی', en: 'Free, Pro (Offline), Cloud, or Self-Hosted' },
  },
  {
    value: { fa: 'شروع رایگان همیشگی', en: 'Free Forever' },
    label: { fa: 'دسکتاپ تک‌کاربره آفلاین + ۳۰ روز تست کلود', en: '1-seat offline desktop + 30-day Cloud trial' },
  },
];

export const REPLACED_TOOLS: ReplacedToolItem[] = [
  {
    id: 'crm-stack',
    category: { fa: 'مدیریت مشتریان (CRM) و تیم فروش', en: 'CRM & Sales Rep Privacy' },
    fragmentedBefore: {
      fa: 'فایل‌های اکسل پراکنده، یادداشت‌های شخصی فروشندگان و دسترسی آزاد کارشناسان به لیست مشتریان یکدیگر.',
      en: 'Scattered CRM tools, personal spreadsheets, and zero server-side isolation between reps.',
    },
    unifiedAfter: {
      fa: 'پرونده کامل هر مشتری با ارزش مشتری قابل ویرایش (LTV)، ادغام رکوردهای تکراری و محدوده مشاهده داده در ۳ سطح (فقط خودش، دپارتمان خودش، کل سازمان).',
      en: 'Unified Customer Directory, 360° profile with editable Customer Value (LTV), duplicate merge, and 3-level server-side Row-Level Data Scope (own, department, or all).',
    },
  },
  {
    id: 'inventory-stack',
    category: { fa: 'انبارداری و خرید کالا', en: 'Inventory & Purchasing' },
    fragmentedBefore: {
      fa: 'فایل‌های اکسل موجودی انبار که بعد از هر فروش یا مرجوعی با موجودی واقعی انبار نمی‌خوانند.',
      en: 'Disconnected stock sheets that drift out of sync after every sale, return, or warehouse transfer.',
    },
    unifiedAfter: {
      fa: 'انبارداری چندانباره با کاردکس دقیق گردش کالا، انتقال بین انبارها، سفارش خرید و کسر خودکار موقع تأیید سفارش.',
      en: 'Multi-warehouse stock ledger (Kardex), inter-warehouse transfers, POs, and instant deduction on order confirmation.',
    },
  },
  {
    id: 'accounting-stack',
    category: { fa: 'حسابداری، خزانه‌داری و چک', en: 'Accounting, Treasury & Checks' },
    fragmentedBefore: {
      fa: 'نرم‌افزار حسابداری قدیمی و جدا از فروش که آخر هر روز مجبورید فاکتورها و چک‌ها را دوباره دستی واردش کنید.',
      en: 'Legacy accounting software isolated from sales, forcing manual double-entry re-keying every evening.',
    },
    unifiedAfter: {
      fa: '۱۲ بخش مالی یکپارچه با حسابداری دوبل واقعی، مدیریت خزانه، ۶ وضعیت چک صیادی، سامانه مؤدیان و ترازنامه زنده.',
      en: '12 double-entry finance tools (Debit === Credit), treasury, check lifecycle, multi-currency FX & live statements.',
    },
  },
  {
    id: 'project-stack',
    category: { fa: 'پروژه‌ها، ثبت زمان و قراردادها', en: 'Projects, Timesheets & Contracts' },
    fragmentedBefore: {
      fa: 'ابزارهای جداگانه مدیریت کارها و قراردادهای فایل وورد که هیچ ارتباطی با فاکتور و ساعات کار تیم ندارند.',
      en: 'Standalone task boards and static PDF contracts detached from billable hours and milestone invoices.',
    },
    unifiedAfter: {
      fa: 'ساخت خودکار پروژه بعد از ثبت سفارش، برد کانبان، ثبت زمان کارکرد تیم و صدور فاکتور هر مرحله قرارداد با یک کلیک.',
      en: 'Auto-spawned delivery projects, Kanban/Timeline, live timers, and one-click milestone contract invoicing.',
    },
  },
  {
    id: 'payroll-stack',
    category: { fa: 'حقوق و پورسانت کارشناسان فروش', en: 'HR & Sales Commission Payroll' },
    fragmentedBefore: {
      fa: 'اکسل‌های پیچیده و پرخطا در پایان هر ماه برای حساب کردن پورسانت پلکانی فروشندگان و کسر مساعده‌ها.',
      en: 'Fragile end-of-month spreadsheets to manually reconcile tiered rep commissions, leaves, and advances.',
    },
    unifiedAfter: {
      fa: 'محاسبه خودکار پورسانت ثابت و پلکانی از روی فروش‌های تأییدشده و صدور فیش حقوقی آماده چاپ در پایان ماه.',
      en: 'Automated flat, marginal, and non-marginal commission tiers calculated from confirmed sales into printable payslips.',
    },
  },
  {
    id: 'storefront-stack',
    category: { fa: 'فروشگاه اینترنتی و پنل مشتری', en: 'Online Storefront & Client Portal' },
    fragmentedBefore: {
      fa: 'سایت‌های فروشگاهی پر از افزونه که قیمت و موجودی‌شان از انبار عقب می‌ماند و ارسال فاکتور برای مشتری دستی انجام می‌شود.',
      en: 'Plugin-heavy online stores with broken inventory sync and manual PDF emailing for quotes and invoices.',
    },
    unifiedAfter: {
      fa: 'فروشگاه اینترنتی آماده با ۵ قالب متصل به انبار، سئو، دامنه اختصاصی و پنل مشتری برای تأیید پیش‌فاکتور و پرداخت آنلاین.',
      en: 'Built-in 5-theme Storefront synced live to inventory, plus a Customer Portal for quote approval and online pay.',
    },
  },
];

export const ONBOARDING_TEMPLATES: OnboardingTemplateItem[] = [
  {
    id: 'service',
    slug: 'service',
    name: { fa: 'کسب‌وکارهای خدماتی و آژانس‌ها', en: 'Service & Agency' },
    audience: { fa: 'آژانس‌ها، شرکت‌های مشاوره، تیم‌های نرم‌افزاری و پیمانکاران', en: 'Agencies, consultancies, studios & contractors' },
    includedModules: {
      fa: 'CRM، فروش، پروژه‌ها و ثبت زمان، قراردادها، حسابداری دوبل، آرشیو فایل و منابع انسانی',
      en: 'CRM, Sales, Projects & Timesheets, Contracts, Finance, Files & HR',
    },
  },
  {
    id: 'commerce',
    slug: 'commerce',
    name: { fa: 'فروشگاهی، پخش و بازرگانی', en: 'Commerce & Retail' },
    audience: { fa: 'فروشگاه‌ها، شرکت‌های پخش، عمده‌فروشان و کسب‌وکارهای بازرگانی', en: 'Retailers, wholesalers, distributors & online brands' },
    includedModules: {
      fa: 'CRM، فروش، انبارداری چندانباره و خرید، حسابداری دوبل، فروشگاه اینترنتی و بازاریابی',
      en: 'CRM, Sales, Multi-Warehouse Inventory, Finance, Online Storefront & Marketing',
    },
  },
  {
    id: 'operations',
    slug: 'operations',
    name: { fa: 'اجرایی، تأمین کالا و پیمانکاری', en: 'Operations & Logistics' },
    audience: { fa: 'تیم‌های اجرایی، تأمین و نصب تجهیزات، انبارداری و پروژه‌های صنعتی', en: 'Supply, field installation, warehousing & execution teams' },
    includedModules: {
      fa: 'فروش کالا و خدمات، انبارداری و سفارش خرید، پروژه‌ها، قراردادها، آرشیو فایل و اتوماسیون',
      en: 'Hybrid Sales, Inventory & POs, Projects, Contracts, Files & Automation',
    },
  },
  {
    id: 'full',
    slug: 'full',
    name: { fa: 'بسته کامل سازمانی', en: 'Full Enterprise Suite' },
    audience: { fa: 'شرکت‌های در حال رشدی که هم کالا می‌فروشند و هم خدمات ارائه می‌دهند', en: 'Growing hybrid product + service organizations' },
    includedModules: {
      fa: 'تمام امکانات به‌صورت یکپارچه و آماده از روز اول',
      en: 'All 14 integrated workspace features enabled out of the box',
    },
  },
  {
    id: 'custom',
    slug: 'custom',
    name: { fa: 'چیدمان دلخواه شما', en: 'Custom Workspace' },
    audience: { fa: 'تیم‌هایی که می‌خواهند فقط بخش‌های مورد نیاز امروزشان را فعال کنند', en: 'Teams picking only the exact features they need today' },
    includedModules: {
      fa: 'انتخاب دستی هر بخش امکانات با امکان روشن یا خاموش کردن در هر زمان بدون حذف اطلاعات',
      en: 'Toggle individual feature areas on or off anytime without losing underlying data',
    },
  },
];

export const CONNECTED_FLOW_STEPS: FlowStepItem[] = [
  {
    id: 'lead',
    indexFa: '۰۱',
    indexEn: '01',
    title: {
      fa: 'ثبت سرنخ و پرونده کامل مشتری با تفکیک کارشناس فروش',
      en: 'Lead & Customer 360° with Automatic Rep Ownership',
    },
    shortLabel: { fa: 'سرنخ و پرونده مشتری', en: 'Lead & Customer 360°' },
    summary: {
      fa: 'درخواست مشتری از فرم سایت یا تماس تلفنی مستقیم وارد لیست یکپارچه مشتریان می‌شود، کارشناس فروش مسئولش مشخص می‌گردد و تمام پیگیری‌ها در پرونده او ثبت می‌شود.',
      en: 'A web lead form or inbound call creates a unified customer profile, no duplicate contact lists, fires instant follow-up rules, and assigns server-enforced ownership to the responsible sales rep.',
    },
    highlights: {
      fa: [
        'لیست یکپارچه سرنخ‌ها، مشتریان، تأمین‌کنندگان و همکاران با ارزش مشتری قابل ویرایش (LTV) و ادغام موارد تکراری',
        'پرونده کامل مشتری با ثبت سریع پیگیری و تماس، سفارش‌ها، قراردادها، چک‌ها و مانده‌حساب در یک نگاه',
        'محدوده مشاهده داده در ۳ سطح (فرد، دپارتمان، کل سازمان) در کل سیستم، وظایف، جستجو، خروجی اکسل و دستیار هوشمند',
      ],
      en: [
        'Multi-role directory (Lead, Customer, Vendor, Partner) with editable Customer Value (LTV) and safe duplicate merging',
        'Complete 360° Profile Drawer with contextual quick follow-ups, deals, orders, contracts, invoices, checks & notes',
        '3-level server-enforced Data Scope (own, department, or all) across lists, tasks, global search, CSV exports, and AI Copilot',
      ],
    },
    screenshot: 'pipeline',
    windowLabel: { fa: 'CRM · پیگیری فروش و مشتریان', en: 'CRM · Pipeline & Customers' },
  },
  {
    id: 'quote-order',
    indexFa: '۰۲',
    indexEn: '02',
    title: {
      fa: 'پیش‌فاکتور و سفارش هم‌زمان کالا و خدمات',
      en: 'Hybrid Quote & Product + Service Sales Order',
    },
    shortLabel: { fa: 'پیش‌فاکتور و سفارش ترکیبی', en: 'Hybrid Quote & Order' },
    summary: {
      fa: 'مشتری پیش‌فاکتور را در پنل اختصاصی خودش تأیید می‌کند یا کارشناس فروش آن را با یک کلیک به سفارش تبدیل می‌نماید، حتی اگر در یک سفارش هم کالا باشد و هم خدمات نصب یا پشتیبانی.',
      en: 'Clients approve quotes in their portal or reps convert any Kanban deal into a hybrid Sales Order mixing stocked SKUs, project services, and custom line items in one checkout.',
    },
    highlights: {
      fa: [
        'برد پیگیری فروش (کانبان) با پیش‌بینی درآمد ماهانه و تبدیل یک‌کلیک معامله برنده به پیش‌فاکتور، سفارش یا قرارداد',
        'امکان ثبت هم‌زمان کالای انبار، خدمات اجرایی و ردیف‌های سفارشی در یک سفارش واحد',
        'مدیریت لغو سفارش و مرجوعی با برگشت خودکار کالا به انبار و صدور اعلامیه بستانکار',
      ],
      en: [
        'Kanban pipeline with probability-weighted forecasting and direct Won Deal to Quote, Sales Order, or Contract conversion',
        'Native hybrid line items uniting physical SKUs, service deliverables, and custom rows',
        'Structured order cancellation and sales returns generating automatic Credit Notes & stock reversal',
      ],
    },
    screenshot: 'overview',
    windowLabel: { fa: 'فروش · سفارش کالا و خدمات', en: 'Sales · Hybrid Order' },
  },
  {
    id: 'operations',
    indexFa: '۰۳',
    indexEn: '03',
    title: {
      fa: 'کسر خودکار انبار و ساخت هم‌زمان پروژه اجرا',
      en: 'Instant Multi-Warehouse Deduction & Delivery Project',
    },
    shortLabel: { fa: 'کسر انبار و ساخت پروژه', en: 'Stock & Project Cascade' },
    summary: {
      fa: 'به‌محض تأیید سفارش، موجودی کالا بلافاصله از انبار انتخابی کم و در کاردکس ثبت می‌شود؛ و اگر سفارش شامل خدمات باشد، پروژه اجرا همراه با کارها و ثبت زمان تیم خودکار ساخته می‌شود.',
      en: 'The moment an order is confirmed, physical stock is deducted from the chosen warehouse into the Kardex ledger and a linked delivery project spawns automatically with Kanban tasks and timesheets.',
    },
    highlights: {
      fa: [
        'کسر آنی از انبار انتخابی، ثبت کاردکس دقیق گردش کالا و هشدار خودکار کمبود موجودی',
        'مدیریت پروژه در نمای کانبان، لیست و تایم‌لاین همراه با تایمر زنده برای ثبت ساعات کارکرد تیم',
        'قراردادهای مرحله‌ای با صدور یک‌کلیک فاکتور هر قسط و نمایش پیشرفت کار در پنل مشتری',
      ],
      en: [
        'Instant warehouse deduction, stock Kardex logging, and automated low-stock alerts',
        'Kanban Board, List, Timeline, and billable/non-billable Timesheets linked to the customer',
        'Structured Contract Milestones converting to invoices in one click with Client Portal visibility',
      ],
    },
    screenshot: 'inventory',
    secondaryScreenshot: 'projects',
    windowLabel: { fa: 'انبار و پروژه‌ها · اجرای متصل', en: 'Inventory & Projects · Connected Ops' },
  },
  {
    id: 'finance',
    indexFa: '۰۴',
    indexEn: '04',
    title: {
      fa: 'فاکتور رسمی، چک صیادی، خزانه‌داری و سند حسابداری دوبل',
      en: 'Tax-Compliant Invoice, Treasury & Balanced Double-Entry',
    },
    shortLabel: { fa: 'فاکتور، چک و سند حسابداری', en: 'Invoice & Double-Entry' },
    summary: {
      fa: 'فاکتور رسمی با لینک پرداخت آنلاین زیبال یا چک صیادی ثبت می‌شود و هم‌زمان سند تراز حسابداری دوبل (بدهکار = بستانکار) بدون نیاز به دوباره وارد کردن اطلاعات، در دفتر کل، سود و زیان و ترازنامه می‌نشیند.',
      en: 'An official invoice with Stripe/PayPal pay links, PEPPOL XML, or ZATCA QR is issued while balanced double-entry journals (Debit === Credit) post directly to General Ledger, P&L, Balance Sheet, and Cash Flow.',
    },
    highlights: {
      fa: [
        '۱۲ بخش کامل مالی: فاکتورها (شامل صدور فاکتور مستقیم و دستی بدون نیاز به تعریف کالا در انبار)، خزانه‌داری، چک صیادی، هزینه‌ها و فاکتور خرید',
        'ساخت شناسه مالیاتی ۲۲ کاراکتری استاندارد سامانه مؤدیان و پیگیری مرحله‌به‌مرحله وضعیت ارسال',
        'ثبت خودکار اسناد حسابداری دوبل در دفتر کل و صورت‌های مالی زنده بدون دوباره‌کاری حسابدار',
      ],
      en: [
        '12 Finance tools: Direct manual/ad-hoc or catalog Invoices, Treasury (Bank/Cash/POS/Petty Cash), 6-state Checks, Expenses & Vendor Bills',
        'PEPPOL BIS 3.0 UBL 2.1 XML, EU Reverse Charge, UAE TRN, KSA ZATCA TLV QR & automatic FX gain/loss',
        'Immutable balanced double-entry journal postings updating P&L, Balance Sheet & Trial Balance live',
      ],
    },
    screenshot: 'finance',
    windowLabel: { fa: 'مالی · ۱۲ بخش مالی و حسابداری دوبل', en: 'Finance · 12 Tools & Ledger' },
  },
  {
    id: 'commission-payroll',
    indexFa: '۰۵',
    indexEn: '05',
    title: {
      fa: 'محاسبه خودکار پورسانت فروش در فیش حقوقی پایان ماه',
      en: 'Automated Tiered Sales Commission Straight into Payroll',
    },
    shortLabel: { fa: 'پورسانت فروش و فیش حقوقی', en: 'Commission & Payroll' },
    summary: {
      fa: 'در پایان ماه نیازی به اکسل نیست؛ سیستم منابع انسانی پورسانت ثابت یا پلکانی هر کارشناس را مستقیم از فروش‌های تأییدشده او حساب می‌کند، مساعده‌ها را کم می‌کند و فیش حقوقی آماده چاپ تحویل می‌دهد.',
      en: 'At month-end, HR Payroll calculates each rep’s flat, marginal, or non-marginal tiered commission straight from their confirmed sales orders, deducts salary advances, and prints itemized payslips.',
    },
    highlights: {
      fa: [
        'پشتیبانی از ۳ مدل پرداخت: حقوق ثابت، ثابت به علاوه پورسانت یا پورسانتی کامل',
        'محاسبه پورسانت درصدی ثابت یا پلکانی (روی مازاد فروش یا کل فروش ماه)',
        'کسر خودکار مساعده‌ها، ثبت مرخصی‌ها و صدور فیش حقوقی شفاف و آماده چاپ',
      ],
      en: [
        '3 compensation models: Fixed Salary, Fixed + Commission, and Commission-Only',
        '3 commission engines: Flat %, Marginal progressive tiers, and Non-Marginal retroactive tiers',
        'Automatic salary advance deductions, leave tracking, and clean printable payslips',
      ],
    },
    screenshot: 'overview',
    windowLabel: { fa: 'منابع انسانی · پورسانت و حقوق', en: 'HR · Commission Payroll' },
  },
];

export const DEPLOYMENT_MODES: DeploymentModeItem[] = [
  {
    id: 'free-solo',
    eyebrow: { fa: 'رایگان همیشگی · تک‌کاربره', en: 'Free Forever · 1 Seat' },
    title: { fa: 'رایگان (Free)', en: 'Free' },
    subtitle: {
      fa: 'ویندوز، مک و لینوکس · ۱ سیستم آفلاین (بدون LAN)',
      en: 'Windows, macOS & Linux · Single PC Offline',
    },
    description: {
      fa: 'روی کامپیوتر خودتان کاملاً آفلاین و بدون نیاز به اینترنت یا سرور جانبی اجرا می‌شود. مخصوص استفاده فردی، فریلنسرها و فروشگاه‌های تک‌کاربره با بکاپ کامل محلی.',
      en: 'Runs 100% offline on one machine with embedded local storage and zero IT setup. Built for solo founders, freelancers, and independent shops with no LAN sharing.',
    },
    points: {
      fa: [
        '۱ کاربر فعال و حداکثر ۱ دستگاه به ازای هر کاربر (بدون شبکه داخلی LAN)',
        'ذخیره‌سازی امن روی کامپیوتر خودتان با بکاپ و بازیابی یک‌کلیک JSON',
        'هسته ضروری: CRM، فروش و فاکتور، انبار، مالی، وظایف و تقویم',
      ],
      en: [
        '1 active seat, 1 concurrent device per user (no Office LAN sharing)',
        'Embedded local storage with one-click JSON backup & restore',
        'Core essentials: CRM, Sales & Invoicing, Inventory, Finance & Tasks',
      ],
    },
    ctaLabel: { fa: 'دانلود دسکتاپ رایگان', en: 'Download Free Desktop' },
    ctaAction: 'download',
  },
  {
    id: 'pro-lan',
    eyebrow: { fa: 'ماهانه یا سالانه · ۱۰ تا ۲۵ کاربر', en: 'Monthly / Annual · 10–25 Seats' },
    title: { fa: 'پرو (آفلاین)', en: 'Pro (Offline)' },
    subtitle: {
      fa: 'لایسنس امضاشده آفلاین (Ed25519) · بدون اینترنت',
      en: 'Signed Ed25519 Offline License · Air-Gapped LAN',
    },
    description: {
      fa: 'مناسب دفاتر، پخش‌کنندگان و انبارهایی که می‌خواهند ۱۰ تا ۲۵ همکار بدون وابستگی به اینترنت روی شبکه داخلی دفتر (Wi-Fi / Ethernet) به‌صورت زنده کار کنند.',
      en: 'Built for offices and warehouses collaborating offline over local Wi-Fi or Ethernet. Activated via a signed monthly or annual license key with zero internet required.',
    },
    points: {
      fa: [
        '۱۰ کاربر پایه (قابل افزایش تا ۲۵ کاربر) · ۱ دستگاه فعال برای هر کاربر',
        'لایسنس ماهانه یا سالانه (۲ ماه رایگان در سالانه) + همگام‌سازی زنده در LAN',
        '۱۴ روز دوره تنفس پس از سررسید؛ بدون قفل یا حذف شدن دیتا پس از انقضا',
      ],
      en: [
        '10 base seats (scales up to 25) · 1 active device per user',
        'Monthly or annual license (2 months free annually) + live LAN sync',
        '14-day grace period; data is never locked or deleted after expiry',
      ],
    },
    ctaLabel: { fa: 'تهیه لایسنس پرو آفلاین', en: 'Get Pro (Offline) License' },
    ctaAction: 'demo',
  },
  {
    id: 'pro-cloud',
    eyebrow: { fa: 'محبوب‌ترین · ۱۰ تا ۵۰۰ کاربر', en: 'Most Popular · 10–500 Seats' },
    title: { fa: 'کلود (Cloud)', en: 'Cloud' },
    subtitle: { fa: 'my.brandyar.com · آماده کار در کمتر از یک دقیقه', en: 'my.brandyar.com · Managed Cloud' },
    description: {
      fa: 'دسترسی از همه‌جا با همگام‌سازی زنده چندکاربره، فروشگاه اینترنتی ۵ قالبه، پنل مشتریان، درگاه پرداخت آنلاین، دستیار هوشمند (۱۸ ابزار) و انتقال دوطرفه با نسخه دسکتاپ.',
      en: 'Instant managed cloud workspace unlocking remote access, 5-theme Online Storefront, Customer Portal, Stripe/PayPal payment links, 18-tool AI Copilot, and Cloud ↔ Offline sync.',
    },
    points: {
      fa: [
        '۱۰ کاربر پایه (مقیاس‌پذیر تا ۵۰۰ کاربر) · ۲ دستگاه فعال هم‌زمان برای هر کاربر',
        'پرداخت ماهانه یا سالانه (۲ ماه رایگان در خرید سالانه) + همگام‌سازی لحظه‌ای',
        'فروشگاه اینترنتی، دامنه اختصاصی، پنل مشتری، زیبال و دستیار هوشمند (۱۸ ابزار)',
      ],
      en: [
        '10 base seats (scales up to 500) · 2 concurrent devices per user',
        'Monthly or annual billing (2 months free annually) + live multi-user sync',
        '5-theme Storefront, Client Portal, Stripe/PayPal links & 18-tool AI Copilot',
      ],
    },
    ctaLabel: { fa: 'شروع با نسخه کلود', en: 'Start with Cloud' },
    ctaAction: 'cloud',
    featured: true,
  },
  {
    id: 'enterprise',
    eyebrow: { fa: 'توافقی · استقرار اختصاصی', en: 'Custom · Self-Hosted' },
    title: { fa: 'استقرار اختصاصی (Self-Hosted)', en: 'Self-Hosted' },
    subtitle: {
      fa: 'روی زیرساخت خودتان یا هر مدل دلخواه سازمان',
      en: 'Tailored to your organization',
    },
    description: {
      fa: 'مناسب سازمان‌ها و هلدینگ‌هایی که می‌خواهند برندیار را به‌صورت اختصاصی (Self-Hosted) روی زیرساخت خودشان یا در هر مدل متناسب با شرایط سازمان اجرا کنند، همراه با مدیریت چند شرکت یا شعبه و پشتیبانی اختصاصی.',
      en: 'For organizations that need self-hosted deployment, a dedicated private environment, or any custom setup tailored to their policies—along with multi-workspace governance and dedicated onboarding.',
    },
    points: {
      fa: [
        'ظرفیت منعطف متناسب با نیاز سازمان و شعب مختلف',
        'استقرار اختصاصی (Self-Hosted) یا هر ساختار مدنظر شما',
        'اتصال به سایر سامانه‌ها، مدیریت چند شرکت و گزارش کامل تاریخچه تغییرات',
      ],
      en: [
        'Flexible capacity tailored to your teams and branches',
        'Self-hosted or any deployment setup tailored to your organization',
        'Custom integrations, multi-workspace governance & extended audit logs',
      ],
    },
    ctaLabel: { fa: 'تماس با ما', en: 'Contact Us' },
    ctaAction: 'demo',
  },
];

export const DEPLOYMENT_MATRIX: DeploymentMatrixRow[] = [
  {
    id: 'database',
    attribute: { fa: 'موتور پایگاه داده', en: 'Database Engine' },
    free: { fa: 'PGlite داخلی (محلی)', en: 'Embedded PGlite' },
    proLan: { fa: 'PGlite داخلی (محلی)', en: 'Embedded PGlite' },
    cloud: { fa: 'زیرساخت ابری مدیریت‌شده', en: 'Managed Cloud Infrastructure' },
    enterprise: { fa: 'اختصاصی / متناسب با نیاز سازمان', en: 'Dedicated / Tailored to your setup' },
  },
  {
    id: 'internet',
    attribute: { fa: 'نیاز به اینترنت', en: 'Internet Required' },
    free: { fa: 'خیر (۱۰۰٪ آفلاین)', en: 'No (100% Offline)' },
    proLan: { fa: 'خیر (۱۰۰٪ آفلاین + LAN)', en: 'No (100% Offline + LAN)' },
    cloud: { fa: 'بله (وب و دسکتاپ)', en: 'Yes (Web + Desktop Client)' },
    enterprise: { fa: 'شبکه خصوصی / اینترانت / ابر', en: 'Private Network / On-Prem / Cloud' },
  },
  {
    id: 'lan-sharing',
    attribute: { fa: 'اشتراک شبکه داخلی دفتر (LAN)', en: 'Office LAN Sharing' },
    free: { fa: 'ندارد (تک‌سیستم)', en: 'No (Single PC)' },
    proLan: { fa: 'دارد (لایسنس امضاشده BYL1)', en: 'Yes (Signed BYL1 License)' },
    cloud: { fa: 'دسترسی ابری جهانی', en: 'N/A (Global Cloud Access)' },
    enterprise: { fa: 'هم ابری و هم اینترانت', en: 'Both Cloud & Intranet Supported' },
  },
  {
    id: 'seats',
    attribute: { fa: 'کاربران پایه / حداکثر ظرفیت', en: 'Included / Max Seats' },
    free: { fa: '۱ کاربر رایگان', en: '1 seat free' },
    proLan: { fa: '۱۰ پایه (تا ۲۵ کاربر)', en: '10 included (Up to 25 seats)' },
    cloud: { fa: '۱۰ پایه (تا ۵۰۰ کاربر)', en: '10 included (Up to 500 seats)' },
    enterprise: { fa: 'توافقی (تماس با ما)', en: 'Custom (Contact us)' },
  },
  {
    id: 'devices',
    attribute: { fa: 'حداکثر دستگاه هم‌زمان برای هر کاربر', en: 'Concurrent Devices / User' },
    free: { fa: '۱ دستگاه', en: '1' },
    proLan: { fa: '۱ دستگاه', en: '1' },
    cloud: { fa: '۲ دستگاه', en: '2' },
    enterprise: { fa: 'توافقی', en: 'Custom' },
  },
  {
    id: 'billing',
    attribute: { fa: 'دوره صورتحساب', en: 'Billing' },
    free: { fa: 'رایگان همیشگی', en: 'Free Forever' },
    proLan: { fa: 'ماهانه / سالانه (۱۴ روز تنفس)', en: 'Monthly / Annual (14-day grace)' },
    cloud: { fa: 'ماهانه / سالانه (۲ ماه رایگان)', en: 'Monthly / Annual (2 mo free)' },
    enterprise: { fa: 'توافقی (تماس با ما)', en: 'Custom (Contact us)' },
  },
  {
    id: 'core-erp',
    attribute: { fa: 'هسته ضروری (CRM، فروش، انبار، مالی، وظایف)', en: 'Core Essentials (CRM, Sales, Inventory, Finance, Tasks)' },
    free: { fa: 'کامل', en: 'Included' },
    proLan: { fa: 'کامل', en: 'Included' },
    cloud: { fa: 'کامل', en: 'Included' },
    enterprise: { fa: 'کامل', en: 'Included' },
  },
  {
    id: 'team-erp',
    attribute: { fa: 'ERP تیمی (پروژه‌ها، HR، اتوماسیون، بازاریابی)', en: 'Team ERP (Projects, HR, Automation, Marketing)' },
    free: { fa: '—', en: '—' },
    proLan: { fa: 'دارد', en: 'Included' },
    cloud: { fa: 'دارد', en: 'Included' },
    enterprise: { fa: 'دارد', en: 'Included' },
  },
  {
    id: 'data-scope',
    attribute: { fa: 'محدوده مشاهده داده ۳ سطحی (خودش / دپارتمان / کل سازمان)', en: '3-Level Data Scope (all / department / own)' },
    free: { fa: '— (تک‌کاربره)', en: '— (1 seat local)' },
    proLan: { fa: 'دارد', en: 'Included' },
    cloud: { fa: 'دارد', en: 'Included' },
    enterprise: { fa: 'دارد', en: 'Included' },
  },
  {
    id: 'lan',
    attribute: { fa: 'همگام‌سازی زنده چندکاربره (Live SSE)', en: 'Real-Time Multi-User Sync (Live SSE)' },
    free: { fa: '—', en: '—' },
    proLan: { fa: 'دارد (شبکه داخلی دفتر)', en: 'Included (Office LAN)' },
    cloud: { fa: 'دارد', en: 'Included' },
    enterprise: { fa: 'دارد', en: 'Included' },
  },
  {
    id: 'storefront',
    attribute: { fa: 'فروشگاه آنلاین ۵ قالبه و دامنه اختصاصی', en: 'Public Online Storefront & Custom Domain' },
    free: { fa: '—', en: '—' },
    proLan: { fa: '—', en: '—' },
    cloud: { fa: 'دارد', en: 'Included' },
    enterprise: { fa: 'دارد + چند فضای کاری', en: 'Included + Multi-Workspace' },
  },
  {
    id: 'portal-payments',
    attribute: { fa: 'پورتال عمومی مشتری و لینک پرداخت آنلاین', en: 'Public Customer Portal & Payment Links' },
    free: { fa: '—', en: '—' },
    proLan: { fa: '—', en: '—' },
    cloud: { fa: 'دارد (زیبال / Stripe / PayPal)', en: 'Included' },
    enterprise: { fa: 'دارد', en: 'Included' },
  },
  {
    id: 'ai-mcp',
    attribute: { fa: 'دستیار هوشمند (۱۸ ابزار) و سرور MCP', en: 'AI Copilot (18 Tools) & MCP Server' },
    free: { fa: '—', en: '—' },
    proLan: { fa: '—', en: '—' },
    cloud: { fa: 'دارد', en: 'Included' },
    enterprise: { fa: 'دارد + یکپارچه‌سازی سفارشی', en: 'Included + Custom Integrations' },
  },
  {
    id: 'migration',
    attribute: { fa: 'انتقال دوطرفه ابر و آفلاین', en: 'Cloud ↔ Offline Migration' },
    free: { fa: 'خروجی / ورودی JSON', en: 'Export / Import JSON' },
    proLan: { fa: 'خروجی / ورودی JSON', en: 'Export / Import JSON' },
    cloud: { fa: 'اسنپ‌شات یک‌کلیک', en: 'One-Click Snapshot' },
    enterprise: { fa: 'بکاپ کامل دیتابیس و اسنپ‌شات', en: 'Full DB Backup & Snapshot' },
  },
  {
    id: 'platforms',
    attribute: { fa: 'پلتفرم‌های پشتیبانی‌شده', en: 'Supported Platforms' },
    free: { fa: 'ویندوز، مک، لینوکس', en: 'Windows, macOS, Linux' },
    proLan: { fa: 'ویندوز، مک، لینوکس', en: 'Windows, macOS, Linux' },
    cloud: { fa: 'مرورگر + اپلیکیشن دسکتاپ', en: 'Browser + Desktop App' },
    enterprise: { fa: 'Self-Hosted یا هر مدل دلخواه + وب/دسکتاپ', en: 'Self-hosted or custom + Web / Desktop' },
  },
];

export const AUDIENCE_TABS: AudienceTabItem[] = [
  {
    id: 'sales-teams',
    label: { fa: 'تیم‌های فروش چندنفره', en: 'Multi-Rep Sales' },
    headline: {
      fa: 'دسترسی در ۳ سطح (فرد، دپارتمان، کل سازمان)؛ پورسانت پایان ماه خودکار حساب می‌شود.',
      en: '3-level visibility (own, department, or all); tiered commissions calculate automatically.',
    },
    painPoint: {
      fa: 'وقتی چند فروشنده و سرپرست تیم هم‌زمان روی یک نرم‌افزار کار می‌کنند، لو رفتن شماره مشتریان بین همکاران، مدیریت نکردن دپارتمان‌ها و حساب کردن دستی پورسانت پلکانی در اکسل بزرگ‌ترین دردسر مدیر فروش است.',
      en: 'When multiple reps and team leads share a pipeline, client poaching between reps, lack of department boundaries, and brittle end-of-month commission spreadsheets drain leadership time.',
    },
    description: {
      fa: 'در برندیار محدوده مشاهده داده در ۳ سطح «فقط خودش»، «دپارتمان خودش» (متصل به چارت منابع انسانی) و «کل سازمان» روی سرور اعمال می‌شود: در لیست‌ها، وظایف و تقویم پیگیری، جستجو، خروجی اکسل و دستیار هوشمند. پایان ماه هم پورسانت ثابت یا پلکانی مستقیم از فروش‌های تأییدشده وارد فیش حقوقی می‌شود.',
      en: 'Brandyar enforces 3-level Row-Level Data Scope ("Own Records", "Own HR Department", or "All Organization") strictly on the server across lists, 360° drawers, tasks, global search, CSV exports, and AI Copilot, while feeding confirmed sales straight into flat, marginal, or non-marginal payroll tiers.',
    },
    capabilities: {
      fa: [
        'محدوده مشاهده داده در ۳ سطح (فقط خودش، دپارتمان خودش، کل سازمان) برای هر نقش یا عضو روی سرور',
        'کارتابل مرکزی پیگیری‌ها و تقویم رنگی با زنجیره «تکمیل و پیگیری بعدی» و تب «سپرده‌شده توسط من»',
        'محاسبه خودکار پورسانت درصدی ثابت یا پلکانی (روی مازاد فروش یا کل فروش) مستقیم در فیش حقوقی',
        'فیلتر همه گزارش‌ها بر اساس نام کارشناس، پیش‌بینی فروش ماهانه و تبدیل مستقیم معامله برنده به پیش‌فاکتور یا سفارش',
      ],
      en: [
        'Server-enforced 3-level Data Scope (own, HR department, or all) per role or user across every screen, task & export',
        'Central follow-up Tasks & color-coded Calendar with one-step "Complete & Schedule Next Follow-up" and "Delegated by Me"',
        'Automated flat, marginal, and non-marginal commission tiers flowing straight into monthly payslips',
        'Manager rep-filtering, probability-weighted forecast, and direct Won Deal to Quote or Sales Order conversion',
      ],
    },
    modulesUsed: {
      fa: ['CRM و مشتریان', 'کارتابل وظایف و تقویم', 'سفارش‌های فروش', 'حقوق و پورسانت فروش'],
      en: ['CRM & Customers', 'Tasks & Smart Calendar', 'Sales Orders', 'HR Commission Payroll'],
    },
    screenshot: 'pipeline',
  },
  {
    id: 'commerce-warehousing',
    label: { fa: 'فروشگاهی و بازرگانی', en: 'Retail & Wholesale' },
    headline: {
      fa: 'چند انبار، دفتر چک صیادی، سفارش خرید و فروشگاه اینترنتی متصل به هم.',
      en: 'Multi-warehouse stock, check portfolios, procurement, and a 5-theme store in one core.',
    },
    painPoint: {
      fa: 'کالا در سایت فروخته می‌شود ولی از انبار کم نمی‌شود، سررسید چک مشتری در دفتر کاغذی جا می‌ماند و سود واقعی فروش تا آخر فصل معلوم نیست.',
      en: 'Online orders oversell stock because plugins fall out of sync, checks are tracked on paper, and real gross margins stay buried in disconnected tools.',
    },
    description: {
      fa: 'فروشگاه اینترنتی آماده برندیار (با ۵ قالب از جمله کاتالوگ عمده‌فروشی و مینیمال) مستقیم به انبارهای شما وصل است. هر فروش بلافاصله از انبار کم می‌شود، سند حسابداری دوبل می‌خورد و چک‌های صیادی از ثبت تا پاس شدن پیگیری می‌شوند.',
      en: 'Brandyar’s native Storefront Builder (with 5 editorial themes including B2B Supply Catalog) reads live multi-warehouse stock. Every sale deducts Kardex inventory, posts balanced double-entry journals, and tracks receivable checks through clearance.',
    },
    capabilities: {
      fa: [
        'تعریف کالا با کد، بارکد، تنوع (سایز، رنگ، مدل) و اتصال زنده به ۵ قالب فروشگاه اینترنتی بدون نیاز به افزونه',
        'مدیریت چند انبار، انتقال کالا بین انبارها، کاردکس گردش کالا، هشدار کمبود موجودی و سفارش خرید از تأمین‌کننده',
        'دفتر چک صیادی با ۶ وضعیت (ثبت‌شده، در بانک، پاس‌شده، برگشتی، خرج‌شده و ابطال) کنار خزانه‌داری کامل',
        'لغو سفارش و مرجوعی با برگشت خودکار کالا به انبار و صدور اعلامیه بستانکار در مالی',
      ],
      en: [
        'Unified SKU, barcode & variant catalog synced live to 5 built-in Storefront themes with zero plugins',
        'Multi-warehouse transfers, stock Kardex ledger, low-stock alerts, and Purchase Orders → Vendor Bills',
        'Full 6-state check lifecycle (registered, in_bank, cleared, bounced, endorsed, cancelled) & Treasury',
        'Structured sales returns automatically reversing warehouse inventory and issuing Credit Notes',
      ],
    },
    modulesUsed: {
      fa: ['انبارداری چندانباره', 'فروشگاه اینترنتی ۵ قالبه', 'خزانه‌داری و چک صیادی', 'خرید و تدارکات'],
      en: ['Multi-Warehouse Stock', '5-Theme Storefront', 'Treasury & Checks', 'Procurement & POs'],
    },
    screenshot: 'inventory',
  },
  {
    id: 'service-agencies',
    label: { fa: 'آژانس‌ها و خدماتی', en: 'Agencies & Services' },
    headline: {
      fa: 'قرارداد مرحله‌ای، پروژه خودکار، ثبت زمان تیم و فاکتور دوره‌ای در یک جا.',
      en: 'Milestone contracts, auto-spawned projects, live timesheets, and recurring billing.',
    },
    painPoint: {
      fa: 'قراردادها توی پوشه وورد می‌مانند، کارهای تیم در یک برنامه دیگر دنبال می‌شود و سررسید اقساط قرارداد یا ساعات کارکرد تیم به‌موقع فاکتور نمی‌شود.',
      en: 'Contracts sit in static folders, delivery runs in a separate task app, and billable hours or retainer milestones slip through the cracks.',
    },
    description: {
      fa: 'به‌محض تأیید سفارش خدماتی، پروژه اجرا با کارهایش خودکار ساخته می‌شود. تیم روی برد کانبان یا تایم‌لاین کار می‌کند، ساعت کارکردش را ثبت می‌نماید و هر قسط قرارداد یا فاکتور دوره‌ای با یک کلیک صادر و سند حسابداری‌اش ثبت می‌شود.',
      en: 'Confirming a service order automatically spawns the delivery project. Teams execute on Kanban, List, or Timeline views, log billable hours, and convert contract milestones or recurring retainers into invoices in one click.',
    },
    capabilities: {
      fa: [
        'صدور فاکتور مستقیم و دستی بدون نیاز به تعریف قبلی کالا در انبار + امکان ویرایش ارزش مشتری (مناسب کسب‌وکارهای خدماتی)',
        'مدیریت کامل قراردادها از پیش‌نویس تا تمدید، با جدول مراحل پرداخت و صدور فاکتور هر مرحله با یک کلیک',
        'ساخت خودکار پروژه از سفارش با نمای کانبان، لیست، تایم‌لاین و ثبت ساعات قابل صورتحساب تیم',
        'پنل اختصاصی مشتری، آرشیو فایل‌ها متصل به پرونده و صدور خودکار فاکتورهای دوره‌ای ماهانه و سالانه',
      ],
      en: [
        'Issue direct manual/ad-hoc invoices without pre-entering inventory products, plus editable customer value (LTV), ideal for service teams',
        'Full Contract lifecycle (draft to renewal) with structured Payment Milestones → 1-click Invoice',
        'Auto-spawned delivery projects with Kanban, List, Timeline, and billable/non-billable Timesheets',
        'Customer Portal for live project progress, central File Vault & automated Recurring Invoices',
      ],
    },
    modulesUsed: {
      fa: ['قراردادها و مراحل پرداخت', 'پروژه‌ها و ثبت زمان', 'فاکتورهای دوره‌ای', 'پنل مشتری و آرشیو فایل'],
      en: ['Milestone Contracts', 'Projects & Timesheets', 'Recurring Billing', 'Client Portal & Vault'],
    },
    screenshot: 'projects',
  },
  {
    id: 'multi-entity',
    label: { fa: 'چندشعبه و هلدینگ‌ها', en: 'Global & Multi-Entity' },
    headline: {
      fa: 'مدیریت چند شرکت و شعبه، نصب اختصاصی روی سرور خودتان و کنترل کامل دسترسی‌ها.',
      en: 'Multi-currency FX accounting, PEPPOL & ZATCA compliance, and multi-entity scale.',
    },
    painPoint: {
      fa: 'مجموعه‌های بزرگ و چندشعبه‌ای نیاز دارند حسابداری و انبار هر شعبه کاملاً جدا باشد، اطلاعات روی سرور خودشان بماند و به نرم‌افزارهای دیگر شرکت وصل شود.',
      en: 'Cross-border businesses struggle with FX rounding errors, incompatible regional e-invoicing standards, and disconnected subsidiaries.',
    },
    description: {
      fa: 'برندیار اجازه می‌دهد چند شرکت یا شعبه را با حسابداری، انبار و تیم کاملاً مجزا زیر یک سقف مدیریت کنید؛ نسخه سازمانی را به‌صورت اختصاصی (Self-Hosted) یا در هر مدل متناسب با سازمانتان راه‌اندازی کنید و به سایر سامانه‌ها وصل شوید.',
      en: 'Bill seamlessly across USD, EUR, GBP, AED, SAR, TRY, CAD, and AUD with exact cent precision, automatic realized FX gain/loss journals, EU PEPPOL BIS 3.0 UBL 2.1 XML, KSA ZATCA TLV QR, UAE TRN, and Stripe/PayPal settlement.',
    },
    capabilities: {
      fa: [
        'فضاهای کاری مجزا برای هر شرکت یا شعبه با جداسازی کامل حسابداری، انبار، مشتریان و تیم فروش',
        'استقرار اختصاصی (Self-Hosted) یا هر مدل متناسب با نیاز سازمان شما',
        'کلیدهای API با سطح دسترسی مشخص، وب‌هوک‌های اتوماسیون و یکپارچه‌سازی سفارشی',
        'تعریف نقش‌های سفارشی نامحدود، گزارش کامل تاریخچه تغییرات و استودیو ترجمه برای بومی‌سازی اصطلاحات',
      ],
      en: [
        'Multi-currency billing with exact integer-cent storage and automatic realized FX gain/loss ledger lines',
        'EU PEPPOL BIS 3.0 UBL 2.1 XML, EU Reverse Charge, UAE TRN, and KSA ZATCA TLV Base64 QR',
        'Online settlement via Stripe & PayPal plus Multi-Workspace switching and Translation Studio',
        'Self-hosted or custom Enterprise deployment with Scoped API Keys & automation webhooks',
      ],
    },
    modulesUsed: {
      fa: ['مدیریت چند شعبه و شرکت', 'استقرار اختصاصی (Self-Hosted)', 'یکپارچه‌سازی سفارشی', 'گزارش تغییرات و دسترسی‌ها'],
      en: ['Multi-Currency FX', 'PEPPOL & ZATCA Tax', 'Stripe & PayPal', 'Multi-Workspace & MCP'],
    },
    screenshot: 'finance',
  },
];

export const BUSINESS_NEEDS_MENU: {
  id: string;
  label: BilingualText;
  shortDesc: BilingualText;
}[] = [
  {
    id: 'sales-privacy',
    label: { fa: 'محدوده مشاهده داده در ۳ سطح (فرد، دپارتمان، سازمان)', en: '3-Level Row-Level Data Scope' },
    shortDesc: {
      fa: 'تنظیم دسترسی در ۳ سطح «فقط خودش»، «دپارتمان خودش» یا «کل سازمان» روی سرور',
      en: 'Server-enforced Own, HR Department, or All Organization scope across UI, tasks & AI',
    },
  },
  {
    id: 'offline-lan',
    label: { fa: 'کار آفلاین و همگام‌سازی زنده شبکه دفتر', en: 'Offline Desktop & Live Office LAN' },
    shortDesc: {
      fa: 'بدون نیاز به اینترنت با همگام‌سازی لحظه‌ای چندکاربره روی شبکه دفتر بدون رفرش',
      en: 'Runs 100% offline with real-time multi-user sync over Office LAN and zero page refresh',
    },
  },
  {
    id: 'double-entry',
    label: { fa: 'حسابداری دوبل واقعی و چک صیادی', en: 'Double-Entry Finance & Checks' },
    shortDesc: {
      fa: '۱۲ بخش مالی، خزانه‌داری، ۶ وضعیت چک و سامانه مؤدیان',
      en: '12 finance tools, checks, FX & PEPPOL/ZATCA compliance',
    },
  },
  {
    id: 'hybrid-ops',
    label: { fa: 'فروش کالا و خدمات، انبار و پورسانت', en: 'Hybrid Orders & Sales Commissions' },
    shortDesc: {
      fa: 'کسر انبار، پروژه اجرا و پورسانت پلکانی در یک چرخه متصل',
      en: 'Stock cascade, delivery projects & tiered payroll payouts',
    },
  },
  {
    id: 'storefront-portal',
    label: { fa: 'فروشگاه اینترنتی ۵ قالبه و پنل مشتری', en: '5-Theme Storefront & Client Portal' },
    shortDesc: {
      fa: 'فروشگاه متصل به انبار بدون افزونه + پرداخت آنلاین زیبال',
      en: 'Zero-plugin synced store & self-service invoice portal',
    },
  },
];

export const STOREFRONT_THEMES: StorefrontThemeItem[] = [
  {
    id: 'minimal-studio',
    name: { fa: 'مینیمال استودیو (Minimal Studio)', en: 'Minimal Studio' },
    style: { fa: 'سفید، خلوت و مدرن با تمرکز روی خوانایی و جزئیات محصول', en: 'Pure white canvas, editorial whitespace & crisp typography' },
    bestFor: { fa: 'برندهای مدرن، آژانس‌ها، تجهیزات دیجیتال و محصولات طراحی', en: 'Modern brands, studios, tech hardware & design goods' },
  },
  {
    id: 'editorial-retail',
    name: { fa: 'فروشگاه مجله‌ای (Editorial Retail)', en: 'Editorial Retail' },
    style: { fa: 'مناسب عکاسی حرفه‌ای محصول، بنرهای تخفیف و نمایش مجموعه‌ها', en: 'Lookbook imagery, seasonal banners & visual merchandising' },
    bestFor: { fa: 'پوشاک، لوازم خانگی، سبک زندگی و فروشگاه‌های آنلاین', en: 'Apparel, lifestyle, home goods & direct-to-consumer retail' },
  },
  {
    id: 'b2b-supply',
    name: { fa: 'کاتالوگ عمده‌فروشی (B2B Supply Catalog)', en: 'B2B Supply Catalog' },
    style: { fa: 'جدول کد کالا، نمایش موجودی زنده و ثبت سریع سفارش‌های عمده', en: 'Dense SKU tables, live stock availability & quick bulk ordering' },
    bestFor: { fa: 'شرکت‌های پخش، تأمین قطعات و عمده‌فروشان B2B', en: 'Distributors, parts suppliers & wholesale B2B commerce' },
  },
  {
    id: 'luxury-atelier',
    name: { fa: 'آتلیه تیره (Luxury Atelier Dark)', en: 'Luxury Atelier Dark' },
    style: { fa: 'پس‌زمینه مشکی با کنتراست بالا و حس گالری اختصاصی', en: 'Obsidian dark canvas with gallery-grade high contrast' },
    bestFor: { fa: 'طلا و جواهر، معماری، محصولات لوکس و برندهای خاص', en: 'Jewelry, architecture, bespoke goods & luxury collections' },
  },
  {
    id: 'artisan-organic',
    name: { fa: 'ارگانیک و دست‌ساز (Artisan & Organic)', en: 'Artisan & Organic' },
    style: { fa: 'رنگ‌بندی گرم و صمیمی با بخش معرفی داستان برند و وبلاگ', en: 'Warm tactile palette, brand storytelling & rich blog layout' },
    bestFor: { fa: 'قهوه و مواد غذایی تخصصی، صنایع‌دستی و محصولات سلامت', en: 'Specialty coffee, organic foods, crafts & wellness brands' },
  },
];

export const AI_COPILOT_TOOLS: AiToolItem[] = [
  { name: 'get_workspace_overview', category: 'read', description: { fa: 'گزارش فوری فروش، نقدینگی، سفارش‌ها و کارهای مهم امروز', en: 'Live KPI summary, revenue pulse, orders & daily priorities' } },
  { name: 'search_workspace', category: 'read', description: { fa: 'جستجو در کل نرم‌افزار دقیقاً در چارچوب دسترسی کاربر', en: 'Global workspace search respecting user visibility permissions' } },
  { name: 'list_parties', category: 'read', description: { fa: 'فهرست و فیلتر مشتریان، سرنخ‌ها و تأمین‌کنندگان', en: 'Query and filter customers, leads, and vendors' } },
  { name: 'list_deals', category: 'read', description: { fa: 'بررسی فرصت‌های فروش باز و وضعیت هر مرحله', en: 'Inspect active pipeline opportunities and stages' } },
  { name: 'list_sales_orders', category: 'read', description: { fa: 'گزارش سفارش‌های فروش بر اساس وضعیت، تاریخ و کارشناس', en: 'Retrieve sales orders by status, date, and rep' } },
  { name: 'list_inventory_items', category: 'read', description: { fa: 'بررسی موجودی کالاها، تنوع‌ها و اقلام رو به اتمام', en: 'Check catalog stock levels, variants & low-stock items' } },
  { name: 'list_projects_and_tasks', category: 'read', description: { fa: 'مشاهده وضعیت پروژه‌ها، کارهای عقب‌افتاده و ساعات ثبت‌شده', en: 'Review active projects, overdue tasks & logged time' } },
  { name: 'get_finance_summary', category: 'read', description: { fa: 'گزارش درآمد، هزینه‌ها، فاکتورهای معوق و سود و زیان', en: 'Analyze revenue, expenses, overdue invoices & P&L' } },
  { name: 'get_treasury_overview', category: 'read', description: { fa: 'مانده بانک‌ها، صندوق‌ها، تنخواه و چک‌های در شرف سررسید', en: 'Check bank, cash, POS balances & upcoming checks' } },
  { name: 'list_contracts', category: 'read', description: { fa: 'بررسی قراردادهای فعال، در حال انقضا و اقساط پیش‌رو', en: 'List active/expiring contracts and billing milestones' } },
  { name: 'create_party', category: 'action', description: { fa: 'ثبت مشتری، سرنخ یا تأمین‌کننده جدید به نام کارشناس', en: 'Create a new customer, lead, or vendor with ownership' } },
  { name: 'create_deal', category: 'action', description: { fa: 'ایجاد فرصت فروش جدید در برد فروش', en: 'Open a new opportunity inside the sales pipeline' } },
  { name: 'add_party_note', category: 'action', description: { fa: 'ثبت خلاصه تماس و یادداشت پیگیری در پرونده مشتری', en: 'Log a call summary or note on a customer’s 360° timeline' } },
  { name: 'create_project_task', category: 'action', description: { fa: 'تعریف کار جدید در پروژه با اولویت و مسئول مشخص', en: 'Add a project task with assignee, priority & due date' } },
  { name: 'create_quote', category: 'action', description: { fa: 'صدور پیش‌فاکتور چندردیفه از روی کاتالوگ برای مشتری', en: 'Draft a catalog-backed multi-line quote for a customer' } },
  { name: 'create_expense', category: 'action', description: { fa: 'ثبت هزینه جدید در بخش مالی با دسته‌بندی دقیق', en: 'Record a categorized operational expense in Finance' } },
  { name: 'create_sales_order', category: 'action', description: { fa: 'ثبت سفارش فروش جدید با بررسی مجوزهای کاربر', en: 'Create a new hybrid sales order enforcing RBAC checks' } },
  { name: 'navigate_workspace', category: 'action', description: { fa: 'باز کردن مستقیم صفحه یا پرونده مورد نظر در نرم‌افزار', en: 'Deep-link the user directly to the exact record or view' } },
];

export const MCP_TOOLS: McpToolItem[] = [
  { name: 'crm_list_deals', purpose: { fa: 'خواندن فرصت‌های باز فروش و مبلغ هر مرحله', en: 'Read active pipeline opportunities and stage values' } },
  { name: 'crm_create_party', purpose: { fa: 'ثبت خودکار سرنخ یا مشتری از عامل‌های هوش مصنوعی و سرویس‌های بیرونی', en: 'Create leads or customer profiles from external AI agents' } },
  { name: 'sales_create_order', purpose: { fa: 'ثبت سفارش فروش از طریق اتصال امن JSON-RPC', en: 'Create hybrid sales orders over authenticated JSON-RPC' } },
  { name: 'projects_list_tasks', purpose: { fa: 'دریافت فهرست کارها و پروژه‌های فعال برای برنامه‌ریزی تیم', en: 'Fetch active project tasks for agent planning & standups' } },
  { name: 'finance_summary', purpose: { fa: 'دریافت خلاصه مالی، مطالبات معوق و وضعیت نقدینگی', en: 'Query live financial pulse, receivables & cash summary' } },
  { name: 'workspace_search', purpose: { fa: 'جستجو در مشتریان، سفارش‌ها، کالاها و اسناد شرکت', en: 'Structured search across customers, orders, SKUs & records' } },
];

export const AUTOMATION_TRIGGERS: AutomationTriggerItem[] = [
  {
    event: 'order.confirmed',
    title: { fa: 'تأیید سفارش فروش', en: 'Order Confirmed' },
    description: { fa: 'به‌محض تأیید سفارش، علاوه بر کسر انبار و ثبت سند مالی، اعلان تیم، کار پیگیری یا وب‌هوک بفرستید.', en: 'Fires the moment a hybrid sales order is confirmed، complementing the built-in stock and ledger updates.' },
  },
  {
    event: 'deal.won',
    title: { fa: 'نهایی شدن فرصت فروش', en: 'Deal Won' },
    description: { fa: 'وقتی یک معامله در برد فروش به نتیجه رسید، تیم اجرا را مطلع کنید و کارهای شروع پروژه را خودکار بسازید.', en: 'Triggered when a Kanban opportunity closes as won، spawning onboarding tasks or alerts.' },
  },
  {
    event: 'invoice.paid',
    title: { fa: 'پرداخت کامل فاکتور', en: 'Invoice Paid' },
    description: { fa: 'بعد از پرداخت آنلاین یا تسویه فاکتور، پیام اطلاع‌رسانی، دستور ارسال کالا یا وب‌هوک بفرستید.', en: 'Runs immediately after full payment settlement to notify dispatch or external services.' },
  },
  {
    event: 'stock.low',
    title: { fa: 'کاهش موجودی به حد هشدار', en: 'Low Stock Threshold' },
    description: { fa: 'هر وقت موجودی کالایی در انبار از حداقل تعیین‌شده پایین‌تر آمد، به مسئول خرید هشدار و کار جدید بدهید.', en: 'Alerts procurement automatically when warehouse available-to-sell drops below reorder point.' },
  },
  {
    event: 'lead.captured',
    title: { fa: 'ثبت درخواست جدید از فرم سایت', en: 'Lead Captured' },
    description: { fa: 'بلافاصله بعد از پر شدن فرم تماس یا درخواست مشاوره سایت، به فروشنده اعلان بدهید و کار تماس اول بسازید.', en: 'Fires whenever a public lead form submits، assigning immediate follow-up tasks or webhooks.' },
  },
];

export const AUTOMATION_ACTIONS: AutomationActionItem[] = [
  {
    action: 'create_notification',
    title: { fa: 'ارسال اعلان درون نرم‌افزار', en: 'Create Notification' },
    description: { fa: 'اطلاع‌رسانی آنی به مدیران، کارشناس فروش مسئول یا یک تیم مشخص.', en: 'Deliver real-time in-app notifications to managers, owners, or targeted roles.' },
  },
  {
    action: 'create_task',
    title: { fa: 'ساخت خودکار کار در پروژه', en: 'Create Project Task' },
    description: { fa: 'تعریف خودکار کار اجرایی با عنوان، اولویت و تاریخ تحویل در پروژه مرتبط.', en: 'Automatically spawn an assigned operational task with priority and due date.' },
  },
  {
    action: 'webhook',
    title: { fa: 'ارسال وب‌هوک به ابزارهای بیرونی', en: 'Fire JSON Webhook' },
    description: { fa: 'ارسال خودکار اطلاعات رویداد به n8n، پنل پیامکی یا نرم‌افزارهای داخلی شرکت با امکان تست یک‌کلیک.', en: 'Dispatch structured JSON payloads to n8n, Zapier, Slack, or internal APIs with 1-click Test Run.' },
  },
];

export const MODULES_INVENTORY: ModuleDetailItem[] = [
  {
    id: 'overview',
    group: 'platform',
    name: { fa: 'داشبورد مدیریتی و نمای کلی', en: 'Executive Overview & Pulse' },
    shortName: { fa: 'داشبورد مدیریتی', en: 'Executive Overview' },
    tagline: {
      fa: 'تصویر زنده فروش، موجودی نقدی، چک‌های پیش‌رو و کارهای مهم امروز',
      en: 'Permission-aware executive KPIs, cashflow pulse & daily priorities',
    },
    description: {
      fa: 'صفحه اول نرم‌افزار که وضعیت فروش، موجودی خزانه، فاکتورهای معوق، چک‌های نزدیک سررسید، کالاهای کم‌موجود و کارهای امروز را دقیقاً متناسب با سطح دسترسی هر نفر نمایش می‌دهد.',
      en: 'Your calm operational command center surfacing revenue, cash balances, overdue invoices, upcoming checks, low stock alerts, and daily priorities, strictly scoped to each user’s visibility permissions.',
    },
    subSections: {
      fa: ['شاخص‌های کلیدی فروش و مالی', 'کارهای مهم امروز', 'وضعیت نقدینگی و جریان پول', 'فیلتر کارشناس و بازه زمانی'],
      en: ['Live Executive KPIs', 'Today’s Priorities', 'Cashflow Pulse', 'Rep & Period Filters'],
    },
    capabilities: {
      fa: [
        'نمایش لحظه‌ای فروش ماه، مطالبات سررسید گذشته، ارزش معاملات باز و مانده بانک و صندوق',
        'هشدار یکجا برای چک‌های نزدیک سررسید، قراردادهای رو به اتمام و کالاهای زیر نقطه سفارش',
        'تطبیق خودکار آمار با محدوده مشاهده داده ۳ سطحی (فرد، دپارتمان یا کل سازمان)',
        'شروع سریع با ۵ الگوی آماده (خدماتی، فروشگاهی، اجرایی، کامل یا دلخواه)',
      ],
      en: [
        'Real-time revenue, overdue receivables, weighted pipeline value, and treasury liquidity pulse',
        'Unified alerts for maturing checks, expiring contracts, and low-stock SKUs across warehouses',
        'Automatic 3-level visibility awareness: founders see full org metrics, managers see their HR department, reps see their own',
        '5 built-in onboarding templates (Service, Commerce, Operations, Full, Custom) with instant feature toggles',
      ],
    },
    screenshot: 'overview',
  },
  {
    id: 'crm',
    group: 'commercial',
    name: { fa: 'مدیریت مشتریان (CRM) و پیگیری فروش', en: 'CRM, Pipeline & Customer 360°' },
    shortName: { fa: 'CRM و پرونده مشتری', en: 'CRM & Customer 360°' },
    tagline: {
      fa: 'پرونده کامل مشتریان با ارزش مشتری قابل ویرایش، برد فروش و دسترسی ۳ سطحی',
      en: 'Unified Customer Directory, editable LTV, Kanban deals & 3-level data scope',
    },
    description: {
      fa: 'تمام سرنخ‌ها، مشتریان، تأمین‌کنندگان و همکاران در یک دفترچه یکپارچه ثبت می‌شوند. با باز کردن پرونده هر مشتری، همه تماس‌ها، پیگیری‌ها، سفارش‌ها، قراردادها، چک‌ها و ارزش مشتری (قابل محاسبه خودکار یا ویرایش دستی) را یکجا می‌بینید.',
      en: 'Every lead, customer, vendor, and partner lives in one unified directory, with a 360° drawer uniting quick follow-ups, orders, contracts, invoices, checks, notes, and editable Customer Value (LTV).',
    },
    subSections: {
      fa: ['دفترچه مشتریان و اشخاص', 'برد فروش (کانبان)', 'پرونده کامل و ارزش مشتری (LTV)', 'ثبت سریع پیگیری و ادغام تکراری‌ها'],
      en: ['Unified Directory', 'Kanban Pipeline', '360° Drawer & Editable LTV', 'Quick Follow-Ups & Merge'],
    },
    capabilities: {
      fa: [
        'برد فروش کانبان با پیش‌بینی درآمد ماهانه و تبدیل مستقیم معامله برنده به پیش‌فاکتور، سفارش، قرارداد یا پروژه',
        'ارزش مشتری (LTV) قابل ویرایش: هم محاسبه خودکار از فاکتورها و هم امکان ثبت یا ویرایش دستی ارزش پایه برای تیم‌های خدماتی',
        'پرونده کامل مشتری با چند شماره تماس، ثبت سریع پیگیری مستقیم از پرونده و یادداشت تماس‌ها',
        'تشخیص و ادغام مشتریان تکراری بدون حذف سوابق مالی + ورود و خروج ساده فایل CSV',
        'محدوده مشاهده داده در ۳ سطح (فقط خودش، دپارتمان خودش، کل سازمان) با اعمال کامل روی سرور',
      ],
      en: [
        'Drag-and-drop Sales Pipeline Kanban with deal probability, weighted revenue forecast & direct Won Deal to Quote/Order conversion',
        'Editable Customer Value (LTV): keep automatic invoice-calculated LTV or set and edit manual baseline value for advisory and B2B teams',
        '360° Customer Drawer: multi-contact phones, contextual quick follow-ups, VAT/tax profile, timeline & lead scoring',
        'Duplicate customer detection & safe merging without losing accounting history + CSV import/export',
        '3-level server-enforced Data Visibility Scope (own, HR department, or all) with one-click manager reassignment',
      ],
    },
    screenshot: 'pipeline',
  },
  {
    id: 'tasks',
    group: 'commercial',
    name: { fa: 'کارتابل مرکزی وظایف، پیگیری‌ها و تقویم', en: 'Central Tasks, Follow-ups & Smart Calendar' },
    shortName: { fa: 'کارتابل وظایف و تقویم', en: 'Tasks & Calendar' },
    tagline: {
      fa: 'لیست، کانبان و تقویم رنگی (شمسی/میلادی) با تب «سپرده‌شده توسط من» و تکمیل با پیگیری بعدی',
      en: 'List, Kanban & color-coded Calendar with "Delegated by Me" and next follow-up chaining',
    },
    description: {
      fa: 'تمام کارهای روزمره، پیگیری مشتریان، معاملات، قراردادها، فاکتورها و وظایف پروژه‌ها در یک نمای لیست، کانبان و تقویم رنگی (شمسی/میلادی). با تب «سپرده‌شده توسط من»، ثبت پیگیری مستقیم از هر بخش و زنجیره «تکمیل و پیگیری بعدی» هیچ قولی فراموش نمی‌شود.',
      en: 'Unify daily to-dos, customer & deal follow-ups, contracts, invoices, and project tasks across List, Kanban, and a color-coded Calendar. Track handed-off work in "Delegated by Me" and close calls with one-step "Complete & Schedule Next Follow-up".',
    },
    subSections: {
      fa: ['نمای لیست (باز، معوق، امروز، آینده، انجام‌شده)', 'برد کانبان وظایف', 'تقویم رنگی شمسی و میلادی + پنل جزئیات', 'تب «سپرده‌شده توسط من»', 'تکمیل و پیگیری بعدی'],
      en: ['List View (Open, Overdue, Today, Upcoming, Done)', 'Kanban Board', 'Color-Coded Calendar & Inspector', '"Delegated by Me" Tab', 'Complete & Schedule Next'],
    },
    capabilities: {
      fa: [
        'سه نمای همگام (لیست، کانبان و تقویم رنگی شمسی یا میلادی) با تفکیک رنگی کار، پیگیری، تماس، جلسه، پیام، معوق و انجام‌شده همراه با پنل کامل جزئیات در کنار تقویم',
        'ثبت سریع پیگیری و وظیفه مستقیم از پرونده مشتری، معامله، قرارداد، فاکتور یا سفارش بدون خروج از صفحه فعلی',
        'زنجیره یک‌مرحله‌ای «تکمیل و پیگیری بعدی»: ثبت نتیجه تماس در تایم‌لاین مشتری و زمان‌بندی خودکار پیگیری بعدی',
        'تب اختصاصی «سپرده‌شده توسط من» برای رصد شفاف کارهای واگذارشده به همکاران + همگام‌سازی لحظه‌ای چندکاربره بدون نیاز به رفرش',
        'حذف امن وظایف روی سرور (محدود به سازنده، مدیر دپارتمان یا ادمین) همراه با رعایت کامل محدوده مشاهده داده ۳ سطحی',
      ],
      en: [
        '3 synchronized views (List, Kanban, and color-coded Jalali/Gregorian Calendar) with clear type colors (Task, Follow-up, Call, Meeting, Message, Overdue, Done) and a full Calendar Task Inspector',
        'Contextual quick task & follow-up creation straight from any Customer Profile, Deal, Contract, Invoice, or Sales Order',
        'One-step "Complete & Schedule Next Follow-up" loop that auto-logs call outcomes on the customer timeline and opens the next follow-up immediately',
        'Dedicated "Delegated by Me" tab to track work assigned to teammates, backed by real-time multi-user sync with zero manual page refreshes',
        'Server-enforced creator/department-manager/admin safe task deletion honoring 3-level Row-Level Data Scope (own, department, or all)',
      ],
    },
    screenshot: 'projects',
  },
  {
    id: 'sales',
    group: 'commercial',
    name: { fa: 'فروش و سفارش‌های ترکیبی کالا و خدمات', en: 'Hybrid Sales & Orders' },
    shortName: { fa: 'فروش کالا و خدمات', en: 'Hybrid Sales' },
    tagline: {
      fa: 'فروش هم‌زمان کالا و خدمات با به‌روزرسانی خودکار انبار و حسابداری',
      en: 'Physical stock, service deliverables & custom lines in one connected flow',
    },
    description: {
      fa: 'سفارش‌ها را به‌صورت پیش‌نویس یا قطعی ثبت کنید. به‌محض تأیید سفارش، موجودی انبار کم می‌شود، برای خدمات پروژه ساخته می‌شود، فاکتور صادر می‌گردد و سند حسابداری هم‌زمان ثبت می‌شود.',
      en: 'Draft or confirm hybrid orders combining physical goods, service items, and custom lines. Confirmation updates inventory, delivery projects, invoicing, accounting ledger, and audit history together in one reliable step.',
    },
    subSections: {
      fa: ['سفارش‌های کالا و خدمات', 'انتخاب انبار ارسال', 'لغو و مرجوعی فروش', 'گزارش فروش هر کارشناس'],
      en: ['Hybrid Sales Orders', 'Dispatch Warehouse', 'Returns & Credit Notes', 'Sales Rep Views'],
    },
    capabilities: {
      fa: [
        'ثبت هم‌زمان کالای انبار، خدمات اجرایی و ردیف‌های سفارشی در یک سفارش واحد',
        'به‌روزرسانی هم‌زمان انبار، پروژه اجرا، فاکتور و سند حسابداری دوبل در لحظه تأیید سفارش',
        'ثبت لغو سفارش و مرجوعی با برگشت خودکار کالا به انبار و صدور اعلامیه بستانکار',
        'فیلتر فروش بر اساس هر کارشناس، سه نمای جدول/فشرده/کارت و اتصال مستقیم به پورسانت فروش',
      ],
      en: [
        'Mix physical SKUs, service items, and custom lines in a single checkout order',
        'Unified confirmation cascade: warehouse deduction + project creation + invoice + balanced journal + audit log',
        'Structured order cancellation and Sales Returns generating automatic Credit Notes & stock reversal',
        'Manager rep filtering, Table/Compact/Cards views, and direct feed into HR commission payroll',
      ],
    },
    screenshot: 'overview',
  },
  {
    id: 'finance',
    group: 'finance',
    name: { fa: 'حسابداری دوبل، خزانه‌داری و چک صیادی', en: 'Finance, Treasury, Checks & Double-Entry' },
    shortName: { fa: 'مالی و حسابداری دوبل', en: 'Finance & Accounting' },
    tagline: {
      fa: '۱۲ بخش مالی کامل با سند تراز خودکار، چک صیادی و سامانه مؤدیان',
      en: '12 complete financial tools built on strict Debit === Credit accounting',
    },
    description: {
      fa: 'یک سیستم حسابداری دوبل واقعی (نه صرفاً فاکتورساز ساده): از فاکتور رسمی، خزانه‌داری، ۶ وضعیت چک صیادی و شناسه ۲۲ کاراکتری سامانه مؤدیان تا کدینگ حساب‌ها، دفتر کل، سود و زیان، ترازنامه و جریان نقد.',
      en: 'A true double-entry accounting engine, covering all 12 production tools from invoices, bank/cash/POS treasury, and 6-state checks to PEPPOL UBL XML, ZATCA QR, FX gain/loss, P&L, Balance Sheet, and Trial Balance.',
    },
    subSections: {
      fa: [
        '۱. فاکتورهای فروش',
        '۲. خزانه‌داری (بانک، صندوق، کارت‌خوان، تنخواه)',
        '۳. دفتر چک‌های صیادی (۶ وضعیت)',
        '۴. مالیات و سامانه مؤدیان',
        '۵. پیش‌فاکتورها',
        '۶. اعلامیه بستانکار',
        '۷. فاکتورهای دوره‌ای',
        '۸. ثبت هزینه‌ها',
        '۹. فاکتور خرید از تأمین‌کنندگان',
        '۱۰. کدینگ حساب‌ها',
        '۱۱. صورت‌های مالی (سود و زیان، ترازنامه، جریان نقد)',
        '۱۲. دفتر روزنامه و دفتر کل',
      ],
      en: [
        '1. Invoices & Pay Links',
        '2. Treasury (Bank, Cash, POS, Petty Cash)',
        '3. Check Portfolio (6 States)',
        '4. Tax & E-Invoicing (PEPPOL / ZATCA / VAT)',
        '5. Quotes',
        '6. Credit Notes',
        '7. Recurring Invoices',
        '8. Expenses',
        '9. Vendor Bills',
        '10. Chart of Accounts',
        '11. Financial Statements (P&L, Balance Sheet, Cash Flow)',
        '12. General Ledger & FX Gain/Loss',
      ],
    },
    capabilities: {
      fa: [
        'صدور فاکتور مستقیم و دستی بدون نیاز به تعریف قبلی کالا در انبار (مناسب تیم‌های خدماتی، آژانس‌ها و مشاوران) کنار فاکتورهای متصل به کاتالوگ',
        'مدیریت کامل حساب‌های بانکی، صندوق، دستگاه کارت‌خوان (POS) و تنخواه با ثبت واریز، برداشت و جابه‌جایی بین‌حسابی',
        'پیگیری چک‌های دریافتی و پرداختی با شناسه صیادی در ۶ وضعیت: ثبت‌شده، در بانک، پاس‌شده، برگشتی، خرج‌شده و ابطال',
        'تولید شناسه مالیاتی ۲۲ کاراکتری استاندارد سامانه مؤدیان (الگوریتم Verhoeff)، لینک پرداخت آنلاین زیبال، اعلامیه بستانکار و فاکتور دوره‌ای',
        'ثبت خودکار اسناد حسابداری دوبل (بدهکار = بستانکار) با محاسبه دقیق ریالی و تومانی بدون خطای گرد کردن',
      ],
      en: [
        'Issue direct manual/ad-hoc invoices without pre-entering inventory products (ideal for service businesses and agencies), alongside catalog-backed billing',
        'Multi-account Treasury supporting Bank, Cash, POS, and Petty Cash inflows, outflows & internal transfers',
        'Complete 6-state Check Portfolio: registered, in_bank, cleared, bounced, endorsed, and cancelled',
        'Server-side PEPPOL BIS 3.0 UBL 2.1 XML, EU Reverse Charge, UAE TRN, KSA ZATCA TLV QR & Stripe/PayPal payment links',
        'Immutable balanced General Ledger (Debit === Credit) with exact-cent FX gain/loss driving live P&L, Balance Sheet & Cash Flow',
      ],
    },
    screenshot: 'finance',
  },
  {
    id: 'inventory',
    group: 'operations',
    name: { fa: 'انبارداری چندانباره، کاتالوگ و خرید کالا', en: 'Inventory, Multi-Warehouse & Procurement' },
    shortName: { fa: 'انبارداری و خرید', en: 'Inventory & POs' },
    tagline: {
      fa: 'تعریف کالا با تنوع، چند انبار، کاردکس گردش کالا و سفارش خرید',
      en: 'SKU & variant catalog, multi-warehouse Kardex, transfers & supplier POs',
    },
    description: {
      fa: 'کالاهای فیزیکی، تنوع‌ها (سایز، رنگ، مدل)، خدمات و محصولات دیجیتال را یکجا تعریف کنید؛ موجودی واقعی، رزروشده و قابل فروش هر انبار را ببینید و خرید از تأمین‌کنندگان را تا رسید انبار و فاکتور خرید مدیریت کنید.',
      en: 'Unify physical products, variants (size/color/spec), services, and digital items in one catalog with real-time on-hand, reserved, and available stock across warehouses plus full procurement.',
    },
    subSections: {
      fa: ['کاتالوگ و تنوع کالاها', 'دسته‌بندی محصولات', 'چند انبار و انتقال بین‌انباری', 'کاردکس گردش کالا', 'سفارش خرید از تأمین‌کننده'],
      en: ['Catalog & Variants', 'Categories', 'Warehouses & Transfers', 'Stock Kardex Ledger', 'Purchase Orders'],
    },
    capabilities: {
      fa: [
        'ثبت کد کالا (SKU)، بارکد، تنوع‌های محصول و نمایش مستقیم در فروشگاه اینترنتی بدون کار دستی',
        'مشاهده موجودی واقعی، رزروشده و قابل فروش در هر انبار با هشدار خودکار کمبود موجودی',
        'کاردکس دقیق ورود و خروج کالا و ثبت سند انتقال کالا بین انبارها و شعب مختلف',
        'ثبت سفارش خرید از تأمین‌کننده با امکان تحویل مرحله‌ای کالا و تبدیل خودکار به فاکتور خرید در مالی',
      ],
      en: [
        'SKUs, barcodes, and product variants synced live to your Online Storefront with zero manual CSV uploads',
        'Multi-warehouse tracking: on-hand, reserved, available-to-sell, and automated low-stock alerts',
        'Immutable Stock Movement Ledger (Kardex) and structured inter-warehouse stock transfer orders',
        'Supplier Purchase Orders supporting partial or full goods receipt directly linked to Vendor Bills',
      ],
    },
    screenshot: 'inventory',
  },
  {
    id: 'projects',
    group: 'operations',
    name: { fa: 'پروژه‌ها و ثبت زمان کارکرد تیم', en: 'Projects & Timesheets' },
    shortName: { fa: 'پروژه‌ها و ثبت زمان', en: 'Projects & Time' },
    tagline: {
      fa: 'برد کانبان، لیست، تایم‌لاین و تایمر زنده متصل به مشتری و پنل او',
      en: 'Kanban, List, Timeline & billable timesheets linked to orders & client portal',
    },
    description: {
      fa: 'اجرای پروژه‌ها را مستقیماً به فروش و درآمد وصل کنید. پروژه‌ها از سفارش تأییدشده ساخته می‌شوند، تیم کارها و ساعات کارکرد را ثبت می‌کند و مشتری پیشرفت کارش را در پنل اختصاصی می‌بیند.',
      en: 'Connect delivery directly to revenue. Projects spawn automatically from confirmed service orders, track billable and non-billable hours, and share structured progress inside the Customer Portal.',
    },
    subSections: {
      fa: ['برد کانبان', 'نمای لیست', 'تایم‌لاین زمانی', 'ثبت زمان و ساعات قابل صورتحساب'],
      en: ['Kanban Board', 'List View', 'Timeline View', 'Billable Timesheets'],
    },
    capabilities: {
      fa: [
        'ساخت خودکار پروژه بعد از تأیید سفارش خدماتی یا تبدیل یک‌کلیک از فرصت فروش در CRM',
        'برد کانبان با زیرکارها، اولویت، مسئول انجام و تایمر زنده ثبت زمان روی هر کار',
        'تفکیک ساعات قابل صورتحساب و داخلی با محاسبه مبلغ کارکرد فاکتورنشده هر پروژه',
        'نمایش منظم پیشرفت پروژه به مشتری در پنل اختصاصی مشتریان (نسخه ابری)',
      ],
      en: [
        'Automatic project creation on confirmed service orders or one-click conversion from CRM deals',
        'Kanban Board with subtasks, assignees, priorities, and per-task Live Timer',
        'Billable vs non-billable time tracking calculating logged hours and unbilled service value',
        'Controlled client progress visibility directly inside the Pro Cloud Customer Portal',
      ],
    },
    screenshot: 'projects',
  },
  {
    id: 'contracts',
    group: 'operations',
    name: { fa: 'قراردادها و صدور فاکتور مرحله‌ای', en: 'Contracts & Milestone Billing' },
    shortName: { fa: 'قراردادها و اقساط', en: 'Contracts' },
    tagline: {
      fa: 'پیگیری وضعیت قرارداد، یادآور تمدید، پیوست فایل و فاکتور هر مرحله',
      en: 'Full contract lifecycle, billing cycles & 1-click milestone invoicing',
    },
    description: {
      fa: 'قراردادهای فروش، پیمانکاری و پشتیبانی را از پیش‌نویس تا تمدید پیگیری کنید؛ دوره‌های پرداخت (یک‌باره، ماهانه، فصلی، سالانه) و جدول مراحل پرداخت را ببندید و برای هر قسط با یک کلیک فاکتور صادر کنید.',
      en: 'Manage client retainers, service agreements, and supply contracts across their entire lifecycle with one-time, monthly, quarterly, or annual cycles and structured Payment Milestones.',
    },
    subSections: {
      fa: ['۶ وضعیت کامل قرارداد', 'دوره‌های پرداخت', 'جدول مراحل و اقساط', 'پیوست قرارداد امضاشده'],
      en: ['6-State Lifecycle', 'Billing Cycles', 'Payment Milestones', 'File Vault Links'],
    },
    capabilities: {
      fa: [
        'پیگیری ۶ وضعیت قرارداد: پیش‌نویس، ارسال‌شده، فعال، نزدیک به اتمام، منقضی و فسخ‌شده',
        'پشتیبانی از پرداخت یک‌باره، ماهانه، فصلی و سالانه همراه با یادآور تمدید در داشبورد',
        'تبدیل هر مرحله پرداخت به فاکتور رسمی با یک کلیک و حفظ نام کارشناس فروش مربوطه',
        'نگهداری نسخه PDF و الحاقیه‌های امضاشده مستقیم در آرشیو فایل همان قرارداد',
      ],
      en: [
        '6 real lifecycle states: draft, sent, active, expiring, expired, and terminated',
        'Flexible one-time, monthly, quarterly, and annual billing schedules with renewal visibility',
        'One-click conversion of any Payment Milestone into an official invoice preserving rep ownership',
        'Direct attachment of signed PDFs and addendums inside the central File Vault',
      ],
    },
  },
  {
    id: 'hr',
    group: 'operations',
    name: { fa: 'منابع انسانی، نقش‌ها و پورسانت فروش', en: 'HR, Custom Roles & Commission Payroll' },
    shortName: { fa: 'منابع انسانی و پورسانت', en: 'HR & Payroll' },
    tagline: {
      fa: 'پرونده پرسنل، مرخصی، مساعده، فیش حقوقی و محاسبه خودکار پورسانت',
      en: '6 HR tools, 3 commission engines, printable payslips & custom RBAC roles',
    },
    description: {
      fa: 'اطلاعات پرسنل، دپارتمان‌ها، مرخصی‌ها، مساعده‌ها و حقوق و پورسانت فروشندگان را در یک بخش منظم مدیریت کنید و نقش‌های سازمانی را مستقیم به سطح دسترسی هر بخش وصل کنید.',
      en: 'Run employee records, departments, leaves, salary advances, and automated sales commission payroll inside Brandyar, mapping custom HR roles directly to feature permissions and sales privacy.',
    },
    subSections: {
      fa: ['پرونده پرسنل', 'دپارتمان‌ها', 'حقوق و پورسانت', 'مرخصی‌ها', 'مساعده‌ها', 'نقش‌ها و دسترسی‌ها'],
      en: ['Employees', 'Departments', 'Compensation & Payroll', 'Leaves', 'Advances', 'Roles & Permissions'],
    },
    capabilities: {
      fa: [
        '۳ مدل پرداختی: حقوق ثابت، ثابت + پورسانت یا پورسانتی کامل متصل به سفارش‌های فروش تأییدشده',
        'محاسبه خودکار پورسانت ثابت یا پلکانی (روی مازاد فروش هر پله یا روی کل فروش ماه)',
        'صدور فیش حقوقی آماده چاپ، ثبت مرخصی‌ها (استحقاقی، استعلاجی، دورکاری، بدون حقوق) و کسر خودکار مساعده‌ها',
        'ساخت نقش‌های سفارشی با محدوده مشاهده داده ۳ سطحی (فقط خودش، دپارتمان خودش متصل به چارت منابع انسانی، یا کل سازمان)',
      ],
      en: [
        '3 compensation models: Fixed, Fixed + Commission, and Commission-Only fed from confirmed sales orders',
        '3 commission engines: Flat %, progressive Marginal tiers, and retroactive Non-Marginal tiers',
        'Printable itemized payslips, Leave tracking (annual, sick, remote, unpaid) & auto-deducted salary advances',
        'Unlimited custom roles mapped to granular feature permissions and 3-level Data Scope (own, HR department, or all)',
      ],
    },
  },
  {
    id: 'website',
    group: 'growth',
    name: { fa: 'سایت‌ساز، فروشگاه اینترنتی ۵ قالبه و پنل مشتری', en: 'Website Builder, 5-Theme Storefront & Client Portal' },
    shortName: { fa: 'فروشگاه اینترنتی و پنل مشتری', en: 'Storefront & Portal' },
    tagline: {
      fa: 'فروشگاه آماده متصل به انبار بدون وردپرس، وبلاگ، سئو و پرداخت آنلاین',
      en: 'Zero-plugin storefront synced to live inventory, 5 editorial themes & Client Portal',
    },
    editionNote: { fa: 'ویژه نسخه ابری حرفه‌ای و سازمانی', en: 'Available in Pro Cloud & Enterprise' },
    description: {
      fa: 'سایت شرکتی و فروشگاه اینترنتی خود را با ۵ قالب حرفه‌ای روی دامنه اختصاصی‌تان بالا بیاورید، بدون نیاز به وردپرس و افزونه. قیمت و موجودی زنده از انبار خوانده می‌شود و مشتریان پنل اختصاصی برای تأیید پیش‌فاکتور و پرداخت دارند.',
      en: 'Launch a branded website and online store on your custom domain with 5 editorial themes and modular page sections, reading live from Inventory and giving clients a dedicated portal for quotes, orders, and payments.',
    },
    subSections: {
      fa: ['۵ قالب آماده فروشگاه', 'صفحه‌ساز بلوکی', 'موجودی زنده از انبار', 'وبلاگ و نظرات مشتریان', 'سئو و دامنه اختصاصی', 'پنل اختصاصی مشتری'],
      en: ['5 Editorial Themes', 'Modular Page Builder', 'Live Inventory Store', 'Blog & Verified Reviews', 'SEO & Custom Domains', 'Customer Portal'],
    },
    capabilities: {
      fa: [
        '۵ قالب آماده برای برندهای مینیمال، فروشگاه‌های مدرن، کاتالوگ عمده‌فروشی B2B، محصولات لوکس و ارگانیک',
        'اتصال زنده به انبار و حسابداری: هر سفارش اینترنتی بلافاصله از انبار کم می‌شود و سند مالی می‌خورد',
        'وبلاگ داخلی، دیدگاه‌های تأییدشده خریداران، تنظیمات سئوی فنی و اتصال به دامنه اختصاصی شما',
        'پنل مشتری برای بررسی و تأیید پیش‌فاکتور، پیگیری وضعیت سفارش یا پروژه و پرداخت آنلاین با زیبال',
      ],
      en: [
        '5 built-in themes: Minimal Studio, Editorial Retail, B2B Supply Catalog, Luxury Atelier Dark, Artisan & Organic',
        'Zero-plugin live inventory sync, every online checkout posts directly into Sales, Inventory & Double-Entry Finance',
        'Built-in Blog, verified Customer Reviews, server-injected technical SEO metadata & custom domain mapping',
        'Dedicated Customer Portal where clients approve quotes, track orders/projects, and pay online via Stripe or PayPal',
      ],
    },
  },
  {
    id: 'marketing',
    group: 'growth',
    name: { fa: 'بازاریابی، کمپین‌ها و فرم‌های جذب مشتری', en: 'Marketing Campaigns & Lead Capture Forms' },
    shortName: { fa: 'بازاریابی و فرم سرنخ', en: 'Marketing & Leads' },
    tagline: {
      fa: 'مدیریت کمپین‌ها، بررسی بازدهی تبلیغات و فرم‌های متصل به CRM',
      en: 'Campaign ROI tracking and embeddable public lead forms wired to CRM',
    },
    description: {
      fa: 'نتیجه کمپین‌های تبلیغاتی را بسنجید و فرم‌های دریافت مشاوره یا سرنخ را در سایت و لندینگ‌های خود بگذارید تا هر درخواست مستقیم وارد CRM شود و پیگیری خودکار شروع شود.',
      en: 'Track campaign ROI and embed public lead capture forms, or post directly to the public lead endpoint, routing every inquiry cleanly into CRM and firing instant automations.',
    },
    subSections: {
      fa: ['کمپین‌ها و بازگشت سرمایه', 'فرم‌های آماده جذب سرنخ', 'اتصال مستقیم فرم‌های سایت', 'پیگیری خودکار درخواست‌ها'],
      en: ['Campaigns & ROI', 'Embeddable Lead Forms', 'Public Lead API', 'Instant Follow-Up Rules'],
    },
    capabilities: {
      fa: [
        'ثبت کمپین‌های بازاریابی و مشخص کردن اینکه هر مشتری و فروش از کدام کانال تبلیغاتی آمده است',
        'ساخت فرم‌های تماس و درخواست دمو با لینک اختصاصی بدون نیاز به سرویس فرم‌ساز جداگانه',
        'ثبت فوری فرم پرشده در CRM و ارسال خودکار اعلان و کار پیگیری برای کارشناس فروش',
      ],
      en: [
        'Track marketing campaigns, channel attribution, and conversion performance into CRM deals',
        'Build public lead and demo capture forms hosted natively without third-party form backends',
        'Convert every submission into a CRM profile immediately and trigger instant follow-up rules',
      ],
    },
  },
  {
    id: 'automation',
    group: 'platform',
    name: { fa: 'اتوماسیون هوشمند کارها و وب‌هوک‌ها', en: 'Event-Driven Workflow Automation & Webhooks' },
    shortName: { fa: 'اتوماسیون و وب‌هوک', en: 'Automation Engine' },
    tagline: {
      fa: '۵ رویداد کلیدی، ۳ اقدام خودکار، تست یک‌کلیک و گزارش کامل اجرا',
      en: '5 real triggers, 3 actions, 1-click Test Run & complete execution history',
    },
    description: {
      fa: 'کارهای تکراری تیم را خودکار کنید: قانون بگذارید تا هنگام تأیید سفارش، پرداخت فاکتور، کاهش موجودی انبار یا ثبت سرنخ جدید، اعلان، کار اجرایی یا وب‌هوک به ابزارهایی مثل n8n و پنل پیامکی ارسال شود.',
      en: 'Automate repetitive handoffs with configurable workflow rules that fire notifications, project tasks, or JSON webhooks to n8n, Zapier, and internal APIs.',
    },
    subSections: {
      fa: ['۵ رویداد کلیدی', '۳ اقدام خودکار', 'تست پیش از اجرا', 'گزارش تاریخچه اجراها'],
      en: ['5 Event Triggers', '3 Real Actions', '1-Click Test Run', 'Execution Run History'],
    },
    capabilities: {
      fa: [
        '۵ رویداد اصلی: تأیید سفارش، نهایی شدن معامله، پرداخت فاکتور، کاهش موجودی انبار و ثبت سرنخ جدید',
        '۳ اقدام خودکار: ارسال اعلان به تیم، ساخت کار در پروژه و ارسال وب‌هوک به سرویس‌های بیرونی',
        'امکان تست یک‌کلیک هر قانون قبل از فعال‌سازی همراه با گزارش کامل تمام اجراهای قبلی',
      ],
      en: [
        '5 real event triggers: order.confirmed, deal.won, invoice.paid, stock.low, and lead.captured',
        '3 real actions: create_notification, create_task, and outbound JSON webhook (n8n, Zapier, Slack)',
        '1-click Test Run verification plus full auditable Run History for every rule execution',
      ],
    },
  },
  {
    id: 'files',
    group: 'platform',
    name: { fa: 'آرشیو مرکزی فایل‌ها و اسناد', en: 'Central File Vault (Local & S3)' },
    shortName: { fa: 'آرشیو فایل‌ها', en: 'File Vault' },
    tagline: {
      fa: 'نگهداری منظم قراردادها، رسیدها و تصاویر متصل به هر پرونده',
      en: 'Folder-structured, versioned storage linked to customers, contracts, projects & SKUs',
    },
    description: {
      fa: 'قراردادهای امضاشده، عکس محصولات، مدارک مشتریان و رسیدهای بانکی را در یک فضای منظم ذخیره کنید، با پشتیبانی از فضای دیسک محلی یا فضای ذخیره‌سازی سازگار با S3.',
      en: 'Keep signed PDFs, product photography, receipts, and client assets organized in one permission-aware vault supporting local disk or S3-compatible object storage.',
    },
    subSections: {
      fa: ['پوشه‌بندی و نسخه‌ها', 'پیوست به پرونده‌ها', 'ذخیره‌سازی محلی یا S3'],
      en: ['Folders & Versioning', 'Record Attachments', 'Local Disk or S3 Storage'],
    },
    capabilities: {
      fa: [
        'پیوست مستقیم فایل‌ها به پرونده مشتریان، قراردادها، پروژه‌ها، فاکتورها و محصولات',
        'ذخیره‌سازی روی سیستم خودتان در نسخه دسکتاپ/اختصاصی و فضای ابری S3 در نسخه ابری',
        'اعمال کامل سطح دسترسی روی دانلود فایل‌ها تا هر نفر فقط اسناد مجاز خودش را ببیند',
      ],
      en: [
        'Link documents directly to CRM profiles, Contracts, Projects, Invoices, and Catalog items',
        'Supports local filesystem storage on Desktop/Self-Hosted and S3-compatible object storage on Cloud',
        'Strict permission and sales-ownership checks on every file download',
      ],
    },
  },
  {
    id: 'ai-mcp',
    group: 'platform',
    name: { fa: 'دستیار هوشمند (۱۸ ابزار) و اتصال MCP', en: 'AI Copilot (18 Tools) & JSON-RPC MCP Server' },
    shortName: { fa: 'دستیار هوشمند و MCP', en: 'AI Copilot & MCP' },
    tagline: {
      fa: 'پرسش و اقدام به زبان فارسی با رعایت کامل سطح دسترسی هر کاربر',
      en: 'Permission-enforced conversational assistant + 6 live MCP agent tools',
    },
    editionNote: { fa: 'دستیار هوشمند در Pro ابری · سرور MCP در سازمانی', en: 'AI Copilot in Pro Cloud · MCP Server in Enterprise' },
    description: {
      fa: 'به زبان فارسی ساده از وضعیت فروش، چک‌ها و بدهکاران گزارش بگیرید یا بخواهید پیش‌فاکتور، کار یا سفارش ثبت کند، با اطمینان کامل از اینکه دستیار هوشمند هرگز از محدوده دسترسی کاربر فراتر نمی‌رود.',
      en: 'Query overdue receivables, analyze treasury, or create quotes, deals, orders, and tasks conversationally, strictly enforcing the logged-in user’s exact permissions with full Audit Log traceability.',
    },
    subSections: {
      fa: ['۱۰ ابزار گزارش‌گیری زنده', '۸ ابزار ثبت و اقدام', 'رعایت قطعی سطح دسترسی', 'سرور MCP با ۶ ابزار'],
      en: ['10 Read & Analytics Tools', '8 Action Tools', 'Strict Permission Checks', '6-Tool JSON-RPC MCP Server'],
    },
    capabilities: {
      fa: [
        '۱۰ ابزار گزارش‌گیری زنده برای داشبورد، مشتریان، فرصت‌های فروش، سفارش‌ها، انبار، پروژه‌ها، مالی و قراردادها',
        '۸ ابزار اجرایی برای ثبت مشتری، فرصت فروش، یادداشت، کار پروژه، پیش‌فاکتور، هزینه و سفارش فروش',
        'تضمین امنیت دسترسی‌ها: محدوده مشاهده داده ۳ سطحی (فرد، دپارتمان یا کل سازمان) به‌صورت کامل در دستیار هوش مصنوعی هم اعمال می‌شود',
        'سرور بومی MCP با ۶ ابزار عملیاتی برای اتصال امن به Claude Desktop، Cursor و ابزارهای هوشمند سازمانی',
      ],
      en: [
        '10 live read/analytics tools spanning overview, customers, deals, orders, stock, projects, finance, treasury & contracts',
        '8 action tools to create customers, deals, notes, tasks, quotes, expenses, sales orders & navigate views',
        'Zero permission bypass: 3-level Data Scope (own, department, or all) is strictly enforced in AI Copilot; every call is logged',
        'Native 6-tool JSON-RPC MCP Server authenticated by Scoped API Keys for Claude Desktop, Cursor & enterprise agents',
      ],
    },
  },
  {
    id: 'settings-platform',
    group: 'platform',
    name: { fa: 'تنظیمات، امنیت، چند شرکت و استودیو ترجمه', en: 'Security, Multi-Workspace & Translation Studio' },
    shortName: { fa: 'امنیت و استودیو ترجمه', en: 'Security & Studio' },
    tagline: {
      fa: 'کلیدهای API، گزارش تاریخچه تغییرات، ایمیل سفارشی و انتقال ابری/آفلاین',
      en: 'Scoped API Keys, Immutable Audit Log, SMTP templates & Translation Studio',
    },
    description: {
      fa: 'کنترل کامل فضای کاری در اختیار مدیران: جداسازی کامل اطلاعات هر شرکت و شعبه، ثبت تمام تغییرات حساس در گزارش تاریخچه، کلیدهای API، انتقال دوطرفه بین نسخه ابری و آفلاین و استودیو ترجمه برای تغییر اصطلاحات نرم‌افزار.',
      en: 'Enterprise controls built into the foundation: strict isolation between workspaces, encrypted credentials and secure sessions, immutable Audit Logs, bidirectional Cloud ↔ Offline transfer, and Live Translation Studio.',
    },
    subSections: {
      fa: ['جداسازی کامل شعب و شرکت‌ها', 'گزارش تاریخچه تغییرات', 'کلیدهای API با دسترسی محدود', 'انتقال بین نسخه ابری و آفلاین', 'استودیو ترجمه و قالب ایمیل'],
      en: ['Workspace Isolation', 'Immutable Audit Log', 'Scoped API Keys', 'Cloud ↔ Offline Transfer', 'Translation Studio & SMTP'],
    },
    capabilities: {
      fa: [
        'جداسازی کامل اطلاعات هر شرکت و شعبه با رمزنگاری استاندارد، نشست‌های امن و محافظت در برابر درخواست‌های مخرب',
        'ثبت خودکار تمام تغییرات مهم (تغییر دسترسی، اسناد مالی، تغییر وضعیت چک، کلیدهای API و اقدامات هوش مصنوعی)',
        'ساخت کلیدهای API با مجوز مشخص و قابلیت غیرفعال‌سازی فوری + تنظیم قالب ایمیل‌های اختصاصی شرکت',
        'استودیو ترجمه زنده برای تغییر دلخواه واژه‌های نرم‌افزار و ابزار انتقال دوطرفه اطلاعات بین نسخه ابری و دسکتاپ',
      ],
      en: [
        'Strict multi-workspace tenant isolation, industry-standard password encryption, signed sessions & API rate limiting',
        'Immutable Audit Trail recording role edits, journal postings, check transitions, API keys & AI Copilot actions',
        'Scoped API Keys revocable in one click plus customizable SMTP notification templates',
        'Live Translation Studio for custom terminology and native Cloud ↔ Offline Workspace Snapshot transfer',
      ],
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'cloud-free-trial',
    question: {
      fa: 'تفاوت پلن رایگان، پرو (آفلاین) و کلود (Cloud) چیست؟',
      en: 'How do Free, Pro (Offline), and Cloud differ?',
    },
    answer: {
      fa: 'نسخه رایگان (Free) برای استفاده تک‌کاربره آفلاین روی یک سیستم همیشه رایگان است (بدون شبکه داخلی). پلن پرو آفلاین (ماهانه یا سالانه) برای کار هم‌زمان ۱۰ تا ۲۵ نفر روی شبکه داخلی دفتر بدون اینترنت است (با ۱۴ روز مهلت تمدید). پلن کلود (my.brandyar.com) شامل ۱۰ کاربر پایه و مقیاس‌پذیر تا ۵۰۰ کاربر، با دسترسی از همه‌جا، فروشگاه آنلاین ۵ قالبه، پنل مشتری، لینک پرداخت و دستیار هوشمند است.',
      en: 'Free is forever free for 1 offline user on a single PC (no LAN). Pro (Offline) offers monthly or annual signed offline licensing for 10 base seats (up to 25 over Office LAN) with a 14-day grace period. Cloud (my.brandyar.com) includes 10 base seats (scales up to 500) with anywhere access, 5-theme Online Storefront, Customer Portal, payment links, and 18-tool AI Copilot.',
    },
  },
  {
    id: 'offline-db',
    question: {
      fa: 'آیا نسخه دسکتاپ واقعاً رایگان است و بدون اینترنت کار می‌کند؟',
      en: 'Is the Desktop Edition really free and 100% offline?',
    },
    answer: {
      fa: 'بله. نسخه رایگان دسکتاپ برندیار برای ویندوز، مک (Apple Silicon و Intel) و لینوکس با دیتابیس داخلی آفلاین بدون نیاز به اینترنت و بدون محدودیت زمانی برای ۱ کاربر فعال محلی کاملاً رایگان است. برای تیم‌های روی شبکه داخلی دفتر (LAN)، پلن پرو (آفلاین) با ۱۰ کاربر پایه (قابل افزایش تا ۲۵ کاربر) در دسترس است. (نصب‌های قدیمی‌تر نسخه ۱.۰.۹ با ۲ یا ۳ کاربر فعال، ظرفیت قبلی خود را حفظ می‌کنند.)',
      en: 'Yes. Brandyar Desktop for Windows, macOS (Apple Silicon & Intel), and Linux runs on an embedded local offline engine completely offline and free forever for 1 active local user. For Office LAN teams, Pro (Offline) starts with 10 base seats (up to 25 seats). (Pre-existing v1.0.9 installs with 2–3 active users retain their grandfathered seats.)',
    },
  },
  {
    id: 'office-lan',
    question: {
      fa: 'حالت شبکه داخلی دفتر (Office LAN) چطور کار می‌کند؟',
      en: 'How does Office LAN sharing work without internet?',
    },
    answer: {
      fa: 'روی یکی از سیستم‌های دفتر، لایسنس امضاشده پرو (آفلاین) (ماهانه یا سالانه) را فعال کرده و گزینه میزبان شبکه (Host) را روشن می‌کنید. برندیار یک آدرس شبکه داخلی در اختیار شما می‌گذارد تا همکاران (تا سقف لایسنس؛ ۱۰ کاربر پایه و قابل افزایش تا ۲۵ کاربر) بدون نیاز به اینترنت به همان دیتابیس وصل شوند. پس از پایان اعتبار، ۱۴ روز مهلت تمدید دارید و اطلاعات شما هرگز قفل یا حذف نمی‌شود.',
      en: 'Activate a signed Pro (Offline) license (monthly or annual) and enable Host Mode on one office computer. Brandyar serves a local network URL over your office Wi-Fi/Ethernet so teammates (10 base seats, expandable up to 25) connect in real time with zero internet required. After expiry you get a 14-day grace period, and data is never locked or deleted.',
    },
  },
  {
    id: 'cloud-offline-migration',
    question: {
      fa: 'آیا بعداً می‌توانم اطلاعات نسخه آفلاین را به ابری منتقل کنم یا برعکس؟',
      en: 'Can I transfer my Offline Desktop data to Pro Cloud later, or back to Offline?',
    },
    answer: {
      fa: 'بله. ابزار انتقال دوطرفه اطلاعات در تنظیمات برندیار هست؛ هر زمان خواستید می‌توانید کل اطلاعات شرکت (مشتریان، سفارش‌ها، اسناد حسابداری، انبار و فایل‌ها) را یکجا از نسخه آفلاین به ابری ببرید یا نسخه کامل آن را به سیستم خودتان برگردانید.',
      en: 'Yes. Brandyar includes a built-in bidirectional Workspace Transfer tool so you can move cleanly from Offline Desktop to Pro Cloud, or pull a complete local copy back to Desktop anytime with zero lock-in.',
    },
  },
  {
    id: 'row-level-privacy',
    question: {
      fa: 'آیا می‌توان دسترسی کارشناسان فروش و مدیران دپارتمان‌ها را از هم جدا کرد؟',
      en: 'Can sales reps and department managers be scoped to their own records or team?',
    },
    answer: {
      fa: 'بله. سیستم محدوده مشاهده داده (Row-Level Data Scope) در ۳ سطح «فقط خودش»، «دپارتمان خودش» و «کل سازمان» روی سرور پیاده‌سازی شده است و روی مشتریان، معاملات، فاکتورها، وظایف، جستجو، خروجی اکسل و دستیار هوش مصنوعی اعمال می‌شود.',
      en: 'Yes. Brandyar enforces 3-level server-side Row-Level Data Visibility Scope (own, department, or all) per role or individual user, isolating customers, deals, orders, invoices, tasks, CSV exports, search, and AI Copilot automatically.',
    },
  },
  {
    id: 'tasks-calendar',
    question: {
      fa: 'آیا برندیار برای پیگیری مشتریان و کارهای روزمره تقویم و کارتابل وظایف دارد؟',
      en: 'Does Brandyar include a central tasks hub and calendar for customer follow-ups?',
    },
    answer: {
      fa: 'بله. بخش «وظایف» تمام کارهای روزمره، پیگیری مشتریان، معاملات، قراردادها، فاکتورها و وظایف پروژه‌ها را در سه نمای لیست، کانبان و تقویم (شمسی یا میلادی با تفکیک رنگی انواع کارها) یکپارچه می‌کند. همچنین تب «سپرده‌شده توسط من» پیگیری کارهای واگذارشده به همکاران را شفاف نگه می‌دارد و تغییرات همه کاربران به‌صورت زنده بدون نیاز به رفرش نمایش داده می‌شود.',
      en: 'Yes. The central Tasks hub unifies daily to-dos, customer & deal follow-ups, contracts, invoices, and project deliverables across List, Kanban, and a color-coded Calendar, complete with "Delegated by Me" tracking, one-step "Complete & Schedule Next Follow-up", and real-time multi-user sync.',
    },
  },
  {
    id: 'double-entry-accounting',
    question: {
      fa: 'آیا برندیار حسابداری دوبل واقعی دارد یا فقط فاکتور صادر می‌کند؟',
      en: 'Does Brandyar have real double-entry accounting or just invoicing?',
    },
    answer: {
      fa: 'برندیار یک سیستم حسابداری دوبل کامل در ۱۲ بخش است: کدینگ حساب‌ها، دفتر روزنامه و دفتر کل (با تراز خودکار بدهکار و بستانکار)، خزانه‌داری (بانک، صندوق، کارت‌خوان، تنخواه)، دفتر چک صیادی با ۶ وضعیت، هزینه‌ها، فاکتور خرید، اعلامیه بستانکار، سود و زیان، ترازنامه و جریان نقدی.',
      en: 'Brandyar includes a full 12-part double-entry accounting engine: Chart of Accounts, immutable balanced General Ledger (Debit === Credit), Bank/Cash/POS/Petty Cash Treasury, 6-state Check Portfolio, Vendor Bills, Expenses, Credit Notes, P&L, Balance Sheet, Trial Balance, and Cash Flow.',
    },
  },
  {
    id: 'tax-compliance',
    question: {
      fa: 'آیا از سامانه مؤدیان، تقویم شمسی، چک صیادی و درگاه پرداخت ایرانی پشتیبانی می‌کند؟',
      en: 'How does Brandyar handle multi-currency FX, EU PEPPOL, UAE TRN, and ZATCA?',
    },
    answer: {
      fa: 'بله. نسخه فارسی برندیار به‌صورت کامل با تقویم شمسی، تومان و ریال، مالیات ارزش‌افزوده، تولید شناسه مالیاتی ۲۲ کاراکتری استاندارد سامانه مؤدیان، پیگیری وضعیت ارسال فاکتور الکترونیک، دفتر چک صیادی و درگاه پرداخت آنلاین زیبال هماهنگ است.',
      en: 'Brandyar includes dedicated compliance generators and an exact-cent FX engine: automatic realized FX gain/loss across major global currencies, EU PEPPOL BIS 3.0 UBL 2.1 XML, EU Reverse Charge, UAE TRN, KSA ZATCA TLV Base64 QR, and native Stripe & PayPal payment links.',
    },
  },
  {
    id: 'module-toggling',
    question: {
      fa: 'اگر به همه امکانات نیاز نداشته باشم، محیط برنامه شلوغ نمی‌شود؟',
      en: 'Will the workspace feel cluttered if I do not need all 14 feature areas?',
    },
    answer: {
      fa: 'اصلاً. در شروع کار یکی از ۵ الگوی آماده (خدماتی، فروشگاهی، اجرایی، کامل یا دلخواه) را انتخاب می‌کنید و هر وقت خواستید از تنظیمات هر بخش را روشن یا خاموش می‌کنید، بدون اینکه هیچ سابقه‌ای پاک شود.',
      en: 'Not at all. Pick one of 5 onboarding templates (Service, Commerce, Operations, Full, or Custom) and toggle any of the 14 feature areas on or off anytime without losing underlying records.',
    },
  },
  {
    id: 'storefront-no-plugins',
    question: {
      fa: 'آیا فروشگاه اینترنتی برندیار به وردپرس یا افزونه جانبی نیاز دارد؟',
      en: 'Does Brandyar’s Online Storefront require WordPress, WooCommerce, or sync plugins?',
    },
    answer: {
      fa: 'خیر. فروشگاه‌ساز برندیار با ۵ قالب آماده، وبلاگ، نظرات مشتریان، سئو و اتصال دامنه اختصاصی مستقیم روی انبار و حسابداری خودتان کار می‌کند و هیچ نیازی به وردپرس یا افزونه همگام‌سازی ندارد.',
      en: 'No. Brandyar’s built-in Storefront Builder ships with 5 editorial themes, modular sections, blog, verified reviews, server-injected SEO, and custom domain support, reading live from Inventory and posting straight into Sales and Finance.',
    },
  },
  {
    id: 'hr-commission',
    question: {
      fa: 'محاسبه پورسانت فروش در بخش منابع انسانی چطور کار می‌کند؟',
      en: 'How does the HR sales commission payroll engine work?',
    },
    answer: {
      fa: 'برای هر کارمند می‌توانید حقوق ثابت، ثابت + پورسانت یا پورسانتی کامل تعریف کنید. پورسانت هم می‌تواند درصد ثابت یا پلکانی (روی مازاد فروش هر پله یا کل فروش ماه) باشد تا پایان ماه خودکار از فروش‌های تأییدشده وارد فیش حقوقی شود.',
      en: 'Assign Fixed, Fixed + Commission, or Commission-Only plans using Flat, progressive Marginal, or retroactive Non-Marginal tiers. Brandyar calculates earned payouts directly from confirmed sales orders and prints itemized payslips.',
    },
  },
  {
    id: 'ai-security',
    question: {
      fa: 'آیا دستیار هوشمند می‌تواند محدودیت دسترسی کاربران را دور بزند؟',
      en: 'Can the AI Copilot bypass permissions or read restricted records?',
    },
    answer: {
      fa: 'هرگز. تمام ۱۸ ابزار دستیار هوشمند دقیقاً با همان مجوزها و محدوده مشاهده داده ۳ سطحی (فرد، دپارتمان یا کل سازمان) همان کاربری که وارد سیستم شده اجرا می‌شوند و هر کاری که هوش مصنوعی انجام دهد در گزارش تاریخچه ثبت می‌گردد.',
      en: 'Never. All 18 AI Copilot tools enforce the logged-in user’s exact server-side permissions and 3-level Data Visibility Scope (own, department, or all), and every AI action is recorded in the immutable Audit Log.',
    },
  },
  {
    id: 'api-mcp-selfhosted',
    question: {
      fa: 'آیا امکان نصب اختصاصی روی سرور خودمان و اتصال به ابزارهای دیگر وجود دارد؟',
      en: 'Can we deploy self-hosted on our own infrastructure and connect external tools?',
    },
    answer: {
      fa: 'بله. در نسخه سازمانی می‌توانید برندیار را به‌صورت اختصاصی (Self-Hosted) روی زیرساخت خودتان یا در هر مدل استقرار متناسب با نیاز سازمان راه‌اندازی کنید و از طریق اتصال‌های یکپارچه به سایر سامانه‌ها وصل شوید. برای بررسی شرایط و برآورد هزینه با ما تماس بگیرید.',
      en: 'Yes. Enterprise can be deployed self-hosted on your own infrastructure or in any setup tailored to your organization, with custom integrations to connect your existing systems. Contact us to discuss your requirements and tailored pricing.',
    },
  },
];

export const PLAN_HIGHLIGHTS: Record<string, { fa: string[]; en: string[] }> = {
  free: {
    fa: [
      '۱ کاربر فعال و ۱ نشست هم‌زمان روی کامپیوتر محلی (بدون شبکه داخلی)',
      'دیتابیس داخلی امن و کارکرد ۱۰۰٪ آفلاین بدون نیاز به اینترنت',
      'هسته ضروری: CRM، فروش و فاکتور، انبار، مالی و تقویم / پیگیری‌ها',
      'پشتیبان‌گیری دستی JSON و ارتقای آسان به پرو آفلاین یا کلود',
    ],
    en: [
      '1 active user & 1 local session on your computer (no LAN sharing)',
      'Embedded offline database with zero internet dependency',
      'Core essentials: CRM, Sales & Invoicing, Inventory, Finance & Tasks',
      'Manual JSON backup export & easy upgrade to Pro (Offline) or Cloud',
    ],
  },
  pro_lan: {
    fa: [
      '۱۰ کاربر پایه روی شبکه داخلی دفتر (LAN) با سینک زنده، تا ۲۵ کاربر',
      'باز کردن ماژول‌های تیمی: پروژه‌ها، منابع انسانی (HR)، اتوماسیون و بازاریابی',
      'لایسنس آفلاین امضاشده (ماهانه یا سالانه با ۱۴ روز مهلت تمدید)',
      'سطح دسترسی ۳ سطحی (شخصی / دپارتمان / کل سازمان) بدون نیاز به اینترنت',
    ],
    en: [
      '10 base seats over Office LAN with live sync (scalable up to 25 seats)',
      'Unlocks team ERP: Projects, HR, Automation & Marketing',
      'Signed offline license key (monthly or annual with 14-day grace)',
      '3-level row-level access control with zero ongoing internet required',
    ],
  },
  pro: {
    fa: [
      '۱۰ کاربر پایه (مقیاس‌پذیر تا ۵۰۰ کاربر) · ۲ دستگاه هم‌زمان برای هر کاربر',
      'دسترسی از همه‌جا روی وب و دسکتاپ + همگام‌سازی لحظه‌ای',
      'فروشگاه اینترنتی ۵ قالبه متصل به انبار، دامنه اختصاصی و پنل مشتریان',
      'دستیار هوشمند (۱۸ ابزار با رعایت دسترسی ۳ سطحی) و لینک پرداخت زیبال',
      'انتقال دوطرفه ابر و آفلاین + پشتیبانی اولویت‌دار',
    ],
    en: [
      '10 base seats (scales up to 500 seats) · 2 active devices per user',
      'Anywhere access across Web & Desktop with live real-time sync',
      '5-theme Storefront synced live to stock, custom domain & Client Portal',
      '18-tool RBAC AI Copilot (3-level scope) and Stripe & PayPal pay links',
      'Bidirectional Cloud ↔ Offline transfer + priority support',
    ],
  },
  enterprise: {
    fa: [
      'ظرفیت منعطف متناسب با نیاز سازمان با مدیریت چند شرکت و شعبه',
      'قابل استقرار به‌صورت Self-Hosted یا هر مدل متناسب با نیاز سازمان شما',
      'یکپارچه‌سازی سفارشی و اتصال به سامانه‌های داخلی و بیرونی سازمان',
      'گزارش کامل تاریخچه تغییرات، فضای فایل اختصاصی و همراهی در راه‌اندازی',
    ],
    en: [
      'Flexible capacity across multiple workspaces and branches',
      'Self-hosted or any deployment setup tailored to your organization',
      'Custom integrations with your existing internal and external systems',
      'Extended audit logs, dedicated storage & guided onboarding support',
    ],
  },
};
