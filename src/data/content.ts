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
  LocalizedStringList,
  McpToolItem,
  ModuleDetailItem,
  OnboardingTemplateItem,
  PlatformKey,
  ReplacedToolItem,
  StorefrontThemeItem,
} from '../types/brandyar';
import {
  EU_AI_COPILOT_TOOLS,
  EU_ARCHITECTURE_STATS,
  EU_AUDIENCE_TABS,
  EU_AUTOMATION_ACTIONS,
  EU_AUTOMATION_TRIGGERS,
  EU_BUSINESS_NEEDS_MENU,
  EU_CONNECTED_FLOW_STEPS,
  EU_DEPLOYMENT_MATRIX,
  EU_DEPLOYMENT_MODES,
  EU_MCP_TOOLS,
  EU_ONBOARDING_TEMPLATES,
  EU_PLAN_HIGHLIGHTS,
  EU_PLATFORM_META,
  EU_REPLACED_TOOLS,
  EU_STOREFRONT_THEMES,
} from '../i18n/euContentCore';
import { EU_FAQ_ITEMS, EU_MODULES_INVENTORY } from '../i18n/euContentModules';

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
    value: { fa: '۱۴ بخش امکانات', en: '14 Modules' },
    label: { fa: 'روشن یا خاموش در هر زمان بدون حذف دیتا', en: 'Turn on or off anytime without losing data' },
  },
  {
    value: { fa: '۱۲ ابزار مالی', en: '12 Finance Tools' },
    label: { fa: 'حسابداری دوبل، خزانه‌داری، چک صیادی و مالیات', en: 'Double-entry books, treasury, checks & tax' },
  },
  {
    value: { fa: '۴ مدل استقرار', en: '4 Editions' },
    label: { fa: 'شروع، پرو LAN، کلود و استقرار اختصاصی', en: 'Start, Pro (LAN), Cloud, or Self-Hosted' },
  },
  {
    value: { fa: 'شروع رایگان', en: 'Free Forever' },
    label: { fa: 'دسکتاپ تک‌کاربره + ۳۰ روز تست کلود', en: '1-seat desktop app + 30-day Cloud trial' },
  },
];

export const REPLACED_TOOLS: ReplacedToolItem[] = [
  {
    id: 'crm-stack',
    category: { fa: 'CRM و تیم فروش', en: 'CRM & Sales' },
    fragmentedBefore: {
      fa: 'فایل‌های اکسل پراکنده، یادداشت‌های شخصی و دسترسی آزاد فروشندگان به مشتریان یکدیگر.',
      en: 'Scattered spreadsheets and reps seeing each other’s clients.',
    },
    unifiedAfter: {
      fa: 'پرونده کامل مشتری با ارزش قابل ویرایش، ادغام تکراری‌ها و دسترسی ۳ سطحی فرد، دپارتمان و سازمان.',
      en: 'One customer directory with editable LTV, duplicate merge, and own, department, or company-wide privacy.',
    },
  },
  {
    id: 'inventory-stack',
    category: { fa: 'انبار و خرید', en: 'Inventory & Purchasing' },
    fragmentedBefore: {
      fa: 'اکسل‌های موجودی که بعد از هر فروش یا مرجوعی با انبار واقعی نمی‌خوانند.',
      en: 'Stock sheets that fall out of sync after every sale or return.',
    },
    unifiedAfter: {
      fa: 'چند انبار، کاردکس دقیق، انتقال بین انبارها، سفارش خرید و کسر خودکار هنگام تأیید سفارش.',
      en: 'Multi-warehouse stock ledger, transfers, purchase orders, and automatic deduction on every confirmed order.',
    },
  },
  {
    id: 'accounting-stack',
    category: { fa: 'حسابداری و چک', en: 'Accounting & Checks' },
    fragmentedBefore: {
      fa: 'حسابداری جدا از فروش که آخر هر روز مجبورید فاکتورها و چک‌ها را دوباره دستی واردش کنید.',
      en: 'Separate accounting software where you re-type invoices and payments every evening.',
    },
    unifiedAfter: {
      fa: '۱۲ ابزار مالی یکپارچه با حسابداری دوبل، خزانه‌داری، ۶ وضعیت چک صیادی، مؤدیان و ترازنامه زنده.',
      en: '12 finance tools with real double-entry books, treasury, check tracking, multi-currency FX, and live reports.',
    },
  },
  {
    id: 'project-stack',
    category: { fa: 'پروژه و قرارداد', en: 'Projects & Contracts' },
    fragmentedBefore: {
      fa: 'کارهای تیم در یک برنامه و قراردادهای وورد در پوشه‌ای دیگر، بی‌ربط به فاکتور و ساعت کار.',
      en: 'Separate task apps and static contract files disconnected from billable hours and invoices.',
    },
    unifiedAfter: {
      fa: 'ساخت خودکار پروژه از سفارش، کانبان، ثبت زمان کارکرد و صدور فاکتور هر قسط با یک کلیک.',
      en: 'Projects open from service orders automatically, with Kanban, time tracking, and one-click milestone invoices.',
    },
  },
  {
    id: 'payroll-stack',
    category: { fa: 'حقوق و پورسانت', en: 'HR & Commissions' },
    fragmentedBefore: {
      fa: 'اکسل‌های پرخطای آخر ماه برای حساب کردن پورسانت پلکانی فروشندگان و کسر مساعده.',
      en: 'Error-prone month-end spreadsheets for tiered rep commissions and salary advances.',
    },
    unifiedAfter: {
      fa: 'محاسبه خودکار پورسانت ثابت یا پلکانی از فروش‌های تأییدشده و صدور فیش حقوقی آماده چاپ.',
      en: 'Flat or tiered commissions calculated straight from confirmed sales into printable payslips.',
    },
  },
  {
    id: 'storefront-stack',
    category: { fa: 'فروشگاه و پنل مشتری', en: 'Storefront & Portal' },
    fragmentedBefore: {
      fa: 'سایت‌های پر از افزونه که موجودی‌شان از انبار عقب می‌ماند و ارسال فاکتور دستی است.',
      en: 'Plugin-heavy stores with broken stock sync and manual invoice emailing.',
    },
    unifiedAfter: {
      fa: 'فروشگاه آنلاین با ۵ قالب متصل به انبار، دامنه اختصاصی و پنل مشتری برای تأیید پیش‌فاکتور و پرداخت.',
      en: 'A 5-theme store synced straight to your inventory, plus a portal where clients approve quotes and pay online.',
    },
  },
];

export const ONBOARDING_TEMPLATES: OnboardingTemplateItem[] = [
  {
    id: 'service',
    slug: 'service',
    name: { fa: 'خدماتی و آژانس‌ها', en: 'Service & Agency' },
    audience: { fa: 'آژانس‌ها، مشاوران، تیم‌های نرم‌افزاری و پیمانکاران', en: 'Agencies, consultancies, studios & contractors' },
    includedModules: {
      fa: 'CRM، فروش، پروژه و ثبت زمان، قرارداد، حسابداری، فایل و منابع انسانی',
      en: 'CRM, Sales, Projects & Time, Contracts, Finance, Files & HR',
    },
  },
  {
    id: 'commerce',
    slug: 'commerce',
    name: { fa: 'فروشگاهی و بازرگانی', en: 'Commerce & Retail' },
    audience: { fa: 'فروشگاه‌ها، شرکت‌های پخش و عمده‌فروشان', en: 'Retailers, wholesalers, distributors & brands' },
    includedModules: {
      fa: 'CRM، فروش، انبار و خرید، حسابداری، فروشگاه آنلاین و بازاریابی',
      en: 'CRM, Sales, Inventory, Finance, Online Store & Marketing',
    },
  },
  {
    id: 'operations',
    slug: 'operations',
    name: { fa: 'اجرایی و پیمانکاری', en: 'Operations & Logistics' },
    audience: { fa: 'تیم‌های اجرایی، تأمین تجهیزات و پروژه‌های صنعتی', en: 'Supply, installation, warehousing & field teams' },
    includedModules: {
      fa: 'فروش کالا و خدمات، انبار و خرید، پروژه، قرارداد، فایل و اتوماسیون',
      en: 'Sales, Inventory & POs, Projects, Contracts, Files & Automation',
    },
  },
  {
    id: 'full',
    slug: 'full',
    name: { fa: 'بسته کامل', en: 'Full Suite' },
    audience: { fa: 'شرکت‌هایی که هم کالا می‌فروشند و هم خدمات ارائه می‌دهند', en: 'Teams selling both products and services' },
    includedModules: {
      fa: 'تمام ۱۴ بخش امکانات به‌صورت آماده از روز اول',
      en: 'All 14 modules turned on from day one',
    },
  },
  {
    id: 'custom',
    slug: 'custom',
    name: { fa: 'چیدمان دلخواه', en: 'Custom' },
    audience: { fa: 'تیم‌هایی که فقط بخش‌های لازم امروز را می‌خواهند', en: 'Teams starting with only a few modules' },
    includedModules: {
      fa: 'انتخاب دستی هر بخش و تغییر آن در هر زمان بدون حذف اطلاعات',
      en: 'Turn individual modules on or off anytime without losing data',
    },
  },
];

