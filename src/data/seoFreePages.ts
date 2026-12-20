import type { RouteId, SeoLandingRouteId, SupportedLocale } from '../i18n/config';
import type { ScreenshotKey } from '../types/brandyar';

export interface SeoPageStat {
  value: string;
  label: string;
}

export interface SeoPageBeforeAfter {
  title: string;
  before: string;
  after: string;
}

export interface SeoPageFeature {
  title: string;
  description: string;
}

export interface SeoPageFreeRow {
  criterion: string;
  brandyarFree: string;
  typicalCompetitor: string;
}

export interface SeoPageRelatedLink {
  routeId: RouteId;
  title: string;
  description: string;
}

export interface SeoPageFaq {
  question: string;
  answer: string;
}

export interface SeoPageLocaleContent {
  eyebrow: string;
  h1: string;
  lead: string;
  highlights: SeoPageStat[];
  problemsHeading: string;
  problems: SeoPageBeforeAfter[];
  featuresHeading: string;
  featuresSubheading: string;
  features: SeoPageFeature[];
  comparisonColA?: string;
  comparisonColB?: string;
  freeComparisonHeading?: string;
  freeComparisonSubheading?: string;
  freeComparisonRows?: SeoPageFreeRow[];
  relatedHeading: string;
  relatedLinks: SeoPageRelatedLink[];
  faqs: SeoPageFaq[];
  closingHeading: string;
  closingBody: string;
}

export interface SeoLandingPageSpec {
  routeId: SeoLandingRouteId;
  kind: 'free' | 'module' | 'solution' | 'compare' | 'deploy';
  screenshotKey: ScreenshotKey;
  locales: Partial<Record<SupportedLocale, SeoPageLocaleContent>>;
}

export const SEO_FREE_PAGES: Record<
  'free' | 'free-crm' | 'free-accounting' | 'free-inventory',
  SeoLandingPageSpec
