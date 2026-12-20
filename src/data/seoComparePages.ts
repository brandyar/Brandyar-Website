import type { SeoLandingPageSpec } from './seoFreePages';

export const SEO_COMPARE_PAGES: Record<
  | 'compare-spreadsheets'
  | 'compare-offline-vs-cloud'
  | 'compare-wordpress-store'
  | 'compare-all-in-one'
  | 'compare-odoo'
  | 'compare-zoho',
  SeoLandingPageSpec
> = {
  'compare-spreadsheets': {
    routeId: 'compare-spreadsheets',
    kind: 'compare',
    screenshotKey: 'overview',
    locales: {
      en: {
        eyebrow: 'Compare · Brandyar vs Spreadsheets',
        h1: 'Replace scattered spreadsheets with one connected business system.',
        lead: 'Excel and Google Sheets are great for quick calculations, but terrible as your CRM, inventory ledger, and accounting book. Brandyar replaces fragile spreadsheets with one unified workspace that stays free forever for 1 offline user and scales cleanly to Pro (Offline, 10–25 seats) or Cloud (10–500 seats).',
        highlights: [
          { value: 'Zero Broken Formulas', label: 'Stock, invoices & double-entry books sync automatically' },
          { value: 'Real Rep Privacy', label: 'No more sharing one master sheet with every employee' },
          { value: '$0 Solo Forever', label: 'Start free offline solo; scale to Pro (Offline) or Cloud' },
        ],
        comparisonColA: 'Brandyar (Free Desktop or Cloud)',
        comparisonColB: 'Excel / Google Sheets',
        freeComparisonHeading: 'Side-by-side: Brandyar vs running your business on spreadsheets.',
        freeComparisonSubheading: 'See exactly where spreadsheets start costing you time, accuracy, and lost deals.',
        freeComparisonRows: [
          {
            criterion: 'Order to Stock & Accounting',
            brandyarFree: 'Confirm once: warehouse stock, customer balance & ledger update together',
            typicalCompetitor: 'Manual copy-pasting across 3 to 5 separate tabs and files',
          },
          {
            criterion: '3-Level Row-Level Data Scope',
            brandyarFree: 'Server-enforced 3-level scope per role/user: Own, Own HR Department, or All',
            typicalCompetitor: 'Anyone with file access can view or export your whole client list',
          },
          {
            criterion: 'Double-Entry Accuracy',
            brandyarFree: 'Strict Debit === Credit balance, live P&L, and Balance Sheet',
            typicalCompetitor: 'One accidental overwrite breaks totals silently for months',
          },
          {
            criterion: 'Inventory Audit Trail',
            brandyarFree: 'Complete item-by-item Stock Kardex linked to orders & POs',
            typicalCompetitor: 'Overwritten cell numbers with no history of who changed stock',
          },
          {
            criterion: 'Printable PDF Invoices & Quotes',
            brandyarFree: 'One-click branded PDFs, payment links, and online Customer Portal',
            typicalCompetitor: 'Manual Word/Excel formatting for every single customer quote',
          },
          {
            criterion: 'Cost to Start',
            brandyarFree: 'Free offline forever (1 seat) · Pro (Offline, 10–25 seats) · 30-day Cloud trial',
            typicalCompetitor: 'Free to start, expensive in lost hours and billing mistakes',
          },
        ],
        problemsHeading: 'Three signs your team has officially outgrown spreadsheets.',
        problems: [
          {
            title: 'Version chaos across teammates',
            before: 'Final_Stock_v7_NEW.xlsx sits on one laptop while sales quotes from last week’s copy.',
            after: 'Share one live workspace with 10–25 seats on Pro (Offline) or 10–500 seats on Cloud with zero file conflicts.',
          },
          {
            title: 'Zero audit trail when numbers disagree',
            before: 'Inventory is off or an invoice is missing and nobody knows which cell was deleted.',
            after: 'Every order, stock movement, payment, and journal entry is permanently logged and traceable.',
          },
          {
            title: 'Hours wasted preparing month-end reports',
            before: 'Building manual pivot tables every month just to check profit and sales commissions.',
            after: 'Profit & Loss, Balance Sheet, overdue aging, and tiered sales commissions calculate live.',
          },
        ],
        featuresHeading: 'Keep the simplicity you love, gain real operational control.',
        featuresSubheading: 'Turn on only the features you need today using 5 clean starter templates.',
        features: [
          {
            title: 'Customer 360° Instead of Contact Rows',
            description: 'Click any customer to see every call note, quote, invoice, check, and balance immediately.',
          },
          {
            title: 'Automatic Stock Kardex',
            description: 'Every confirmed order deducts stock from the exact warehouse and records the audit trail.',
          },
          {
            title: 'Instant Branded PDFs',
            description: 'Stop formatting invoice print areas; generate clean PDF quotes and invoices in one click.',
          },
          {
            title: 'Built-In Double-Entry Books',
            description: 'Balanced journals, bank/cash treasury, and financial statements without spreadsheet macros.',
          },
          {
            title: 'Automatic Sales Commissions',
            description: 'Replace fragile nested IF commission formulas with transparent flat and tiered brackets.',
          },
          {
            title: 'Clean Offline or Cloud Ownership',
            description: 'Keep your data locally on Desktop & LAN or access from anywhere on Cloud.',
          },
        ],
        relatedHeading: 'Ready to move beyond spreadsheets?',
        relatedLinks: [
          {
            routeId: 'free',
            title: 'Free Offline Desktop Edition',
            description: 'Everything included at $0 forever for 1 offline user—upgrade to Pro (Offline) anytime.',
          },
          {
            routeId: 'download',
            title: 'Download Brandyar Desktop',
            description: 'Install on Windows, macOS, or Linux in under 2 minutes.',
          },
          {
            routeId: 'compare-offline-vs-cloud',
            title: 'Offline Desktop vs Cloud Comparison',
            description: 'Pick the right starting deployment for your team.',
          },
          {
            routeId: 'product-overview',
            title: 'See the 5-Stage Connected Flow',
            description: 'Watch how one order updates CRM, Stock, Projects, and Accounting.',
          },
        ],
        faqs: [
          {
            question: 'Is Brandyar hard to learn for a team used to Excel?',
            answer: 'Not at all. Pick one of our 5 starter templates so only the features you need appear in the sidebar, keeping the workspace calm and familiar from day one.',
          },
          {
            question: 'Do we have to pay right away to leave spreadsheets?',
            answer: 'No. Brandyar Free is free forever for 1 offline user with unlimited records, and Cloud includes a 30-day free trial. In-office teams (10–25 seats) scale via Pro (Offline) monthly or annual licensing.',
          },
          {
            question: 'Can we still export reports when needed?',
            answer: 'Yes. Brandyar generates clean printable PDFs and structured exports while keeping your live operations safely out of fragile spreadsheets.',
          },
          {
            question: 'Will our data stay private like local Excel files?',
            answer: 'Yes. In Free and Pro (Offline) mode, your records stay 100% on your own hardware with zero external cloud upload.',
          },
        ],
        closingHeading: 'Retire spreadsheet patchwork for good.',
        closingBody: 'Download Free offline for $0, equip 10–25 seats on Pro (Offline), or start a 30-day free Cloud trial.',
      },
      fa: {
        eyebrow: 'مقایسه · جایگزین اکسل برای فروش، انبار و حسابداری',
        h1: 'جایگزین اکسل برای مدیریت فروش، انبار و حسابداری: یکپارچه با شروع رایگان آفلاین.',
        lead: 'اکسل برای محاسبات سریع عالی است، اما وقتی تبدیل به CRM، انبار و دفتر حساب شرکت می‌شود هر روز خطای فرمول، تداخل فایل و فراموشی پیگیری می‌سازد. برندیار تمام این فایل‌های پراکنده را در یک سیستم منظم جمع می‌کند؛ تک‌کاربره آفلاین رایگان رایگان همیشگی است و برای تیم‌ها روی Pro (Offline) یا ابر مقیاس‌پذیر می‌شود.',
        highlights: [
          { value: 'بدون خطای فرمول', label: 'هماهنگی خودکار فروش، انبار و حسابداری دوبل' },
          { value: 'امنیت بانک مشتری', label: 'پایان اشتراک‌گذاری کل فایل مشتریان با همه کارمندان' },
          { value: 'رایگان تک‌کاربره', label: 'Free رایگان همیشگی + ارتقا به Pro (Offline) یا ابری' },
        ],
        comparisonColA: 'برندیار (دسکتاپ رایگان یا ابری)',
        comparisonColB: 'فایل‌های اکسل و گوگل‌شیت',
        freeComparisonHeading: 'مقایسه شفاف برندیار در برابر مدیریت کسب‌وکار با اکسل',
        freeComparisonSubheading: 'دقیقاً ببینید از کجا به بعد ماندن روی اکسل برای کسب‌وکار گران‌تر از مهاجرت است:',
        freeComparisonRows: [
          {
            criterion: 'اتصال فروش به انبار و حسابداری',
            brandyarFree: 'یک‌بار سفارش ثبت می‌شود: انبار، مانده مشتری و دفتر کل هم‌زمان به‌روز می‌شوند',
            typicalCompetitor: 'کپی کردن دستی اعداد میان ۳ تا ۵ فایل و شیت جداگانه',
          },
          {
            criterion: 'حفظ حریم مشتریان هر فروشنده',
            brandyarFree: 'تفکیک قطعی مشتریان در سطح سرور؛ هر فروشنده فقط کارهای خودش را می‌بیند',
            typicalCompetitor: 'هر کارمندی که فایل را باز کند می‌تواند کل شماره مشتری‌ها را بردارد',
          },
          {
            criterion: 'دقت حسابداری و سود و زیان',
            brandyarFree: 'حسابداری دوبل واقعی با تراز قطعی بدهکار و بستانکار و گزارش لحظه‌ای',
            typicalCompetitor: 'یک پاک شدن اشتباهی سلول، ماه‌ها گزارش‌ها را بی‌صدا خراب می‌کند',
          },
          {
            criterion: 'کاردکس و تاریخچه کسری انبار',
            brandyarFree: 'ثبت دقیق هر ورود، خروج، حواله و فاکتور به تفکیک تاریخ و کاربر',
            typicalCompetitor: 'فقط یک عدد روی سلول عوض می‌شود و معلوم نیست چرا انبار کم آورده است',
          },
          {
            criterion: 'چاپ فاکتور و پیش‌فاکتور رسمی',
            brandyarFree: 'چاپ تمیز یک‌کلیک با تقویم شمسی، ارزش‌افزوده و لینک پرداخت زیبال',
            typicalCompetitor: 'تنظیم دستی جدول، فونت و صفحه پرینت برای تک‌تک پیش‌فاکتورها',
          },
          {
            criterion: 'هزینه شروع',
            brandyarFree: 'رایگان همیشگی (۱ کاربر آفلاین) · پرو آفلاین (۱۰ تا ۲۵ کاربر) · ۳۰ روز تست کلود',
            typicalCompetitor: 'ظاهراً رایگان، ولی پرهزینه در اتلاف وقت، خطای فاکتور و از دست رفتن فروش',
          },
        ],
        problemsHeading: 'سه نشانه روشن که زمان خداحافظی با اکسل رسیده است.',
        problems: [
          {
            title: 'سردرگمی بین نسخه‌های مختلف فایل‌ها',
            before: 'فایل «انبار-نهایی-جدید۲.xlsx» روی لپ‌تاپ یک نفر است و فروشنده روی فایل هفته پیش قیمت می‌دهد.',
            after: 'در Pro (Offline, ۱۰ تا ۲۵ کاربر روی شبکه دفتر) یا کلود (۱۰ تا ۵۰۰ کاربر) همه روی یک اطلاعات لحظه‌ای کار می‌کنند.',
          },
          {
            title: 'نبود تاریخچه وقتی عددها با هم نمی‌خوانند',
            before: 'موجودی انبار یا مانده یک مشتری مغایرت دارد و مشخص نیست چه کسی و چه روزی آن را تغییر داده است.',
            after: 'تمام سفارش‌ها، گردش انبار، چک‌ها و اسناد مالی با تاریخچه دقیق و قابل پیگیری ثبت می‌شوند.',
          },
          {
            title: 'اتلاف چند روز در پایان ماه برای گزارش‌گیری و پورسانت',
            before: 'ساختن جدول‌های پیچیده در آخر هر ماه فقط برای فهمیدن سود واقعی و سهم پورسانت فروشنده‌ها.',
            after: 'گزارش سود و زیان، ترازنامه، سررسید چک‌ها و پورسانت پلکانی فروش همیشه آماده است.',
          },
        ],
        featuresHeading: 'سادگی کار روزمره را حفظ کنید، ولی کنترل حرفه‌ای به دست آورید.',
        featuresSubheading: 'با ۵ قالب آماده شروع کار، فقط بخش‌هایی را که امروز نیاز دارید روشن نگه دارید.',
        features: [
          {
            title: 'پرونده ۳۶۰ درجه مشتری به‌جای سطرهای اکسل',
            description: 'با یک کلیک روی نام مشتری، کل تماس‌ها، پیش‌فاکتورها، چک‌ها و مانده حساب او را ببینید.',
          },
          {
            title: 'کاردکس خودکار انبار بدون فرمول‌نویسی',
            description: 'هر سفارش تأییدشده موجودی را از انبار درست کم می‌کند و تاریخچه گردش کالا را می‌سازد.',
          },
          {
            title: 'صدور فوری پیش‌فاکتور و فاکتور با تقویم شمسی',
            description: 'خروجی چاپی تمیز و استاندارد بدون دردسر صفحه‌بندی دستی در اکسل و ورد.',
          },
          {
            title: 'حسابداری دوبل و دفتر چک صیادی',
            description: 'مدیریت ۶ مرحله‌ای چک‌ها، حساب‌های بانکی و ترازنامه واقعی بدون ماکرو و فرمول شکننده.',
          },
          {
            title: 'محاسبه خودکار پورسانت پلکانی فروش',
            description: 'جایگزین فرمول‌های تودرتوی IF اکسل با محاسبه شفاف پورسانت و چاپ فیش حقوقی.',
          },
          {
            title: 'مالکیت کامل اطلاعات مثل فایل محلی خودتان',
            description: 'در نسخه آفلاین همه چیز روی کامپیوتر خودتان می‌ماند و هر زمان خواستید بکاپ می‌گیرید.',
          },
        ],
        relatedHeading: 'آماده عبور از اکسل به یک سیستم منظم هستید؟',
        relatedLinks: [
          {
            routeId: 'free',
            title: 'نسخه رایگان همیشگی تک‌کاربره آفلاین رایگان',
            description: '۱ کاربر بدون هزینه، بدون سقف فاکتور و بدون محدودیت زمانی، با مسیر ارتقا به Pro (Offline).',
          },
          {
            routeId: 'download',
            title: 'دانلود مستقیم دسکتاپ برندیار',
            description: 'نصب سریع روی ویندوز، مک و لینوکس در کمتر از دو دقیقه.',
          },
          {
            routeId: 'compare-offline-vs-cloud',
            title: 'مقایسه ۴ نسخه: Free، Pro (Offline)، ابری و سازمانی',
            description: 'انتخاب بهترین روش استفاده متناسب با اندازه تیم شما.',
          },
          {
            routeId: 'product-overview',
            title: 'مشاهده چرخه ۵ مرحله‌ای متصل برندیار',
            description: 'ببینید چطور یک سفارش هم‌زمان فروش، انبار و مالی را به‌روز می‌کند.',
          },
        ],
        faqs: [
          {
            question: 'یادگیری برندیار برای تیمی که فقط با اکسل کار کرده سخت نیست؟',
            answer: 'اصلاً؛ هنگام شروع یکی از ۵ قالب آماده را انتخاب می‌کنید تا فقط بخش‌های ضروری در منو دیده شوند و محیط کار ساده و آشنا باشد.',
          },
          {
            question: 'برای کنار گذاشتن اکسل باید از روز اول هزینه اشتراک بپردازیم؟',
            answer: 'خیر؛ نسخه تک‌کاربره آفلاین رایگان برای همیشه رایگان است و نسخه ابری هم ۳۰ روز تست کاملاً رایگان دارد. برای تیم‌های ۱۰ تا ۲۵ نفره داخل دفتر نیز لایسنس پرو آفلاین (ماهانه یا سالانه) در دسترس است.',
          },
          {
            question: 'اطلاعات ما مثل فایل اکسل در اختیار خودمان می‌ماند؟',
            answer: 'بله؛ در نسخه دسکتاپ آفلاین تمام اطلاعات روی سیستم خودتان نگهداری می‌شود و هیچ وابستگی اجباری به اینترنت ندارید.',
          },
          {
            question: 'آیا همچنان می‌توانیم از گزارش‌ها خروجی چاپی و فایل بگیریم؟',
            answer: 'بله؛ تمام فاکتورها، فیش‌های حقوقی و گزارش‌های مالی خروجی چاپی تمیز و ساختاریافته دارند.',
          },
        ],
        closingHeading: 'همین امروز با فایل‌های اکسل پراکنده خداحافظی کنید.',
        closingBody: 'نسخه دسکتاپ را رایگان دانلود کنید یا ۳۰ روز نسخه ابری را رایگان بسنجید.',
      },
    },
  },

  'compare-offline-vs-cloud': {
    routeId: 'compare-offline-vs-cloud',
    kind: 'compare',
    screenshotKey: 'overview',
    locales: {
      en: {
        eyebrow: 'Compare · Offline Desktop & LAN vs Cloud',
        h1: 'Offline Desktop & Office LAN vs Cloud: which edition fits your team?',
        lead: 'Brandyar is built so you never get trapped in one deployment model. Compare our 4 editions—Free (1 seat offline forever), Pro (Offline, 10–25 seats monthly/annual Ed25519), Cloud (10–500 seats), and custom Self-Hosted Enterprise—knowing you can transfer your workspace cleanly anytime.',
        highlights: [
          { value: 'Same Core', label: 'Identical CRM, Inventory, Accounting & HR workflows' },
          { value: '2-Way Transfer', label: 'Move Offline ↔ Cloud cleanly whenever your needs change' },
          { value: '4 Flexible Editions', label: 'Free offline forever, Pro (Offline), or 30-day Cloud trial' },
        ],
        comparisonColA: 'Desktop (Free / Pro (Offline))',
        comparisonColB: 'Cloud (Managed Web)',
        freeComparisonHeading: 'Clear comparison: Desktop (Free / Pro (Offline)) vs Cloud.',
        freeComparisonSubheading: 'Choose based on where your team works and whether you need online customer channels.',
        freeComparisonRows: [
          {
            criterion: 'Pricing & Trial',
            brandyarFree: 'Free: $0 forever (1 offline seat) · Pro (Offline): $29/mo or $290/yr (10 seats)',
            typicalCompetitor: '30-day free trial, then $49/mo or $490/yr (10 seats included)',
          },
          {
            criterion: 'Internet Requirement',
            brandyarFree: '100% offline; Pro (Offline) syncs teammates over local Office Wi-Fi / LAN',
            typicalCompetitor: 'Accessible from anywhere on desktop, laptop, or mobile browser',
          },
          {
            criterion: 'Team Size',
            brandyarFree: 'Free: 1 seat · Pro (Offline): 10 to 25 office seats (1 device/user)',
            typicalCompetitor: '10 to 500 seats on Cloud (2 devices/user) · Custom Self-Hosted',
          },
          {
            criterion: 'Online Storefront & Customer Portal',
            brandyarFree: 'Local operations only (no public internet hosting)',
            typicalCompetitor: '5-theme Storefront Builder, custom domain & Customer Portal included',
          },
          {
            criterion: 'AI Copilot & Public Lead Forms',
            brandyarFree: 'Intentionally offline for strict local privacy',
            typicalCompetitor: '18 permission-aware AI Copilot tools & public website lead forms',
          },
          {
            criterion: 'Online Payment Links (Stripe / PayPal)',
            brandyarFree: 'Record bank, cash, POS & check settlements locally',
            typicalCompetitor: 'Live Stripe & PayPal payment links directly on invoices',
          },
          {
            criterion: 'Switching Later',
            brandyarFree: 'Transfer complete workspace to Cloud anytime',
            typicalCompetitor: 'Download local backup or move to custom Enterprise deployment anytime',
          },
        ],
        problemsHeading: 'How real teams pick the right starting point.',
        problems: [
          {
            title: 'Solo owner or in-office team (1 or 10–25 seats)',
            before: 'Paying monthly SaaS bills even though everyone works in the same room.',
            after: 'Start offline solo for free on Free ($0 forever), or equip 10–25 office seats on Pro (Offline, annual Ed25519 license with 14-day grace period).',
          },
          {
            title: 'Hybrid or remote team with online store (10 to 500 people)',
            before: 'Managing local files across cities or missing remote visibility for management.',
            after: 'Launch Cloud (30 days free) for mobile access, 5-theme Storefront, AI Copilot, and online payments.',
          },
          {
            title: 'Strict security enterprise (10 to 500 people)',
            before: 'Compliance rules prohibit multi-tenant cloud hosting for core ERP data.',
            after: 'Deploy Brandyar Enterprise self-hosted or in any tailored setup with custom integrations & governance.',
          },
        ],
        featuresHeading: 'Core features you get in BOTH editions.',
        featuresSubheading: 'You never have to relearn the interface when moving from Desktop to Cloud.',
        features: [
          {
            title: 'Full Customer 360° CRM & 3-Level Data Scope',
            description: 'Visual pipeline, editable customer value (LTV), quotes, and 3-level Row-Level Data Scope (own, department, all).',
          },
          {
            title: '12-Part Double-Entry Accounting',
            description: 'General Ledger, Bank/Cash/POS Treasury, 6-state Checks, P&L, and Balance Sheet.',
          },
          {
            title: 'Multi-Warehouse Inventory & Kardex',
            description: 'Unlimited SKUs, warehouses, inter-warehouse transfers, and Purchase Orders.',
          },
          {
            title: 'Tiered Sales Commission HR Payroll',
            description: 'Flat, marginal, and non-marginal sales commission tiers with printable payslips.',
          },
          {
            title: 'Projects & Milestone Contracts',
            description: 'Kanban boards, live time tracking, and stage contract billing.',
          },
          {
            title: 'Two-Way Workspace Migration',
            description: 'Start free locally and transfer straight into Cloud without losing history.',
          },
        ],
        relatedHeading: 'Ready to try either edition?',
        relatedLinks: [
          {
            routeId: 'module-offline-lan',
            title: 'Offline Desktop & Office LAN Deep Dive',
            description: 'See how zero-setup local storage and Host/Client Wi-Fi sync work.',
          },
          {
            routeId: 'download',
            title: 'Download Free Desktop Installer',
            description: 'Windows, macOS (Apple Silicon & Intel), and Linux.',
          },
          {
            routeId: 'pricing',
            title: 'Live Pricing & Seat Calculator',
            description: 'Calculate exact monthly or annual Cloud and Enterprise costs.',
          },
          {
            routeId: 'docs-documentation',
            title: 'LAN Setup & Cloud Transfer Guides',
            description: 'Step-by-step instructions for Office LAN, Cloud migration, and Enterprise.',
          },
        ],
        faqs: [
          {
            question: 'Can I start on Free and move to Pro (Offline) or Cloud later?',
            answer: 'Yes. Brandyar supports complete two-way workspace transfers so all customers, invoices, stock counts, and journals move cleanly.',
          },
          {
            question: 'Does Office LAN mode (Pro (Offline)) need a dedicated server computer?',
            answer: 'No. Any Windows, macOS, or Linux PC in your office can toggle Host Mode so 10–25 licensed teammates connect over your regular office Wi-Fi.',
          },
          {
            question: 'Which edition includes the 5-theme online Storefront and AI Copilot?',
            answer: 'Online Storefront, Customer Portal, AI Copilot, public lead forms, and Stripe/PayPal payment links are part of Cloud (30-day free trial) and Enterprise.',
          },
          {
            question: 'Can large companies host Brandyar on their own private server?',
            answer: 'Yes. Enterprise can be deployed self-hosted or in any model tailored to your organization. Contact us for custom pricing.',
          },
        ],
        closingHeading: 'Choose your starting mode with zero long-term lock-in.',
        closingBody: 'Download Offline Desktop free today or start a 30-day free Cloud trial.',
      },
      fa: {
        eyebrow: 'مقایسه · دسکتاپ آفلاین و شبکه دفتر در برابر کلود',
        h1: 'مقایسه نرم‌افزار آفلاین و شبکه دفتر با نسخه ابری برندیار: کدام برای شما بهتر است؟',
        lead: 'در برندیار مجبور نیستید برای همیشه در یک روش استفاده گیر کنید. مقایسه شفاف ۴ نسخه رایگان (۱ کاربر آفلاین)، پرو آفلاین (۱۰ تا ۲۵ کاربر، ماهانه یا سالانه با لایسنس امضاشده Ed25519)، کلود (۱۰ تا ۵۰۰ کاربر) و استقرار اختصاصی توافقی را ببینید.',
        highlights: [
          { value: 'یک نرم‌افزار واحد', label: 'امکانات CRM، انبار، حسابداری و پورسانت در همه نسخه‌ها یکسان است' },
          { value: 'انتقال دوطرفه', label: 'جابه‌جایی کامل بین آفلاین و ابری بدون حذف هیچ سابقه‌ای' },
          { value: '۴ نسخه شفاف', label: 'Free رایگان، پرو آفلاین (ماهانه یا سالانه) یا ۳۰ روز تست ابری' },
        ],
        comparisonColA: 'دسکتاپ (Free / Pro (Offline))',
        comparisonColB: 'نسخه ابری حرفه‌ای (Cloud)',
        freeComparisonHeading: 'مقایسه دقیق دسکتاپ (Free / Pro (Offline)) با نسخه ابری',
        freeComparisonSubheading: 'بر اساس محل کار تیم، تعداد کاربران و نیاز به فروش آنلاین تصمیم بگیرید:',
        freeComparisonRows: [
          {
            criterion: 'هزینه و دوره تست',
            brandyarFree: 'رایگان همیشگی · پرو آفلاین: ماهانه ۱٬۴۹۰٬۰۰۰ / سالانه ۱۴٬۹۰۰٬۰۰۰ تومان (۱۰ کاربر پایه)',
            typicalCompetitor: '۳۰ روز تست رایگان و پس از آن ماهانه ۲٬۴۹۰٬۰۰۰ / سالانه ۲۴٬۹۰۰٬۰۰۰ تومان (۱۰ کاربر پایه)',
          },
          {
            criterion: 'نیاز به اینترنت',
            brandyarFree: 'کار صددرصد آفلاین؛ اتصال ۱۰ تا ۲۵ کاربر در Pro (Offline) روی وای‌فای دفتر',
            typicalCompetitor: 'دسترسی از هر مکان روی موبایل، لپ‌تاپ و شعبه‌های مختلف',
          },
          {
            criterion: 'تعداد کاربران هم‌زمان',
            brandyarFree: 'رایگان: ۱ کاربر · پرو آفلاین: ۱۰ تا ۲۵ کاربر (۱ دستگاه/کاربر)',
            typicalCompetitor: '۱۰ تا ۵۰۰ کاربر در کلود (۲ دستگاه/کاربر) · استقرار اختصاصی توافقی',
          },
          {
            criterion: 'فروشگاه‌ساز آنلاین و پنل مشتریان',
            brandyarFree: 'مخصوص عملیات داخل دفتر (بدون میزبانی اینترنتی)',
            typicalCompetitor: 'فروشگاه‌ساز ۵ قالبه، دامنه اختصاصی و پنل مشتریان آماده',
          },
          {
            criterion: 'دستیار هوشمند و فرم جذب سرنخ سایت',
            brandyarFree: 'کاملاً آفلاین برای حفظ محرمانگی صددرصدی در دفتر',
            typicalCompetitor: '۱۸ ابزار دستیار هوشمند با رعایت دسترسی‌ها + فرم جذب سرنخ وب‌سایت',
          },
          {
            criterion: 'درگاه پرداخت آنلاین زیبال',
            brandyarFree: 'ثبت کامل دریافت‌های بانکی، کارتخوان، نقد و چک صیادی',
            typicalCompetitor: 'لینک پرداخت آنلاین زیبال مستقیم روی فاکتور و فروشگاه آنلاین',
          },
          {
            criterion: 'امکان تغییر مسیر در آینده',
            brandyarFree: 'انتقال کامل اطلاعات به نسخه ابری در هر زمان',
            typicalCompetitor: 'بکاپ‌گیری محلی یا انتقال به استقرار اختصاصی سازمانی',
          },
        ],
        problemsHeading: 'کدام نسخه برای وضعیت امروز کسب‌وکار شما مناسب‌تر است؟',
        problems: [
          {
            title: 'فریلنسر، مدیر تک‌کاربره یا تیم دفتر (۱ یا ۱۰ تا ۲۵ نفر)',
            before: 'پرداخت اشتراک ماهانه ابری در حالی که همه تیم در یک اتاق کنار هم کار می‌کنند.',
            after: 'تک‌کاربره را با Free رایگان شروع کنید و برای ۱۰ تا ۲۵ کاربر داخل دفتر از لایسنس پرو آفلاین (ماهانه یا سالانه) با دوره تنفس ۱۴ روزه استفاده کنید.',
          },
          {
            title: 'تیم در حال رشد، دورکار یا دارای فروش آنلاین (۱۰ تا ۵۰۰ نفر)',
            before: 'نیاز به دسترسی مدیر و فروشنده‌ها از خارج دفتر یا اتصال مستقیم سایت فروشگاهی به انبار.',
            after: 'کلود را ۳۰ روز رایگان تست کنید تا موبایل، فروشگاه ۵ قالبه، درگاه زیبال و دستیار هوشمند یکجا فعال باشد.',
          },
          {
            title: 'سازمان‌ها و هلدینگ‌های حساس به میزبانی داخلی (۱۰ تا ۵۰۰ نفر)',
            before: 'سیاست‌های امنیتی شرکت اجازه نگهداری اطلاعات روی سرورهای عمومی را نمی‌دهد.',
            after: 'نسخه سازمانی برندیار را به‌صورت Self-Hosted یا در هر مدل دلخواه سازمان خودتان راه‌اندازی کنید.',
          },
        ],
        featuresHeading: 'امکانات کلیدی که در هر دو نسخه یکسان و کامل‌اند',
        featuresSubheading: 'هنگام مهاجرت از دسکتاپ به ابری هیچ چیز عوض نمی‌شود و تیم نیازی به آموزش مجدد ندارد.',
        features: [
          {
            title: 'CRM فارسی و تفکیک مشتریان فروشندگان',
            description: 'برد کانبان فروش، پرونده مشتری، پیش‌فاکتور و محدودیت دسترسی کارشناسان فروش.',
          },
          {
            title: '۱۲ بخش کامل حسابداری دوبل و چک صیادی',
            description: 'دفتر کل، خزانه‌داری، ۶ وضعیت چک صیادی، شناسه مؤدیان و تقویم شمسی.',
          },
          {
            title: 'انبارداری چندانباره و کاردکس کالا',
            description: 'تعریف نامحدود کالا و انبار، حواله بین انبارها و سفارش خرید.',
          },
          {
            title: 'حقوق و پورسانت پلکانی فروش',
            description: '۳ مدل پرداخت، محاسبه خودکار پورسانت پلکانی و فیش حقوقی قابل چاپ.',
          },
          {
            title: 'مدیریت پروژه و قراردادهای مرحله‌ای',
            description: 'برد کانبان، تایمر ثبت زمان کارکرد و صدور فاکتور فازهای قرارداد.',
          },
          {
            title: 'انتقال دوطرفه و بدون دردسر اطلاعات',
            description: 'هر زمان خواستید بدون پاک شدن سوابق از آفلاین به ابری یا برعکس منتقل شوید.',
          },
        ],
        relatedHeading: 'آماده انتخاب و شروع کار هستید؟',
        relatedLinks: [
          {
            routeId: 'module-offline-lan',
            title: 'معرفی کامل نسخه آفلاین و شبکه دفتر',
            description: 'نحوه کار حالت میزبان شبکه داخلی و بکاپ محلی بدون سرور اضافه.',
          },
          {
            routeId: 'download',
            title: 'دانلود رایگان نسخه دسکتاپ',
            description: 'نصاب مستقیم ویندوز، مک و لینوکس.',
          },
          {
            routeId: 'pricing',
            title: 'محاسبه‌گر زنده تعرفه تومانی',
            description: 'محاسبه دقیق هزینه نسخه ابری و سازمانی بر اساس تعداد کاربران.',
          },
          {
            routeId: 'docs-documentation',
            title: 'راهنمای راه‌اندازی شبکه دفتر و انتقال ابری',
            description: 'آموزش مرحله‌به‌مرحله نصب شبکه داخلی و استقرار سازمانی.',
          },
        ],
        faqs: [
          {
            question: 'می‌توانم ۶ ماه رایگان با دسکتاپ آفلاین کار کنم و بعد به نسخه ابری بروم؟',
            answer: 'بله؛ انتقال دوطرفه اطلاعات در برندیار طوری طراحی شده که کل مشتریان، فاکتورها، موجودی انبار و اسناد مالی بدون نقص منتقل می‌شوند.',
          },
          {
            question: 'برای شبکه داخلی دفتر باید سرور جداگانه بخریم؟',
            answer: 'خیر؛ یکی از کامپیوترهای فعلی دفتر (ویندوز، مک یا لینوکس) حالت میزبان را روشن می‌کند و تیم ۱۰ تا ۲۵ نفره با لایسنس پرو آفلاین (ماهانه یا سالانه) روی وای‌فای دفتر وصل می‌شوند.',
          },
          {
            question: 'فروشگاه‌ساز ۵ قالبه و درگاه زیبال در کدام نسخه فعال است؟',
            answer: 'فروشگاه‌ساز آنلاین، پنل مشتریان، درگاه زیبال، فرم جذب سرنخ وب‌سایت و دستیار هوشمند مخصوص کلود (با ۳۰ روز تست رایگان) و سازمانی است.',
          },
          {
            question: 'شرکت‌های بزرگ می‌توانند نسخه ابری را روی سرور خودشان نصب کنند؟',
            answer: 'بله؛ در پلن سازمانی (Enterprise) استقرار به‌صورت اختصاصی (Self-Hosted) یا هر مدل متناسب با نیاز سازمان انجام می‌شود. برای برآورد هزینه با ما تماس بگیرید.',
          },
        ],
        closingHeading: 'با خیال راحت شروع کنید؛ مسیر رشدتان همیشه باز است.',
        closingBody: 'نسخه آفلاین را رایگان دانلود کنید یا ۳۰ روز نسخه ابری را رایگان بسنجید.',
      },
    },
  },

  // FA-ONLY Comparison 1: Brandyar Storefront vs WordPress + WooCommerce
  'compare-wordpress-store': {
    routeId: 'compare-wordpress-store',
    kind: 'compare',
    screenshotKey: 'inventory',
    locales: {
      fa: {
        eyebrow: 'مقایسه · فروشگاه‌ساز برندیار در برابر وردپرس و ووکامرس',
        h1: 'فروشگاه‌ساز یکپارچه برندیار در برابر وردپرس و ووکامرس: کدام به‌صرفه‌تر است؟',
        lead: 'ساخت فروشگاه با وردپرس معمولاً با هزینه کم شروع می‌شود، اما خیلی زود درگیر خرید افزونه‌های جداگانه، خطای اتصال به حسابداری، کندی هاست و خطر هک افزونه‌ها می‌شوید. در برندیار فروشگاه آنلاین ۵ قالبه مستقیماً روی انبار، CRM و حسابداری دوبل شما سوار است.',
        highlights: [
          { value: 'صفر افزونه واسط', label: 'فروشگاه، انبار و حسابداری از روز اول یکپارچه‌اند' },
          { value: 'بدون دغدغه هاست', label: 'سرعت بالا، امنیت مدیریت‌شده و اتصال دامنه اختصاصی' },
          { value: '۳۰ روز تست رایگان', label: 'هر ۵ قالب فروشگاهی و B2B را رایگان امتحان کنید' },
        ],
        comparisonColA: 'فروشگاه‌ساز یکپارچه برندیار',
        comparisonColB: 'وردپرس + ووکامرس + افزونه‌ها',
        freeComparisonHeading: 'مقایسه واقعی فروشگاه برندیار با وردپرس و ووکامرس',
        freeComparisonSubheading: 'به هزینه‌های پنهان نگهداری، اتصال به حسابداری و مدیریت انبار دقت کنید:',
        freeComparisonRows: [
          {
            criterion: 'اتصال به انبار چندانباره و حسابداری دوبل',
            brandyarFree: 'داخلی و لحظه‌ای بدون نیاز به هیچ رابط یا افزونه جداگانه',
            typicalCompetitor: 'نیازمند خرید نرم‌افزار حسابداری جدا + افزونه رابط پولی با خطای همگام‌سازی',
          },
          {
            criterion: 'مدیریت سفارش حضوری و اینترنتی هم‌زمان',
            brandyarFree: 'مغازه و سایت روی یک موجودی واحد؛ صفر فروش کالای ناموجود',
            typicalCompetitor: 'فروش حضوری باید دستی در سایت کم شود یا منتظر همگام‌سازی ساعتی بمانید',
          },
          {
            criterion: 'هزینه هاست، قالب و نگهداری فنی',
            brandyarFree: 'همه در یک اشتراک شفاف با ۵ قالب آماده و دامنه اختصاصی',
            typicalCompetitor: 'هزینه جداگانه هاست، قالب، افزونه‌های سالانه و پشتیبان فنی وردپرس',
          },
          {
            criterion: 'امنیت و تداخل آپدیت‌ها',
            brandyarFree: 'یکپارچه و بدون تداخل افزونه‌های متفرقه',
            typicalCompetitor: 'خطر از کار افتادن سبد خرید یا درگاه بعد از آپدیت قالب و افزونه‌ها',
          },
          {
            criterion: 'درگاه زیبال، فاکتور رسمی و سامانه مؤدیان',
            brandyarFree: 'درگاه زیبال، سند حسابداری خودکار و شناسه مؤدیان به‌صورت یکجا',
            typicalCompetitor: 'نصب افزونه جداگانه برای درگاه، فاکتور و خروجی مالیاتی',
          },
          {
            criterion: 'فروش عمده (B2B) و پنل مشتریان',
            brandyarFree: 'قالب تخصصی کاتالوگ عمده‌فروشی و پنل مشتریان با مشاهده مانده حساب',
            typicalCompetitor: 'نیازمند چند افزونه سنگین B2B و کاستوم‌سازی پرهزینه',
          },
        ],
        problemsHeading: 'چه زمانی فروشگاه برندیار انتخاب هوشمندانه‌تری از وردپرس است؟',
        problems: [
          {
            title: 'وقتی هم فروش حضوری/تلفنی دارید و هم فروش آنلاین',
            before: 'تایپ دستی سفارش‌های سایت در حسابداری و آپدیت دستی موجودی کالاها روی ووکامرس.',
            after: 'انبار، CRM، فاکتور حضوری و سایت فروشگاهی همه یک سیستم واحد هستند.',
          },
          {
            title: 'وقتی وقت و نیروی فنی برای نگهداری سایت ندارید',
            before: 'درگیری دائمی با کندی سایت، خطای افزونه درگاه پرداخت و پیام به طراح سایت.',
            after: 'تمرکزتان ۱۰۰ درصد روی فروش و تأمین کالاست و زیرساخت فروشگاه همیشه آماده و سریع است.',
          },
          {
            title: 'وقتی علاوه بر مشتری خرد، همکار و خریدار عمده (B2B) دارید',
            before: 'ساختن لیست قیمت و پنل پیگیری فاکتور برای همکاران در وردپرس بسیار پیچیده و هزینه‌بر است.',
            after: 'قالب کاتالوگ B2B و پنل اختصاصی مشتریان آماده و متصل به مانده حساب هر مشتری است.',
          },
        ],
        featuresHeading: 'امکانات آماده فروشگاه آنلاین برندیار',
        featuresSubheading: 'همراه با CRM، انبارداری چندانباره و ۱۲ بخش حسابداری دوبل در یک پلن.',
        features: [
          {
            title: '۵ قالب آماده فروشگاهی و عمده‌فروشی',
            description: 'قالب‌های تمیز، سریع و موبایل‌پسند برای خرده‌فروشی، برند تخصصی و کاتالوگ B2B.',
          },
          {
            title: 'کسر لحظه‌ای از انبار انتخابی',
            description: 'به محض ثبت سفارش اینترنتی، موجودی از انبار کم شده و کاردکس کالا ثبت می‌شود.',
          },
          {
            title: 'پرداخت آنلاین با درگاه زیبال',
            description: 'تسویه مستقیم سفارش و صدور خودکار سند دریافت در خزانه‌داری و دفتر کل.',
          },
          {
            title: 'اتصال دامنه اختصاصی برند شما',
            description: 'فروشگاه روی آدرس اینترنتی خودتان با سئوی استاندارد بالا می‌آید.',
          },
          {
            title: 'پرونده واحد مشتری آنلاین و حضوری',
            description: 'مشتری چه در سایت خرید کند و چه تلفنی، تمام سفارش‌هایش در یک پرونده CRM جمع می‌شود.',
          },
          {
            title: 'بدون محدودیت رشد به نسخه سازمانی',
            description: 'همراه با اتوماسیون، وب‌هوک n8n، دستیار هوشمند و پشتیبانی تا ۵۰۰ کاربر.',
          },
        ],
        relatedHeading: 'صفحات مرتبط برای راه‌اندازی فروشگاه آنلاین یکپارچه',
        relatedLinks: [
          {
            routeId: 'module-storefront',
            title: 'معرفی کامل فروشگاه‌ساز برندیار',
            description: 'آشنایی با ۵ قالب آماده، دامنه اختصاصی و پنل مشتریان.',
          },
          {
            routeId: 'solution-retail',
            title: 'راهکار فروشگاه‌های حضوری و آنلاین‌شاپ‌ها',
            description: 'هماهنگی کامل مغازه، انبار و فروش اینترنتی.',
          },
          {
            routeId: 'module-inventory',
            title: 'انبارداری چندانباره و کاردکس کالا',
            description: 'مدیریت دقیق موجودی متصل به فروشگاه آنلاین.',
          },
          {
            routeId: 'pricing',
            title: '۳۰ روز تست رایگان نسخه ابری',
            description: 'فروشگاهتان را رایگان بسازید و قبل از پرداخت زنده ببینید.',
          },
        ],
        faqs: [
          {
            question: 'آیا فروشگاه‌ساز برندیار هزینه جداگانه روی اشتراک ابری دارد؟',
            answer: 'خیر؛ فروشگاه‌ساز ۵ قالبه و پنل مشتریان بخشی از کلود برندیار هستند و هزینه جداگانه بابت فروشگاه‌ساز یا افزونه اتصال به حسابداری پرداخت نمی‌کنید.',
          },
          {
            question: 'اگر سایت وردپرسی برای وبلاگ داشته باشیم می‌توانیم فروشگاه را روی ساب‌دامین برندیار بیاوریم؟',
            answer: 'بله؛ می‌توانید دامنه اصلی یا یک ساب‌دامین مثل shop.yourdomain.ir را مستقیم به فروشگاه برندیار متصل کنید.',
          },
          {
            question: 'آیا سئوی صفحات محصول در فروشگاه برندیار استاندارد است؟',
            answer: 'بله؛ ساختار صفحات فروشگاه با آدرس‌های تمیز، سرعت بالا و تگ‌های سئوی استاندارد آماده ایندکس در گوگل است.',
          },
          {
            question: 'چطور قبل از تصمیم‌گیری قالب‌ها را ببینیم؟',
            answer: 'با شروع تست رایگان ۳۰ روزه نسخه ابری، ظرف چند دقیقه می‌توانید کالاهایتان را اضافه کنید و هر ۵ قالب را امتحان نمایید.',
          },
        ],
        closingHeading: 'به‌جای درگیری با افزونه‌ها، مستقیم بفروشید و انبارتان را دقیق نگه دارید.',
        closingBody: '۳۰ روز نسخه ابری برندیار را رایگان تست کنید و فروشگاهتان را روی موجودی واقعی انبار بالا بیاورید.',
      },
    },
  },

  // FA-ONLY Comparison 2: All-in-One Brandyar vs Separate CRM + Accounting + Inventory
  'compare-all-in-one': {
    routeId: 'compare-all-in-one',
    kind: 'compare',
    screenshotKey: 'overview',
    locales: {
      fa: {
        eyebrow: 'مقایسه · پلتفرم یکپارچه در برابر نرم‌افزارهای جدا از هم',
        h1: 'چرا یکپارچه بودن CRM، انبار و حسابداری از خرید ۳ نرم‌افزار جدا هوشمندانه‌تر است؟',
        lead: 'بسیاری از کسب‌وکارها یک نرم‌افزار برای CRM، یک نرم‌افزار برای حسابداری و انبار، و اکسل را برای پورسانت و پروژه استفاده می‌کنند. نتیجه این پراکندگی، دوباره‌کاری روزانه، پرداخت چند اشتراک و گزارش‌های متناقض است. در برندیار تمام امکانات کسب‌وکار از روز اول به هم وصل‌اند.',
        highlights: [
          { value: 'یک‌بار ثبت', label: 'سفارش، انبار، پروژه، حسابداری و پورسانت هم‌زمان به‌روز می‌شوند' },
          { value: 'یک اشتراک شفاف', label: 'به‌جای پرداخت هزینه ۳ تا ۶ نرم‌افزار و رابط جداگانه' },
          { value: '۱۴ بخش انتخابی', label: 'فقط بخش‌هایی را که نیاز دارید روشن نگه دارید' },
        ],
        comparisonColA: 'پلتفرم یکپارچه برندیار',
        comparisonColB: 'CRM + حسابداری + انبار جداگانه',
        freeComparisonHeading: 'مقایسه عملکرد واقعی سیستم یکپارچه با نرم‌افزارهای جزیره‌ای',
        freeComparisonSubheading: 'تفاوت فقط در قیمت اشتراک نیست؛ تفاوت اصلی در سرعت تصمیم‌گیری و صفر شدن خطاهای دستی است:',
        freeComparisonRows: [
          {
            criterion: 'مسیر ثبت سفارش تا سند حسابداری',
            brandyarFree: 'یک کلیک: از پیش‌فاکتور تا کسر انبار، پروژه و سند دوبل خودکار',
            typicalCompetitor: 'ثبت در CRM، استعلام تلفنی از انبار و تایپ مجدد فاکتور در حسابداری',
          },
          {
            criterion: 'پرونده واقعی مشتری (۳۶۰ درجه)',
            brandyarFree: 'تماس‌ها، پیش‌فاکتورها، چک‌های صیادی و مانده حساب در یک صفحه',
            typicalCompetitor: 'تماس در CRM است ولی چک و بدهی مشتری فقط در سیستم حسابداری دیده می‌شود',
          },
          {
            criterion: 'محاسبه پورسانت فروش تیم',
            brandyarFree: 'خواندن خودکار فروش هر کارشناس و محاسبه پورسانت پلکانی',
            typicalCompetitor: 'خروجی اکسل از دو نرم‌افزار مختلف و تطبیق دستی در پایان ماه',
          },
          {
            criterion: 'هزینه کل سالانه و آموزش تیم',
            brandyarFree: 'یک محیط آشنا و یک تعرفه (یا Free رایگان تک‌کاربره)',
            typicalCompetitor: 'پرداخت ۳ تا ۵ اشتراک جداگانه + هزینه پشتیبانی و آموزش چند محیط متفاوت',
          },
          {
            criterion: 'دستیار هوشمند و گزارش مدیریتی',
            brandyarFree: 'پرسش یکجا از فروش، نقدینگی و انبار با رعایت سطح دسترسی‌ها',
            typicalCompetitor: 'اطلاعات در جزیره‌های جدا پخش است و داشبورد واحد وجود ندارد',
          },
        ],
        problemsHeading: 'هزینه‌های پنهان نرم‌افزارهای جدا از هم که معمولاً دیر دیده می‌شوند.',
        problems: [
          {
            title: 'ساعات کاری هدررفته برای دوباره وارد کردن اطلاعات',
            before: 'کارشناس فروش یک‌بار فاکتور را در CRM می‌سازد و حسابدار دوباره همان ردیف‌ها را در حسابداری تایپ می‌کند.',
            after: 'در برندیار هر اطلاعاتی فقط یک‌بار وارد می‌شود و در تمام بخش‌های مرتبط اثر می‌گذارد.',
          },
          {
            title: 'گزارش‌های متناقض در جلسه مدیران',
            before: 'گزارش فروش CRM یک عدد می‌گوید، انبار عدد دوم و حسابداری عدد سوم!',
            after: 'کل شرکت از یک منبع حقیقت واحد گزارش می‌گیرد؛ عدد فروش، انبار و ترازنامه همیشه دقیقاً یکسان است.',
          },
          {
            title: 'ترس از شلوغی نرم‌افزارهای جامع',
            before: 'تصور اینکه نرم‌افزار یکپارچه حتماً پیچیده، سنگین و پر از منوهای بی‌استفاده است.',
            after: 'در برندیار هر ۱۴ بخش امکانات با یک کلید خاموش و روشن می‌شوند؛ با ۳ بخش ساده شروع کنید و هم‌گام با رشد شرکت گسترش دهید.',
          },
        ],
        featuresHeading: 'یکپارچگی واقعی بدون پیچیدگی نرم‌افزارهای قدیمی',
        featuresSubheading: 'هر بخش به‌تنهایی قدرتمند است و در کنار هم سرعت شرکت را چند برابر می‌کند.',
        features: [
          {
            title: 'CRM متصل به موجودی واقعی انبار',
            description: 'فروشنده هنگام صدور پیش‌فاکتور موجودی دقیق هر انبار و مانده حساب مشتری را می‌بیند.',
          },
          {
            title: 'حسابداری دوبل بدون نیاز به ثبت دستی فاکتورها',
            description: 'فاکتور، دریافت زیبال و چک صیادی مستقیم سند دوبل دقیق تولید می‌کنند.',
          },
          {
            title: 'فروش هم‌زمان کالا و خدمات',
            description: 'یک سفارش می‌تواند هم کالا از انبار کم کند و هم پروژه خدماتی بسازد.',
          },
          {
            title: 'پورسانت پلکانی متصل به فروش قطعی',
            description: 'عملکرد فروشنده‌ها بدون انتقال دستی وارد لیست حقوق و فیش حقوقی می‌شود.',
          },
          {
            title: 'فروشگاه آنلاین ۵ قالبه بدون افزونه واسط',
            description: 'سفارش اینترنتی مستقیم در همان انبار و حسابداری می‌نشیند.',
          },
          {
            title: 'قابل استفاده آفلاین، شبکه دفتر و ابری',
            description: 'بدون قفل اجباری؛ با دسکتاپ رایگان شروع کنید یا ۳۰ روز نسخه ابری را رایگان بسنجید.',
          },
        ],
        relatedHeading: 'آشنایی بیشتر با معماری یکپارچه برندیار',
        relatedLinks: [
          {
            routeId: 'product-overview',
            title: 'چرخه ۵ مرحله‌ای از سرنخ تا سند حسابداری',
            description: 'ببینید چطور تمام بخش‌ها با یک تأیید سفارش هم‌زمان کار می‌کنند.',
          },
          {
            routeId: 'product-modules',
            title: 'بررسی کامل امکانات برندیار',
            description: 'مشاهده جزئیات و زیربخش‌های تمام امکانات قابل انتخاب.',
          },
          {
            routeId: 'free',
            title: 'شروع رایگان تک‌کاربره آفلاین رایگان',
            description: 'همه بخش‌های اصلی برای ۱ کاربر آفلاین برای همیشه رایگان هستند.',
          },
          {
            routeId: 'pricing',
            title: 'مقایسه هزینه کل با ماشین‌حساب تومانی',
            description: 'محاسبه دقیق تعرفه بر اساس تعداد کاربران شما.',
          },
        ],
        faqs: [
          {
            question: 'اگر فعلاً فقط به CRM و حسابداری نیاز داشته باشیم، بقیه امکانات مزاحم کار نمی‌شوند؟',
            answer: 'خیر؛ هر ۱۴ بخش امکانات قابل خاموش و روشن کردن هستند و با انتخاب قالب آماده هنگام شروع، فقط بخش‌های مورد نیاز شما در منو نمایش داده می‌شوند.',
          },
          {
            question: 'آیا یکپارچگی باعث نمی‌شود بخش حسابداری یا CRM سطحی باشد؟',
            answer: 'خیر؛ بخش مالی شامل ۱۲ زیربخش کامل حسابداری دوبل، چک صیادی و سامانه مؤدیان است و CRM نیز تفکیک فروشندگان، برد کانبان و پرونده ۳۶۰ درجه کامل دارد.',
          },
          {
            question: 'تیم‌های کوچک چطور می‌توانند بدون ریسک امتحان کنند؟',
            answer: 'نسخه رایگان برای ۱ کاربر آفلاین برای همیشه رایگان است، نسخه ابری ۳۰ روز تست رایگان بدون کارت بانکی دارد و برای تیم‌های ۱۰ تا ۲۵ نفره داخل دفتر لایسنس پرو آفلاین (ماهانه یا سالانه) ارائه می‌شود.',
          },
          {
            question: 'امکان اتصال برندیار به ابزارهای دیگر شرکت مثل n8n وجود دارد؟',
            answer: 'بله؛ با ۵ رویداد وب‌هوک، فرم عمومی جذب سرنخ، کلیدهای API و سرور MCP به‌راحتی به سایر ابزارهای شرکت متصل می‌شود.',
          },
        ],
        closingHeading: 'یک نرم‌افزار آرام و یکپارچه به‌جای پنج ابزار پراکنده.',
        closingBody: '۳۰ روز نسخه ابری را رایگان امتحان کنید یا نسخه رایگان را رایگان دانلود نمایید.',
      },
    },
  },

  // EN-ONLY Comparison 1: Brandyar vs Odoo
  'compare-odoo': {
    routeId: 'compare-odoo',
    kind: 'compare',
    screenshotKey: 'overview',
    locales: {
      en: {
        eyebrow: 'Compare · Brandyar vs Odoo',
        h1: 'Brandyar vs Odoo: calmer UX, native offline desktop, and zero implementation drag.',
        lead: 'Odoo is powerful, but small and mid-size teams often face months of consultant setup, per-app pricing jumps, and cloud-only friction. Brandyar delivers 14 tightly connected business features out of the box, stays free forever offline solo, scales to Pro (Offline, 10–25 seats monthly/annual) or Cloud, and starts cleanly in minutes.',
        highlights: [
          { value: 'Minutes to Launch', label: '5 built-in starter templates, zero consultant fees' },
          { value: 'Offline & LAN Native', label: 'Free offline forever; Pro (Offline) for 10–25 office seats' },
          { value: 'All Features Included', label: 'No surprise jump from "One App Free" to full paid suite' },
        ],
        comparisonColA: 'Brandyar',
        comparisonColB: 'Odoo',
        freeComparisonHeading: 'Honest side-by-side: Brandyar vs Odoo.',
        freeComparisonSubheading: 'Where Odoo fits heavy custom enterprise builds, Brandyar wins on speed, clarity, and local ownership.',
        freeComparisonRows: [
          {
            criterion: 'Free Tier Scope',
            brandyarFree: 'All core features free forever offline for 1 solo user',
            typicalCompetitor: 'One App Free only; adding a 2nd app converts every user to paid plans',
          },
          {
            criterion: 'Offline Desktop & Office LAN',
            brandyarFree: 'Native Windows, macOS & Linux app with 1-click Office Wi-Fi LAN mode',
            typicalCompetitor: 'Requires a web server or complex self-hosted Linux stack',
          },
          {
            criterion: 'Setup & Implementation Time',
            brandyarFree: 'Pick 1 of 5 templates and start operating in minutes',
            typicalCompetitor: 'Often requires paid implementation partners and module configuration',
          },
          {
            criterion: 'Sales Commission Payroll',
            brandyarFree: 'Built-in Flat, Marginal & Non-Marginal tiered commission formulas',
            typicalCompetitor: 'Requires custom studio work or third-party marketplace modules',
          },
          {
            criterion: '3-Level Row-Level Data Scope (Own / Dept / All)',
            brandyarFree: 'Built-in server-enforced Own, HR Department, or All scope across CRM, tasks, exports & AI Copilot',
            typicalCompetitor: 'Requires technical record-rule configuration per model',
          },
          {
            criterion: 'Global Tax & E-Invoicing',
            brandyarFree: 'PEPPOL UBL 2.1 XML, EU VAT Reverse Charge, ZATCA QR & Stripe/PayPal native',
            typicalCompetitor: 'Varies by localization packages and enterprise tier',
          },
        ],
        problemsHeading: 'Why growing teams pick Brandyar when evaluating Odoo.',
        problems: [
          {
            title: 'The "One App Free" pricing surprise',
            before: 'Starting free with CRM, then discovering that turning on Accounting and Inventory immediately multiplies monthly costs.',
            after: 'All 14 toggleable feature areas are included transparently from day one—Free offline forever, Pro (Offline, 10–25 seats), or 30 days free on Cloud.',
          },
          {
            title: 'Weeks spent configuring basic workflows',
            before: 'Hiring consultants just to connect quotes, multi-warehouse stock, and double-entry books cleanly.',
            after: 'Brandyar’s 5-stage connected flow works out of the box with zero custom scripting.',
          },
          {
            title: 'Cluttered interfaces that slow down sales teams',
            before: 'Dozens of nested menus and technical forms that reps avoid updating.',
            after: 'Calm, Apple-minimal interface where every unused feature area can be toggled off cleanly.',
          },
        ],
        featuresHeading: 'Everything connected cleanly without marketplace sprawl.',
        featuresSubheading: 'Built as one cohesive product instead of dozens of loosely coupled plugins.',
        features: [
          {
            title: '14 Toggleable First-Party Features',
            description: 'CRM, Hybrid Sales, 12-Part Finance, Multi-Warehouse Stock, Projects, HR Commissions, and Storefront.',
          },
          {
            title: 'Native Desktop & Office LAN Mode',
            description: 'Work offline solo for free or sync 10–25 office PCs on Pro (Offline) over Wi-Fi with zero IT overhead.',
          },
          {
            title: 'Built-In 5-Theme Storefront',
            description: 'Launch retail or B2B wholesale online stores synced live to inventory with no extra connector apps.',
          },
          {
            title: 'Permission-Aware AI Copilot & MCP',
            description: '18 live AI Copilot tools plus a 6-tool JSON-RPC MCP server for Claude Desktop and Cursor.',
          },
          {
            title: 'Strict Double-Entry Accounting',
            description: 'Automated Debit === Credit journals, multi-currency FX gain/loss, checks, and live Balance Sheets.',
          },
          {
            title: 'Flexible Enterprise Self-Hosting',
            description: 'Need full infrastructure control? Deploy Brandyar Enterprise self-hosted or in any setup tailored to your organization.',
          },
        ],
        relatedHeading: 'Compare further or test Brandyar live.',
        relatedLinks: [
          {
            routeId: 'compare-zoho',
            title: 'Brandyar vs Zoho',
            description: 'See how one unified core compares to stitching together multiple Zoho apps.',
          },
          {
            routeId: 'free',
            title: 'Free Offline Desktop Edition',
            description: 'Try all core features offline solo for $0 forever; upgrade to Pro (Offline) anytime.',
          },
          {
            routeId: 'pricing',
            title: 'Transparent Seat Pricing Calculator',
            description: 'Base + extra seat pricing with a 30-day free Cloud trial.',
          },
          {
            routeId: 'product-overview',
            title: 'Brandyar Product Overview',
            description: 'Inspect the 5-stage connected flow and 5 starter templates.',
          },
        ],
        faqs: [
          {
            question: 'Does Brandyar charge extra per feature or app like some ERP platforms?',
            answer: 'No. Every plan includes all toggleable core features for that deployment tier with simple Base + Extra Seat pricing.',
          },
          {
            question: 'Can we run Brandyar without hiring an ERP implementation consultant?',
            answer: 'Yes. Brandyar is designed for self-serve onboarding in minutes using 5 ready-made business templates.',
          },
          {
            question: 'How does Brandyar handle self-hosting compared to Odoo Community/Enterprise?',
            answer: 'Solo users get Free offline forever; 10–25 seat offices use Pro (Offline) monthly/annual Ed25519 licensing; larger teams can contact us for self-hosted or custom Enterprise deployments.',
          },
          {
            question: 'Can we test Cloud before deciding?',
            answer: 'Yes. Cloud includes a full 30-day free trial with zero credit card required.',
          },
        ],
        closingHeading: 'Get unified ERP power without the ERP implementation headache.',
        closingBody: 'Start your 30-day free Cloud trial, download Free offline, or equip 10–25 seats on Pro (Offline).',
      },
    },
  },

  // EN-ONLY Comparison 2: Brandyar vs Zoho
  'compare-zoho': {
    routeId: 'compare-zoho',
    kind: 'compare',
    screenshotKey: 'pipeline',
    locales: {
      en: {
        eyebrow: 'Compare · Brandyar vs Zoho',
        h1: 'Brandyar vs Zoho: one unified workspace instead of syncing separate apps.',
        lead: 'Zoho splits your business across Zoho CRM, Zoho Books, Zoho Inventory, Zoho Projects, and Zoho Payroll, each with its own UI and sync bridges. Brandyar unites all 14 business features inside one calm system that also runs 100% offline on Desktop & Office LAN.',
        highlights: [
          { value: '1 Unified App', label: 'No sync delays between CRM, Books, Inventory & Projects' },
          { value: 'Offline & LAN Ready', label: 'Free offline forever · Pro (Offline) for 10–25 seats' },
          { value: 'Built-In Commissions', label: 'Tiered sales commission payroll natively connected to CRM' },
        ],
        comparisonColA: 'Brandyar',
        comparisonColB: 'Zoho Suite (CRM + Books + Inventory)',
        freeComparisonHeading: 'Side-by-side: Brandyar vs Zoho Suite.',
        freeComparisonSubheading: 'See how one native platform compares to wiring together five separate SaaS apps.',
        freeComparisonRows: [
          {
            criterion: 'Architecture & User Experience',
            brandyarFree: 'One unified app, one sidebar, one Customer 360° profile',
            typicalCompetitor: 'Separate apps (CRM, Books, Inventory, Projects) connected via sync bridges',
          },
          {
            criterion: 'Offline Desktop & Office LAN',
            brandyarFree: 'Native Windows, macOS & Linux app working 100% offline and over LAN',
            typicalCompetitor: 'Cloud-only SaaS with no offline desktop or local LAN mode',
          },
          {
            criterion: 'Combined Product + Service Orders',
            brandyarFree: 'One order updates warehouse stock, delivery projects & ledger together',
            typicalCompetitor: 'Requires manual workflows or cross-app automation across CRM, Inventory & Projects',
          },
          {
            criterion: 'Sales Commission Payroll',
            brandyarFree: 'Native Flat, Marginal & Non-Marginal commission tiers tied straight to deals',
            typicalCompetitor: 'Requires spreadsheets or external commission add-ons',
          },
          {
            criterion: 'Self-Hosting & Data Sovereignty',
            brandyarFree: 'Offline Desktop, Managed Cloud, or Custom Enterprise',
            typicalCompetitor: 'Vendor-hosted cloud only',
          },
          {
            criterion: 'Free Starting Point',
            brandyarFree: 'Free (1 seat offline forever) · Pro (Offline, 10–25 seats) · 30-day Cloud trial',
            typicalCompetitor: 'Fragmented free limits per individual app',
          },
        ],
        problemsHeading: 'Why teams move from multi-app suites to one calm system.',
        problems: [
          {
            title: 'Five browser tabs and five login menus',
            before: 'Jumping between CRM, Books, Inventory, and Projects just to answer one customer question.',
            after: 'Every call note, open quote, active project, stock shipment, and invoice sits in one Customer 360° profile.',
          },
          {
            title: 'Sync glitches between CRM and accounting',
            before: 'Duplicate customer records or failed invoice syncs between separate apps.',
            after: 'Orders, warehouses, and double-entry books live inside one unified workspace so data never drifts.',
          },
          {
            title: 'Zero offline fallback or self-hosted option',
            before: '100% dependent on vendor cloud uptime and subscription pricing changes.',
            after: 'Run free locally on Desktop & LAN, scale on Cloud, or contact us for a tailored Enterprise setup.',
          },
        ],
        featuresHeading: 'One calm interface covering every department.',
        featuresSubheading: 'Simple enough for a 2-person studio, structured enough for a 500-seat enterprise.',
        features: [
          {
            title: 'Customer 360° CRM with 3-Level Data Scope',
            description: 'Visual pipeline, public web lead forms, editable LTV, and server-enforced 3-level Data Scope (own, department, all).',
          },
          {
            title: '12-Part Double-Entry Accounting',
            description: 'General Ledger, multi-currency FX gain/loss, checks, Stripe & PayPal links, and Balance Sheets.',
          },
          {
            title: 'PEPPOL UBL 2.1 & ZATCA QR Ready',
            description: 'Global tax compliance for EU, UK, US, UAE, and Saudi Arabia built right in.',
          },
          {
            title: 'Multi-Warehouse Stock & 5-Theme Storefront',
            description: 'Real-time warehouse Kardex synced directly to a built-in retail or B2B online store.',
          },
          {
            title: 'Projects, Time Tracking & Contracts',
            description: 'Kanban boards, live timer, unbilled value tracking, and milestone contract invoicing.',
          },
          {
            title: 'AI Copilot & Open MCP Server',
            description: '18 audited AI tools respecting every permission plus 6 MCP tools for Claude Desktop and Cursor.',
          },
        ],
        relatedHeading: 'Explore Brandyar vs other options.',
        relatedLinks: [
          {
            routeId: 'compare-odoo',
            title: 'Brandyar vs Odoo',
            description: 'Compare launch speed, offline desktop support, and pricing transparency.',
          },
          {
            routeId: 'compare-offline-vs-cloud',
            title: 'Offline Desktop vs Cloud',
            description: 'See how Brandyar gives you complete deployment freedom.',
          },
          {
            routeId: 'module-crm',
            title: 'Explore Brandyar CRM',
            description: 'See pipelines, rep privacy, and 1-click order conversion.',
          },
          {
            routeId: 'pricing',
            title: '30-Day Free Cloud Trial',
            description: 'Transparent seat pricing with all 14 feature areas included.',
          },
        ],
        faqs: [
          {
            question: 'Do I have to configure sync connectors between Brandyar CRM and Accounting?',
            answer: 'No. CRM, Sales, Inventory, Projects, HR, and Double-Entry Accounting are built as one native system with zero connectors or sync lag.',
          },
          {
            question: 'Can we start with just CRM and Accounting and hide other features?',
            answer: 'Yes. Toggle any of the 14 feature areas on or off anytime without losing data.',
          },
          {
            question: 'Does Brandyar work offline unlike cloud-only suites?',
            answer: 'Yes. Brandyar runs 100% offline solo for free on Windows, macOS, and Linux, and syncs 10–25 office PCs over Wi-Fi on Pro (Offline) monthly or annual licensing.',
          },
          {
            question: 'How long is the Cloud free trial?',
            answer: '30 full days with zero credit card required.',
          },
        ],
        closingHeading: 'Trade five disconnected apps for one calm business platform.',
        closingBody: 'Start your 30-day free Cloud trial today or download Brandyar Desktop free.',
      },
    },
  },
};