export const CONNECTED_FLOW_STEPS: FlowStepItem[] = [
  {
    id: 'lead',
    indexFa: '۰۱',
    indexEn: '01',
    title: {
      fa: 'ثبت سرنخ و پرونده کامل مشتری',
      en: 'Capture leads with clear rep ownership',
    },
    shortLabel: { fa: 'سرنخ و پرونده مشتری', en: 'Lead & Customer 360°' },
    summary: {
      fa: 'درخواست مشتری از سایت یا تماس مستقیم وارد پرونده او می‌شود، فروشنده مسئولش مشخص می‌گردد و همه پیگیری‌ها یکجا می‌ماند.',
      en: 'Inbound calls and web forms land in one customer directory, assigned directly to the right rep with every follow-up attached.',
    },
    highlights: {
      fa: [
        'لیست واحد سرنخ، مشتری و تأمین‌کننده با ارزش قابل ویرایش و ادغام تکراری‌ها',
        'پرونده کامل مشتری با ثبت سریع پیگیری، سفارش‌ها، قراردادها، چک‌ها و مانده‌حساب',
        'دسترسی ۳ سطحی فرد، دپارتمان و کل سازمان در کل نرم‌افزار و هوش مصنوعی',
      ],
      en: [
        'One directory for leads, customers, and vendors with editable LTV and duplicate merge',
        'Full 360° profile with quick follow-ups, deals, orders, contracts, invoices, and checks',
        '3-level visibility (own, department, or all) across screens, tasks, search, exports, and AI',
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
      fa: 'پیش‌فاکتور و سفارش کالا و خدمات',
      en: 'Quotes and product + service orders',
    },
    shortLabel: { fa: 'پیش‌فاکتور و سفارش', en: 'Quote & Order' },
    summary: {
      fa: 'مشتری پیش‌فاکتور را آنلاین تأیید می‌کند یا فروشنده آن را با یک کلیک به سفارش تبدیل می‌کند—حتی اگر هم کالا داشته باشد و هم خدمات.',
      en: 'Clients approve quotes in their portal, or reps turn a won deal into an order mixing stocked items, services, and custom lines.',
    },
    highlights: {
      fa: [
        'برد کانبان با پیش‌بینی فروش و تبدیل معامله برنده به پیش‌فاکتور، سفارش یا قرارداد',
        'ثبت هم‌زمان کالای انبار، خدمات اجرایی و ردیف‌های سفارشی در یک سفارش',
        'لغو و مرجوعی فروش با برگشت خودکار کالا به انبار و اعلامیه بستانکار',
      ],
      en: [
        'Kanban pipeline with forecasts and one-click conversion to quote, order, or contract',
        'Mix stocked products, services, and custom rows in a single order',
        'Cancellations and returns automatically restock inventory and issue credit notes',
      ],
    },
    screenshot: 'overview',
    windowLabel: { fa: 'فروش · سفارش کالا و خدمات', en: 'Sales · Orders' },
  },
  {
    id: 'operations',
    indexFa: '۰۳',
    indexEn: '03',
    title: {
      fa: 'کسر خودکار انبار و ساخت پروژه اجرا',
      en: 'Stock deduction and project creation',
    },
    shortLabel: { fa: 'انبار و پروژه', en: 'Stock & Projects' },
    summary: {
      fa: 'به‌محض تأیید سفارش، کالا از انبار کم و در کاردکس ثبت می‌شود؛ برای خدمات هم پروژه اجرا همراه با کارها و ثبت زمان خودکار ساخته می‌شود.',
      en: 'Confirming an order deducts stock from the chosen warehouse and opens a linked project with Kanban tasks and time tracking.',
    },
    highlights: {
      fa: [
        'کسر آنی از انبار انتخابی، کاردکس گردش کالا و هشدار کمبود موجودی',
        'نمای کانبان، لیست و تایم‌لاین همراه با تایمر زنده ثبت زمان',
        'قراردادهای مرحله‌ای با فاکتور یک‌کلیک برای هر قسط',
      ],
      en: [
        'Instant stock deduction, Kardex history, and low-stock alerts',
        'Kanban, List, Timeline, and billable time tracking per customer',
        'Contract milestones that turn into invoices in one click',
      ],
    },
    screenshot: 'inventory',
    secondaryScreenshot: 'projects',
    windowLabel: { fa: 'انبار و پروژه‌ها', en: 'Inventory & Projects' },
  },
  {
    id: 'finance',
    indexFa: '۰۴',
    indexEn: '04',
    title: {
      fa: 'فاکتور، چک صیادی و سند حسابداری دوبل',
      en: 'Invoices, treasury & double-entry books',
    },
    shortLabel: { fa: 'فاکتور و حسابداری', en: 'Invoice & Books' },
    summary: {
      fa: 'فاکتور با لینک پرداخت زیبال یا چک صیادی ثبت می‌شود و سند حسابداری دوبل بدون کار دستی در دفتر کل، سود و زیان و ترازنامه می‌نشیند.',
      en: 'Send invoices with Stripe or PayPal links, PEPPOL XML, or ZATCA QR while balanced double-entry journals update your P&L and Balance Sheet automatically.',
    },
    highlights: {
      fa: [
        '۱۲ ابزار مالی از جمله صدور فاکتور دستی بدون کاتالوگ، خزانه‌داری، چک صیادی و هزینه‌ها',
        'شناسه مالیاتی ۲۲ کاراکتری سامانه مؤدیان و پیگیری وضعیت ارسال',
        'ثبت خودکار اسناد حسابداری دوبل در دفتر کل و صورت‌های مالی زنده',
      ],
      en: [
        '12 finance tools including direct manual invoices, bank/cash/POS treasury, and 6-state checks',
        'PEPPOL UBL XML, EU VAT, UAE TRN, ZATCA QR, and automatic FX gain/loss',
        'Balanced double-entry postings updating P&L, Balance Sheet, and Trial Balance live',
      ],
    },
    screenshot: 'finance',
    windowLabel: { fa: 'مالی و حسابداری', en: 'Finance & Ledger' },
  },
  {
    id: 'commission-payroll',
    indexFa: '۰۵',
    indexEn: '05',
    title: {
      fa: 'پورسانت فروش در فیش حقوقی پایان ماه',
      en: 'Sales commissions straight into payroll',
    },
    shortLabel: { fa: 'پورسانت و حقوق', en: 'Commission & Payroll' },
    summary: {
      fa: 'پایان ماه نیازی به اکسل نیست؛ پورسانت ثابت یا پلکانی هر فروشنده مستقیم از فروش‌های تأییدشده حساب و در فیش حقوقی درج می‌شود.',
      en: 'Skip month-end spreadsheets. Flat or tiered rep commissions calculate directly from confirmed sales, deduct advances, and print clean payslips.',
    },
    highlights: {
      fa: [
        '۳ مدل پرداخت: حقوق ثابت، ثابت + پورسانت، یا پورسانتی کامل',
        'پورسانت درصدی ثابت یا پلکانی روی مازاد یا کل فروش ماه',
        'کسر خودکار مساعده‌ها، ثبت مرخصی و فیش حقوقی آماده چاپ',
      ],
      en: [
        'Fixed salary, salary + commission, or commission-only plans',
        'Flat, progressive marginal, or retroactive tiered commissions',
        'Automatic advance deductions, leave tracking, and printable payslips',
      ],
    },
    screenshot: 'overview',
    windowLabel: { fa: 'منابع انسانی · پورسانت و حقوق', en: 'HR · Payroll' },
  },
];

export const DEPLOYMENT_MODES: DeploymentModeItem[] = [
  {
    id: 'free-solo',
    eyebrow: { fa: 'رایگان همیشگی · ۱ کاربر', en: 'Free Forever · 1 Seat' },
    title: { fa: 'شروع', en: 'Start' },
    subtitle: {
      fa: 'ویندوز، مک و لینوکس · روی یک سیستم',
      en: 'Windows, macOS & Linux · Single PC',
    },
    description: {
      fa: 'کاملاً آفلاین روی کامپیوتر خودتان اجرا می‌شود، بدون نیاز به اینترنت یا تنظیم سرور. مناسب کار فردی، فریلنسرها و فروشگاه‌های تک‌نفره.',
      en: 'Runs locally on one computer with no internet or server setup. Ideal for solo founders, freelancers, and single-seat shops.',
    },
    points: {
      fa: [
        '۱ کاربر فعال روی یک سیستم محلی، بدون شبکه دفتر',
        'دیتابیس داخلی با بکاپ و بازیابی یک‌کلیک',
        'هسته اصلی: CRM، فروش و فاکتور، انبار، مالی و تقویم',
      ],
      en: [
        '1 active user on one local PC (no LAN sharing)',
        'Local storage with one-click backup and restore',
        'Core essentials: CRM, Sales, Inventory, Finance & Tasks',
      ],
    },
    ctaLabel: { fa: 'دانلود رایگان دسکتاپ', en: 'Download Free Desktop' },
    ctaAction: 'download',
  },
  {
    id: 'pro-lan',
    eyebrow: { fa: 'یک‌بار پرداخت · دائمی · ۱۰ تا ۲۵ کاربر', en: 'One-Time · Perpetual · 10–25 Seats' },
    title: { fa: 'پرو LAN', en: 'Pro (LAN)' },
    subtitle: {
      fa: 'مالکیت دائمی محلی · شبکه داخلی دفتر',
      en: 'Perpetual Local Ownership · Office LAN',
    },
    description: {
      fa: 'برای دفاتر، پخش‌کنندگان و انبارهایی که می‌خواهند ۱۰ تا ۲۵ همکار روی شبکه داخلی دفتر کار کنند؛ پس از سال اول برنامه هرگز قفل نمی‌شود.',
      en: 'For offices and warehouses where 10 to 25 people work together over local Wi-Fi or Ethernet. Never locks after year 1.',
    },
    points: {
      fa: [
        '۱۰ کاربر پایه تا ۲۵ کاربر · ۱ دستگاه برای هر کاربر',
        'یک‌بار پرداخت دائمی + ۱ سال آپدیت و پشتیبانی رایگان',
        'تمدید اختیاری سالانه ۲۵٪ · بدون قفل‌شدن برنامه در صورت عدم تمدید',
      ],
      en: [
        '10 base seats (up to 25) · 1 device per user',
        'One-time perpetual license + 1 year free updates & support',
        'Optional 25%/yr renewal · app runs forever even without renewing',
      ],
    },
    ctaLabel: { fa: 'خرید لایسنس دائمی', en: 'Buy Perpetual License' },
    ctaAction: 'demo',
  },
  {
    id: 'pro-cloud',
    eyebrow: { fa: 'محبوب‌ترین · ۱۰ تا ۵۰۰ کاربر', en: 'Most Popular · 10–500 Seats' },
    title: { fa: 'کلود', en: 'Cloud' },
    subtitle: { fa: 'my.brandyar.com · آماده در یک دقیقه', en: 'my.brandyar.com · Ready in 1 Minute' },
    description: {
      fa: 'دسترسی از همه‌جا با فروشگاه آنلاین ۵ قالبه، پنل مشتری، لینک پرداخت، دستیار هوشمند و انتقال آزاد بین کلود و دسکتاپ.',
      en: 'Work from anywhere with a 5-theme online store, Customer Portal, payment links, 18 AI tools, and two-way sync with Desktop.',
    },
    points: {
      fa: [
        '۱۰ کاربر پایه تا ۵۰۰ کاربر · ۲ دستگاه هم‌زمان برای هر کاربر',
        'پرداخت ماهانه یا سالانه (۲ ماه رایگان در سالانه) + سینک زنده',
        'فروشگاه آنلاین، دامنه اختصاصی، پنل مشتری، زیبال و دستیار هوشمند',
      ],
      en: [
        '10 base seats (up to 500) · 2 devices per user',
        'Monthly or annual billing (2 months free annually) + live sync',
        'Online Storefront, Client Portal, Stripe/PayPal & 18 AI tools',
      ],
    },
    ctaLabel: { fa: 'شروع با کلود', en: 'Start with Cloud' },
    ctaAction: 'cloud',
    featured: true,
  },
  {
    id: 'enterprise',
    eyebrow: { fa: 'توافقی · سازمانی', en: 'Custom · Enterprise' },
    title: { fa: 'استقرار اختصاصی', en: 'Self-Hosted' },
    subtitle: {
      fa: 'روی زیرساخت خودتان یا هر مدل دلخواه',
      en: 'Tailored to your organization',
    },
    description: {
      fa: 'برای سازمان‌ها و هلدینگ‌هایی که استقرار اختصاصی روی زیرساخت خودشان، مدیریت چند شعبه و همراهی تیم ما در راه‌اندازی را می‌خواهند.',
      en: 'For organizations that want self-hosted or private deployment, multi-branch management, custom integrations, and guided onboarding.',
    },
    points: {
      fa: [
        'ظرفیت منعطف متناسب با شعب و تیم‌های شما',
        'استقرار اختصاصی یا هر ساختاری که سازمان شما نیاز دارد',
        'اتصال به سایر سامانه‌ها، مدیریت چند شرکت و گزارش کامل تغییرات',
      ],
      en: [
        'Flexible capacity for multiple teams and branches',
        'Self-hosted or any deployment setup you need',
        'Custom integrations, multi-workspace control & audit logs',
      ],
    },
    ctaLabel: { fa: 'تماس با ما', en: 'Contact Us' },
    ctaAction: 'demo',
  },
];

export const DEPLOYMENT_MATRIX: DeploymentMatrixRow[] = [
  {
    id: 'database',
    attribute: { fa: 'ذخیره‌سازی اطلاعات', en: 'Data Storage' },
    free: { fa: 'محلی روی سیستم شما', en: 'Local on your PC' },
    proLan: { fa: 'محلی روی سیستم میزبان', en: 'Local on host PC' },
    cloud: { fa: 'سرور ابری مدیریت‌شده', en: 'Managed Cloud' },
    enterprise: { fa: 'اختصاصی متناسب با سازمان', en: 'Dedicated / Custom' },
  },
  {
    id: 'internet',
    attribute: { fa: 'نیاز به اینترنت', en: 'Internet Required' },
    free: { fa: 'خیر (کاملاً آفلاین)', en: 'No (Offline)' },
    proLan: { fa: 'خیر (شبکه داخلی دفتر)', en: 'No (Office LAN)' },
    cloud: { fa: 'بله (وب و دسکتاپ)', en: 'Yes (Web & Desktop)' },
    enterprise: { fa: 'شبکه خصوصی یا ابر', en: 'Private Network or Cloud' },
  },
  {
    id: 'lan-sharing',
    attribute: { fa: 'اشتراک روی شبکه دفتر', en: 'Office LAN Sharing' },
    free: { fa: 'ندارد (یک سیستم)', en: 'No (Single PC)' },
    proLan: { fa: 'دارد (لایسنس محلی)', en: 'Yes (Signed License)' },
    cloud: { fa: 'دسترسی آنلاین از همه‌جا', en: 'Anywhere via Cloud' },
    enterprise: { fa: 'ابر و شبکه داخلی', en: 'Cloud & Intranet' },
  },
  {
    id: 'seats',
    attribute: { fa: 'کاربران پایه / حداکثر', en: 'Included / Max Seats' },
    free: { fa: '۱ کاربر رایگان', en: '1 seat free' },
    proLan: { fa: '۱۰ پایه (تا ۲۵ کاربر)', en: '10 included (up to 25)' },
    cloud: { fa: '۱۰ پایه (تا ۵۰۰ کاربر)', en: '10 included (up to 500)' },
    enterprise: { fa: 'توافقی', en: 'Custom' },
  },
  {
    id: 'devices',
    attribute: { fa: 'دستگاه هم‌زمان برای هر کاربر', en: 'Devices / User' },
    free: { fa: '۱ دستگاه', en: '1' },
    proLan: { fa: '۱ دستگاه', en: '1' },
    cloud: { fa: '۲ دستگاه', en: '2' },
    enterprise: { fa: 'توافقی', en: 'Custom' },
  },
  {
    id: 'billing',
    attribute: { fa: 'مدل مالکیت و پرداخت', en: 'Ownership & Billing' },
    free: { fa: 'رایگان همیشگی', en: 'Free Forever' },
    proLan: { fa: 'یک‌بار پرداخت · دائمی (تمدید آپدیت ۲۵٪ اختیاری)', en: 'One-Time · Perpetual (optional 25%/yr updates)' },
    cloud: { fa: 'اشتراک ماهانه / سالانه (۲ ماه رایگان)', en: 'Monthly / Annual sub (2 mo free)' },
    enterprise: { fa: 'توافقی', en: 'Custom' },
  },
  {
    id: 'core-erp',
    attribute: { fa: 'هسته اصلی: CRM، فروش، انبار، مالی و وظایف', en: 'Core: CRM, Sales, Inventory, Finance & Tasks' },
    free: { fa: 'دارد', en: 'Included' },
    proLan: { fa: 'دارد', en: 'Included' },
    cloud: { fa: 'دارد', en: 'Included' },
    enterprise: { fa: 'دارد', en: 'Included' },
  },
  {
    id: 'team-erp',
    attribute: { fa: 'ماژول‌های تیمی: پروژه، منابع انسانی و اتوماسیون', en: 'Team Modules: Projects, HR & Automation' },
    free: { fa: '—', en: '—' },
    proLan: { fa: 'دارد', en: 'Included' },
    cloud: { fa: 'دارد', en: 'Included' },
    enterprise: { fa: 'دارد', en: 'Included' },
  },
  {
    id: 'data-scope',
    attribute: { fa: 'دسترسی ۳ سطحی (فرد، دپارتمان، سازمان)', en: '3-Level Data Scope (Own, Dept, All)' },
    free: { fa: '—', en: '—' },
    proLan: { fa: 'دارد', en: 'Included' },
    cloud: { fa: 'دارد', en: 'Included' },
    enterprise: { fa: 'دارد', en: 'Included' },
  },
  {
    id: 'lan',
    attribute: { fa: 'همگام‌سازی زنده چندکاربره', en: 'Real-Time Multi-User Sync' },
    free: { fa: '—', en: '—' },
    proLan: { fa: 'دارد (شبکه دفتر)', en: 'Included (Office LAN)' },
    cloud: { fa: 'دارد', en: 'Included' },
    enterprise: { fa: 'دارد', en: 'Included' },
  },
  {
    id: 'storefront',
    attribute: { fa: 'فروشگاه آنلاین ۵ قالبه و دامنه اختصاصی', en: 'Online Storefront & Custom Domain' },
    free: { fa: '—', en: '—' },
    proLan: { fa: '—', en: '—' },
    cloud: { fa: 'دارد', en: 'Included' },
    enterprise: { fa: 'دارد + چند شرکت', en: 'Included + Multi-Workspace' },
  },
  {
    id: 'portal-payments',
    attribute: { fa: 'پنل مشتری و لینک پرداخت آنلاین', en: 'Customer Portal & Pay Links' },
    free: { fa: '—', en: '—' },
    proLan: { fa: '—', en: '—' },
    cloud: { fa: 'دارد', en: 'Included' },
    enterprise: { fa: 'دارد', en: 'Included' },
  },
  {
    id: 'ai-mcp',
    attribute: { fa: 'دستیار هوشمند و سرور MCP', en: 'AI Copilot & MCP Server' },
    free: { fa: '—', en: '—' },
    proLan: { fa: '—', en: '—' },
    cloud: { fa: 'دارد', en: 'Included' },
    enterprise: { fa: 'دارد + اتصال سفارشی', en: 'Included + Custom Integrations' },
  },
  {
    id: 'migration',
    attribute: { fa: 'انتقال دوطرفه ابر و محلی', en: 'Cloud ↔ Local Transfer' },
    free: { fa: 'بکاپ و بازیابی', en: 'Backup / Import' },
    proLan: { fa: 'بکاپ و بازیابی', en: 'Backup / Import' },
    cloud: { fa: 'انتقال یک‌کلیک', en: 'One-Click Transfer' },
    enterprise: { fa: 'بکاپ کامل و انتقال', en: 'Full Backup & Transfer' },
  },
  {
    id: 'platforms',
    attribute: { fa: 'پلتفرم‌ها', en: 'Platforms' },
    free: { fa: 'ویندوز، مک، لینوکس', en: 'Windows, macOS, Linux' },
    proLan: { fa: 'ویندوز، مک، لینوکس', en: 'Windows, macOS, Linux' },
    cloud: { fa: 'وب و دسکتاپ', en: 'Web & Desktop' },
    enterprise: { fa: 'اختصاصی + وب و دسکتاپ', en: 'Self-Hosted + Web & Desktop' },
  },
];

export const AUDIENCE_TABS: AudienceTabItem[] = [
  {
    id: 'sales-teams',
    label: { fa: 'تیم‌های فروش', en: 'Sales Teams' },
    headline: {
      fa: 'دسترسی ۳ سطحی به مشتریان و محاسبه خودکار پورسانت.',
      en: 'Clear rep privacy and automatic sales commissions.',
    },
    painPoint: {
      fa: 'وقتی چند فروشنده روی یک سیستم کار می‌کنند، تفکیک مشتریان، کنترل دپارتمان‌ها و حساب کردن دستی پورسانت پلکانی در اکسل همیشه دردسرساز است.',
      en: 'When multiple reps share one pipeline, client overlap and month-end commission spreadsheets quickly become a headache.',
    },
    description: {
      fa: 'برای هر نقش تعیین کنید فقط اطلاعات خودش، دپارتمان خودش یا کل سازمان را ببیند—هم در لیست‌ها و تقویم پیگیری، هم در جستجو و هوش مصنوعی. آخر ماه هم پورسانت مستقیم در فیش حقوقی می‌نشیند.',
      en: 'Scope each role to their own records, their department, or the full company—across lists, tasks, search, and AI. At month-end, flat or tiered commissions flow straight into payslips.',
    },
    capabilities: {
      fa: [
        'دسترسی ۳ سطحی فرد، دپارتمان و سازمان روی سرور',
        'کارتابل پیگیری‌ها و تقویم رنگی با زمان‌بندی فوری پیگیری بعدی',
        'محاسبه خودکار پورسانت ثابت یا پلکانی در فیش حقوقی',
        'گزارش به تفکیک فروشنده، پیش‌بینی فروش و تبدیل معامله به پیش‌فاکتور',
      ],
      en: [
        'Server-enforced own, department, or company-wide visibility',
        'Central follow-ups and calendar with "Delegated by Me" tracking',
        'Flat or tiered sales commissions calculated straight into payroll',
        'Rep filters, sales forecasts, and one-click deal to quote conversion',
      ],
    },
    modulesUsed: {
      fa: ['CRM و مشتریان', 'وظایف و تقویم', 'سفارش‌های فروش', 'حقوق و پورسانت'],
      en: ['CRM & Customers', 'Tasks & Calendar', 'Sales Orders', 'Commission Payroll'],
    },
    screenshot: 'pipeline',
  },
  {
    id: 'commerce-warehousing',
    label: { fa: 'فروشگاهی و پخش', en: 'Retail & Wholesale' },
    headline: {
      fa: 'چند انبار، چک صیادی، خرید کالا و فروشگاه آنلاین متصل به هم.',
      en: 'Multi-warehouse stock, checks, purchasing, and an online store in one place.',
    },
    painPoint: {
      fa: 'موجودی سایت با انبار نمی‌خواند، سررسید چک‌ها جا می‌ماند و سود واقعی فروش تا آخر فصل معلوم نیست.',
      en: 'Online stores oversell stock, checks get tracked on paper, and real margins stay buried across tools.',
    },
    description: {
      fa: 'فروشگاه آنلاین برندیار مستقیم به انبارهای شما وصل است. هر فروش بلافاصله از انبار کم می‌شود، سند حسابداری می‌خورد و چک‌های صیادی تا پاس شدن پیگیری می‌شوند.',
      en: 'Brandyar’s built-in 5-theme store reads live warehouse stock. Every order deducts inventory, posts double-entry journals, and tracks checks through clearance.',
    },
    capabilities: {
      fa: [
        'کاتالوگ کالا با بارکد و تنوع متصل به ۵ قالب فروشگاه بدون افزونه',
        'چند انبار، انتقال بین‌انباری، کاردکس و سفارش خرید از تأمین‌کننده',
        'دفتر چک صیادی با ۶ وضعیت کامل کنار خزانه‌داری',
        'لغو و مرجوعی با برگشت خودکار کالا به انبار و اعلامیه بستانکار',
      ],
      en: [
        'SKUs, barcodes, and variants synced live to 5 storefront themes',
        'Multi-warehouse transfers, Kardex history, low-stock alerts & POs',
        '6-state check tracking alongside bank, cash, and POS treasury',
        'Returns that automatically restock inventory and issue credit notes',
      ],
    },
    modulesUsed: {
      fa: ['انبارداری چندانباره', 'فروشگاه ۵ قالبه', 'خزانه‌داری و چک', 'خرید و تدارکات'],
      en: ['Multi-Warehouse Stock', '5-Theme Storefront', 'Treasury & Checks', 'Procurement'],
    },
    screenshot: 'inventory',
  },
  {
    id: 'service-agencies',
    label: { fa: 'آژانس‌ها و خدماتی', en: 'Agencies & Services' },
    headline: {
      fa: 'قرارداد مرحله‌ای، پروژه خودکار، ثبت زمان و فاکتور دوره‌ای.',
      en: 'Milestone contracts, linked projects, time tracking, and recurring bills.',
    },
    painPoint: {
      fa: 'قراردادها توی پوشه می‌مانند، کارهای تیم جای دیگری دنبال می‌شود و اقساط یا ساعت کار تیم به‌موقع فاکتور نمی‌شود.',
      en: 'Contracts sit in folders, work lives in another app, and billable hours or retainer milestones slip through the cracks.',
    },
    description: {
      fa: 'با تأیید سفارش خدماتی، پروژه خودکار ساخته می‌شود. تیم روی کانبان و تایم‌لاین کار می‌کند، ساعت کارکردش را ثبت می‌کند و هر قسط قرارداد با یک کلیک فاکتور می‌شود.',
      en: 'Confirm a service order and the project opens automatically. Log billable hours on Kanban or Timeline, and bill milestones or monthly retainers in one click.',
    },
    capabilities: {
      fa: [
        'صدور فاکتور مستقیم و دستی بدون نیاز به تعریف کالا + ویرایش ارزش مشتری',
        'مدیریت قراردادها و صدور فاکتور هر مرحله پرداخت با یک کلیک',
        'پروژه‌های خودکار با کانبان، لیست، تایم‌لاین و ثبت ساعات کارکرد',
        'پنل مشتری، آرشیو فایل متصل به پرونده و فاکتورهای دوره‌ای',
      ],
      en: [
        'Direct manual invoicing without a product catalog, plus editable client LTV',
        'Contract lifecycle from draft to renewal with 1-click milestone invoices',
        'Auto-created projects with Kanban, List, Timeline, and billable timers',
        'Client Portal for project progress, attached files, and recurring invoices',
      ],
    },
    modulesUsed: {
      fa: ['قراردادها', 'پروژه و ثبت زمان', 'فاکتور دوره‌ای', 'پنل مشتری و فایل'],
      en: ['Contracts', 'Projects & Time', 'Recurring Billing', 'Client Portal'],
    },
    screenshot: 'projects',
  },
  {
    id: 'multi-entity',
    label: { fa: 'چندشعبه و هلدینگ', en: 'Global & Multi-Entity' },
    headline: {
      fa: 'مدیریت چند شرکت و شعبه با استقرار اختصاصی و کنترل کامل.',
      en: 'Multi-currency FX, global tax compliance, and multi-entity control.',
    },
    painPoint: {
      fa: 'مجموعه‌های چندشعبه‌ای نیاز دارند حسابداری و انبار هر شعبه جدا باشد، دیتا روی سرور خودشان بماند و به سامانه‌های دیگر وصل شود.',
      en: 'Cross-border teams deal with FX rounding errors, regional tax formats, and disconnected branches.',
    },
    description: {
      fa: 'چند شرکت یا شعبه را با حسابداری، انبار و تیم کاملاً مجزا زیر یک سقف مدیریت کنید و نسخه سازمانی را به‌صورت اختصاصی روی زیرساخت خودتان راه‌اندازی کنید.',
      en: 'Bill across USD, EUR, GBP, AED, SAR, and more with exact-cent FX gain/loss, EU PEPPOL XML, KSA ZATCA QR, UAE TRN, and Stripe or PayPal links.',
    },
    capabilities: {
      fa: [
        'فضای کاری مجزا برای هر شرکت یا شعبه با جداسازی کامل مالی و انبار',
        'استقرار اختصاصی روی زیرساخت شما یا هر مدل دلخواه سازمان',
        'کلیدهای API با دسترسی محدود، وب‌هوک و اتصال به سامانه‌های دیگر',
        'نقش‌های سفارشی، گزارش کامل تغییرات و استودیو ترجمه اصطلاحات',
      ],
      en: [
        'Multi-currency billing with automatic realized FX gain/loss entries',
        'EU PEPPOL UBL XML, Reverse Charge, UAE TRN, and KSA ZATCA QR',
        'Stripe & PayPal payments, multi-workspace switching, and Translation Studio',
        'Self-hosted or custom deployment with scoped API keys and webhooks',
      ],
    },
    modulesUsed: {
      fa: ['مدیریت چند شعبه', 'استقرار اختصاصی', 'اتصال سفارشی', 'تاریخچه تغییرات'],
      en: ['Multi-Currency FX', 'PEPPOL & ZATCA', 'Stripe & PayPal', 'Multi-Workspace'],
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
    label: { fa: 'دسترسی ۳ سطحی', en: '3-Level Data Scope' },
    shortDesc: {
      fa: 'تفکیک فرد، دپارتمان و سازمان',
      en: 'Own, department & org privacy',
    },
  },
  {
    id: 'offline-lan',
    label: { fa: 'کار محلی و شبکه دفتر', en: 'Local & Office LAN' },
    shortDesc: {
      fa: 'همگام‌سازی زنده روی LAN',
      en: 'Real-time sync over local Wi-Fi',
    },
  },
  {
    id: 'double-entry',
    label: { fa: 'حسابداری و چک صیادی', en: 'Accounting & Treasury' },
    shortDesc: {
      fa: 'سند دوبل، خزانه و مؤدیان',
      en: 'Double-entry, checks & FX',
    },
  },
  {
    id: 'hybrid-ops',
    label: { fa: 'فروش، انبار و پورسانت', en: 'Orders, Stock & Payroll' },
    shortDesc: {
      fa: 'کسر انبار و پورسانت خودکار',
      en: 'Auto stock, projects & payouts',
    },
  },
  {
    id: 'storefront-portal',
    label: { fa: 'فروشگاه و پنل مشتری', en: 'Storefront & Portal' },
    shortDesc: {
      fa: 'فروش آنلاین بدون افزونه',
      en: 'Synced store & invoice portal',
    },
  },
];

export const STOREFRONT_THEMES: StorefrontThemeItem[] = [
  {
    id: 'minimal-studio',
    name: { fa: 'مینیمال استودیو', en: 'Minimal Studio' },
    style: { fa: 'سفید، خلوت و مدرن با تمرکز روی محصول', en: 'Clean white layout with generous spacing' },
    bestFor: { fa: 'برندهای مدرن، آژانس‌ها و تجهیزات دیجیتال', en: 'Modern brands, studios & hardware' },
  },
  {
    id: 'editorial-retail',
    name: { fa: 'فروشگاه مجله‌ای', en: 'Editorial Retail' },
    style: { fa: 'مناسب عکاسی محصول، بنر تخفیف و کالکشن‌ها', en: 'Lookbook imagery, banners & collections' },
    bestFor: { fa: 'پوشاک، لوازم خانگی و فروشگاه‌های آنلاین', en: 'Apparel, home goods & retail' },
  },
  {
    id: 'b2b-supply',
    name: { fa: 'کاتالوگ عمده‌فروشی', en: 'B2B Supply Catalog' },
    style: { fa: 'جدول کد کالا، موجودی زنده و سفارش عمده سریع', en: 'SKU tables, live stock & quick bulk orders' },
    bestFor: { fa: 'شرکت‌های پخش، تأمین قطعات و عمده‌فروشی', en: 'Distributors, parts & wholesale' },
  },
  {
    id: 'luxury-atelier',
    name: { fa: 'آتلیه تیره', en: 'Luxury Atelier Dark' },
    style: { fa: 'پس‌زمینه مشکی با حس گالری اختصاصی', en: 'Dark high-contrast gallery feel' },
    bestFor: { fa: 'طلا و جواهر، معماری و محصولات خاص', en: 'Jewelry, architecture & bespoke goods' },
  },
  {
    id: 'artisan-organic',
    name: { fa: 'ارگانیک و دست‌ساز', en: 'Artisan & Organic' },
    style: { fa: 'رنگ‌های گرم و صمیمی با داستان برند و وبلاگ', en: 'Warm palette with brand story & blog' },
    bestFor: { fa: 'قهوه، مواد غذایی تخصصی و صنایع‌دستی', en: 'Coffee, food brands & crafts' },
  },
];

export const AI_COPILOT_TOOLS: AiToolItem[] = [
  { name: 'get_workspace_overview', category: 'read', description: { fa: 'گزارش فوری فروش، نقدینگی، سفارش‌ها و کارهای امروز', en: 'Live sales, cash, orders & daily summary' } },
  { name: 'search_workspace', category: 'read', description: { fa: 'جستجو در کل نرم‌افزار در چارچوب دسترسی کاربر', en: 'Search across records within user permissions' } },
  { name: 'list_parties', category: 'read', description: { fa: 'فهرست و فیلتر مشتریان، سرنخ‌ها و تأمین‌کنندگان', en: 'Filter customers, leads, and vendors' } },
  { name: 'list_deals', category: 'read', description: { fa: 'بررسی فرصت‌های فروش باز و وضعیت هر مرحله', en: 'Check open deals and pipeline stages' } },
  { name: 'list_sales_orders', category: 'read', description: { fa: 'گزارش سفارش‌ها بر اساس وضعیت، تاریخ و فروشنده', en: 'List sales orders by status, date, and rep' } },
  { name: 'list_inventory_items', category: 'read', description: { fa: 'بررسی موجودی کالاها و اقلام رو به اتمام', en: 'Check stock levels, variants & low-stock items' } },
  { name: 'list_projects_and_tasks', category: 'read', description: { fa: 'وضعیت پروژه‌ها، کارهای عقب‌افتاده و ساعت کار', en: 'Review projects, overdue tasks & logged time' } },
  { name: 'get_finance_summary', category: 'read', description: { fa: 'گزارش درآمد، هزینه، فاکتورهای معوق و سود و زیان', en: 'Revenue, expenses, overdue invoices & P&L' } },
  { name: 'get_treasury_overview', category: 'read', description: { fa: 'مانده بانک‌ها، صندوق‌ها و چک‌های پیش‌رو', en: 'Bank, cash, POS balances & upcoming checks' } },
  { name: 'list_contracts', category: 'read', description: { fa: 'قراردادهای فعال، در حال انقضا و اقساط پیش‌رو', en: 'Active/expiring contracts and milestones' } },
  { name: 'create_party', category: 'action', description: { fa: 'ثبت مشتری، سرنخ یا تأمین‌کننده جدید', en: 'Create a customer, lead, or vendor' } },
  { name: 'create_deal', category: 'action', description: { fa: 'ایجاد فرصت فروش جدید در برد فروش', en: 'Create a new deal in the pipeline' } },
  { name: 'add_party_note', category: 'action', description: { fa: 'ثبت خلاصه تماس و یادداشت در پرونده مشتری', en: 'Log a call note on a customer profile' } },
  { name: 'create_project_task', category: 'action', description: { fa: 'تعریف کار جدید در پروژه با اولویت و مسئول', en: 'Add a task with assignee and due date' } },
  { name: 'create_quote', category: 'action', description: { fa: 'صدور پیش‌فاکتور چندردیفه برای مشتری', en: 'Draft a multi-line quote for a customer' } },
  { name: 'create_expense', category: 'action', description: { fa: 'ثبت هزینه جدید در بخش مالی', en: 'Record a categorized expense in Finance' } },
  { name: 'create_sales_order', category: 'action', description: { fa: 'ثبت سفارش فروش جدید با بررسی مجوزها', en: 'Create a sales order with permission checks' } },
  { name: 'navigate_workspace', category: 'action', description: { fa: 'باز کردن مستقیم صفحه یا پرونده مورد نظر', en: 'Jump directly to any record or screen' } },
];

export const MCP_TOOLS: McpToolItem[] = [
  { name: 'crm_list_deals', purpose: { fa: 'خواندن فرصت‌های باز فروش و مبلغ هر مرحله', en: 'Read open deals and stage values' } },
  { name: 'crm_create_party', purpose: { fa: 'ثبت سرنخ یا مشتری از ابزارهای هوش مصنوعی', en: 'Create leads or customers from AI agents' } },
  { name: 'sales_create_order', purpose: { fa: 'ثبت سفارش فروش از طریق اتصال امن', en: 'Create sales orders over JSON-RPC' } },
  { name: 'projects_list_tasks', purpose: { fa: 'دریافت فهرست کارها و پروژه‌های فعال', en: 'Fetch active project tasks' } },
  { name: 'finance_summary', purpose: { fa: 'خلاصه مالی، مطالبات معوق و نقدینگی', en: 'Query live revenue, receivables & cash' } },
  { name: 'workspace_search', purpose: { fa: 'جستجو در مشتریان، سفارش‌ها و کالاها', en: 'Search across customers, orders & items' } },
];

export const AUTOMATION_TRIGGERS: AutomationTriggerItem[] = [
  {
    event: 'order.confirmed',
    title: { fa: 'تأیید سفارش فروش', en: 'Order Confirmed' },
    description: { fa: 'به‌محض تأیید سفارش، اعلان تیم، کار پیگیری یا وب‌هوک بفرستید.', en: 'Runs when an order is confirmed to send alerts, create tasks, or trigger webhooks.' },
  },
  {
    event: 'deal.won',
    title: { fa: 'نهایی شدن معامله', en: 'Deal Won' },
    description: { fa: 'وقتی معامله‌ای برنده شد، تیم اجرا را مطلع کنید و کارهای شروع را بسازید.', en: 'Fires when a deal closes as won to notify delivery or create onboarding tasks.' },
  },
  {
    event: 'invoice.paid',
    title: { fa: 'پرداخت فاکتور', en: 'Invoice Paid' },
    description: { fa: 'بعد از تسویه فاکتور، دستور ارسال کالا یا وب‌هوک بفرستید.', en: 'Runs after full payment to notify dispatch or external tools.' },
  },
  {
    event: 'stock.low',
    title: { fa: 'کاهش موجودی انبار', en: 'Low Stock' },
    description: { fa: 'وقتی موجودی کالا به حد هشدار رسید، به مسئول خرید خبر دهید.', en: 'Alerts purchasing when available stock drops below your reorder point.' },
  },
  {
    event: 'lead.captured',
    title: { fa: 'ثبت سرنخ از سایت', en: 'Lead Captured' },
    description: { fa: 'بلافاصله بعد از پر شدن فرم سایت، به فروشنده اعلان بدهید و کار تماس بسازید.', en: 'Fires on new form submissions to assign a follow-up task or webhook.' },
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
    name: { fa: 'داشبورد مدیریتی و نمای کلی', en: 'Executive Overview' },
    shortName: { fa: 'داشبورد مدیریتی', en: 'Executive Overview' },
    tagline: {
      fa: 'تصویر زنده فروش، موجودی نقدی، چک‌های پیش‌رو و کارهای امروز',
      en: 'Live revenue, cash balances, upcoming checks, and today’s priorities',
    },
    description: {
      fa: 'وضعیت فروش، موجودی بانک و صندوق، فاکتورهای معوق، چک‌های نزدیک سررسید، کالاهای کم‌موجود و کارهای امروز را در یک صفحه و دقیقاً بر اساس سطح دسترسی هر نفر ببینید.',
      en: 'See revenue, cash balances, overdue invoices, upcoming checks, low stock, and today’s tasks on one screen, filtered automatically by each person’s access level.',
    },
    subSections: {
      fa: ['شاخص‌های فروش و مالی', 'کارهای امروز', 'وضعیت نقدینگی', 'فیلتر کارشناس و بازه'],
      en: ['Live KPIs', 'Today’s Priorities', 'Cashflow Pulse', 'Rep & Period Filters'],
    },
    capabilities: {
      fa: [
        'نمایش زنده فروش ماه، مطالبات معوق، معاملات باز و مانده بانک و صندوق',
        'هشدار یکجا برای چک‌های نزدیک سررسید، قراردادهای رو به اتمام و کالاهای کم‌موجود',
        'تطبیق خودکار آمار با سطح دسترسی ۳ لایه (فرد، دپارتمان یا کل شرکت)',
        'شروع سریع با ۵ الگوی آماده برای تیم‌های خدماتی، فروشگاهی، اجرایی یا کامل',
      ],
      en: [
        'Live monthly revenue, overdue receivables, open pipeline, and bank/cash balances',
        'One place for upcoming checks, expiring contracts, and low-stock alerts',
        'Metrics follow 3-level data scope: own records, department, or full company',
        '5 ready-made templates (Service, Commerce, Operations, Full, Custom) with instant toggles',
      ],
    },
    screenshot: 'overview',
  },
  {
    id: 'crm',
    group: 'commercial',
    name: { fa: 'مدیریت مشتریان و پیگیری فروش', en: 'CRM & Customer 360°' },
    shortName: { fa: 'مشتریان و فروش', en: 'CRM & Customers' },
    tagline: {
      fa: 'پرونده کامل مشتری با ارزش قابل ویرایش، برد فروش و دسترسی ۳ سطحی',
      en: 'Customer directory, editable LTV, sales pipeline, and 3-level data scope',
    },
    description: {
      fa: 'همه سرنخ‌ها، مشتریان و تأمین‌کنندگان در یک دفترچه ثبت می‌شوند. در پرونده هر مشتری، تماس‌ها، پیگیری‌ها، سفارش‌ها، قراردادها، چک‌ها و ارزش مشتری را یکجا می‌بینید.',
      en: 'Keep every lead, customer, and vendor in one directory. Open any profile to see calls, follow-ups, orders, contracts, checks, notes, and editable Customer Value.',
    },
    subSections: {
      fa: ['دفترچه مشتریان و اشخاص', 'برد فروش کانبان', 'پرونده و ارزش مشتری', 'پیگیری سریع و ادغام تکراری‌ها'],
      en: ['Unified Directory', 'Kanban Pipeline', 'Profile & Editable LTV', 'Quick Follow-Ups & Merge'],
    },
    capabilities: {
      fa: [
        'برد فروش کانبان با پیش‌بینی درآمد ماهانه و تبدیل معامله برنده به پیش‌فاکتور، سفارش، قرارداد یا پروژه',
        'ارزش قابل ویرایش مشتری: محاسبه خودکار از فاکتورها یا ثبت و ویرایش دستی ارزش پایه برای تیم‌های خدماتی',
        'پرونده کامل با چند شماره تماس، ثبت سریع پیگیری و یادداشت تماس‌ها',
        'تشخیص و ادغام مشتریان تکراری بدون حذف سوابق مالی همراه با ورود و خروج CSV',
        'دسترسی ۳ سطحی داده‌ها (فقط خودش، دپارتمان خودش، کل شرکت) با اعمال مستقیم روی سرور',
      ],
      en: [
        'Drag-and-drop sales pipeline with revenue forecasts and 1-click conversion to quote, order, or project',
        'Editable Customer Value (LTV): auto-calculated from invoices or edited manually for service and B2B teams',
        'Full customer profile with multiple phone numbers, quick follow-ups, tax info, and timeline',
        'Detect and merge duplicate contacts without losing accounting history, plus CSV import/export',
        '3-level Data Scope (own, department, or all) enforced on the server, with easy reassignment',
      ],
    },
    screenshot: 'pipeline',
  },
  {
    id: 'tasks',
    group: 'commercial',
    name: { fa: 'کارتابل وظایف، پیگیری‌ها و تقویم', en: 'Tasks, Follow-ups & Smart Calendar' },
    shortName: { fa: 'وظایف و تقویم', en: 'Tasks & Calendar' },
    tagline: {
      fa: 'لیست، کانبان و تقویم رنگی با تب «سپرده‌شده توسط من» و پیگیری بعدی',
      en: 'List, Kanban, and color-coded Calendar with "Delegated by Me" and next follow-ups',
    },
    description: {
      fa: 'همه کارهای روزمره، پیگیری مشتریان، معاملات، قراردادها، فاکتورها و وظایف پروژه‌ها در یک نمای لیست، کانبان و تقویم رنگی. با تب «سپرده‌شده توسط من» و زنجیره «تکمیل و پیگیری بعدی» هیچ قولی فراموش نمی‌شود.',
      en: 'Keep daily tasks, customer follow-ups, deals, contracts, invoices, and project work together in List, Kanban, and Calendar views. Track assigned work in "Delegated by Me" and chain follow-ups in one step.',
    },
    subSections: {
      fa: ['نمای لیست', 'برد کانبان', 'تقویم رنگی و پنل جزئیات', 'تب «سپرده‌شده توسط من»', 'تکمیل و پیگیری بعدی'],
      en: ['List View', 'Kanban Board', 'Color-Coded Calendar', '"Delegated by Me"', 'Complete & Schedule Next'],
    },
    capabilities: {
      fa: [
        'سه نمای همگام لیست، کانبان و تقویم رنگی شمسی و میلادی با تفکیک رنگی کار، تماس، جلسه، پیگیری و کارهای معوق',
        'ثبت سریع پیگیری مستقیم از پرونده مشتری، معامله، قرارداد، فاکتور یا سفارش بدون خروج از صفحه',
        'تکمیل و پیگیری بعدی: ثبت نتیجه تماس در پرونده مشتری و زمان‌بندی فوری پیگیری بعدی',
        'تب «سپرده‌شده توسط من» برای رصد کارهای واگذارشده با همگام‌سازی زنده چندکاربره',
        'حذف امن وظایف روی سرور با رعایت کامل دسترسی ۳ سطحی',
      ],
      en: [
        'List, Kanban, and color-coded Jalali/Gregorian Calendar with clear badges for calls, meetings, follow-ups, and overdue items',
        'Create a task or follow-up right from any Customer, Deal, Contract, Invoice, or Order',
        '"Complete & Schedule Next" logs the call outcome on the customer timeline and opens the next follow-up right away',
        '"Delegated by Me" tab keeps handed-off work visible, synced live across the team without refreshing',
        'Server-checked deletion (creator, department manager, or admin) honoring 3-level Data Scope',
      ],
    },
    screenshot: 'projects',
  },
  {
    id: 'sales',
    group: 'commercial',
    name: { fa: 'فروش و سفارش‌های کالا و خدمات', en: 'Hybrid Sales & Orders' },
    shortName: { fa: 'فروش کالا و خدمات', en: 'Hybrid Sales' },
    tagline: {
      fa: 'فروش هم‌زمان کالا و خدمات با به‌روزرسانی خودکار انبار و حسابداری',
      en: 'Sell stock items, services, and custom lines in a single order',
    },
    description: {
      fa: 'سفارش‌ها را پیش‌نویس یا قطعی ثبت کنید. با تأیید سفارش، موجودی انبار کم می‌شود، برای خدمات پروژه ساخته می‌شود، فاکتور صادر می‌گردد و سند حسابداری ثبت می‌شود.',
      en: 'Draft or confirm orders that mix physical stock, services, and custom lines. Confirming updates inventory, opens delivery projects, issues the invoice, and posts the accounting entry together.',
    },
    subSections: {
      fa: ['سفارش کالا و خدمات', 'انتخاب انبار ارسال', 'لغو و مرجوعی فروش', 'فروش هر کارشناس'],
      en: ['Hybrid Orders', 'Dispatch Warehouse', 'Returns & Credit Notes', 'Sales by Rep'],
    },
    capabilities: {
      fa: [
        'ثبت هم‌زمان کالای انبار، خدمات اجرایی و ردیف‌های دلخواه در یک سفارش',
        'به‌روزرسانی خودکار انبار، پروژه اجرا، فاکتور و سند حسابداری در لحظه تأیید سفارش',
        'لغو و مرجوعی با برگشت خودکار کالا به انبار و صدور اعلامیه بستانکار',
        'فیلتر فروش بر اساس کارشناس و اتصال مستقیم به محاسبه پورسانت',
      ],
      en: [
        'Combine physical items, services, and custom lines in one order',
        'Confirming updates stock, creates service projects, generates the invoice, and posts the journal entry',
        'Handle cancellations and returns with automatic stock reversal and credit notes',
        'Filter sales by rep and feed confirmed totals straight into commission payroll',
      ],
    },
    screenshot: 'overview',
  },
  {
    id: 'finance',
    group: 'finance',
    name: { fa: 'حسابداری دوبل، خزانه‌داری و چک صیادی', en: 'Finance, Treasury & Double-Entry' },
    shortName: { fa: 'مالی و حسابداری', en: 'Finance & Accounting' },
    tagline: {
      fa: '۱۲ بخش مالی کامل با سند تراز خودکار، چک صیادی و سامانه مؤدیان',
      en: '12 financial tools built on real double-entry accounting',
    },
    description: {
      fa: 'حسابداری دوبل واقعی، نه یک فاکتورساز ساده: از فاکتور رسمی و دستی، خزانه‌داری، ۶ وضعیت چک صیادی و شناسه ۲۲ کاراکتری مؤدیان تا کدینگ حساب‌ها، دفتر کل، سود و زیان و ترازنامه.',
      en: 'Real double-entry accounting across 12 tools: catalog or direct manual invoices, bank/cash/POS treasury, 6-state checks, PEPPOL & ZATCA tax compliance, FX gain/loss, P&L, and Balance Sheet.',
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
        '۱۱. سود و زیان، ترازنامه و جریان نقد',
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
        '11. P&L, Balance Sheet & Cash Flow',
        '12. General Ledger & FX Gain/Loss',
      ],
    },
    capabilities: {
      fa: [
        'صدور فاکتور مستقیم و دستی بدون نیاز به تعریف قبلی کالا در انبار، کنار فاکتورهای متصل به کاتالوگ',
        'مدیریت حساب‌های بانکی، صندوق، کارت‌خوان و تنخواه با ثبت واریز، برداشت و انتقال بین‌حسابی',
        'پیگیری چک‌های دریافتی و پرداختی با شناسه صیادی در ۶ وضعیت از ثبت تا پاس، برگشت یا خرج‌کردن',
        'شناسه مالیاتی ۲۲ کاراکتری سامانه مؤدیان، لینک پرداخت آنلاین زیبال، اعلامیه بستانکار و فاکتور دوره‌ای',
        'ثبت خودکار اسناد تراز حسابداری دوبل با محاسبه دقیق بدون خطای گرد کردن',
      ],
      en: [
        'Create direct manual invoices without adding products to inventory first, alongside catalog billing',
        'Track bank accounts, cash drawers, POS terminals, petty cash, and transfers in one treasury',
        'Follow received and issued checks through 6 states: registered, in bank, cleared, bounced, endorsed, cancelled',
        'Generate PEPPOL UBL XML, EU Reverse Charge, UAE TRN, KSA ZATCA QR, and Stripe or PayPal pay links',
        'Balanced General Ledger with exact-cent FX gain/loss powering live P&L, Balance Sheet, and Cash Flow',
      ],
    },
    screenshot: 'finance',
  },
  {
    id: 'inventory',
    group: 'operations',
    name: { fa: 'انبارداری چندانباره، کاتالوگ و خرید', en: 'Inventory, Warehouses & Purchasing' },
    shortName: { fa: 'انبارداری و خرید', en: 'Inventory & POs' },
    tagline: {
      fa: 'تعریف کالا با تنوع، چند انبار، کاردکس گردش کالا و سفارش خرید',
      en: 'Product catalog, variants, multi-warehouse stock ledger, and supplier POs',
    },
    description: {
      fa: 'کالاهای فیزیکی با تنوع سایز و رنگ، خدمات و محصولات دیجیتال را یکجا تعریف کنید؛ موجودی واقعی، رزروشده و قابل فروش هر انبار را ببینید و خرید از تأمین‌کنندگان را تا فاکتور خرید مدیریت کنید.',
      en: 'Manage physical items, variants, services, and digital goods in one catalog. Track on-hand, reserved, and available stock across warehouses and run supplier purchase orders end to end.',
    },
    subSections: {
      fa: ['کاتالوگ و تنوع کالاها', 'دسته‌بندی محصولات', 'چند انبار و انتقال بین‌انباری', 'کاردکس گردش کالا', 'سفارش خرید از تأمین‌کننده'],
      en: ['Catalog & Variants', 'Categories', 'Warehouses & Transfers', 'Stock Kardex', 'Purchase Orders'],
    },
    capabilities: {
      fa: [
        'ثبت کد کالا، بارکد، تنوع‌های محصول و نمایش زنده در فروشگاه اینترنتی بدون کار دستی',
        'موجودی واقعی، رزروشده و قابل فروش در هر انبار همراه با هشدار کمبود موجودی',
        'کاردکس کامل ورود و خروج کالا و انتقال بین انبارها و شعب',
        'سفارش خرید با تحویل مرحله‌ای و تبدیل مستقیم به فاکتور خرید در بخش مالی',
      ],
      en: [
        'SKUs, barcodes, and variants synced straight to your online store with no CSV uploads',
        'Track on-hand, reserved, and available stock per warehouse with low-stock alerts',
        'Full stock movement ledger (Kardex) and structured transfers between warehouses',
        'Supplier purchase orders with partial or full receipt linked directly to vendor bills',
      ],
    },
    screenshot: 'inventory',
  },
  {
    id: 'projects',
    group: 'operations',
    name: { fa: 'پروژه‌ها و ثبت زمان تیم', en: 'Projects & Timesheets' },
    shortName: { fa: 'پروژه‌ها و زمان', en: 'Projects & Time' },
    tagline: {
      fa: 'برد کانبان، لیست، تایم‌لاین و تایمر زنده متصل به مشتری و پنل او',
      en: 'Kanban, List, Timeline, and billable hours linked to orders and Client Portal',
    },
    description: {
      fa: 'اجرای پروژه‌ها را به فروش وصل کنید. پروژه‌ها از سفارش تأییدشده ساخته می‌شوند، تیم کارها و زمان کارکرد را ثبت می‌کند و مشتری پیشرفت کارش را در پنل اختصاصی می‌بیند.',
      en: 'Tie delivery straight to sales. Projects open automatically from confirmed service orders, track billable and internal hours, and share progress in the Client Portal.',
    },
    subSections: {
      fa: ['برد کانبان', 'نمای لیست', 'تایم‌لاین زمانی', 'ساعات قابل صورتحساب'],
      en: ['Kanban Board', 'List View', 'Timeline View', 'Billable Timesheets'],
    },
    capabilities: {
      fa: [
        'ساخت خودکار پروژه بعد از تأیید سفارش خدماتی یا تبدیل یک‌کلیک از فرصت فروش',
        'برد کانبان با زیرکارها، اولویت، مسئول و تایمر زنده روی هر کار',
        'تفکیک ساعات قابل صورتحساب و داخلی همراه با مبلغ کارکرد فاکتورنشده',
        'نمایش پیشرفت پروژه برای مشتری در پنل اختصاصی نسخه کلود',
      ],
      en: [
        'Auto-create projects from confirmed service orders or convert any CRM deal in one click',
        'Kanban board with subtasks, assignees, priorities, and a live timer on every task',
        'Separate billable and non-billable hours with unbilled value totals',
        'Share clean project progress inside the Cloud Client Portal',
      ],
    },
    screenshot: 'projects',
  },
  {
    id: 'contracts',
    group: 'operations',
    name: { fa: 'قراردادها و فاکتور مرحله‌ای', en: 'Contracts & Milestone Billing' },
    shortName: { fa: 'قراردادها و اقساط', en: 'Contracts' },
    tagline: {
      fa: 'پیگیری وضعیت قرارداد، یادآور تمدید، پیوست فایل و فاکتور هر مرحله',
      en: 'Contract lifecycle, renewal reminders, signed files, and 1-click milestone billing',
    },
    description: {
      fa: 'قراردادهای فروش، پیمانکاری و پشتیبانی را از پیش‌نویس تا تمدید پیگیری کنید؛ دوره‌های پرداخت و جدول اقساط را ببندید و برای هر مرحله با یک کلیک فاکتور صادر کنید.',
      en: 'Manage retainers, service contracts, and supply agreements from draft to renewal with flexible billing schedules and structured payment milestones.',
    },
    subSections: {
      fa: ['۶ وضعیت قرارداد', 'دوره‌های پرداخت', 'جدول مراحل و اقساط', 'پیوست قرارداد امضاشده'],
      en: ['6 Contract States', 'Billing Cycles', 'Payment Milestones', 'Signed Attachments'],
    },
    capabilities: {
      fa: [
        '۶ وضعیت قرارداد: پیش‌نویس، ارسال‌شده، فعال، نزدیک به اتمام، منقضی و فسخ‌شده',
        'دوره‌های یک‌باره، ماهانه، فصلی و سالانه همراه با یادآور تمدید در داشبورد',
        'تبدیل هر قسط یا مرحله به فاکتور رسمی با یک کلیک و حفظ نام فروشنده',
        'نگهداری نسخه امضاشده و الحاقیه‌ها مستقیم در آرشیو فایل قرارداد',
      ],
      en: [
        '6 contract states: draft, sent, active, expiring, expired, and terminated',
        'One-time, monthly, quarterly, or annual cycles with renewal reminders',
        'Turn any payment milestone into an invoice in one click while keeping rep ownership',
        'Attach signed PDFs and addendums right inside the File Vault',
      ],
    },
  },
  {
    id: 'hr',
    group: 'operations',
    name: { fa: 'منابع انسانی، نقش‌ها و پورسانت فروش', en: 'HR, Custom Roles & Payroll' },
    shortName: { fa: 'منابع انسانی و پورسانت', en: 'HR & Payroll' },
    tagline: {
      fa: 'پرونده پرسنل، مرخصی، مساعده، فیش حقوقی و محاسبه خودکار پورسانت',
      en: 'Staff records, leaves, advances, payslips, commission engines, and custom roles',
    },
    description: {
      fa: 'اطلاعات پرسنل، دپارتمان‌ها، مرخصی‌ها، مساعده‌ها و حقوق و پورسانت فروش را در یک بخش مدیریت کنید و نقش‌ها را مستقیم به سطح دسترسی هر بخش وصل کنید.',
      en: 'Manage staff records, departments, leaves, advances, and sales commissions in one place, and map custom roles directly to feature access and data scope.',
    },
    subSections: {
      fa: ['پرونده پرسنل', 'دپارتمان‌ها', 'حقوق و پورسانت', 'مرخصی‌ها', 'مساعده‌ها', 'نقش‌ها و دسترسی‌ها'],
      en: ['Employees', 'Departments', 'Payroll & Commissions', 'Leaves', 'Advances', 'Roles & Access'],
    },
    capabilities: {
      fa: [
        '۳ مدل پرداخت: حقوق ثابت، ثابت + پورسانت یا پورسانتی متصل به سفارش‌های تأییدشده',
        'محاسبه پورسانت ثابت یا پلکانی (روی مازاد هر پله یا کل فروش ماه)',
        'فیش حقوقی آماده چاپ، ثبت مرخصی‌ها و کسر خودکار مساعده‌ها',
        'نقش‌های سفارشی با دسترسی ۳ سطحی داده‌ها (فقط خودش، دپارتمان خودش یا کل شرکت)',
      ],
      en: [
        '3 pay models: Fixed, Fixed + Commission, or Commission-Only tied to confirmed sales',
        'Flat %, progressive marginal tiers, or retroactive tiers',
        'Printable payslips, leave tracking (annual, sick, remote, unpaid), and auto-deducted advances',
        'Custom roles with feature permissions and 3-level Data Scope (own, department, or all)',
      ],
    },
  },
  {
    id: 'website',
    group: 'growth',
    name: { fa: 'سایت‌ساز، فروشگاه ۵ قالبه و پنل مشتری', en: 'Website, 5-Theme Store & Client Portal' },
    shortName: { fa: 'فروشگاه و پنل مشتری', en: 'Storefront & Portal' },
    tagline: {
      fa: 'فروشگاه متصل به انبار بدون وردپرس، وبلاگ، سئو و پرداخت آنلاین',
      en: 'Online store synced to live inventory, 5 themes, blog, SEO, and Client Portal',
    },
    editionNote: { fa: 'در پلن کلود و سازمانی', en: 'Included in Cloud & Enterprise' },
    description: {
      fa: 'سایت و فروشگاه اینترنتی خود را با ۵ قالب روی دامنه اختصاصی‌تان بالا بیاورید، بدون وردپرس و افزونه. قیمت و موجودی زنده از انبار خوانده می‌شود و مشتریان پنل اختصاصی برای تأیید پیش‌فاکتور و پرداخت دارند.',
      en: 'Launch your website and store on your own domain with 5 built-in themes—no plugins needed. Prices and stock sync live from Inventory, and clients get a portal to approve quotes and pay online.',
    },
    subSections: {
      fa: ['۵ قالب آماده', 'صفحه‌ساز بلوکی', 'موجودی زنده انبار', 'وبلاگ و نظرات', 'سئو و دامنه اختصاصی', 'پنل مشتری'],
      en: ['5 Themes', 'Page Builder', 'Live Stock Store', 'Blog & Reviews', 'SEO & Custom Domain', 'Client Portal'],
    },
    capabilities: {
      fa: [
        '۵ قالب آماده برای برندهای مینیمال، فروشگاه‌های مدرن، عمده‌فروشی B2B، لوکس و ارگانیک',
        'اتصال زنده به انبار و حسابداری: هر سفارش آنلاین بلافاصله از انبار کم می‌شود و سند می‌خورد',
        'وبلاگ داخلی، نظرات خریداران، تنظیمات سئو و اتصال به دامنه اختصاصی',
        'پنل مشتری برای تأیید پیش‌فاکتور، پیگیری سفارش و پروژه و پرداخت آنلاین با زیبال',
      ],
      en: [
        '5 built-in themes: Minimal Studio, Editorial Retail, B2B Supply Catalog, Luxury Atelier Dark, Artisan & Organic',
        'Every online order updates Sales, Inventory, and Finance automatically',
        'Built-in blog, verified buyer reviews, technical SEO metadata, and custom domains',
        'Client Portal to approve quotes, follow orders or projects, and pay via Stripe or PayPal',
      ],
    },
  },
  {
    id: 'marketing',
    group: 'growth',
    name: { fa: 'بازاریابی، کمپین‌ها و فرم‌های جذب سرنخ', en: 'Marketing Campaigns & Lead Forms' },
    shortName: { fa: 'بازاریابی و فرم‌ها', en: 'Marketing & Leads' },
    tagline: {
      fa: 'مدیریت کمپین‌ها، بررسی بازدهی و فرم‌های متصل به مشتریان',
      en: 'Track campaign ROI and send public form inquiries straight into CRM',
    },
    description: {
      fa: 'نتیجه کمپین‌های تبلیغاتی را بسنجید و فرم‌های تماس یا مشاوره را روی سایتتان بگذارید تا هر درخواست مستقیم وارد بخش مشتریان شود و پیگیری خودکار شروع شود.',
      en: 'Measure campaign performance and embed lead capture forms on your site so every inquiry lands in CRM and triggers an instant follow-up.',
    },
    subSections: {
      fa: ['کمپین‌ها و بازگشت سرمایه', 'فرم‌های جذب سرنخ', 'اتصال فرم‌های سایت', 'پیگیری خودکار'],
      en: ['Campaigns & ROI', 'Lead Forms', 'Public Lead API', 'Auto Follow-Up'],
    },
    capabilities: {
      fa: [
        'ثبت کمپین‌ها و تشخیص اینکه هر مشتری و فروش از کدام کانال آمده است',
        'ساخت فرم‌های تماس و درخواست دمو با لینک اختصاصی بدون ابزار جانبی',
        'ثبت فوری فرم در لیست مشتریان با اعلان و کار پیگیری برای فروشنده',
      ],
      en: [
        'Track campaigns, channels, and how inquiries turn into closed deals',
        'Host contact and demo request forms natively without third-party form tools',
        'Turn every submission into a CRM profile and trigger follow-up tasks right away',
      ],
    },
  },
  {
    id: 'automation',
    group: 'platform',
    name: { fa: 'اتوماسیون کارها و وب‌هوک‌ها', en: 'Workflow Automation & Webhooks' },
    shortName: { fa: 'اتوماسیون و وب‌هوک', en: 'Automation' },
    tagline: {
      fa: '۵ رویداد کلیدی، ۳ اقدام خودکار، تست پیش از اجرا و گزارش تاریخچه',
      en: '5 triggers, 3 actions, 1-click Test Run, and full execution history',
    },
    description: {
      fa: 'کارهای تکراری تیم را خودکار کنید: وقتی سفارشی تأیید شد، فاکتوری پرداخت شد، موجودی کم شد یا سرنخی ثبت شد، اعلان، کار اجرایی یا وب‌هوک به n8n و سرویس‌های دیگر بفرستید.',
      en: 'Automate repetitive handoffs: when an order confirms, an invoice is paid, stock runs low, or a lead arrives, send alerts, create tasks, or fire webhooks to n8n, Zapier, or Slack.',
    },
    subSections: {
      fa: ['۵ رویداد کلیدی', '۳ اقدام خودکار', 'تست پیش از اجرا', 'تاریخچه اجراها'],
      en: ['5 Triggers', '3 Actions', '1-Click Test Run', 'Run History'],
    },
    capabilities: {
      fa: [
        '۵ رویداد: تأیید سفارش، نهایی شدن معامله، پرداخت فاکتور، کاهش موجودی و ثبت سرنخ',
        '۳ اقدام: اعلان داخلی، ساخت کار در پروژه و ارسال وب‌هوک به سرویس‌های بیرونی',
        'تست هر قانون با یک کلیک همراه با تاریخچه کامل اجراهای قبلی',
      ],
      en: [
        '5 triggers: order.confirmed, deal.won, invoice.paid, stock.low, and lead.captured',
        '3 actions: in-app notification, project task, and JSON webhook (n8n, Zapier, Slack)',
        'Test any rule in one click and review its complete run history',
      ],
    },
  },
  {
    id: 'files',
    group: 'platform',
    name: { fa: 'آرشیو مرکزی فایل‌ها و اسناد', en: 'Central File Vault' },
    shortName: { fa: 'آرشیو فایل‌ها', en: 'File Vault' },
    tagline: {
      fa: 'نگهداری منظم قراردادها، رسیدها و تصاویر متصل به هر پرونده',
      en: 'Organized folders and attachments linked to customers, contracts, and orders',
    },
    description: {
      fa: 'قراردادهای امضاشده، عکس محصولات، مدارک مشتریان و رسیدهای بانکی را در یک فضای منظم ذخیره کنید؛ روی دیسک محلی یا فضای ذخیره‌سازی S3.',
      en: 'Keep signed PDFs, product photos, receipts, and client documents in one organized vault—stored on local disk or S3-compatible object storage.',
    },
    subSections: {
      fa: ['پوشه‌بندی و نسخه‌ها', 'پیوست به پرونده‌ها', 'ذخیره‌سازی محلی یا S3'],
      en: ['Folders & Versions', 'Record Attachments', 'Local Disk or S3'],
    },
    capabilities: {
      fa: [
        'پیوست مستقیم فایل‌ها به مشتریان، قراردادها، پروژه‌ها، فاکتورها و محصولات',
        'ذخیره‌سازی روی سیستم خودتان در دسکتاپ و فضای S3 در نسخه کلود',
        'اعمال سطح دسترسی روی دانلود فایل‌ها تا هر نفر فقط اسناد مجاز خودش را ببیند',
      ],
      en: [
        'Attach files directly to CRM profiles, contracts, projects, invoices, and products',
        'Local storage on Desktop/Self-Hosted and S3-compatible storage on Cloud',
        'Every file download respects user permissions and data scope',
      ],
    },
  },
  {
    id: 'ai-mcp',
    group: 'platform',
    name: { fa: 'دستیار هوشمند و اتصال MCP', en: 'AI Copilot & MCP Server' },
    shortName: { fa: 'دستیار هوشمند و MCP', en: 'AI Copilot & MCP' },
    tagline: {
      fa: 'پرسش و اقدام به زبان فارسی با رعایت کامل سطح دسترسی هر کاربر',
      en: 'Ask questions or take action inside your permissions, plus 6 MCP tools',
    },
    editionNote: { fa: 'دستیار هوشمند در کلود · سرور MCP در سازمانی', en: 'AI Copilot in Cloud · MCP Server in Enterprise' },
    description: {
      fa: 'به زبان فارسی ساده از وضعیت فروش، چک‌ها و بدهکاران گزارش بگیرید یا بخواهید پیش‌فاکتور، کار یا سفارش ثبت کند؛ بدون اینکه هرگز از محدوده دسترسی کاربر فراتر برود.',
      en: 'Ask about overdue invoices, cash balances, or stock—or create quotes, deals, orders, and tasks in plain language. Every request respects the user’s access level and is recorded in the Audit Log.',
    },
    subSections: {
      fa: ['۱۰ ابزار گزارش‌گیری', '۸ ابزار ثبت و اقدام', 'رعایت کامل دسترسی‌ها', 'سرور MCP با ۶ ابزار'],
      en: ['10 Read Tools', '8 Action Tools', 'Strict Permissions', '6-Tool MCP Server'],
    },
    capabilities: {
      fa: [
        '۱۰ ابزار گزارش‌گیری زنده برای داشبورد، مشتریان، معاملات، سفارش‌ها، انبار، پروژه‌ها، مالی و قراردادها',
        '۸ ابزار اجرایی برای ثبت مشتری، معامله، یادداشت، کار، پیش‌فاکتور، هزینه و سفارش فروش',
        'اعمال کامل دسترسی ۳ سطحی (فرد، دپارتمان یا کل شرکت) در تمام پاسخ‌ها و اقدامات دستیار هوشمند',
        'سرور MCP با ۶ ابزار عملیاتی برای اتصال امن به Claude Desktop و Cursor',
      ],
      en: [
        '10 read tools across overview, customers, deals, orders, stock, projects, finance, treasury, and contracts',
        '8 action tools to create customers, deals, notes, tasks, quotes, expenses, and sales orders',
        '3-level Data Scope (own, department, or all) applies to every AI query, and every action is logged',
        '6-tool MCP server using scoped API keys for Claude Desktop, Cursor, and custom agents',
      ],
    },
  },
  {
    id: 'settings-platform',
    group: 'platform',
    name: { fa: 'امنیت، چند شرکت و استودیو ترجمه', en: 'Security, Workspaces & Translation Studio' },
    shortName: { fa: 'امنیت و استودیو ترجمه', en: 'Security & Studio' },
    tagline: {
      fa: 'کلیدهای API، تاریخچه تغییرات، ایمیل سفارشی و انتقال کلود و دسکتاپ',
      en: 'Scoped API keys, Audit Log, custom email templates, and workspace transfer',
    },
    description: {
      fa: 'جداسازی کامل اطلاعات هر شرکت و شعبه، ثبت تغییرات حساس در تاریخچه، کلیدهای API، انتقال دوطرفه بین دسکتاپ و کلود و استودیو ترجمه برای تغییر اصطلاحات نرم‌افزار.',
      en: 'Keep each company or branch cleanly separated, track sensitive changes in the Audit Log, manage scoped API keys, move data between Desktop and Cloud, and customize wording in Translation Studio.',
    },
    subSections: {
      fa: ['جداسازی شرکت‌ها و شعب', 'تاریخچه تغییرات', 'کلیدهای API', 'انتقال دسکتاپ و کلود', 'استودیو ترجمه'],
      en: ['Workspace Isolation', 'Audit Log', 'Scoped API Keys', 'Desktop ↔ Cloud Transfer', 'Translation Studio'],
    },
    capabilities: {
      fa: [
        'جداسازی کامل اطلاعات هر شرکت و شعبه با رمزنگاری استاندارد و نشست‌های امن',
        'ثبت خودکار تغییرات حساس مثل تغییر دسترسی، اسناد مالی، چک‌ها، کلیدهای API و اقدامات هوشمند',
        'ساخت و لغو فوری کلیدهای API با مجوز مشخص + تنظیم قالب ایمیل‌های شرکت',
        'استودیو ترجمه برای تغییر دلخواه واژه‌ها و انتقال کامل اطلاعات بین دسکتاپ و کلود',
      ],
      en: [
        'Strict separation between companies and branches with encrypted credentials and signed sessions',
        'Audit Log records role changes, journal entries, check updates, API keys, and AI actions',
        'Create or revoke scoped API keys in one click and customize SMTP email templates',
        'Live Translation Studio for custom terms and built-in Desktop ↔ Cloud workspace transfer',
      ],
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'cloud-free-trial',
    question: {
      fa: 'تفاوت پلن شروع، پرو LAN و کلود چیست؟',
      en: 'What is the difference between Start, Pro (LAN), and Cloud?',
    },
    answer: {
      fa: 'پلن شروع برای ۱ کاربر محلی همیشه رایگان است. پلن پرو LAN مالکیت دائمی محلی است (یک‌بار پرداخت، ۱۰ تا ۲۵ کاربر، شامل ۱ سال آپدیت و پشتیبانی رایگان و تمدید اختیاری ۲۵٪ سالانه) و پس از سال اول هرگز قفل نمی‌شود. کلود اشتراکی (ماهانه/سالانه) از ۱۰ تا ۵۰۰ کاربر را پوشش می‌دهد؛ همگام‌سازی ابری، دستیار هوش مصنوعی (AI) و فروشگاه آنلاین اشتراک/افزونه مجزا هستند و در لایسنس دائمی پرو LAN ادغام نشده‌اند.',
      en: 'Start is free forever for 1 local seat. Pro (LAN) is a one-time perpetual local license (10–25 office seats, 1 year free updates & support, optional 25%/yr renewal) that never locks. Cloud is a monthly/annual subscription (10–500 seats). Cloud sync, AI Copilot, and the online storefront remain separate add-ons/subscriptions and are not bundled into the perpetual Pro (LAN) license.',
    },
  },
  {
    id: 'offline-db',
    question: {
      fa: 'آیا نسخه دسکتاپ واقعاً رایگان است و بدون اینترنت کار می‌کند؟',
      en: 'Is Desktop really free and able to run offline?',
    },
    answer: {
      fa: 'بله. پلن شروع روی ویندوز، مک و لینوکس با دیتابیس داخلی بدون نیاز به اینترنت و بدون محدودیت زمانی برای ۱ کاربر رایگان است. برای کار تیمی روی شبکه دفتر می‌توانید لایسنس دائمی پرو LAN (۱۰ تا ۲۵ کاربر) بخرید. نصب‌های قبلی نسخه ۱.۰.۹ با ۲ یا ۳ کاربر، ظرفیت قبلی خود را حفظ می‌کنند.',
      en: 'Yes. Start runs locally on Windows, macOS, and Linux with no internet and no time limit for 1 user. For office teams, buy a perpetual Pro (LAN) license for 10 to 25 seats. Existing v1.0.9 installs with 2–3 users keep their grandfathered seats.',
    },
  },
  {
    id: 'office-lan',
    question: {
      fa: 'کار تیمی روی شبکه داخلی دفتر چطور کار می‌کند و اگر تمدید نکنم چه می‌شود؟',
      en: 'How does Office LAN sharing work—and what if I do not renew updates?',
    },
    answer: {
      fa: 'روی یکی از سیستم‌های دفتر، لایسنس دائمی پرو LAN را فعال کرده و حالت میزبان را روشن می‌کنید. تا ۲۵ همکار روی شبکه داخلی دفتر بدون نیاز به اینترنت متصل می‌شوند. سال اول آپدیت و پشتیبانی رایگان است؛ پس از آن تمدید سالانه (۲۵٪ مبلغ لایسنس) کاملاً اختیاری است و اگر تمدید نکنید، برنامه و شبکه داخلی روی همان نسخه برای همیشه فعال می‌مانند.',
      en: 'Activate a perpetual Pro (LAN) license on one office PC and turn on Host Mode. Up to 25 teammates connect over local Wi-Fi or Ethernet with live sync and no internet needed. Year 1 includes free updates & support. After year 1, renewal (25% of license price) is 100% optional—if you do not renew, the app and office LAN keep running forever on that version with zero lock-out.',
    },
  },
  {
    id: 'cloud-offline-migration',
    question: {
      fa: 'آیا می‌توانم دیتای دسکتاپ را به کلود ببرم یا برعکس؟',
      en: 'Can I move my data between Desktop and Cloud later?',
    },
    answer: {
      fa: 'بله. از بخش تنظیمات می‌توانید هر زمان کل اطلاعات شرکت—مشتریان، سفارش‌ها، حسابداری، انبار و فایل‌ها—را بین دسکتاپ و کلود جابه‌جا کنید.',
      en: 'Yes. Built-in transfer tools in Settings let you move your entire workspace—customers, orders, accounting, stock, and files—between Desktop and Cloud anytime.',
    },
  },
  {
    id: 'row-level-privacy',
    question: {
      fa: 'آیا دسترسی فروشندگان و مدیران دپارتمان‌ها قابل تفکیک است؟',
      en: 'Can I restrict sales reps and department managers to their own data?',
    },
    answer: {
      fa: 'بله. برای هر نقش یا عضو می‌توانید دسترسی را در ۳ سطح «فقط خودش»، «دپارتمان خودش» یا «کل سازمان» تنظیم کنید. این محدودیت روی لیست‌ها، وظایف، جستجو، خروجی اکسل و دستیار هوشمند اعمال می‌شود.',
      en: 'Yes. Set any role or teammate to own records, their department, or the whole company. It is enforced server-side across lists, tasks, search, exports, and AI Copilot.',
    },
  },
  {
    id: 'tasks-calendar',
    question: {
      fa: 'آیا برندیار برای پیگیری مشتریان تقویم و لیست وظایف دارد؟',
      en: 'Does Brandyar include tasks and a calendar for follow-ups?',
    },
    answer: {
      fa: 'بله. بخش وظایف همه کارهای روزمره، پیگیری مشتریان، معاملات، قراردادها و پروژه‌ها را در نمای لیست، کانبان و تقویم رنگی جمع می‌کند. با تب «سپرده‌شده توسط من» کارهای واگذارشده را دنبال کنید و تغییرات تیم را زنده بدون رفرش ببینید.',
      en: 'Yes. Tasks brings daily to-dos, customer follow-ups, deals, contracts, and project items into List, Kanban, and a color-coded Calendar—with "Delegated by Me" tracking and live multi-user sync.',
    },
  },
  {
    id: 'double-entry-accounting',
    question: {
      fa: 'آیا حسابداری دوبل واقعی دارد یا فقط فاکتور می‌زند؟',
      en: 'Does it include real double-entry accounting or just invoicing?',
    },
    answer: {
      fa: 'حسابداری دوبل کامل در ۱۲ بخش دارد: کدینگ حساب‌ها، دفتر روزنامه و دفتر کل، خزانه‌داری، چک صیادی با ۶ وضعیت، هزینه‌ها، فاکتور خرید، سود و زیان، ترازنامه و جریان نقدی. امکان صدور فاکتور دستی بدون کاتالوگ انبار هم هست.',
      en: 'Full double-entry accounting across 12 tools: Chart of Accounts, General Ledger, bank/cash/POS treasury, 6-state checks, vendor bills, expenses, P&L, Balance Sheet, and Cash Flow—plus direct manual invoicing without a catalog.',
    },
  },
  {
    id: 'tax-compliance',
    question: {
      fa: 'آیا از سامانه مؤدیان، تقویم شمسی و چک صیادی پشتیبانی می‌کند؟',
      en: 'How does it handle multi-currency FX, PEPPOL, UAE TRN, and ZATCA?',
    },
    answer: {
      fa: 'بله. نسخه فارسی به‌طور کامل با تقویم شمسی، تومان و ریال، مالیات ارزش‌افزوده، شناسه ۲۲ کاراکتری سامانه مؤدیان، دفتر چک صیادی و درگاه پرداخت زیبال هماهنگ است.',
      en: 'Brandyar supports exact-cent multi-currency FX with automatic gain/loss, EU PEPPOL UBL XML, Reverse Charge, UAE TRN, KSA ZATCA QR, and built-in Stripe and PayPal payment links.',
    },
  },
  {
    id: 'module-toggling',
    question: {
      fa: 'اگر همه امکانات را نخواهم، محیط برنامه شلوغ نمی‌شود؟',
      en: 'Will it feel cluttered if I only need a few features?',
    },
    answer: {
      fa: 'نه. در شروع یکی از ۵ الگوی آماده را انتخاب می‌کنید و هر وقت خواستید از تنظیمات هر بخش را روشن یا خاموش می‌کنید، بدون اینکه دیتایی پاک شود.',
      en: 'No. Pick one of 5 starter templates during setup and turn individual modules on or off anytime without losing your records.',
    },
  },
  {
    id: 'storefront-no-plugins',
    question: {
      fa: 'آیا فروشگاه آنلاین به وردپرس یا افزونه نیاز دارد؟',
      en: 'Does the online store need WordPress or sync plugins?',
    },
    answer: {
      fa: 'خیر. فروشگاه‌ساز داخلی برندیار با ۵ قالب آماده، وبلاگ، سئو و دامنه اختصاصی مستقیم به انبار و حسابداری وصل است و نیازی به هیچ افزونه‌ای ندارد.',
      en: 'No. The built-in 5-theme store includes a blog, reviews, SEO, and custom domains—synced directly to your inventory and accounting with zero plugins.',
    },
  },
  {
    id: 'hr-commission',
    question: {
      fa: 'محاسبه پورسانت فروش چطور انجام می‌شود؟',
      en: 'How do sales commissions work?',
    },
    answer: {
      fa: 'برای هر نفر می‌توانید حقوق ثابت، ثابت + پورسانت یا پورسانتی کامل تعریف کنید. پورسانت هم می‌تواند درصد ثابت یا پلکانی باشد و پایان ماه خودکار در فیش حقوقی حساب شود.',
      en: 'Set Fixed, Fixed + Commission, or Commission-Only plans with flat or tiered rates. Payouts calculate automatically from confirmed orders into monthly payslips.',
    },
  },
  {
    id: 'ai-security',
    question: {
      fa: 'آیا دستیار هوشمند می‌تواند محدودیت دسترسی کاربران را دور بزند؟',
      en: 'Can the AI Copilot see restricted records?',
    },
    answer: {
      fa: 'هرگز. تمام ۱۸ ابزار دستیار هوشمند دقیقاً با همان مجوزها و دسترسی ۳ سطحی کاربر فعلی اجرا می‌شوند و هر اقدام در تاریخچه ثبت می‌شود.',
      en: 'Never. All 18 AI tools run under the signed-in user’s exact permissions and 3-level data scope, and every action is logged.',
    },
  },
  {
    id: 'api-mcp-selfhosted',
    question: {
      fa: 'آیا امکان استقرار اختصاصی روی سرور خودمان وجود دارد؟',
      en: 'Can we self-host on our own infrastructure?',
    },
    answer: {
      fa: 'بله. در نسخه سازمانی می‌توانید برندیار را به‌صورت اختصاصی روی زیرساخت خودتان یا در هر مدل دلخواه راه‌اندازی کنید و به سایر سامانه‌ها وصل شوید. برای هماهنگی و شرایط با ما تماس بگیرید.',
      en: 'Yes. Enterprise supports self-hosted or custom deployment tailored to your organization, along with custom integrations. Contact us to talk through your setup.',
    },
  },
];

export const PLAN_HIGHLIGHTS: Record<string, LocalizedStringList> = {
  free: {
    fa: [
      '۱ کاربر روی کامپیوتر محلی، بدون شبکه دفتر',
      'دیتابیس داخلی بدون نیاز به اینترنت',
      'CRM، فروش و فاکتور، انبار، مالی و تقویم',
      'بکاپ دستی و ارتقای آسان به پرو LAN یا کلود',
    ],
    en: [
      '1 user on one local computer (no LAN)',
      'Built-in local storage, works offline',
      'CRM, Sales & Invoicing, Inventory, Finance & Tasks',
      'Local backups and easy upgrade to Pro (LAN) or Cloud',
    ],
  },
  pro_lan: {
    fa: [
      '۱۰ کاربر پایه تا ۲۵ کاربر با سینک زنده روی شبکه دفتر',
      'لایسنس دائمی بدون قفل‌شدن پس از سال اول',
      '۱ سال آپدیت و پشتیبانی رایگان + تمدید اختیاری ۲۵٪',
      'پروژه‌ها، منابع انسانی، اتوماسیون و دسترسی ۳ سطحی',
      'سرویس‌های کلود، هوش مصنوعی (AI) و فروشگاه مجزا هستند',
    ],
    en: [
      '10 base seats (up to 25) with live Office LAN sync',
      'Perpetual license—never locks after year 1',
      '1 year free updates & support + optional 25%/yr renewal',
      'Projects, HR, Automation & 3-level data privacy',
      'Cloud sync, AI Copilot & Storefront sold separately',
    ],
  },
  pro: {
    fa: [
      '۱۰ کاربر پایه تا ۵۰۰ کاربر · ۲ دستگاه برای هر کاربر',
      'دسترسی از همه‌جا روی وب و دسکتاپ با سینک زنده',
      'فروشگاه ۵ قالبه، دامنه اختصاصی و پنل مشتری',
      'دستیار هوشمند با ۱۸ ابزار و لینک پرداخت زیبال',
      'انتقال دوطرفه کلود و دسکتاپ + پشتیبانی اولویت‌دار',
    ],
    en: [
      '10 base seats (up to 500) · 2 devices per user',
      'Web & Desktop access from anywhere with live sync',
      '5-theme Storefront, custom domain & Client Portal',
      '18-tool AI Copilot and Stripe & PayPal pay links',
      'Two-way Cloud ↔ Desktop transfer + priority support',
    ],
  },
  enterprise: {
    fa: [
      'ظرفیت منعطف برای چند شرکت و شعبه',
      'استقرار اختصاصی روی زیرساخت شما یا مدل دلخواه',
      'اتصال سفارشی به سامانه‌های داخلی و بیرونی',
      'گزارش کامل تغییرات، فضای اختصاصی و همراهی در راه‌اندازی',
    ],
    en: [
      'Flexible capacity across branches and workspaces',
      'Self-hosted or custom setup tailored to your team',
      'Custom integrations with your existing systems',
      'Extended audit logs, dedicated storage & onboarding',
    ],
  },
};

function mergeEu<T>(target: { en: T; fa: T; de?: T; it?: T; es?: T }, src?: Record<'de' | 'it' | 'es', T>) {
  if (!src) return;
  target.de = src.de;
  target.it = src.it;
  target.es = src.es;
}

(Object.keys(PLATFORM_META) as PlatformKey[]).forEach((k) => {
  const eu = EU_PLATFORM_META[k];
  mergeEu(PLATFORM_META[k].name, eu?.name);
  mergeEu(PLATFORM_META[k].shortName, eu?.shortName);
  mergeEu(PLATFORM_META[k].arch, eu?.arch);
  mergeEu(PLATFORM_META[k].requirement, eu?.requirement);
});

ARCHITECTURE_STATS.forEach((stat, idx) => {
  const eu = EU_ARCHITECTURE_STATS[idx];
  mergeEu(stat.value, eu?.value);
  mergeEu(stat.label, eu?.label);
});

REPLACED_TOOLS.forEach((item) => {
  const eu = EU_REPLACED_TOOLS[item.id];
  mergeEu(item.category, eu?.category);
  mergeEu(item.fragmentedBefore, eu?.fragmentedBefore);
  mergeEu(item.unifiedAfter, eu?.unifiedAfter);
});

ONBOARDING_TEMPLATES.forEach((item) => {
  const eu = EU_ONBOARDING_TEMPLATES[item.id];
  mergeEu(item.name, eu?.name);
  mergeEu(item.audience, eu?.audience);
  mergeEu(item.includedModules, eu?.includedModules);
});

CONNECTED_FLOW_STEPS.forEach((step) => {
  const eu = EU_CONNECTED_FLOW_STEPS[step.id];
  mergeEu(step.title, eu?.title);
  mergeEu(step.shortLabel, eu?.shortLabel);
  mergeEu(step.summary, eu?.summary);
  mergeEu(step.highlights, eu?.highlights);
  mergeEu(step.windowLabel, eu?.windowLabel);
});

DEPLOYMENT_MODES.forEach((mode) => {
  const eu = EU_DEPLOYMENT_MODES[mode.id];
  mergeEu(mode.eyebrow, eu?.eyebrow);
  mergeEu(mode.title, eu?.title);
  mergeEu(mode.subtitle, eu?.subtitle);
  mergeEu(mode.description, eu?.description);
  mergeEu(mode.points, eu?.points);
  mergeEu(mode.ctaLabel, eu?.ctaLabel);
});

DEPLOYMENT_MATRIX.forEach((row) => {
  const eu = EU_DEPLOYMENT_MATRIX[row.id];
  mergeEu(row.attribute, eu?.attribute);
  mergeEu(row.free, eu?.free);
  mergeEu(row.proLan, eu?.proLan);
  mergeEu(row.cloud, eu?.cloud);
  mergeEu(row.enterprise, eu?.enterprise);
});

AUDIENCE_TABS.forEach((tab) => {
  const eu = EU_AUDIENCE_TABS[tab.id];
  mergeEu(tab.label, eu?.label);
  mergeEu(tab.headline, eu?.headline);
  mergeEu(tab.painPoint, eu?.painPoint);
  mergeEu(tab.description, eu?.description);
  mergeEu(tab.capabilities, eu?.capabilities);
  mergeEu(tab.modulesUsed, eu?.modulesUsed);
});

BUSINESS_NEEDS_MENU.forEach((item) => {
  const eu = EU_BUSINESS_NEEDS_MENU[item.id];
  mergeEu(item.label, eu?.label);
  mergeEu(item.shortDesc, eu?.shortDesc);
});

STOREFRONT_THEMES.forEach((theme) => {
  const eu = EU_STOREFRONT_THEMES[theme.id];
  mergeEu(theme.name, eu?.name);
  mergeEu(theme.style, eu?.style);
  mergeEu(theme.bestFor, eu?.bestFor);
});

AI_COPILOT_TOOLS.forEach((tool) => {
  mergeEu(tool.description, EU_AI_COPILOT_TOOLS[tool.name]);
});

MCP_TOOLS.forEach((tool) => {
  mergeEu(tool.purpose, EU_MCP_TOOLS[tool.name]);
});

AUTOMATION_TRIGGERS.forEach((tr) => {
  const eu = EU_AUTOMATION_TRIGGERS[tr.event];
  mergeEu(tr.title, eu?.title);
  mergeEu(tr.description, eu?.description);
});

AUTOMATION_ACTIONS.forEach((ac) => {
  const eu = EU_AUTOMATION_ACTIONS[ac.action];
  mergeEu(ac.title, eu?.title);
  mergeEu(ac.description, eu?.description);
});

MODULES_INVENTORY.forEach((mod) => {
  const eu = EU_MODULES_INVENTORY[mod.id];
  mergeEu(mod.name, eu?.name);
  mergeEu(mod.shortName, eu?.shortName);
  mergeEu(mod.tagline, eu?.tagline);
  mergeEu(mod.description, eu?.description);
  mergeEu(mod.subSections, eu?.subSections);
  mergeEu(mod.capabilities, eu?.capabilities);
  if (mod.editionNote && eu?.editionNote) {
    mergeEu(mod.editionNote, eu.editionNote);
  }
});

FAQ_ITEMS.forEach((faq) => {
  const eu = EU_FAQ_ITEMS[faq.id];
  mergeEu(faq.question, eu?.question);
  mergeEu(faq.answer, eu?.answer);
});

Object.keys(PLAN_HIGHLIGHTS).forEach((key) => {
  mergeEu(PLAN_HIGHLIGHTS[key], EU_PLAN_HIGHLIGHTS[key]);
});
