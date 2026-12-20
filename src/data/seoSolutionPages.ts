import type { SeoLandingPageSpec } from './seoFreePages';

export const SEO_SOLUTION_PAGES: Record<
  'solution-sales-teams' | 'solution-wholesale' | 'solution-agencies' | 'solution-retail',
  SeoLandingPageSpec
> = {
  'solution-sales-teams': {
    routeId: 'solution-sales-teams',
    kind: 'solution',
    screenshotKey: 'pipeline',
    locales: {
      en: {
        eyebrow: 'Solutions · Multi-Rep Sales Teams',
        h1: 'Software for multi-rep sales teams with rep privacy and tiered commissions.',
        lead: 'Give every account executive a fast pipeline without exposing your whole customer list. Brandyar combines Kanban deal tracking, 3-level Row-Level Data Scope (own, department, all), Central Tasks & Calendar, instant PDF quotes, and automatic tiered sales commission payroll in one workspace.',
        highlights: [
          { value: '3-Level Data Scope', label: 'Own, HR Department, or All enforced across search, tasks & AI' },
          { value: 'Auto Commissions', label: 'Flat, marginal & non-marginal tiers tied to closed deals' },
          { value: 'Up to 500 Reps', label: 'Start free solo offline, scale to Pro (Offline, 10–25) or Cloud' },
        ],
        problemsHeading: 'Built around the real bottlenecks of growing sales floors.',
        problems: [
          {
            title: 'Reps seeing or exporting the full customer book',
            before: 'Shared spreadsheets and basic CRMs let any departing rep download every lead and price quote.',
            after: 'Assign 3-level Row-Level Data Scope (Own, Own HR Department, or All) so reps see their own accounts, sales managers oversee their department, and executives see the full board.',
          },
          {
            title: 'Slow quote turnaround while waiting on finance',
            before: 'Reps wait hours for someone else to check stock and generate an official PDF quote.',
            after: 'Reps check real-time warehouse availability, issue branded quotes in seconds, and convert approved deals to orders in one click.',
          },
          {
            title: 'End-of-month commission spreadsheets',
            before: 'Two days of manual Excel reconciliation and disputes over progressive sales tiers.',
            after: 'Verified orders and collected invoices flow automatically into Brandyar HR to compute exact tiered commissions and printable payslips.',
          },
        ],
        featuresHeading: 'The exact toolkit high-velocity sales organizations run on.',
        featuresSubheading: 'Start clean with the Sales Team template and turn on more modules whenever you grow.',
        features: [
          {
            title: 'Kanban Pipeline & Weighted Forecasts',
            description: 'See open deals by rep, stage conversion rates, and probability-weighted revenue for the month.',
          },
          {
            title: 'Server-Enforced Sales Privacy',
            description: 'Keep each salesperson strictly inside their assigned pipeline across every screen and AI Copilot prompt.',
          },
          {
            title: 'Public Website Lead Forms',
            description: 'Route incoming inquiries directly from your website into CRM stages with instant rep notifications.',
          },
          {
            title: 'One-Click Quote to Confirmed Order',
            description: 'Convert approved quotes directly into stock reservations, invoices, and delivery tasks.',
          },
          {
            title: 'Tiered Sales Commission Payroll',
            description: 'Compute Fixed + Commission or Pure Commission using Flat, Marginal, or Non-Marginal brackets automatically.',
          },
          {
            title: 'Automated Deal Alerts & Webhooks',
            description: 'Notify managers on deal.won or send lead.captured webhooks directly to n8n, Zapier, or Slack.',
          },
        ],
        relatedHeading: 'Explore related modules & comparison guides.',
        relatedLinks: [
          {
            routeId: 'module-crm',
            title: 'Brandyar CRM Platform',
            description: 'Deep dive into Customer 360°, pipelines, and lead capture forms.',
          },
          {
            routeId: 'module-hr-payroll',
            title: 'Sales Commission & HR Payroll',
            description: 'See how flat, marginal, and non-marginal commission tiers work.',
          },
          {
            routeId: 'free-crm',
            title: 'Free CRM (1 Offline Seat Forever)',
            description: 'Start offline for $0 forever, or upgrade to Pro (Offline, 10–25 seats) with rep privacy included.',
          },
          {
            routeId: 'compare-spreadsheets',
            title: 'Replace Sales Spreadsheets with Brandyar',
            description: 'Compare messy shared sheets against one connected sales workflow.',
          },
        ],
        faqs: [
          {
            question: 'Can sales reps and department managers be scoped to their own records or team?',
            answer: 'Yes. Brandyar enforces 3-level server-side Row-Level Data Visibility Scope (own, department, or all) so reps see only their own records, department managers see their HR department, and executives see the full organization.',
          },
          {
            question: 'Does commission calculation work with progressive sales brackets?',
            answer: 'Yes. Brandyar supports Flat rates, Marginal progressive brackets, and Non-Marginal full-volume tiers right inside HR Payroll.',
          },
          {
            question: 'Can outside sales reps use Brandyar from their phone or laptop?',
            answer: 'Yes. Cloud runs cleanly in any desktop or mobile browser with a 30-day free trial, while in-office teams of 10–25 seats can run on Pro (Offline, annual Ed25519 license).',
          },
          {
            question: 'How fast can we switch from Excel or another CRM?',
            answer: 'Pick the Sales Team starter template, import your customer list cleanly, and start issuing quotes and tracking deals on day one.',
          },
        ],
        closingHeading: 'Build a sharper, leak-proof sales floor today.',
        closingBody: 'Start your 30-day free Cloud trial, download Free offline, or equip 10–25 reps on Pro (Offline).',
      },
      fa: {
        eyebrow: 'راهکار تخصصی · تیم‌های فروش چندنفره و مراکز فروش',
        h1: 'نرم‌افزار مدیریت تیم فروش با تفکیک مشتریان فروشندگان و پورسانت پلکانی.',
        lead: 'به کارشناسان فروش سرعت و نظم بدهید بدون آنکه امنیت بانک مشتریان شرکت به خطر بیفتد. برندیار برد کانبان فروش، محدوده مشاهده داده ۳ سطحی (فقط خودش، دپارتمان خودش، کل سازمان)، کارتابل پیگیری و تقویم رنگی و محاسبه خودکار پورسانت پلکانی را در یک محیط یکپارچه کنار هم قرار می‌دهد.',
        highlights: [
          { value: 'دسترسی ۳ سطحی', label: 'فقط خودش، دپارتمان خودش (متصل به HR) یا کل سازمان' },
          { value: 'پورسانت پلکانی خودکار', label: 'محاسبه دقیق سهم فروشندگان بدون خطای اکسل' },
          { value: 'از ۱ تا ۵۰۰ کاربر', label: 'Free رایگان، Pro (Offline, ۱۰ تا ۲۵) یا نسخه ابری' },
        ],
        problemsHeading: 'طراحی‌شده برای حل چالش‌های واقعی تیم‌های فروش در حال رشد.',
        problems: [
          {
            title: 'نگرانی از تداخل فروشنده‌ها و خروج شماره مشتریان',
            before: 'در اکسل مشترک یا نرم‌افزارهای ساده، هر کارشناس به کل لیست مشتریان و قیمت‌های شرکت دسترسی دارد.',
            after: 'با محدوده مشاهده داده ۳ سطحی در سرور، کارشناس فقط پرونده‌های خودش، سرپرست فقط دپارتمان خودش و مدیرعامل کل سازمان را می‌بیند.',
          },
          {
            title: 'تأخیر در ارسال پیش‌فاکتور و استعلام موجودی',
            before: 'فروشنده برای هر استعلام قیمت و موجودی باید با انبار و مالی تماس بگیرد و مشتری سرد می‌شود.',
            after: 'فروشنده موجودی لحظه‌ای انبار را می‌بیند، پیش‌فاکتور تمیز با تقویم شمسی صادر می‌کند و پس از تأیید یک‌کلیک به سفارش تبدیل می‌نماید.',
          },
          {
            title: 'اختلاف پایان ماه روی تارگت و پورسانت پلکانی',
            before: 'چند روز زمان گذاشتن برای جمع زدن فروش هر کارشناس در اکسل و پاسخ دادن به ابهام‌های تیم فروش.',
            after: 'فروش‌های تأییدشده هر فروشنده مستقیم وارد بخش حقوق و پورسانت می‌شود و فیش حقوقی شفاف چاپ می‌گردد.',
          },
        ],
        featuresHeading: 'ابزارهای دقیق یک سازمان فروش منظم و حرفه‌ای',
        featuresSubheading: 'با قالب آماده «تیم فروش» بدون شلوغی شروع کنید و هر زمان خواستید بخش‌های دیگر را روشن نمایید.',
        features: [
          {
            title: 'برد کانبان فروش و پیش‌بینی درآمد ماهانه',
            description: 'مشاهده معاملات باز به تفکیک کارشناس، نرخ تبدیل مراحل و پیش‌بینی فروش قطعی ماه.',
          },
          {
            title: 'تفکیک قطعی مشتریان در کل سیستم و هوش مصنوعی',
            description: 'محدودیت مشاهده اطلاعات سایر همکاران در تمام لیست‌ها، جستجوها و حتی دستیار هوشمند اعمال می‌شود.',
          },
          {
            title: 'فرم جذب سرنخ آنلاین روی وب‌سایت شما',
            description: 'ورود مستقیم درخواست‌های سایت و کمپین‌های تبلیغاتی به قیف فروش همراه با اعلان فوری به کارشناس.',
          },
          {
            title: 'تبدیل یک‌کلیک پیش‌فاکتور به سفارش و فاکتور',
            description: 'بدون دوباره‌کاری، سفارش تأییدشده هم‌زمان انبار و حسابداری دوبل را به‌روز می‌کند.',
          },
          {
            title: '۳ مدل حقوقی و محاسبه خودکار پورسانت پلکانی',
            description: 'پشتیبانی کامل از حقوق ثابت، پورسانت خالص و پایه + پورسانت (ثابت، پلکانی تصاعدی و کل فروش).',
          },
          {
            title: 'اتوماسیون پیگیری و اتصال وب‌هوک به n8n و پیامک',
            description: 'ساخت خودکار کار پیگیری و ارسال اعلان یا پیامک به محض ثبت سرنخ جدید یا بسته شدن معامله.',
          },
        ],
        relatedHeading: 'امکانات و مقایسه‌های مرتبط با تیم‌های فروش',
        relatedLinks: [
          {
            routeId: 'module-crm',
            title: 'صفحه تخصصی نرم‌افزار CRM فارسی',
            description: 'جزئیات کامل پرونده مشتری، قیف فروش و فرم جذب سرنخ.',
          },
          {
            routeId: 'module-hr-payroll',
            title: 'محاسبه پورسانت پلکانی و فیش حقوقی',
            description: 'آشنایی با مدل‌های حقوقی و فرمول‌های پورسانت فروش.',
          },
          {
            routeId: 'free-crm',
            title: 'CRM رایگان تک‌کاربره آفلاین رایگان',
            description: 'شروع رایگان تک‌کاربره آفلاین یا ارتقا به Pro (Offline, ۱۰ تا ۲۵ کاربر) با تفکیک فروشندگان.',
          },
          {
            routeId: 'compare-spreadsheets',
            title: 'جایگزین اکسل برای مدیریت فروش و مشتریان',
            description: 'مقایسه شفاف کار با اکسل در برابر سیستم یکپارچه برندیار.',
          },
        ],
        faqs: [
          {
            question: 'آیا می‌توان دسترسی کارشناسان فروش و مدیران دپارتمان‌ها را از هم جدا کرد؟',
            answer: 'بله. سیستم محدوده مشاهده داده (Row-Level Data Scope) در ۳ سطح «فقط خودش»، «دپارتمان خودش» و «کل سازمان» روی سرور پیاده‌سازی شده است و روی مشتریان، معاملات، فاکتورها، وظایف، جستجو، خروجی اکسل و دستیار هوش مصنوعی اعمال می‌شود.',
          },
          {
            question: 'پورسانت پلکانی برای فروشندگانی که از سقف فروش رد می‌شوند دقیق حساب می‌شود؟',
            answer: 'بله؛ هر دو مدل پورسانت پلکانی تصاعدی (درصد بالاتر روی مازاد سقف) و پلکانی کل فروش به همراه نرخ ثابت به‌صورت خودکار محاسبه می‌شوند.',
          },
          {
            question: 'آیا کارشناسان فروش بیرون از دفتر هم می‌توانند فاکتور و پیگیری ثبت کنند؟',
            answer: 'بله؛ در نسخه ابری برندیار (با ۳۰ روز تست رایگان) از طریق مرورگر موبایل و لپ‌تاپ در هر زمان دسترسی دارند.',
          },
          {
            question: 'انتقال از فایل‌های اکسل فعلی به برندیار چقدر زمان می‌برد؟',
            answer: 'با انتخاب قالب آماده «تیم فروش» و ورود فهرست مشتریان، تیم شما از همان روز اول می‌تواند پیگیری و صدور پیش‌فاکتور را شروع کند.',
          },
        ],
        closingHeading: 'تیم فروشتان را منظم، سریع و بدون نشت اطلاعات مدیریت کنید.',
        closingBody: '۳۰ روز نسخه ابری را رایگان بسنجید، نسخه رایگان را رایگان دانلود کنید یا برای تیم ۱۰ تا ۲۵ نفره Pro (Offline) بگیرید.',
      },
    },
  },

  'solution-wholesale': {
    routeId: 'solution-wholesale',
    kind: 'solution',
    screenshotKey: 'inventory',
    locales: {
      en: {
        eyebrow: 'Solutions · Wholesale, Distribution & B2B Supply',
        h1: 'Unified ERP for wholesalers, distributors, and B2B supply companies.',
        lead: 'Manage multi-warehouse depots, bulk B2B orders, supplier purchase orders, check registers, and double-entry accounting in one fast platform. Publish a dedicated B2B Supply Catalog so repeat buyers order online against live stock.',
        highlights: [
          { value: 'Multi-Warehouse', label: 'Main depot, regional branches & inter-warehouse transfers' },
          { value: 'B2B Supply Catalog', label: 'Dedicated wholesale storefront theme + Customer Portal' },
          { value: 'Checks & Credit', label: '6-state check ledger, aging receivables & live Balance Sheet' },
        ],
        problemsHeading: 'Built for high-volume distribution where stock accuracy protects margin.',
        problems: [
          {
            title: 'Warehouse counts out of sync with sales reps',
            before: 'Field reps promise pallet quantities that were already allocated to another distributor.',
            after: 'Every rep and branch checks live per-warehouse availability before confirming an order.',
          },
          {
            title: 'Tracking post-dated checks and B2B credit balances',
            before: 'Forgetting which distributor has overdue invoices or a bounced check before shipping the next load.',
            after: 'Customer 360° shows open receivables and 6-state checks right alongside order history.',
          },
          {
            title: 'Manual WhatsApp and email repeat orders',
            before: 'Staff spend hours decoding handwritten or emailed SKU lists from regular wholesale accounts.',
            after: 'Enable the built-in B2B Supply Catalog theme and Customer Portal so accounts order directly against real stock.',
          },
        ],
        featuresHeading: 'Everything a distribution business needs from warehouse to balance sheet.',
        featuresSubheading: 'Run locally on Office LAN or sync multiple depots in real time on Cloud.',
        features: [
          {
            title: 'Multi-Warehouse Inventory & Transfers',
            description: 'Control stock across central warehouses and regional depots with balanced inter-warehouse transfers.',
          },
          {
            title: 'Audited Stock Kardex & Purchase Orders',
            description: 'Trace every unit received from suppliers, transferred between depots, or shipped on wholesale invoices.',
          },
          {
            title: 'B2B Supply Catalog & Customer Portal',
            description: 'Give wholesale buyers a clean catalog to submit bulk orders, view invoices, and check balances.',
          },
          {
            title: 'Receivables Aging & 6-State Check Ledger',
            description: 'Monitor overdue distributor accounts and track received and issued checks through clearing.',
          },
          {
            title: 'Double-Entry Finance & Multi-Currency FX',
            description: 'Handle import supplier bills and cross-border wholesale invoices with exact-cent FX gain/loss.',
          },
          {
            title: 'Sales Rep Commission Payroll',
            description: 'Reward wholesale account reps automatically based on verified sales tiers and collected invoices.',
          },
        ],
        relatedHeading: 'Explore core modules for wholesale & distribution.',
        relatedLinks: [
          {
            routeId: 'module-inventory',
            title: 'Multi-Warehouse Inventory & Kardex',
            description: 'Deep dive into warehouses, transfers, Purchase Orders, and low-stock alerts.',
          },
          {
            routeId: 'module-accounting',
            title: 'Double-Entry Accounting & Treasury',
            description: 'Track distributor credit balances, checks, and live P&L.',
          },
          {
            routeId: 'module-storefront',
            title: 'B2B Supply Catalog Storefront',
            description: 'Turn your warehouse catalog into an online B2B ordering portal.',
          },
          {
            routeId: 'compare-odoo',
            title: 'Brandyar vs Odoo for Wholesalers',
            description: 'Compare setup speed, offline capability, and transparent pricing.',
          },
        ],
        faqs: [
          {
            question: 'Can Brandyar track multiple depots and transfers between them?',
            answer: 'Yes. Create unlimited warehouses, allocate orders from specific locations, and record tracked inter-warehouse transfers.',
          },
          {
            question: 'Does Brandyar have a B2B ordering portal for wholesale buyers?',
            answer: 'Yes. Cloud includes a dedicated B2B Supply Catalog storefront theme plus a Customer Portal where buyers review orders and download invoices.',
          },
          {
            question: 'Can we check a distributor’s unpaid balance and checks before approving an order?',
            answer: 'Yes. Every customer profile displays current receivable balance, overdue invoices, and active checks in one screen.',
          },
          {
            question: 'Can our warehouse run offline if internet drops?',
            answer: 'Yes. Brandyar runs 100% offline solo for free, or across 10–25 seats on Office LAN with Pro (Offline) monthly/annual Ed25519 licensing, with seamless transfer to Cloud or a tailored Enterprise setup.',
          },
        ],
        closingHeading: 'Connect every warehouse, distributor, and ledger entry cleanly.',
        closingBody: 'Try Cloud free for 30 days, download Free offline, or deploy Pro (Offline) for 10–25 office seats.',
      },
      fa: {
        eyebrow: 'راهکار تخصصی · شرکت‌های پخش، بازرگانی و عمده‌فروشی',
        h1: 'نرم‌افزار یکپارچه شرکت‌های پخش، بازرگانی و عمده‌فروشی چندانباره.',
        lead: 'انبار مرکزی و شعبه‌ها، ویزیتورها و پورسانت فروش، چک‌های صیادی، سفارش خرید از تأمین‌کنندگان و حسابداری دوبل را در یک سیستم سریع به هم وصل کنید. حتی می‌توانید کاتالوگ آنلاین عمده‌فروشی (B2B) را روی موجودی واقعی انبارتان فعال کنید.',
        highlights: [
          { value: 'انبارداری چندانباره', label: 'انبار مرکزی، پخش، شعبه‌ها و حواله انتقال با کاردکس' },
          { value: 'کاتالوگ آنلاین B2B', label: 'قالب اختصاصی عمده‌فروشی و پنل اختصاصی مشتریان' },
          { value: 'چک صیادی و مؤدیان', label: 'مدیریت ۶ مرحله‌ای چک‌ها، مانده مشتریان و فاکتور رسمی' },
        ],
        problemsHeading: 'طراحی‌شده برای شرکت‌های پخش که دقت انبار و وصول چک‌ها حیاتی است.',
        problems: [
          {
            title: 'مغایرت موجودی بین انبار مرکزی و تیم فروش',
            before: 'ویزیتور یا کارشناس فروش بار را می‌فروشد در حالی که انبار چند ساعت قبل آخرین کارتن را ارسال کرده است.',
            after: 'کل تیم فروش و انبار موجودی دقیق هر انبار را به‌صورت لحظه‌ای می‌بینند و با تأیید سفارش موجودی کم می‌شود.',
          },
          {
            title: 'ریسک فروش اعتباری بدون دیدن چک‌ها و بدهی قبلی',
            before: 'ارسال بار جدید برای مشتری عمده بدون اطلاع از اینکه چک قبلی برگشت خورده یا فاکتور معوق دارد.',
            after: 'در پرونده ۳۶۰ درجه هر مشتری، مانده بدهی، فاکتورهای سررسید گذشته و کل چک‌های صیادی یکجا نمایش داده می‌شود.',
          },
          {
            title: 'سفارش‌گیری شلوغ و دستی در پیام‌رسان‌ها',
            before: 'دریافت عکس لیست سفارش از مغازه‌داران و تایپ دستی ده‌ها ردیف کالا در فاکتور.',
            after: 'با قالب کاتالوگ عمده‌فروشی (B2B) و پنل مشتریان، همکاران مستقیم از روی موجودی واقعی سفارش می‌دهند.',
          },
        ],
        featuresHeading: 'هر آنچه یک مجموعه بازرگانی و پخش از انبار تا ترازنامه نیاز دارد',
        featuresSubheading: 'قابل استفاده روی شبکه داخلی دفتر (آفلاین) یا نسخه ابری برای هماهنگی شعبه‌ها.',
        features: [
          {
            title: 'انبارداری چندانباره و حواله بین انبارها',
            description: 'کنترل دقیق موجودی انبار مرکزی، انبار فروشگاه و شعبه‌ها همراه با ثبت حواله‌های انتقال بدون مغایرت.',
          },
          {
            title: 'کاردکس گردش کالا و سفارش خرید',
            description: 'ردیابی کامل هر رسید خرید، حواله خروج و فاکتور فروش در کاردکس هر کالا همراه با هشدار کمبود موجودی.',
          },
          {
            title: 'کاتالوگ آنلاین B2B و پنل مشتریان',
            description: 'فروشگاه‌ساز داخلی با قالب تخصصی عمده‌فروشی و پنل اختصاصی برای مشاهده فاکتورها و پرداخت با زیبال.',
          },
          {
            title: 'دفتر چک صیادی ۶ مرحله‌ای و مرور حساب‌ها',
            description: 'پیگیری دقیق سررسید چک‌های دریافتی و پرداختی با تقویم شمسی و گزارش فاکتورهای سررسید گذشته.',
          },
          {
            title: 'حسابداری دوبل و آماده‌سازی سامانه مؤدیان',
            description: 'صدور خودکار سند فروش و دریافت، تولید شناسه ۲۲ کاراکتری سامانه مؤدیان و چاپ فاکتور رسمی.',
          },
          {
            title: 'محاسبه پورسانت پلکانی تیم فروش و پخش',
            description: 'اتصال خودکار فروش هر کارشناس به لیست حقوق و پورسانت پایان ماه بدون اکسل.',
          },
        ],
        relatedHeading: 'امکانات و صفحات مرتبط برای پخش و بازرگانی',
        relatedLinks: [
          {
            routeId: 'module-inventory',
            title: 'نرم‌افزار انبارداری چندانباره و کاردکس',
            description: 'جزئیات کامل انبارها، حواله‌ها، سفارش خرید و هشدار نقطه سفارش.',
          },
          {
            routeId: 'module-checks-moadian',
            title: 'مدیریت چک صیادی و سامانه مؤدیان',
            description: 'چرخه ۶ وضعیتی چک صیادی، تقویم شمسی و شناسه مالیاتی مؤدیان.',
          },
          {
            routeId: 'module-storefront',
            title: 'فروشگاه‌ساز و کاتالوگ عمده‌فروشی B2B',
            description: 'تبدیل کاتالوگ انبار به سامانه آنلاین ثبت سفارش همکاران.',
          },
          {
            routeId: 'compare-all-in-one',
            title: 'مقایسه سیستم یکپارچه با نرم‌افزارهای جدا از هم',
            description: 'ببینید یکپارچگی فروش، انبار و مالی چطور مغایرت‌ها را حذف می‌کند.',
          },
        ],
        faqs: [
          {
            question: 'آیا برندیار برای مدیریت چند انبار و حواله بین انبارها مناسب است؟',
            answer: 'بله؛ می‌توانید تعداد نامحدود انبار بسازید، هنگام فاکتور انبار خروجی را انتخاب کنید و جابه‌جایی بین انبارها را با کاردکس دقیق ثبت نمایید.',
          },
          {
            question: 'امکان ثبت سفارش آنلاین برای مشتریان عمده‌فروش (همکاران) وجود دارد؟',
            answer: 'بله؛ در نسخه ابری قالب اختصاصی کاتالوگ عمده‌فروشی (B2B) و پنل مشتریان آماده است تا همکاران آنلاین سفارش دهند و وضعیت حساب خود را ببینند.',
          },
          {
            question: 'قبل از صدور فاکتور جدید می‌توان مانده بدهی و چک‌های مشتری را دید؟',
            answer: 'بله؛ پرونده کامل مشتری شامل کل فاکتورهای باز، چک‌های در جریان و تاریخچه خریدها همیشه در دسترس است.',
          },
          {
            question: 'اگر اینترنت انبار یا دفتر قطع شود کار متوقف می‌شود؟',
            answer: 'در نسخه رایگان (تک‌کاربره آفلاین رایگان) و لایسنس پرو آفلاین (ماهانه یا سالانه) (۱۰ تا ۲۵ کاربر روی شبکه دفتر) کل کار بدون نیاز به اینترنت انجام می‌شود و برای شعبه‌های بیشتر نسخه ابری یا نصب اختصاصی سرور در دسترس است.',
          },
        ],
        closingHeading: 'پخش، انبار، چک صیادی و حسابداری را روی یک ریل منظم قرار دهید.',
        closingBody: '۳۰ روز نسخه ابری را رایگان بسنجید یا نسخه تک‌کاربره آفلاین را رایگان دانلود کنید.',
      },
    },
  },

  'solution-agencies': {
    routeId: 'solution-agencies',
    kind: 'solution',
    screenshotKey: 'projects',
    locales: {
      en: {
        eyebrow: 'Solutions · Agencies, Studios & Service Contractors',
        h1: 'CRM, projects, milestone contracts, and billing for service agencies.',
        lead: 'Stop stitching together a CRM, a project board, a time tracker, and an accounting tool. Brandyar lets agencies win proposals, launch Kanban delivery boards automatically, track billable hours with a live timer, bill milestone contracts, and see true project profitability.',
        highlights: [
          { value: 'Auto Project Launch', label: 'Confirmed service orders spawn projects & tasks automatically' },
          { value: 'Live Time Tracking', label: 'Track billable hours and unbilled work value per project' },
          { value: 'Milestone Contracts', label: 'Recurring retainers, stage invoicing & online client portal' },
        ],
        problemsHeading: 'Run client delivery and cash flow from one calm workspace.',
        problems: [
          {
            title: 'Scope creep and unbilled hours slipping away',
            before: 'Team members track tasks in one tool while nobody remembers to invoice extra billable hours.',
            after: 'Track time directly on project tasks with live visibility into unbilled value ready to convert into invoices.',
          },
          {
            title: 'Missed contract milestones and late retainers',
            before: 'Forgetting to issue stage-2 or monthly retainer invoices until cash runs tight.',
            after: 'Manage client contracts with clear milestones and recurring billing schedules tied straight to your ledger.',
          },
          {
            title: 'Zero visibility into real client profitability',
            before: 'Revenue sits in accounting, labor sits in HR, and project progress sits in another app.',
            after: 'Contracts, invoices, time logs, and team costs live in one platform so you know exact margin per client.',
          },
        ],
        featuresHeading: 'Built for digital agencies, consultancies, IT teams & contractors.',
        featuresSubheading: 'Start clean with our Service Agency onboarding template and keep the interface focused.',
        features: [
          {
            title: 'Kanban, List & Timeline Project Views',
            description: 'Organize client deliverables, subtasks, assignees, and due dates without paying for a separate PM tool.',
          },
          {
            title: 'Built-In Live Time Tracker',
            description: 'Log billable and non-billable hours per task and monitor unbilled work value in real time.',
          },
          {
            title: 'Milestone Contracts & Retainers',
            description: 'Structure fixed-bid phases or monthly retainers and trigger linked invoices cleanly on each milestone.',
          },
          {
            title: 'Combined Service + Hardware Quotes',
            description: 'Need to bill installation services alongside physical equipment? Combine both on one order effortlessly.',
          },
          {
            title: 'Client Portal & Stripe / PayPal Links',
            description: 'Let clients review active invoices and pay online via Stripe or PayPal with automatic ledger posting.',
          },
          {
            title: 'Multi-Currency & Global Tax Ready',
            description: 'Invoice international retainers in USD, EUR, GBP, or AED with PEPPOL XML, EU VAT, and ZATCA QR built in.',
          },
        ],
        relatedHeading: 'Explore modules & comparisons for service firms.',
        relatedLinks: [
          {
            routeId: 'module-crm',
            title: 'Agency Sales Pipeline & Proposals',
            description: 'Turn incoming inquiries into proposals, won deals, and live projects.',
          },
          {
            routeId: 'module-accounting',
            title: 'Double-Entry Accounting & Retainers',
            description: 'Track client retainers, expenses, P&L, and real-time cash flow.',
          },
          {
            routeId: 'module-global-invoicing',
            title: 'Global Multi-Currency E-Invoicing',
            description: 'Bill overseas clients cleanly with EU VAT Reverse Charge, PEPPOL, and FX.',
          },
          {
            routeId: 'compare-zoho',
            title: 'Brandyar vs Zoho for Agencies',
            description: 'Compare one unified workspace against juggling multiple separate Zoho apps.',
          },
        ],
        faqs: [
          {
            question: 'Does winning a service order automatically create a project?',
            answer: 'Yes. When you confirm a service or combined order, Brandyar can spin up the linked delivery project and initial tasks automatically.',
          },
          {
            question: 'Can we track billable hours and see unbilled value?',
            answer: 'Yes. Every project includes a live timer and time log showing billable hours and unbilled value ready to invoice.',
          },
          {
            question: 'Does Brandyar handle milestone contracts and monthly retainers?',
            answer: 'Yes. You can define contract milestones, track delivery progress, and generate invoices for each completed stage or recurring cycle.',
          },
          {
            question: 'Can our international clients pay online in EUR or USD?',
            answer: 'Yes. Cloud supports multi-currency invoicing with native Stripe and PayPal payment links and automatic FX gain/loss accounting.',
          },
        ],
        closingHeading: 'Deliver projects on time and collect every billable hour.',
        closingBody: 'Try Cloud free for 30 days, start offline on Free, or scale to Pro (Offline) for 10–25 seats.',
      },
      fa: {
        eyebrow: 'راهکار تخصصی · آژانس‌ها، استودیوها و شرکت‌های خدماتی و پیمانکاری',
        h1: 'مدیریت پروژه، قراردادهای مرحله‌ای، زمان‌سنج و مالی برای آژانس‌ها و شرکت‌های خدماتی.',
        lead: 'دیگر مجبور نیستید بین ابزار مدیریت پروژه، اکسل قراردادها و نرم‌افزار حسابداری سرگردان باشید. در برندیار با تأیید سفارش خدماتی، برد پروژه خودکار ساخته می‌شود؛ ساعت کارکرد تیم با تایمر زنده ثبت می‌گردد و صورت‌وضعیت و فاکتور هر مرحله مستقیم در حسابداری دوبل می‌نشیند.',
        highlights: [
          { value: 'ساخت خودکار پروژه', label: 'تأیید سفارش خدماتی پروژه و کارهای تحویل را می‌سازد' },
          { value: 'تایمر ثبت زمان کارکرد', label: 'محاسبه دقیق ساعت کارکرد و ارزش کار فاکتورنشده' },
          { value: 'قرارداد مرحله‌ای', label: 'مدیریت فازهای قرارداد، فاکتور دوره‌ای و لینک زیبال' },
        ],
        problemsHeading: 'تحویل منظم پروژه‌ها و جریان نقدینگی شفاف در یک فضای کاری آرام.',
        problems: [
          {
            title: 'فراموش شدن کارکردها و افزایش بی‌ضابطه حجم پروژه',
            before: 'تیم روی کارها وقت می‌گذارد اما هیچ آمار دقیقی از ساعت صرف‌شده و هزینه‌های فاکتورنشده پروژه نیست.',
            after: 'با تایمر زنده روی هر کار، ساعت کارکرد تیم و ارزش کارهای فاکتورنشده هر پروژه لحظه‌ای محاسبه می‌شود.',
          },
          {
            title: 'عقب افتادن صدور فاکتور فازهای قرارداد و اشتراک ماهانه',
            before: 'فراموش کردن سررسید قسط دوم قرارداد یا تمدید ماهانه پشتیبانی تا زمانی که نقدینگی کم می‌شود.',
            after: 'مراحل قراردادها و فاکتورهای دوره‌ای منظم ثبت می‌شوند و با لینک پرداخت زیبال سریع‌تر وصول می‌گردند.',
          },
          {
            title: 'نداشتن دید واقعی از سودآوری هر مشتری یا پروژه',
            before: 'درآمد در حسابداری است، کارها در ترلو یا اکسل و قرارداد در فایل ورد؛ پس سود واقعی پروژه مشخص نیست.',
            after: 'قرارداد، زمان کارکرد، فاکتورها و هزینه‌ها در یک سیستم واحد قرار دارند تا سود واقعی هر پروژه شفاف باشد.',
          },
        ],
        featuresHeading: 'ابزارهای آماده برای آژانس‌های دیجیتال، شرکت‌های IT، مشاوره و پیمانکاران',
        featuresSubheading: 'با قالب آماده «شرکت خدماتی و آژانس» شروع کنید تا فقط بخش‌های مورد نیازتان باز باشد.',
        features: [
          {
            title: 'برد کانبان، لیست و جدول زمانی پروژه‌ها',
            description: 'مدیریت وظایف، زیرکارها، مسئول هر کار و زمان تحویل بدون نیاز به خرید ابزار مدیریت پروژه جداگانه.',
          },
          {
            title: 'تایمر زنده ثبت زمان و گزارش کارکرد',
            description: 'ثبت دقیق ساعت‌های قابل فاکتور شدن روی هر کار و نمایش ارزش کارکرد فاکتورنشده پروژه.',
          },
          {
            title: 'مدیریت قراردادهای مرحله‌ای و دوره‌ای',
            description: 'تعریف فازهای پرداخت قرارداد، پیگیری تحویل هر مرحله و صدور سریع فاکتور رسمی و پیش‌فاکتور.',
          },
          {
            title: 'فروش هم‌زمان خدمات و تجهیزات فیزیکی',
            description: 'اگر در کنار خدمات نصب یا اجرا، تجهیزات هم تحویل می‌دهید هر دو را در یک سفارش ترکیب کنید.',
          },
          {
            title: 'پنل مشتریان و دریافت آنلاین با درگاه زیبال',
            description: 'ارائه پنل اختصاصی برای مشاهده وضعیت سفارش‌ها، دریافت فاکتورها و پرداخت آنلاین شتاب.',
          },
          {
            title: 'حسابداری دوبل، چک صیادی و سامانه مؤدیان',
            description: 'ثبت خودکار اسناد درآمد و هزینه پروژه، مدیریت چک‌های مشتریان و صدور شناسه ۲۲ کاراکتری مؤدیان.',
          },
        ],
        relatedHeading: 'امکانات و مقایسه‌های مرتبط برای شرکت‌های خدماتی',
        relatedLinks: [
          {
            routeId: 'module-crm',
            title: 'CRM و پیگیری مذاکرات پروژه',
            description: 'تبدیل درخواست مشتری به پیش‌فاکتور، قرارداد و پروژه اجرایی.',
          },
          {
            routeId: 'module-accounting',
            title: 'حسابداری دوبل و فاکتورهای مرحله‌ای',
            description: 'کنترل دقیق دریافتی‌ها، هزینه‌ها و سود واقعی آژانس.',
          },
          {
            routeId: 'module-checks-moadian',
            title: 'چک صیادی و سامانه مؤدیان',
            description: 'مدیریت چک‌های قراردادها و آماده‌سازی صورتحساب الکترونیک.',
          },
          {
            routeId: 'compare-all-in-one',
            title: 'سیستم یکپارچه در برابر ابزارهای پراکنده',
            description: 'چرا یکپارچه کردن CRM، پروژه و مالی هزینه‌ها و خطاها را کم می‌کند.',
          },
        ],
        faqs: [
          {
            question: 'آیا با تأیید یک سفارش خدماتی، پروژه به‌صورت خودکار ساخته می‌شود؟',
            answer: 'بله؛ هنگام تأیید سفارش‌های خدماتی یا ترکیبی، پروژه تحویل مرتبط همراه با کارهای اولیه به‌طور خودکار در بخش پروژه‌ها ایجاد می‌شود.',
          },
          {
            question: 'آیا امکان ثبت ساعت کارکرد کارمندان روی هر پروژه وجود دارد؟',
            answer: 'بله؛ تایمر زنده و گزارش زمان روی هر کار فعال است و مجموع ساعت و ارزش کارکرد فاکتورنشده پروژه را نمایش می‌دهد.',
          },
          {
            question: 'برای قراردادهای پشتیبانی ماهانه یا پرداخت‌های مرحله‌ای مناسب است؟',
            answer: 'بله؛ بخش قراردادها و فاکتورهای دوره‌ای دقیقاً برای مدیریت فازهای پرداخت و قراردادهای نگهداری طراحی شده است.',
          },
          {
            question: 'آژانس‌های کوچک و فریلنسرها می‌توانند رایگان شروع کنند؟',
            answer: 'بله؛ نسخه تک‌کاربره آفلاین رایگان برای همیشه رایگان است. برای تیم‌های ۱۰ تا ۲۵ نفره داخل دفتر لایسنس پرو آفلاین (ماهانه یا سالانه) و برای تیم‌های دورکار ۳۰ روز تست رایگان نسخه ابری در دسترس است.',
          },
        ],
        closingHeading: 'پروژه‌ها را منظم تحویل دهید و هیچ درآمدی را از قلم نیندازید.',
        closingBody: '۳۰ روز نسخه ابری را رایگان بسنجید یا نسخه رایگان را رایگان دانلود کنید.',
      },
    },
  },

  'solution-retail': {
    routeId: 'solution-retail',
    kind: 'solution',
    screenshotKey: 'inventory',
    locales: {
      en: {
        eyebrow: 'Solutions · Retail Shops & Online Brands',
        h1: 'Connect your retail counter, warehouse, and online store on one stock count.',
        lead: 'Stop fighting plugin bridges between your retail shop and your website. Brandyar combines multi-warehouse stock control, fast counter invoicing, a zero-plugin 5-theme Storefront, online checkout, and true double-entry accounting in one platform.',
        highlights: [
          { value: '1 Stock Count', label: 'Counter sales and online checkout share live inventory' },
          { value: '5 Store Themes', label: 'Launch a fast online shop on your own custom domain' },
          { value: 'Real Net Profit', label: 'COGS, POS cash, Stripe/PayPal & P&L update together' },
        ],
        problemsHeading: 'Built for growing retail brands selling both in-store and online.',
        problems: [
          {
            title: 'Overselling popular items across channels',
            before: 'Selling the last piece at the shop while an online buyer checks out for the same SKU.',
            after: 'Every in-store sale and online order deducts from the exact same live warehouse inventory instantly.',
          },
          {
            title: 'Paying for 4 separate retail subscriptions',
            before: 'Separate bills for e-commerce hosting, inventory sync plugins, CRM messaging, and accounting.',
            after: 'One transparent Brandyar plan covers Storefront, Inventory, CRM, and 12-part Accounting natively.',
          },
          {
            title: 'Guessing real store profit after expenses',
            before: 'Knowing daily card terminal totals without seeing exact product cost, supplier bills, and rent.',
            after: 'POS terminals, bank accounts, online payouts, and supplier bills flow straight into live P&L reports.',
          },
        ],
        featuresHeading: 'Everything a modern retail & e-commerce brand needs.',
        featuresSubheading: 'Launch cleanly with the Retail & Storefront template and scale to multiple branches.',
        features: [
          {
            title: '5 Editorial Online Storefront Themes',
            description: 'Pick a clean mobile-ready storefront theme and connect your own custom domain in minutes.',
          },
          {
            title: 'Live Multi-Warehouse Stock Sync',
            description: 'Separate showroom stock from backroom storage and prevent online overselling automatically.',
          },
          {
            title: 'Fast Order & Invoice Checkout',
            description: 'Issue clean retail receipts and invoices connected directly to POS, cash registers, and bank accounts.',
          },
          {
            title: 'Native Stripe & PayPal Checkout',
            description: 'Accept online payments smoothly with automatic accounting reconciliation and order confirmation.',
          },
          {
            title: 'Repeat Customer CRM Profiles',
            description: 'See every shopper’s in-store and online order history in one profile to drive repeat purchases.',
          },
          {
            title: 'Low-Stock Alerts & Supplier POs',
            description: 'Get notified before bestsellers run out and turn low-stock alerts into supplier Purchase Orders.',
          },
        ],
        relatedHeading: 'Explore related storefront & inventory capabilities.',
        relatedLinks: [
          {
            routeId: 'module-storefront',
            title: '5-Theme Storefront Builder',
            description: 'See how Brandyar publishes your warehouse catalog online with zero plugins.',
          },
          {
            routeId: 'module-inventory',
            title: 'Multi-Warehouse Inventory',
            description: 'Track showroom, depot, and online stock counts with complete Kardex.',
          },
          {
            routeId: 'free-inventory',
            title: 'Start Free Offline in Your Shop',
            description: 'Run inventory and invoicing offline for 1 user at $0 forever, or upgrade to Pro (Offline, 10–25 seats).',
          },
          {
            routeId: 'compare-offline-vs-cloud',
            title: 'Offline Desktop vs Cloud Guide',
            description: 'Decide whether local counter mode or Cloud with Storefront fits best.',
          },
        ],
        faqs: [
          {
            question: 'Does an online order automatically deduct from our retail warehouse stock?',
            answer: 'Yes. Brandyar Storefront and in-store sales share the exact same inventory count, eliminating double-selling.',
          },
          {
            question: 'Can we run our online shop on our own domain?',
            answer: 'Yes. Cloud supports custom domain mapping for your Storefront with clean SEO and mobile-first layouts.',
          },
          {
            question: 'Do we still need separate accounting software for card terminal and online sales?',
            answer: 'No. Cash registers, POS terminals, and online Stripe/PayPal settlements post directly into Brandyar’s double-entry accounting.',
          },
          {
            question: 'Can we try the Storefront and Inventory before subscribing?',
            answer: 'Yes. Cloud includes a full 30-day free trial with zero credit card required.',
          },
        ],
        closingHeading: 'Unite your physical shop and online store in one calm system.',
        closingBody: 'Start a 30-day free Cloud trial today or test free offline on your shop PC.',
      },
      fa: {
        eyebrow: 'راهکار تخصصی · فروشگاه‌های حضوری، آنلاین‌شاپ‌ها و برندهای خرده‌فروشی',
        h1: 'فروشگاه حضوری، انبار و سایت فروشگاهی را روی یک موجودی دقیق به هم وصل کنید.',
        lead: 'دیگر درگیر افزونه‌های ناپایدار اتصال سایت به حسابداری و فروش کالای ناموجود نشوید. برندیار انبارداری چندانباره، فاکتور فروش سریع، فروشگاه‌ساز ۵ قالبه بدون وردپرس، درگاه زیبال و حسابداری دوبل را در یک سیستم واحد کنار هم می‌آورد.',
        highlights: [
          { value: 'یک موجودی واحد', label: 'فروش مغازه و سفارش اینترنتی لحظه‌ای هماهنگ‌اند' },
          { value: 'فروشگاه ۵ قالبه', label: 'راه‌اندازی سایت فروشگاهی روی دامنه اختصاصی خودتان' },
          { value: 'سود واقعی فروشگاه', label: 'کارتخوان، درگاه زیبال، انبار و سود و زیان در یک جا' },
        ],
        problemsHeading: 'طراحی‌شده برای فروشگاه‌هایی که هم حضوری و هم آنلاین می‌فروشند.',
        problems: [
          {
            title: 'فروش اشتباهی کالای تمام‌شده در سایت یا اینستاگرام',
            before: 'آخرین عدد کالا در مغازه فروخته می‌شود ولی روی سایت هنوز موجود است و مجبور به کنسل کردن سفارش مشتری می‌شوید.',
            after: 'فروش حضوری، سفارش شبکه‌های اجتماعی و فروشگاه آنلاین همگی از یک موجودی لحظه‌ای کسر می‌شوند.',
          },
          {
            title: 'پرداخت هزینه‌های جداگانه برای سایت، افزونه و حسابداری',
            before: 'هزینه سالانه هاست، طراح وردپرس، افزونه واسط حسابداری و نرم‌افزار فروش جداگانه.',
            after: 'یک اشتراک شفاف برندیار شامل فروشگاه‌ساز، انبارداری، CRM مشتریان و ۱۲ بخش حسابداری دوبل است.',
          },
          {
            title: 'ندانستن سود واقعی فروشگاه در پایان ماه',
            before: 'فقط عدد دستگاه کارتخوان و واریز درگاه دیده می‌شود، بدون کسر دقیق خرید کالا، اجاره و هزینه‌ها.',
            after: 'دستگاه کارتخوان، صندوق، درگاه زیبال و فاکتورهای خرید مستقیم وارد گزارش سود و زیان لحظه‌ای می‌شوند.',
          },
        ],
        featuresHeading: 'تمام ابزارهای یک فروشگاه مدرن حضوری و آنلاین',
        featuresSubheading: 'با قالب آماده «فروشگاهی و آنلاین‌شاپ» سریع و بدون پیچیدگی کار را شروع کنید.',
        features: [
          {
            title: 'فروشگاه‌ساز داخلی با ۵ قالب آماده و راست‌چین',
            description: 'انتخاب قالب مناسب برند شما و اتصال دامنه اختصاصی بدون نیاز به وردپرس و پشتیبانی فنی سایت.',
          },
          {
            title: 'هماهنگی زنده انبار فروشگاه و انبار مرکزی',
            description: 'تفکیک موجودی ویترین و انبار پشتیبان با کسر خودکار هنگام هر فروش حضوری یا آنلاین.',
          },
          {
            title: 'درگاه پرداخت زیبال و تسویه خودکار فاکتور',
            description: 'پرداخت اینترنتی مشتریان در سایت یا از طریق لینک پرداخت روی فاکتور با ثبت خودکار سند.',
          },
          {
            title: 'خزانه‌داری صندوق، دستگاه کارتخوان و حساب بانکی',
            description: 'کنترل دقیق واریزهای کارتخوان، فروش نقدی و درگاه آنلاین در یک داشبورد مالی شفاف.',
          },
          {
            title: 'باشگاه و پرونده خرید مشتریان در CRM',
            description: 'مشاهده سابقه خریدهای حضوری و آنلاین هر مشتری در یک پرونده برای پیگیری و فروش مجدد.',
          },
          {
            title: 'هشدار اتمام کالاهای پرفروش و سفارش خرید',
            description: 'دریافت هشدار پیش از خالی شدن قفسه‌ها و ثبت سریع سفارش خرید به تأمین‌کنندگان.',
          },
        ],
        relatedHeading: 'صفحات مرتبط برای فروشگاه‌ها و آنلاین‌شاپ‌ها',
        relatedLinks: [
          {
            routeId: 'module-storefront',
            title: 'فروشگاه‌ساز ۵ قالبه متصل به انبار',
            description: 'آشنایی کامل با قالب‌های فروشگاهی، دامنه اختصاصی و پنل مشتریان.',
          },
          {
            routeId: 'compare-wordpress-store',
            title: 'فروشگاه‌ساز برندیار در برابر وردپرس و ووکامرس',
            description: 'مقایسه شفاف هزینه‌ها، نگهداری افزونه‌ها و اتصال به انبار.',
          },
          {
            routeId: 'free-inventory',
            title: 'شروع رایگان و آفلاین روی سیستم فروشگاه',
            description: 'مدیریت انبار و فروش حضوری تک‌کاربره آفلاین برای همیشه رایگان.',
          },
          {
            routeId: 'pricing',
            title: '۳۰ روز تست رایگان نسخه ابری و فروشگاه‌ساز',
            description: 'بدون کارت بانکی فروشگاه و انبارتان را راه‌اندازی و تست کنید.',
          },
        ],
        faqs: [
          {
            question: 'با ثبت سفارش در فروشگاه اینترنتی، موجودی انبار مغازه خودکار کم می‌شود؟',
            answer: 'بله؛ فروش حضوری و فروشگاه آنلاین برندیار مستقیماً از یک موجودی واحد استفاده می‌کنند و امکان فروش کالای ناموجود به صفر می‌رسد.',
          },
          {
            question: 'آیا می‌توانیم دامنه اختصاصی فروشگاه خودمان را متصل کنیم؟',
            answer: 'بله؛ در نسخه ابری دامنه اختصاصی شما به فروشگاه برندیار متصل می‌شود.',
          },
          {
            question: 'برای ثبت فروش کارتخوان و درگاه آنلاین به نرم‌افزار حسابداری جدا نیاز داریم؟',
            answer: 'خیر؛ دستگاه کارتخوان، صندوق نقدی و درگاه زیبال همگی مستقیم داخل حسابداری دوبل برندیار ثبت و تراز می‌شوند.',
          },
          {
            question: 'می‌توانیم قبل از خرید، فروشگاه‌ساز و انبار را رایگان امتحان کنیم؟',
            answer: 'بله؛ نسخه ابری ۳۰ روز تست کاملاً رایگان بدون نیاز به کارت بانکی دارد و نسخه رایگان نیز برای ۱ کاربر آفلاین برای همیشه رایگان است.',
          },
        ],
        closingHeading: 'فروشگاه حضوری و آنلاین خود را روی یک سیستم منظم و سریع جمع کنید.',
        closingBody: '۳۰ روز نسخه ابری را رایگان بسنجید یا نسخه آفلاین دسکتاپ را رایگان دانلود کنید.',
      },
    },
  },
};