> = {
  free: {
    routeId: 'free',
    kind: 'free',
    screenshotKey: 'overview',
    locales: {
      en: {
        eyebrow: 'Free Offline Desktop · Plus 30-Day Cloud Trial',
        h1: 'Free solo CRM, double-entry accounting, and inventory, with no expiration timer.',
        lead: 'Most "free" business tools lock you out after 14 days or cap your invoices at 5 per month. Brandyar Free is genuinely free forever for 1 offline user on Desktop, with unlimited customers, orders, warehouses, and accounting entries—no Office LAN required to get started.',
        highlights: [
          { value: 'Free (1 Seat)', label: 'Forever free offline on Windows, macOS & Linux' },
          { value: 'Unlimited Records', label: 'No monthly invoice, SKU, or customer caps' },
          { value: '30-Day Cloud Trial', label: 'Scale to Pro (Offline, 10–25) or Cloud (10–500) anytime' },
        ],
        freeComparisonHeading: 'Actually free, not a 7-day marketing trap.',
        freeComparisonSubheading:
          'Here is the exact, honest difference between Brandyar’s Forever-Free Desktop edition and typical "free" software trials.',
        freeComparisonRows: [
          {
            criterion: 'Time Limit',
            brandyarFree: 'None: free forever on your Windows, macOS, or Linux computer',
            typicalCompetitor: '7 to 14 days, then your workspace freezes until you pay',
          },
          {
            criterion: 'Invoice & Customer Limits',
            brandyarFree: 'Unlimited customers, quotes, orders, invoices, and ledger entries',
            typicalCompetitor: 'Capped at 5 to 20 invoices or 100 contacts per month',
          },
          {
            criterion: 'Scaling to a Team',
            brandyarFree: 'Upgrade cleanly to Pro (Offline, 10–25 seats monthly/annual) or Cloud (10–500 seats)',
            typicalCompetitor: 'Forced per-app bundles or steep annual jumps with migration lock-in',
          },
          {
            criterion: 'Data Ownership & Offline Access',
            brandyarFree: '100% offline on your own device with full local backups',
            typicalCompetitor: 'Cloud-only; lose access whenever internet or billing stops',
          },
          {
            criterion: 'Path to Cloud Growth',
            brandyarFree: 'Move to Cloud anytime with 30 days free and zero data loss',
            typicalCompetitor: 'Painful CSV export or locked proprietary formats',
          },
        ],
        problemsHeading: 'Why small teams start free with Brandyar instead of spreadsheets.',
        problems: [
          {
            title: 'No more broken Excel formulas',
            before: 'Tracking customers in one sheet, stock in another, and unpaid invoices in a third.',
            after: 'Confirm one order and stock, customer balance, and accounting journals update together automatically.',
          },
          {
            title: 'Zero surprise subscription bills',
            before: 'Signing up for a "free" app only to hit a paywall right after importing your catalog.',
            after: 'Run solo offline on Desktop for $0 indefinitely, and scale to Pro (Offline, 10–25 seats monthly/annual) or Cloud only when your team grows.',
          },
          {
            title: 'Works even when Wi-Fi drops',
            before: 'Cloud tabs spinning while a customer is waiting for a printed invoice at the counter.',
            after: 'Instant local speed on Windows, macOS, or Linux with embedded PGlite storage and JSON backup/restore.',
          },
        ],
        featuresHeading: 'Everything included in the Forever-Free edition.',
        featuresSubheading:
          'You get the same unified core used by growing companies, only cloud-hosted features (Online Storefront, AI Copilot, remote access) require Cloud.',
        features: [
          {
            title: 'Complete Customer 360° CRM',
            description: 'Manage leads, companies, deals pipeline, call notes, follow-up tasks, and full customer purchase history.',
          },
          {
            title: 'True Double-Entry Accounting',
            description: 'Chart of accounts, automatic invoice & payment journals, bank/cash/POS treasury, checks, P&L, and Balance Sheet.',
          },
          {
            title: 'Multi-Warehouse Inventory',
            description: 'Track physical SKUs and services, multiple warehouses, stock Kardex ledger, inter-warehouse transfers, and low-stock alerts.',
          },
          {
            title: 'Sales, Quotes & Print-Ready PDFs',
            description: 'Create clean quotes, convert to orders in one click, issue invoices, and track partial or full settlements.',
          },
          {
            title: 'Projects, Contracts & HR Payroll',
            description: 'Deliver client projects with Kanban boards and time tracking, manage milestone contracts, and calculate tiered sales commissions.',
          },
          {
            title: 'Ready for Office LAN (Pro (Offline))',
            description: 'When you hire a team, activate a signed Ed25519 Pro (Offline) monthly or annual license for 10–25 seats on your local Wi-Fi—14-day grace period, zero data lockout.',
          },
        ],
        relatedHeading: 'Explore specialized free editions & full platform.',
        relatedLinks: [
          {
            routeId: 'free-crm',
            title: 'Free Offline CRM Software',
            description: 'Pipeline, customer profiles, and quotes offline for 1 user at $0 forever.',
          },
          {
            routeId: 'free-accounting',
            title: 'Free Double-Entry Accounting',
            description: 'Unlimited invoices, treasury, checks, and live financial statements offline.',
          },
          {
            routeId: 'free-inventory',
            title: 'Free Inventory & Warehouse App',
            description: 'Multi-warehouse stock Kardex, transfers, and purchase orders with zero caps.',
          },
          {
            routeId: 'pricing',
            title: 'Compare Free vs Cloud (30-Day Trial)',
            description: 'See when it makes sense to add remote Cloud access, Storefront, and AI Copilot.',
          },
        ],
        faqs: [
          {
            question: 'Is Brandyar Desktop really free forever, or does it expire?',
            answer: 'It is genuinely free forever for 1 offline user on Desktop (Free, 1 device). There is no expiration countdown, no watermark on your invoices, and no limit on how many customers or transactions you record. Existing v1.0.9 and earlier 2–3 seat setups retain their access.',
          },
          {
            question: 'Why is Free free? How does Brandyar make money?',
            answer: 'When your team grows, you can stay offline on Office LAN with Pro (Offline, 10–25 seats, monthly or annual Ed25519 license) or move to Cloud (10–500 seats) for remote access, Storefront, Customer Portal, AI Copilot, and API/MCP.',
          },
          {
            question: 'What if I want to try the Cloud version without installing anything?',
            answer: 'Cloud includes a full 30-day free trial with zero credit card required. You can test the web workspace, Storefront, and AI Copilot immediately in your browser.',
          },
          {
            question: 'Can I move my free offline data to Cloud later?',
            answer: 'Yes. Brandyar supports clean two-way workspace transfers between Offline Desktop and Cloud without losing a single invoice, contact, or stock record.',
          },
        ],
        closingHeading: 'Download free today, or try Cloud free for 30 days.',
        closingBody: 'No credit card, no sales call required, and zero lock-in. Keep full control of your business records from minute one.',
      },
      fa: {
        eyebrow: 'رایگان همیشگی تک‌کاربره آفلاین رایگان · همراه با ۳۰ روز تست ابری',
        h1: 'نرم‌افزار رایگان CRM، حسابداری دوبل و انبارداری؛ واقعاً بدون محدودیت زمانی.',
        lead: 'خیلی از نرم‌افزارها با اسم «رایگان» فقط ۷ یا ۱۴ روز اجازه کار می‌دهند یا تعداد فاکتورها را محدود می‌کنند. نسخه رایگان برندیار برای ۱ کاربر آفلاین روی دسکتاپ برای همیشه رایگان است، با ثبت نامحدود مشتری، فاکتور، کالا و سند حسابداری (بدون شبکه داخلی LAN).',
        highlights: [
          { value: 'Free (۱ کاربر)', label: 'رایگان همیشگی و آفلاین روی ویندوز، مک و لینوکس' },
          { value: 'بدون سقف فاکتور', label: 'ثبت نامحدود مشتری، کالا، چک و سند حسابداری' },
          { value: '۳۰ روز تست ابری', label: 'امتحان کامل نسخه ابری بدون نیاز به کارت بانکی' },
        ],
        freeComparisonHeading: 'واقعاً رایگان است؛ نه یک دمو با محدودیت پنهان.',
        freeComparisonSubheading:
          'مقایسه شفاف نسخه رایگان همیشگی برندیار با محدودیت‌های رایج نرم‌افزارهای به‌ظاهر رایگان:',
        freeComparisonRows: [
          {
            criterion: 'مدت زمان استفاده',
            brandyarFree: 'نامحدود و همیشگی روی ویندوز، مک و لینوکس',
            typicalCompetitor: '۷ تا ۱۴ روز و بعد قفل شدن دسترسی به اطلاعات',
          },
          {
            criterion: 'سقف تعداد فاکتور و مشتری',
            brandyarFree: 'کاملاً نامحدود در CRM، فروش، انبار و حسابداری',
            typicalCompetitor: 'محدود به ۲۰ فاکتور در ماه یا ۱۰۰ مشتری',
          },
          {
            criterion: 'مسیر ارتقا برای تیم‌ها',
            brandyarFree: 'Pro (Offline, ۱۰ تا ۲۵ کاربر سالانه) یا کلود (۱۰ تا ۵۰۰ کاربر)',
            typicalCompetitor: 'فقط تک‌کاربره؛ برای نفر دوم باید اشتراک‌های پیچیده بخرید',
          },
          {
            criterion: 'وابستگی به اینترنت و مالکیت داده',
            brandyarFree: 'صددرصد آفلاین روی سیستم خودتان با بکاپ کامل محلی',
            typicalCompetitor: 'قطع شدن کار با اختلال اینترنت یا پایان اشتراک',
          },
          {
            criterion: 'مسیر رشد به نسخه ابری',
            brandyarFree: 'انتقال یکپارچه به نسخه ابری با ۳۰ روز تست رایگان و بدون حذف سابقه',
            typicalCompetitor: 'خروجی ناقص اکسل و دردسر انتقال اطلاعات',
          },
        ],
        problemsHeading: 'چرا کسب‌وکارهای کوچک به‌جای اکسل با نسخه رایگان برندیار شروع می‌کنند؟',
        problems: [
          {
            title: 'پایان خطاهای اکسل و فایل‌های پراکنده',
            before: 'شماره مشتری‌ها در یک فایل، موجودی انبار در فایل دوم و تاریخ چک‌ها در دفتر کاغذی.',
            after: 'با ثبت یک سفارش، موجودی انبار، مانده حساب مشتری و سند حسابداری هم‌زمان و بدون خطا به‌روز می‌شود.',
          },
          {
            title: 'بدون ترس از قفل شدن نرم‌افزار وسط کار',
            before: 'وقت گذاشتن برای وارد کردن کل کالاها در یک ابزار «رایگان» و مواجه شدن ناگهانی با صفحه پرداخت.',
            after: 'با خیال راحت به‌صورت تک‌کاربره آفلاین بدون هزینه کار کنید و با رشد تیم به Pro (Offline, ۱۰ تا ۲۵ کاربر سالانه) یا نسخه ابری ارتقا دهید.',
          },
          {
            title: 'سرعت بالا حتی بدون اینترنت',
            before: 'کند شدن سیستم یا قطع شدن پنل آنلاین دقیقاً وقتی مشتری منتظر چاپ فاکتور است.',
            after: 'اجرای فوری و صددرصد آفلاین روی کامپیوتر خودتان با دیتابیس داخلی و پشتیبان‌گیری JSON.',
          },
        ],
        featuresHeading: 'چه امکاناتی در نسخه رایگان همیشگی باز است؟',
        featuresSubheading:
          'تمام بخش‌های اصلی مدیریت کسب‌وکار در نسخه دسکتاپ رایگان در دسترس است؛ فقط ابزارهای متکی به سرور ابری (فروشگاه آنلاین، دستیار هوشمند و دسترسی از خارج دفتر) مخصوص نسخه ابری است.',
        features: [
          {
            title: 'نرم‌افزار کامل CRM فارسی',
            description: 'ثبت سرنخ‌ها، پرونده کامل مشتری، برد پیگیری فروش، یادداشت تماس‌ها و یادآوری پیگیری‌ها.',
          },
          {
            title: 'حسابداری دوبل، چک صیادی و مؤدیان',
            description: 'کدینگ حسابداری، صدور خودکار سند فاکتور و دریافت، مدیریت ۶ مرحله‌ای چک صیادی، تقویم شمسی و شناسه سامانه مؤدیان.',
          },
          {
            title: 'انبارداری چندانباره و کاردکس کالا',
            description: 'تعریف انبارهای مختلف، کاردکس دقیق ورود و خروج کالا، حواله بین انبارها و هشدار کمبود موجودی.',
          },
          {
            title: 'پیش‌فاکتور، سفارش و فاکتور رسمی چاپی',
            description: 'صدور سریع پیش‌فاکتور، تبدیل با یک کلیک به سفارش و فاکتور، و پیگیری دقیق بدهکاران و بستانکاران.',
          },
          {
            title: 'پروژه، قرارداد و محاسبه پورسانت فروش',
            description: 'مدیریت پروژه‌های خدماتی، قراردادهای مرحله‌ای و محاسبه خودکار حقوق و پورسانت پلکانی تیم فروش.',
          },
          {
            title: 'آماده ارتقا به شبکه دفتر (Pro (Offline))',
            description: 'با رشد تیم، با لایسنس سالانه آفلاین Ed25519 (۱۰ تا ۲۵ کاربر) و دوره تنفس ۱۴ روزه، بدون قفل شدن دیتا روی شبکه دفتر کار کنید.',
          },
        ],
        relatedHeading: 'نسخه‌های رایگان تخصصی و مقایسه پلن‌ها',
        relatedLinks: [
          {
            routeId: 'free-crm',
            title: 'نرم‌افزار CRM رایگان فارسی',
            description: 'مدیریت مشتریان، قیف فروش و پیش‌فاکتور تک‌کاربره آفلاین رایگان.',
          },
          {
            routeId: 'free-accounting',
            title: 'نرم‌افزار حسابداری رایگان آفلاین',
            description: 'حسابداری دوبل، فاکتور نامحدود، خزانه‌داری و دفتر چک صیادی بدون هزینه.',
          },
          {
            routeId: 'free-inventory',
            title: 'نرم‌افزار انبارداری رایگان',
            description: 'انبارداری چندانباره، کاردکس کالا و هشدار نقطه سفارش بدون سقف ثبت.',
          },
          {
            routeId: 'pricing',
            title: 'مقایسه نسخه رایگان با نسخه ابری (۳۰ روز تست)',
            description: 'ببینید چه زمانی ارتقا به نسخه ابری و فروشگاه‌ساز آنلاین برای شما به‌صرفه است.',
          },
        ],
        faqs: [
          {
            question: 'آیا نسخه دسکتاپ برندیار واقعاً برای همیشه رایگان است یا بعد از مدتی قفل می‌شود؟',
            answer: 'کاملاً برای همیشه رایگان است. برای ۱ کاربر آفلاین روی کامپیوتر شخصی (۱ دستگاه فعال) بدون محدودیت زمانی، بدون سقف تعداد فاکتور و بدون واترمارک می‌توانید استفاده کنید. نصب‌های قبلی نسخه ۱.۰.۹ و قبل‌تر با ۲ یا ۳ کاربر دسترسی خود را حفظ می‌کنند.',
          },
          {
            question: 'پس مدل درآمدی برندیار چطور است؟',
            answer: 'با رشد تیم، می‌توانید با لایسنس پرو آفلاین (ماهانه یا سالانه) (۱۰ تا ۲۵ کاربر روی شبکه دفتر) آفلاین بمانید یا برای دسترسی از راه دور، فروشگاه اینترنتی، پورتال مشتری، دستیار هوشمند و API/MCP به کلود یا سازمانی ارتقا دهید.',
          },
          {
            question: 'اگر بخواهم نسخه ابری را بدون نصب امتحان کنم چطور؟',
            answer: 'نسخه ابری برندیار ۳۰ روز تست کاملاً رایگان بدون نیاز به وارد کردن کارت بانکی دارد و ظرف یک دقیقه در مرورگر آماده کار است.',
          },
          {
            question: 'اطلاعات نسخه رایگان دسکتاپ بعداً به نسخه ابری منتقل می‌شود؟',
            answer: 'بله؛ امکان انتقال دوطرفه و کامل اطلاعات بین نسخه آفلاین و نسخه ابری وجود دارد و هیچ فاکتور، مشتری یا سندی از بین نمی‌رود.',
          },
        ],
        closingHeading: 'همین امروز رایگان دانلود کنید یا ۳۰ روز نسخه ابری را رایگان بسنجید.',
        closingBody: 'بدون کارت بانکی، بدون تماس تبلیغاتی اجباری و با مالکیت صددرصدی روی اطلاعات کسب‌وکارتان.',
      },
    },
  },

  'free-crm': {
    routeId: 'free-crm',
    kind: 'free',
    screenshotKey: 'pipeline',
    locales: {
      en: {
        eyebrow: 'Free Offline CRM · 1 Seat Forever',
        h1: 'Free CRM software that runs offline and never expires.',
        lead: 'Stop losing leads in chat threads and spreadsheets. Brandyar Free gives you a visual Kanban pipeline, Customer 360° profiles, follow-up reminders, and PDF quotes offline for 1 user at $0/month forever—no contact caps. Scale to Pro (Offline, 10–25 seats) or Cloud for teams.',
        highlights: [
          { value: 'Unlimited Leads', label: 'No contact, company, or deal limits' },
          { value: '1 Seat Offline Free', label: 'Forever free on Desktop; scale to Pro (Offline, 10–25)' },
          { value: '3-Level Scope', label: 'Own, HR Department, or All enforced in team editions' },
        ],
        freeComparisonHeading: 'How Brandyar Free CRM compares to typical "free" CRMs.',
        freeComparisonSubheading:
          'Built for real sales execution, not a stripped-down lead list that charges extra for quotes or teammates.',
        freeComparisonRows: [
          {
            criterion: 'Contact & Deal Limit',
            brandyarFree: 'Unlimited contacts, companies, deals, and activities',
            typicalCompetitor: 'Hard limit at 500 to 1,000 records or locked reporting',
          },
          {
            criterion: 'Quotes & Order Conversion',
            brandyarFree: 'Built-in quote builder that converts straight to invoice & stock',
            typicalCompetitor: 'Requires paid "Sales Hub" or third-party billing add-on',
          },
          {
            criterion: '3-Level Row-Level Data Scope (Own / Dept / All)',
            brandyarFree: 'Included free: scope users to Own Records, Own HR Department, or All Organization',
            typicalCompetitor: 'Locked behind expensive Enterprise tiers ($90+/user)',
          },
          {
            criterion: 'Offline & Local Control',
            brandyarFree: 'Runs locally on Windows, macOS, and Linux with live multi-user LAN sync',
            typicalCompetitor: 'Browser-only; requires constant internet and cloud storage',
          },
        ],
        problemsHeading: 'What changes the day your team leaves spreadsheet CRM behind.',
        problems: [
          {
            title: 'Zero forgotten follow-ups',
            before: 'Hot prospects slip through the cracks because callbacks live in sticky notes or WhatsApp.',
            after: 'Every follow-up lands in your Central Tasks & color-coded Calendar with one-step "Complete & Schedule Next Follow-up".',
          },
          {
            title: 'Protect your client list from leaks',
            before: 'Sharing one Excel sheet means every junior sales rep can export your entire customer database.',
            after: 'Assign 3-level Row-Level Data Scope (Own, Own HR Department, or All) so reps see their own pipeline, leads oversee their department, and founders see everything.',
          },
          {
            title: 'Win a deal and invoice in one click',
            before: 'Re-typing customer details and line items into a separate invoicing app after closing.',
            after: 'Turn any won deal directly into a confirmed order, stock reservation, and accounting invoice inside Brandyar.',
          },
        ],
        featuresHeading: 'Full CRM power included free offline for 1 solo user.',
        featuresSubheading: 'Start with CRM alone using our clean Sales template, turn on Accounting or Inventory whenever you are ready.',
        features: [
          {
            title: 'Visual Kanban Sales Pipeline',
            description: 'Drag deals across customizable stages with weighted revenue forecasting and win-rate tracking.',
          },
          {
            title: 'Complete Customer 360° Timeline',
            description: 'See every call note, quote, order, unpaid invoice, and project in one unified customer profile.',
          },
          {
            title: '3-Level Row-Level Data Scope',
            description: 'Scope every user to Own Records, Own HR Department, or All Organization across lists, tasks, search, and exports.',
          },
          {
            title: 'One-Click Quote to Order',
            description: 'Send clean PDF quotes and convert approved quotes to orders without duplicate data entry.',
          },
          {
            title: 'Tiered Sales Commission Tracking',
            description: 'Link closed orders automatically to flat or tiered sales commission calculations.',
          },
          {
            title: 'Scale to Pro (Offline) or 30-Day Cloud Trial',
            description: 'Stay free solo offline, activate Pro (Offline, 10–25 seats monthly/annual) on Wi-Fi, or test Cloud free for 30 days.',
          },
        ],
        relatedHeading: 'Need more seats, remote access, or connected finance?',
        relatedLinks: [
          {
            routeId: 'module-crm',
            title: 'Full Brandyar CRM Platform (Up to 500 Seats)',
            description: 'Public web lead forms, AI Copilot insights, mobile web access, and workflow automation.',
          },
          {
            routeId: 'free',
            title: 'All Free Forever Tools in Brandyar',
            description: 'See everything included in the Forever-Free Desktop & LAN edition.',
          },
          {
            routeId: 'free-accounting',
            title: 'Free Double-Entry Accounting',
            description: 'Connect your won CRM deals directly to invoices, checks, and P&L.',
          },
          {
            routeId: 'download',
            title: 'Download Free Desktop Installer',
            description: 'Signed installers for Windows, macOS (Apple Silicon & Intel), and Linux.',
          },
        ],
        faqs: [
          {
            question: 'How many contacts and deals can I store in Brandyar Free CRM?',
            answer: 'There is no artificial cap on contacts, companies, deals, or call logs. Everything is stored locally on your machine.',
          },
          {
            question: 'Can multiple salespeople share Brandyar CRM in our office?',
            answer: 'Yes. Free covers 1 offline user forever. For 10–25 office seats over local Wi-Fi, activate a signed Ed25519 Pro (Offline) monthly or annual license (with 14-day grace period). Existing v1.0.9 and earlier 2–3 seat setups keep their LAN access.',
          },
          {
            question: 'Does Brandyar CRM include 3-level Row-Level Data Scope?',
            answer: 'Yes. You can scope every user to Own Records, Own HR Department (linked to HR departments), or All Organization on the server.',
          },
          {
            question: 'When should we upgrade from Free to Pro (Offline) or Cloud?',
            answer: 'Upgrade to Pro (Offline) when 10–25 teammates work in the same office offline, or Cloud (30-day free trial) for remote access, public web lead forms, Storefront, and AI Copilot.',
          },
        ],
        closingHeading: 'Organize every lead and customer today, for $0.',
        closingBody: 'Download Free offline for $0, equip 10–25 reps on Pro (Offline), or launch a 30-day free Cloud trial.',
      },
      fa: {
        eyebrow: 'نرم‌افزار CRM رایگان فارسی · تک‌کاربره آفلاین رایگان',
        h1: 'نرم‌افزار CRM رایگان فارسی؛ بدون سقف مشتری و بدون محدودیت زمانی.',
        lead: 'دیگر پیگیری مشتریان را در واتساپ و فایل‌های اکسل گم نکنید. نسخه رایگان برندیار برد کانبان فروش، پرونده کامل مشتری، کارتابل پیگیری و صدور پیش‌فاکتور را برای ۱ کاربر آفلاین رایگان در اختیار شما می‌گذارد و برای تیم‌ها روی Pro (Offline) یا نسخه ابری مقیاس‌پذیر می‌شود.',
        highlights: [
          { value: 'ثبت نامحدود مشتری', label: 'بدون محدودیت در تعداد سرنخ، شرکت و فرصت فروش' },
          { value: '۱ کاربر آفلاین رایگان', label: 'رایگان همیشگی؛ ارتقا به Pro (Offline) برای ۱۰ تا ۲۵ کاربر' },
          { value: 'دسترسی ۳ سطحی', label: 'فقط خودش، دپارتمان خودش یا کل سازمان در نسخه‌های تیمی' },
        ],
        freeComparisonHeading: 'تفاوت CRM رایگان برندیار با CRMهای به‌ظاهر رایگان',
        freeComparisonSubheading:
          'برندیار یک لیست شماره تماس ساده نیست؛ یک CRM واقعی متصل به پیش‌فاکتور، فروش و پورسانت است.',
        freeComparisonRows: [
          {
            criterion: 'سقف تعداد مشتری و سرنخ',
            brandyarFree: 'نامحدود برای همیشه روی سیستم خودتان',
            typicalCompetitor: 'محدود به ۲۰۰ تا ۵۰۰ مشتری یا ۱۴ روز تست',
          },
          {
            criterion: 'صدور پیش‌فاکتور و تبدیل به سفارش',
            brandyarFree: 'داخلی و رایگان با خروجی چاپی رسمی',
            typicalCompetitor: 'نیازمند خرید پکیج فروش یا بسته جداگانه',
          },
          {
            criterion: 'محدوده مشاهده داده ۳ سطحی (فرد، دپارتمان، سازمان)',
            brandyarFree: 'رایگان در همین نسخه؛ کنترل کامل روی سرور برای کارشناسان و مدیران دپارتمان',
            typicalCompetitor: 'مخصوص پلن‌های گران سازمانی',
          },
          {
            criterion: 'سرعت و دسترسی بدون اینترنت',
            brandyarFree: 'اجرای صددرصد آفلاین و همگام‌سازی زنده شبکه دفتر',
            typicalCompetitor: 'توقف فروش در زمان کندی یا قطعی اینترنت',
          },
        ],
        problemsHeading: 'از روزی که اکسل را کنار می‌گذارید چه چیزی عوض می‌شود؟',
        problems: [
          {
            title: 'هیچ پیگیری فروشی فراموش نمی‌شود',
            before: 'سرنخ‌های ارزشمند میان چت‌ها و یادداشت‌های کاغذی گم می‌شوند و مشتری سراغ رقیب می‌رود.',
            after: 'کارتابل مرکزی وظایف و تقویم رنگی شمسی با زنجیره «تکمیل و پیگیری بعدی» تمام تماس‌ها را زنده نگه می‌دارد.',
          },
          {
            title: 'امنیت بانک مشتریان کسب‌وکار شما',
            before: 'در اکسل مشترک، هر کارشناس فروش به کل شماره تماس‌ها و قیمت‌های مشتریان بقیه دسترسی دارد.',
            after: 'با محدوده مشاهده داده ۳ سطحی (فقط خودش، دپارتمان خودش یا کل سازمان)، هر کاربر فقط رکوردهای مجاز خودش را می‌بیند.',
          },
          {
            title: 'تبدیل معامله به پیش‌فاکتور و فاکتور بدون دوباره‌کاری',
            before: 'بعد از توافق با مشتری، باید دوباره مشخصات و اقلام را در نرم‌افزار حسابداری تایپ کنید.',
            after: 'با یک کلیک فرصت فروش را به پیش‌فاکتور، سفارش، کسر از انبار و فاکتور تبدیل کنید.',
          },
        ],
        featuresHeading: 'امکانات CRM رایگان برندیار (تک‌کاربره آفلاین همیشگی)',
        featuresSubheading: 'اگر فعلاً فقط CRM می‌خواهید، با الگوی «تیم فروش» شروع کنید تا محیط کار ساده و خلوت بماند.',
        features: [
          {
            title: 'برد کانبان قیف فروش (Pipeline)',
            description: 'جابه‌جایی معاملات در مراحل فروش با پیش‌بینی درآمد ماهانه و نرخ تبدیل هر کارشناس.',
          },
          {
            title: 'پرونده کامل ۳۶۰ درجه مشتری',
            description: 'تمام تماس‌ها، یادداشت‌ها، پیش‌فاکتورها، سفارش‌ها و مانده حساب مشتری در یک نگاه.',
          },
          {
            title: 'محدوده مشاهده داده در ۳ سطح',
            description: 'تعیین دسترسی هر کاربر روی سطح «فقط خودش»، «دپارتمان خودش» یا «کل سازمان» در کل سیستم و خروجی‌ها.',
          },
          {
            title: 'پیش‌فاکتور چاپی با تقویم شمسی',
            description: 'صدور سریع پیش‌فاکتور فارسی با تخفیف و ارزش‌افزوده و تبدیل مستقیم به سفارش.',
          },
          {
            title: 'اتصال خودکار به پورسانت فروش',
            description: 'محاسبه دقیق فروش هر کارشناس برای تسویه پورسانت ثابت یا پلکانی در پایان ماه.',
          },
          {
            title: 'مسیر رشد به Pro (Offline) یا ۳۰ روز تست ابری',
            description: 'تک‌کاربره رایگان کار کنید؛ برای تیم ۱۰ تا ۲۵ نفره داخل دفتر Pro (Offline) و برای دسترسی آنلاین ۳۰ روز تست ابری را انتخاب کنید.',
          },
        ],
        relatedHeading: 'تیم بزرگ‌تری دارید یا به امکانات ابری نیاز دارید؟',
        relatedLinks: [
          {
            routeId: 'module-crm',
            title: 'صفحه کامل نرم‌افزار CRM برندیار (تا ۵۰۰ کاربر)',
            description: 'فرم جذب سرنخ روی سایت، دستیار هوشمند، اتوماسیون پیگیری و دسترسی موبایل و وب.',
          },
          {
            routeId: 'free',
            title: 'مشاهده کل امکانات نسخه رایگان برندیار',
            description: 'آشنایی با همه بخش‌های رایگان نسخه دسکتاپ آفلاین و شبکه دفتر.',
          },
          {
            routeId: 'free-accounting',
            title: 'نرم‌افزار حسابداری رایگان آفلاین',
            description: 'اتصال مستقیم فروش‌های CRM به حسابداری دوبل و دفتر چک صیادی.',
          },
          {
            routeId: 'download',
            title: 'دانلود مستقیم نسخه دسکتاپ رایگان',
            description: 'نصاب رسمی برای ویندوز، مک و لینوکس بدون نیاز به تنظیمات پیچیده.',
          },
        ],
        faqs: [
          {
            question: 'در CRM رایگان برندیار حداکثر چند مشتری می‌توان ثبت کرد؟',
            answer: 'هیچ سقفی برای تعداد مشتریان، شرکت‌ها، فرصت‌های فروش یا یادداشت‌های تماس وجود ندارد.',
          },
          {
            question: 'چند کارشناس فروش می‌توانند هم‌زمان روی یک CRM در دفتر کار کنند؟',
            answer: 'نسخه رایگان رایگان تک‌کاربره آفلاین است. برای همکاری ۱۰ تا ۲۵ کارشناس روی شبکه داخلی دفتر از لایسنس پرو آفلاین (ماهانه یا سالانه) (Ed25519) استفاده کنید. نصب‌های قبلی نسخه ۱.۰.۹ و قبل‌تر با ۲ یا ۳ کاربر دسترسی خود را حفظ می‌کنند.',
          },
          {
            question: 'آیا محدوده مشاهده داده در ۳ سطح در برندیار فعال است؟',
            answer: 'بله؛ کنترل دسترسی در سطوح «فقط خودش»، «دپارتمان خودش» و «کل سازمان» به شکل سمت سرور و دقیق کار می‌کند.',
          },
          {
            question: 'چه زمانی بهتر است سراغ Pro (Offline) یا نسخه ابری برویم؟',
            answer: 'وقتی تیم ۱۰ تا ۲۵ نفره در دفتر دارید پرو آفلاین (ماهانه یا سالانه) و وقتی دسترسی موبایل، فرم جذب سرنخ آنلاین، فروشگاه یا دستیار هوشمند می‌خواهید نسخه ابری (۳۰ روز تست رایگان) بهترین انتخاب است.',
          },
        ],
        closingHeading: 'از امروز هیچ سرنخ فروشی را از دست ندهید؛ رایگان شروع کنید.',
        closingBody: 'نسخه دسکتاپ را رایگان دانلود کنید یا ظرف یک دقیقه تست ۳۰ روزه رایگان ابری را بسازید.',
      },
    },
  },

  'free-accounting': {
    routeId: 'free-accounting',
    kind: 'free',
    screenshotKey: 'finance',
    locales: {
      en: {
        eyebrow: 'Free Double-Entry Accounting · Offline Desktop',
        h1: 'Free double-entry accounting software without monthly invoice caps.',
        lead: 'Most free invoicing tools only print PDFs and leave you guessing your real profit. Brandyar Free gives you true double-entry accounting—12 finance tools including General Ledger, Bank/Cash/POS Treasury, Checks, P&L, and Balance Sheet—free forever offline for 1 user.',
        highlights: [
          { value: '12 Finance Tools', label: 'Invoices, Treasury, Checks, Ledger, P&L & Balance Sheet' },
          { value: 'Debit === Credit', label: 'Strict double-entry balance enforced automatically' },
          { value: '$0 Solo Forever', label: 'Offline Desktop (1 seat); scale to Pro (Offline) or Cloud' },
        ],
        freeComparisonHeading: 'True accounting vs basic "free invoice generators".',
        freeComparisonSubheading: 'See why businesses upgrade from invoice-only apps to Brandyar Free Accounting.',
        freeComparisonRows: [
          {
            criterion: 'Double-Entry General Ledger',
            brandyarFree: 'Full Chart of Accounts, automated journals, Trial Balance & Balance Sheet',
            typicalCompetitor: 'Income/expense list only, no Balance Sheet or real ledger',
          },
          {
            criterion: 'Monthly Invoice Cap',
            brandyarFree: 'Unlimited invoices, credit notes, quotes, and payment receipts',
            typicalCompetitor: 'Limited to 3 to 5 invoices per month on free tier',
          },
          {
            criterion: 'Bank, Cash & Check Tracking',
            brandyarFree: 'Multi-account treasury plus 6-state received & issued check ledger',
            typicalCompetitor: 'Paid add-on or completely unavailable',
          },
          {
            criterion: 'Inventory COGS Integration',
            brandyarFree: 'Stock deductions and purchase bills connect directly to your books',
            typicalCompetitor: 'Requires manual accountant re-entry every month',
          },
        ],
        problemsHeading: 'Real financial clarity from day one, without paying per invoice.',
        problems: [
          {
            title: 'Know your real net profit, not just cash in bank',
            before: 'Checking your bank balance and forgetting unpaid supplier bills or upcoming checks.',
            after: 'Live Profit & Loss, Balance Sheet, Accounts Receivable, and Accounts Payable update on every posting.',
          },
          {
            title: 'No manual bookkeeping backlog',
            before: 'Spending weekends copying invoices and bank payments into separate accounting software.',
            after: 'Issuing an invoice or recording a receipt posts balanced Debit === Credit journal entries automatically.',
          },
          {
            title: 'Keep sensitive financial books on your own computer',
            before: 'Worrying about subscription lockouts cutting off access to last year’s tax records.',
            after: 'Your entire accounting ledger lives offline on your machine with full local backup and CSV/PDF exports.',
          },
        ],
        featuresHeading: 'All 12 finance tools ready in the Free Desktop edition.',
        featuresSubheading: 'From daily sales invoices and petty cash to year-end closing statements.',
        features: [
          {
            title: 'Automatic Double-Entry Journals',
            description: 'Every invoice, payment, refund, and expense posts clean balanced entries to your General Ledger.',
          },
          {
            title: 'Bank, Cash & POS Treasury',
            description: 'Track multiple bank accounts, cash registers, and card terminals with instant running balances.',
          },
          {
            title: '6-State Check Register',
            description: 'Track received and issued checks through Registered, Deposited, Cleared, Bounced, Endorsed, and Cancelled.',
          },
          {
            title: 'Invoices, Quotes & Credit Notes',
            description: 'Generate branded PDF invoices, track partial payments, and issue linked credit notes cleanly.',
          },
          {
            title: 'Live P&L, Trial Balance & Balance Sheet',
            description: 'Review income statements, balance sheets, and overdue receivable aging anytime in one click.',
          },
          {
            title: 'Scale to Team Accounting on LAN or Cloud',
            description: 'Add your sales desk and accountant on Pro (Offline, 10–25 seats monthly/annual) or Cloud (30-day free trial).',
          },
        ],
        relatedHeading: 'Explore full accounting capabilities & free companion tools.',
        relatedLinks: [
          {
            routeId: 'module-accounting',
            title: 'Full Brandyar Accounting & Multi-Currency Finance',
            description: 'Stripe & PayPal links, multi-currency FX gain/loss, PEPPOL UBL, ZATCA QR, and cloud collaboration.',
          },
          {
            routeId: 'free',
            title: 'Forever-Free Business Suite Overview',
            description: 'Combine Free Accounting with Free CRM and Inventory in one workspace.',
          },
          {
            routeId: 'free-inventory',
            title: 'Free Multi-Warehouse Inventory',
            description: 'Keep stock movements and purchase costs synced with your accounting ledger.',
          },
          {
            routeId: 'download',
            title: 'Download Free Accounting Desktop App',
            description: 'Install on Windows, macOS, or Linux in under two minutes.',
          },
        ],
        faqs: [
          {
            question: 'Is Brandyar Free Accounting real double-entry accounting?',
            answer: 'Yes. Every transaction maintains strict Debit === Credit integrity across a complete Chart of Accounts, General Ledger, Trial Balance, Profit & Loss, and Balance Sheet.',
          },
          {
            question: 'Are there any limits on how many invoices or journal entries I can post?',
            answer: 'No. You can issue unlimited invoices, record unlimited payments and checks, and close multiple fiscal periods in the free Offline Desktop & LAN edition.',
          },
          {
            question: 'Can my accountant access the books too?',
            answer: 'Yes. Free covers 1 offline user forever. For 10–25 office users (owner, sales, accountant) use Pro (Offline) monthly or annual licensing, or Cloud (30-day free trial) for remote accountant access.',
          },
          {
            question: 'Do I need an internet connection to print invoices and view reports?',
            answer: 'No. Everything runs locally on your computer with zero internet dependency.',
          },
        ],
        closingHeading: 'Run clean double-entry books for $0, starting today.',
        closingBody: 'Download Free offline for $0, or try Cloud free for 30 days with online payment links.',
      },
      fa: {
        eyebrow: 'نرم‌افزار حسابداری رایگان آفلاین · تک‌کاربره',
        h1: 'نرم‌افزار حسابداری رایگان با حسابداری دوبل، چک صیادی و فاکتور نامحدود.',
        lead: 'بیشتر نرم‌افزارهای «حسابداری رایگان» فقط چند فاکتور ساده چاپ می‌کنند و ترازنامه و دفتر کل واقعی ندارند. در نسخه رایگان برندیار به هر ۱۲ بخش مالی، از کدینگ و سند دوبل خودکار تا خزانه‌داری، چک صیادی و تقویم شمسی، برای همیشه برای ۱ کاربر آفلاین دسترسی دارید.',
        highlights: [
          { value: '۱۲ بخش مالی کامل', label: 'فاکتور، خزانه‌داری، چک صیادی، دفتر کل و ترازنامه' },
          { value: 'حسابداری دوبل واقعی', label: 'تراز قطعی بدهکار و بستانکار در تمام اسناد' },
          { value: 'رایگان همیشگی', label: 'تک‌کاربره آفلاین بدون سقف فاکتور' },
        ],
        freeComparisonHeading: 'حسابداری دوبل واقعی در برابر فاکتورزن‌های رایگان ساده',
        freeComparisonSubheading: 'ببینید چرا کسب‌وکارها و حسابداران نسخه رایگان برندیار را انتخاب می‌کنند:',
        freeComparisonRows: [
          {
            criterion: 'سند حسابداری دوبل و ترازنامه',
            brandyarFree: 'کدینگ کامل، صدور خودکار سند، تراز آزمایشی، سود و زیان و ترازنامه',
            typicalCompetitor: 'فقط ثبت دخل‌وخرج ساده بدون دفتر کل و ترازنامه',
          },
          {
            criterion: 'سقف تعداد فاکتور ماهانه',
            brandyarFree: 'ثبت نامحدود فاکتور، پیش‌فاکتور، برگشت از فروش و سند',
            typicalCompetitor: 'محدود به ۵ تا ۲۰ فاکتور در ماه یا دوره تست کوتاه',
          },
          {
            criterion: 'مدیریت چک صیادی و بانک/کارتخوان',
            brandyarFree: 'خزانه‌داری چندحسابی + پیگیری ۶ وضعیت چک صیادی با تقویم شمسی',
            typicalCompetitor: 'حذف‌شده در نسخه رایگان یا نیازمند پکیج جداگانه',
          },
          {
            criterion: 'اتصال به انبار و فروش',
            brandyarFree: 'به‌روزرسانی خودکار انبار و حساب مشتری هم‌زمان با صدور فاکتور',
            typicalCompetitor: 'ثبت دستی و تکراری فاکتورها در دو نرم‌افزار جدا',
          },
        ],
        problemsHeading: 'شفافیت کامل مالی از روز اول، بدون هزینه سالانه برای تیم‌های کوچک.',
        problems: [
          {
            title: 'سود واقعی را ببینید، نه فقط موجودی کارت بانکی را',
            before: 'تصور سود بالا با دیدن موجودی بانک، در حالی که چک‌های پرداختی و بدهی تأمین‌کنندگان فراموش شده‌اند.',
            after: 'گزارش لحظه‌ای سود و زیان، ترازنامه، مانده بدهکاران و سررسید چک‌ها همیشه جلوی چشم شماست.',
          },
          {
            title: 'پایان دوباره‌کاری بین فروش و حسابداری',
            before: 'کپی کردن دستی فاکتورهای فروش در نرم‌افزار حسابداری در پایان هر هفته.',
            after: 'با ثبت فاکتور، دریافت نقدی/کارتخوان یا پاس شدن چک، سند دوبل به‌صورت خودکار صادر می‌شود.',
          },
          {
            title: 'آرامش خیال در مالکیت دفاتر مالی',
            before: 'نگرانی از قفل شدن دسترسی به دفاتر مالی سال‌های گذشته به دلیل اتمام اشتراک.',
            after: 'کل دفاتر مالی روی سیستم خودتان و به‌صورت آفلاین نگهداری می‌شود و هر زمان خواستید بکاپ کامل می‌گیرید.',
          },
        ],
        featuresHeading: 'هر ۱۲ بخش مالی آماده در نسخه رایگان برندیار',
        featuresSubheading: 'از صدور فاکتور روزانه و تنخواه تا دفتر کل، چک صیادی و آماده شدن برای سامانه مؤدیان.',
        features: [
          {
            title: 'صدور خودکار سند حسابداری دوبل',
            description: 'هر فاکتور، دریافت، پرداخت و هزینه با تراز دقیق بدهکار و بستانکار در دفتر کل ثبت می‌شود.',
          },
          {
            title: 'خزانه‌داری بانک، صندوق و کارتخوان',
            description: 'مدیریت هم‌زمان چند حساب بانکی، تنخواه و دستگاه پوز با گردش دقیق ریالی و تومانی.',
          },
          {
            title: 'دفتر چک صیادی با ۶ وضعیت کامل',
            description: 'پیگیری چک‌های دریافتی و پرداختی در مراحل ثبت‌شده، در بانک، پاس‌شده، برگشتی، خرج‌شده و ابطال.',
          },
          {
            title: 'فاکتور رسمی، پیش‌فاکتور و برگشت از فروش',
            description: 'چاپ فاکتور تمیز با تقویم شمسی، محاسبه ارزش‌افزوده و ثبت دقیق پرداخت‌های قسطی یا جزئی.',
          },
          {
            title: 'گزارش‌های سود و زیان، تراز آزمایشی و مرور حساب‌ها',
            description: 'گزارش‌گیری فوری از بدهکاران، بستانکاران، جریان نقدینگی و عملکرد مالی در هر بازه زمانی.',
          },
          {
            title: 'همکاری مدیر و حسابدار با رشد تیم',
            description: 'روی شبکه دفتر (Pro (Offline) برای ۱۰ تا ۲۵ کاربر) یا کلود (۳۰ روز تست رایگان) هم‌زمان کار کنید.',
          },
        ],
        relatedHeading: 'آشنایی با نسخه کامل مالی و ابزارهای رایگان مکمل',
        relatedLinks: [
          {
            routeId: 'module-accounting',
            title: 'صفحه کامل نرم‌افزار حسابداری دوبل برندیار',
            description: 'جزئیات کامل ۱۲ بخش مالی، درگاه پرداخت آنلاین زیبال و همکاری ابری با حسابدار.',
          },
          {
            routeId: 'module-checks-moadian',
            title: 'مدیریت چک صیادی و سامانه مؤدیان',
            description: 'آشنایی تخصصی با تولید شناسه ۲۲ کاراکتری سامانه مؤدیان و چرخه چک صیادی.',
          },
          {
            routeId: 'free-inventory',
            title: 'نرم‌افزار انبارداری رایگان متصل به حسابداری',
            description: 'انبارداری چندانباره که مستقیم روی فاکتور و دفاتر مالی شما می‌نشیند.',
          },
          {
            routeId: 'download',
            title: 'دانلود رایگان نرم‌افزار حسابداری دسکتاپ',
            description: 'نصب سریع روی ویندوز، مک و لینوکس بدون نیاز به تنظیمات فنی.',
          },
        ],
        faqs: [
          {
            question: 'آیا حسابداری نسخه رایگان برندیار واقعاً دوبل و مورد تایید حسابداران است؟',
            answer: 'بله؛ ساختار کدینگ، دفتر کل، اسناد خودکار و دستی، تراز آزمایشی، سود و زیان و ترازنامه بر پایه حسابداری دوبل دقیق و تراز قطعی بدهکار و بستانکار پیاده‌سازی شده است.',
          },
          {
            question: 'آیا در نسخه رایگان محدودیت تعداد فاکتور یا سال مالی وجود دارد؟',
            answer: 'خیر؛ می‌توانید به‌صورت نامحدود فاکتور، چک و سند ثبت کنید و سال‌های مالی متعدد را بدون محدودیت مدیریت نمایید.',
          },
          {
            question: 'آیا حسابدار شرکت هم می‌تواند رایگان به سیستم وصل شود؟',
            answer: 'نسخه رایگان رایگان تک‌کاربره آفلاین است. برای همکاری ۱۰ تا ۲۵ کاربر روی شبکه دفتر از لایسنس پرو آفلاین (ماهانه یا سالانه) و برای دسترسی حسابدار از خارج دفتر از کلود (۳۰ روز تست رایگان) استفاده کنید.',
          },
          {
            question: 'تاریخ‌ها و مبالغ با تقویم شمسی و تومان کار می‌کنند؟',
            answer: 'بله؛ نسخه فارسی به‌طور کامل با تقویم شمسی، مبالغ تومانی و ریالی، ارزش‌افزوده و استانداردهای مالی ایران سازگار است.',
          },
        ],
        closingHeading: 'حسابداری دقیق و منظم را از امروز رایگان شروع کنید.',
        closingBody: 'نسخه آفلاین دسکتاپ را رایگان دانلود کنید یا نسخه ابری را ۳۰ روز رایگان امتحان کنید.',
      },
    },
  },

  'free-inventory': {
    routeId: 'free-inventory',
    kind: 'free',
    screenshotKey: 'inventory',
    locales: {
      en: {
        eyebrow: 'Free Multi-Warehouse Inventory App · 1 Seat Offline',
        h1: 'Free inventory & warehouse software with live Kardex and zero SKU limits.',
        lead: 'Stop counting shelves manually because your stock sheet is always out of date. Brandyar Free tracks unlimited SKUs across multiple warehouses offline for 1 user, logs every movement in a Stock Kardex, and deducts stock automatically when orders are confirmed.',
        highlights: [
          { value: 'Unlimited SKUs', label: 'Physical products, variants & service items' },
          { value: 'Multi-Warehouse', label: 'Track main depot, shop floor & transit bins' },
          { value: 'Auto-Deduction', label: 'Confirmed orders update stock instantly' },
        ],
        freeComparisonHeading: 'Real warehouse control vs limited "free stock trackers".',
        freeComparisonSubheading: 'Everything a growing store or distributor needs, without hidden SKU tiers.',
        freeComparisonRows: [
          {
            criterion: 'Product & SKU Limit',
            brandyarFree: 'Unlimited SKUs, categories, and service items for $0',
            typicalCompetitor: 'Capped at 50 to 100 products on free plans',
          },
          {
            criterion: 'Multiple Warehouses & Transfers',
            brandyarFree: 'Unlimited warehouses + tracked inter-warehouse transfers',
            typicalCompetitor: 'Single location only; multi-warehouse costs $50+/month',
          },
          {
            criterion: 'Stock Kardex Audit Trail',
            brandyarFree: 'Complete item-by-item in/out history tied to orders & POs',
            typicalCompetitor: 'Only overwrites current count with no movement audit',
          },
          {
            criterion: 'Sales & Accounting Sync',
            brandyarFree: 'Connected natively to invoicing, POs, and double-entry books',
            typicalCompetitor: 'Disconnected stock list requiring manual re-entry',
          },
        ],
        problemsHeading: 'End stockouts, phantom inventory, and warehouse guesswork.',
        problems: [
          {
            title: 'Never sell an item you ran out of yesterday',
            before: 'Sales reps confirm an order only to learn the warehouse shipped the last box two hours ago.',
            after: 'Everyone sees real-time available stock per warehouse before quoting or confirming.',
          },
          {
            title: 'Trace every missing unit in seconds',
            before: 'Inventory count is short by 14 units and nobody knows which invoice or transfer caused it.',
            after: 'Open the item Stock Kardex to see every receipt, transfer, sales deduction, and adjustment.',
          },
          {
            title: 'Restock before shelves go empty',
            before: 'Realizing your bestseller is out of stock only when a customer asks for it.',
            after: 'Set minimum reorder levels per SKU and convert low-stock alerts directly into Purchase Orders.',
          },
        ],
        featuresHeading: 'Complete inventory management included free.',
        featuresSubheading: 'Run warehouse operations offline solo for free, or sync 10–25 seats over Pro (Offline).',
        features: [
          {
            title: 'Multi-Warehouse Stock Control',
            description: 'Separate stock counts cleanly across your main warehouse, retail showroom, and branch depots.',
          },
          {
            title: 'Item-Level Stock Kardex',
            description: 'Full chronological ledger of every stock-in, stock-out, transfer, and manual adjustment.',
          },
          {
            title: 'Inter-Warehouse Transfers',
            description: 'Move inventory between locations with balanced out/in records and zero manual recounting.',
          },
          {
            title: 'Purchase Orders & Receiving',
            description: 'Create supplier Purchase Orders and increment warehouse stock automatically upon receipt.',
          },
          {
            title: 'Low-Stock Reorder Alerts',
            description: 'Define reorder thresholds per item so purchasing never misses a fast-moving SKU.',
          },
          {
            title: 'Ready for Online Storefront Sync',
            description: 'Whenever you move to Cloud, your exact warehouse inventory syncs live to Brandyar’s 5-theme Storefront.',
          },
        ],
        relatedHeading: 'Explore the full inventory platform & free companion editions.',
        relatedLinks: [
          {
            routeId: 'module-inventory',
            title: 'Full Multi-Warehouse Inventory Platform',
            description: 'Cloud sync across branches, automated low-stock webhooks, and Storefront stock lock.',
          },
          {
            routeId: 'free-accounting',
            title: 'Free Double-Entry Accounting',
            description: 'Connect your sales invoices and supplier bills straight to financial statements.',
          },
          {
            routeId: 'module-storefront',
            title: 'Inventory-Synced Online Storefront',
            description: 'Publish warehouse SKUs to an online store with zero overselling.',
          },
          {
            routeId: 'download',
            title: 'Download Free Inventory App',
            description: 'Works 100% offline on Windows, macOS, and Linux.',
          },
        ],
        faqs: [
          {
            question: 'Is there a limit on the number of products or warehouses in the free version?',
            answer: 'No. You can define unlimited products, services, and warehouses in the Forever-Free Desktop & LAN edition.',
          },
          {
            question: 'Can both our sales desk and warehouse keeper use the free app together?',
            answer: 'Free covers 1 offline user forever. For 10–25 office seats sharing live stock over Wi-Fi, activate a Pro (Offline) monthly or annual license (Ed25519 signed, 14-day grace period), or try Cloud free for 30 days.',
          },
          {
            question: 'Does confirming a sales order deduct inventory automatically?',
            answer: 'Yes. As soon as an order is confirmed, Brandyar deducts the items from the selected warehouse and records the movement in the item’s Stock Kardex.',
          },
          {
            question: 'What if I also want my inventory synced to an online store?',
            answer: 'Start a 30-day free Cloud trial anytime to publish your catalog directly to Brandyar’s built-in 5-theme Storefront with real-time stock sync.',
          },
        ],
        closingHeading: 'Take full control of every warehouse, for $0.',
        closingBody: 'Download Free offline for $0, or test Cloud free for 30 days.',
      },
      fa: {
        eyebrow: 'نرم‌افزار انبارداری رایگان · چندانباره و تک‌کاربره آفلاین',
        h1: 'نرم‌افزار انبارداری رایگان؛ چندانباره، با کاردکس کالا و بدون سقف ثبت.',
        lead: 'دیگر نگران مغایرت انبار و فروش کالای ناموجود نباشید. نسخه رایگان برندیار برای ۱ کاربر آفلاین به‌صورت نامحدود کالاها، انبارهای مختلف، حواله انتقال و کاردکس گردش کالا را مدیریت می‌کند و با تأیید هر سفارش، موجودی را خودکار کم می‌کند.',
        highlights: [
          { value: 'ثبت نامحدود کالا', label: 'کالای فیزیکی، خدمات و بسته‌بندی بدون سقف تعداد' },
          { value: 'انبارداری چندانباره', label: 'انبار مرکزی، فروشگاه، شعبه و انبار امانی' },
          { value: 'کسر خودکار انبار', label: 'به‌روزرسانی لحظه‌ای موجودی با تأیید سفارش' },
        ],
        freeComparisonHeading: 'انبارداری واقعی در برابر فایل‌های اکسل و ابزارهای محدود رایگان',
        freeComparisonSubheading: 'امکاناتی که معمولاً فقط در نسخه‌های گران انبارداری پیدا می‌شود، اینجاست:',
        freeComparisonRows: [
          {
            criterion: 'سقف تعداد کالا (SKU)',
            brandyarFree: 'ثبت نامحدود کالا و دسته‌بندی بدون هزینه',
            typicalCompetitor: 'محدود به ۵۰ تا ۱۰۰ کالا در پلن رایگان',
          },
          {
            criterion: 'تعریف چند انبار و حواله بین انبارها',
            brandyarFree: 'تعریف نامحدود انبار + ثبت دقیق انتقال کالا بین انبارها',
            typicalCompetitor: 'فقط یک انبار؛ انبار دوم نیازمند خرید اشتراک',
          },
          {
            criterion: 'کاردکس و تاریخچه گردش کالا',
            brandyarFree: 'ردیابی دقیق هر ورود، خروج، حواله و اصلاح موجودی به تفکیک فاکتور',
            typicalCompetitor: 'فقط نمایش عدد فعلی بدون مشخص بودن علت کسری',
          },
          {
            criterion: 'اتصال به فروش و حسابداری',
            brandyarFree: 'متصل به فاکتور فروش، سفارش خرید و حسابداری دوبل',
            typicalCompetitor: 'جزیره جداگانه با نیاز به وارد کردن دستی فاکتورها',
          },
        ],
        problemsHeading: 'پایان کسری انبار، فروش کالای ناموجود و انبارگردانی‌های طاقت‌فرسا.',
        problems: [
          {
            title: 'دیگر کالای تمام‌شده را به مشتری قول نمی‌دهید',
            before: 'فروشنده سفارش را ثبت می‌کند و دو ساعت بعد انباردار خبر می‌دهد موجودی تمام شده است.',
            after: 'فروشنده و انباردار هم‌زمان موجودی دقیق هر انبار را قبل از ثبت سفارش می‌بینند.',
          },
          {
            title: 'کشف علت مغایرت در چند ثانیه با کاردکس کالا',
            before: 'در انبارگردانی ۱۰ عدد کسری دیده می‌شود و هیچ‌کس نمی‌داند در کدام فاکتور یا حواله کم شده است.',
            after: 'در کاردکس هر کالا تاریخچه دقیق تمام رسیدها، حواله‌ها و فاکتورهای فروش ثبت شده است.',
          },
          {
            title: 'سفارش خرید به‌موقع قبل از خالی شدن قفسه‌ها',
            before: 'وقتی متوجه اتمام کالای پرفروش می‌شوید که مشتری تماس گرفته و فروش از دست رفته است.',
            after: 'نقطه سفارش هر کالا را مشخص کنید تا قبل از اتمام موجودی، هشدار بگیرید و سفارش خرید ثبت کنید.',
          },
        ],
        featuresHeading: 'امکانات انبارداری رایگان برندیار',
        featuresSubheading: 'تک‌کاربره آفلاین رایگان کار کنید؛ برای تیم ۱۰ تا ۲۵ نفره داخل دفتر Pro (Offline) را فعال نمایید.',
        features: [
          {
            title: 'انبارداری چندانباره',
            description: 'تفکیک کامل موجودی انبار مرکزی، مغازه، شعبه‌ها و انبار ضایعات یا امانی.',
          },
          {
            title: 'کاردکس دقیق گردش کالا',
            description: 'گزارش تاریخچه‌ای تمام ورودها، خروج‌ها، حواله‌ها و اصلاحات انبارگردانی هر کالا.',
          },
          {
            title: 'حواله انتقال بین انبارها',
            description: 'جابه‌جایی کالا از انبار مرکزی به فروشگاه با ثبت خودکار خروج و ورود بدون خطا.',
          },
          {
            title: 'سفارش خرید و رسید انبار',
            description: 'ثبت سفارش خرید به تأمین‌کنندگان و افزایش خودکار موجودی انبار هنگام تحویل بار.',
          },
          {
            title: 'هشدار نقطه سفارش (کمبود موجودی)',
            description: 'تعیین حداقل موجودی برای هر کالا تا کالاهای پرفروش هیچ‌وقت ناموجود نشوند.',
          },
          {
            title: 'آماده اتصال به فروشگاه اینترنتی',
            description: 'هر زمان به نسخه ابری ارتقا دهید، موجودی همین انبارها لحظه‌ای به فروشگاه آنلاین ۵ قالبه وصل می‌شود.',
          },
        ],
        relatedHeading: 'نسخه کامل انبارداری و ابزارهای رایگان مرتبط',
        relatedLinks: [
          {
            routeId: 'module-inventory',
            title: 'صفحه کامل نرم‌افزار انبارداری برندیار',
            description: 'همگام‌سازی شعبه‌های مختلف، هشدار خودکار اتوماسیون و اتصال زنده به فروشگاه آنلاین.',
          },
          {
            routeId: 'free-accounting',
            title: 'نرم‌افزار حسابداری رایگان متصل به انبار',
            description: 'اتصال خودکار فاکتورهای فروش و خرید به حسابداری دوبل و سود و زیان.',
          },
          {
            routeId: 'module-storefront',
            title: 'فروشگاه‌ساز متصل به انبار',
            description: 'فروش آنلاین بدون نگرانی از ثبت سفارش برای کالای ناموجود.',
          },
          {
            routeId: 'download',
            title: 'دانلود رایگان نرم‌افزار انبارداری دسکتاپ',
            description: 'اجرای صددرصد آفلاین روی ویندوز، مک و لینوکس.',
          },
        ],
        faqs: [
          {
            question: 'در نسخه رایگان انبارداری چند کالا و چند انبار می‌توان تعریف کرد؟',
            answer: 'هیچ محدودیتی وجود ندارد؛ تعداد کالاها، خدمات و انبارها کاملاً نامحدود است.',
          },
          {
            question: 'آیا انباردار و فروشنده می‌توانند هم‌زمان روی یک موجودی کار کنند؟',
            answer: 'نسخه رایگان رایگان تک‌کاربره آفلاین است. برای کار هم‌زمان ۱۰ تا ۲۵ کاربر (انباردار، فروش و مدیریت) روی شبکه داخلی دفتر از لایسنس پرو آفلاین (ماهانه یا سالانه) و برای چند شعبه از کلود استفاده کنید.',
          },
          {
            question: 'با ثبت فاکتور فروش، موجودی انبار خودکار کم می‌شود؟',
            answer: 'بله؛ به محض تأیید سفارش یا فاکتور، موجودی از انبار انتخابی کسر و در کاردکس کالا ثبت می‌شود.',
          },
          {
            question: 'اگر چند شعبه در شهرهای مختلف داریم چطور؟',
            answer: 'برای اتصال انبارها و شعبه‌ها از راه دور می‌توانید از نسخه ابری برندیار با ۳۰ روز تست کاملاً رایگان استفاده کنید.',
          },
        ],
        closingHeading: 'انبارداری دقیق و بدون مغایرت را رایگان شروع کنید.',
        closingBody: 'نسخه دسکتاپ را رایگان دانلود کنید یا نسخه ابری را برای اتصال شعبه‌ها ۳۰ روز رایگان بسنجید.',
      },
    },
  },
};
