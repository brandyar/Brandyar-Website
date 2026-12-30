import type { SeoLandingPageSpec } from './seoFreePages';

export const SEO_MODULE_PAGES: Record<
  | 'module-crm'
  | 'module-accounting'
  | 'module-inventory'
  | 'module-hr-payroll'
  | 'module-storefront'
  | 'module-offline-lan'
  | 'module-checks-moadian'
  | 'module-global-invoicing',
  SeoLandingPageSpec
> = {
  'module-crm': {
    routeId: 'module-crm',
    kind: 'module',
    screenshotKey: 'pipeline',
    locales: {
      en: {
        eyebrow: 'Brandyar CRM · Customer 360°, Pipeline & Rep Privacy',
        h1: 'CRM software built to protect your pipeline and close deals faster.',
        lead: 'Turn scattered inquiries into predictable revenue. Brandyar CRM combines a visual Kanban pipeline, complete Customer 360° timelines, server-enforced sales rep privacy, public website lead forms, and one-click conversion to orders, inventory, and double-entry invoices.',
        highlights: [
          { value: '3-Level Scope', label: 'Own, HR Department, or All enforced across API, tasks & AI' },
          { value: '1-Click Flow', label: 'Won Deal → Quote → Order → Invoice & Stock' },
          { value: 'Up to 500 Seats', label: 'Scales from 1 rep to multi-branch sales floors' },
        ],
        problemsHeading: 'Why growing sales teams outgrow standalone CRMs.',
        problems: [
          {
            title: 'Disconnected from stock and billing',
            before: 'Reps close deals in a CRM, then message finance and warehouse on chat to issue invoices and check inventory.',
            after: 'Quotes pull live warehouse availability and convert straight into confirmed orders, stock deductions, and invoices.',
          },
          {
            title: 'Client poaching between sales reps',
            before: 'Every rep can search the full customer directory and contact leads belonging to another teammate.',
            after: '3-level server-side Row-Level Data Scope (own, department, or all) keeps reps on their own leads while department managers oversee their team.',
          },
          {
            title: 'Manual commission spreadsheets at month-end',
            before: 'Exporting won deals into Excel every month to argue over sales tiers and paid invoices.',
            after: 'Closed and collected revenue feeds directly into Brandyar’s tiered sales commission payroll.',
          },
        ],
        featuresHeading: 'Everything a modern sales organization needs in one CRM.',
        featuresSubheading: 'Designed for speed on the sales floor and complete visibility for management.',
        features: [
          {
            title: 'Kanban Pipeline & Weighted Forecast',
            description: 'Customize deal stages, assign win probabilities, and convert won deals directly to Quotes or Sales Orders.',
          },
          {
            title: 'Customer 360° Profile & Editable LTV',
            description: 'View contacts, quick follow-ups, quotes, orders, unpaid balances, and auto-calculated or manually editable Customer Value (LTV) in one drawer.',
          },
          {
            title: 'Central Tasks, Follow-ups & Smart Calendar',
            description: 'Track customer & deal follow-ups in List, Kanban, or color-coded Calendar with one-step "Complete & Schedule Next Follow-up".',
          },
          {
            title: '3-Level Row-Level Data Scope',
            description: 'Scope any role or user to Own Records, Own HR Department, or All Organization across lists, tasks, CSV exports, and AI Copilot.',
          },
          {
            title: 'Combined Product & Service Quotes',
            description: 'Mix physical SKUs and billable services on one clean quote and convert to orders in one click.',
          },
          {
            title: 'Automated Follow-Up Rules',
            description: 'Trigger notifications, tasks, or n8n/Zapier webhooks automatically on lead capture and won deals.',
          },
        ],
        relatedHeading: 'Connected seamlessly with the rest of Brandyar.',
        relatedLinks: [
          {
            routeId: 'module-hr-payroll',
            title: 'Tiered Sales Commission Payroll',
            description: 'Turn closed CRM deals into automatic flat or tiered rep commissions.',
          },
          {
            routeId: 'module-accounting',
            title: 'Double-Entry Accounting',
            description: 'Convert won deals to invoices and track customer balances live.',
          },
          {
            routeId: 'free-crm',
            title: 'Need Free Offline CRM?',
            description: 'Start offline for 1 user at $0 forever, or upgrade to Pro (LAN, 10–25 seats).',
          },
          {
            routeId: 'pricing',
            title: '30-Day Free Cloud Trial',
            description: 'Transparent per-seat pricing with zero hidden add-ons.',
          },
        ],
        faqs: [
          {
            question: 'Can sales reps and department managers be scoped to their own records or team?',
            answer: 'Yes. Brandyar enforces 3-level server-side Row-Level Data Visibility Scope (own, department, or all) per role or individual user, isolating customers, deals, orders, invoices, tasks, CSV exports, search, and AI Copilot automatically.',
          },
          {
            question: 'Does Brandyar CRM connect to website contact forms?',
            answer: 'Yes. You can publish public lead forms or post leads directly via the public Lead Form API so every inquiry creates a CRM record automatically.',
          },
          {
            question: 'Can a won deal trigger both inventory delivery and a service project?',
            answer: 'Yes. Confirming a combined order deducts physical goods from the right warehouse, creates a delivery project for services, and posts the accounting invoice together.',
          },
          {
            question: 'How can our sales team test Brandyar CRM?',
            answer: 'Start a 30-day free Cloud trial in your browser, download Free offline, or deploy Pro (LAN) for 10–25 office reps.',
          },
        ],
        closingHeading: 'Give your sales team one fast, leak-proof CRM.',
        closingBody: 'Try Cloud free for 30 days with full CRM, Automation, and AI Copilot, or start free on Desktop.',
      },
      fa: {
        eyebrow: 'نرم‌افزار CRM فارسی برندیار · پرونده مشتری، قیف فروش و حریم فروشندگان',
        h1: 'نرم‌افزار CRM فارسی برای نظم‌دهی به تیم فروش و حفظ کامل مشتریان.',
        lead: 'از اولین تماس مشتری تا صدور پیش‌فاکتور، فاکتور و محاسبه پورسانت در یک مسیر یکپارچه. CRM برندیار با برد کانبان فروش، پرونده ۳۶۰ درجه مشتری، تفکیک قطعی کارشناسان فروش و فرم جذب سرنخ وب‌سایت، فروش شما را قابل پیش‌بینی می‌کند.',
        highlights: [
          { value: 'دسترسی ۳ سطحی', label: 'فقط خودش، دپارتمان خودش یا کل سازمان در سرور' },
          { value: 'یک کلیک تا فاکتور', label: 'معامله برنده ← پیش‌فاکتور ← سفارش، انبار و مالی' },
          { value: 'تا ۵۰۰ کاربر', label: 'مناسب از تیم‌های ۲ نفره تا مراکز تماس بزرگ' },
        ],
        problemsHeading: 'چرا تیم‌های فروش حرفه‌ای از CRMهای جدا از انبار و مالی خسته می‌شوند؟',
        problems: [
          {
            title: 'قطع ارتباط فروش با انبار و حسابداری',
            before: 'فروشنده در CRM معامله را می‌بندد و بعد باید تلفنی از انبار موجودی بگیرد و به حسابدار پیام بدهد فاکتور بزند.',
            after: 'در برندیار هنگام صدور پیش‌فاکتور موجودی انبار دیده می‌شود و معامله برنده مستقیم به پیش‌فاکتور یا سفارش تبدیل می‌گردد.',
          },
          {
            title: 'نگرانی از تداخل یا خروج بانک مشتریان',
            before: 'کارشناسان فروش به شماره و سابقه مشتریان همکارانشان دسترسی دارند و با رفتن یک نیرو اطلاعات خارج می‌شود.',
            after: 'محدوده مشاهده داده در ۳ سطح (فقط خودش، دپارتمان خودش، کل سازمان) روی سرور اعمال می‌شود تا کارشناس فقط رکوردهای خودش و مدیر دپارتمان تیمش را ببیند.',
          },
          {
            title: 'دردسر محاسبه پورسانت فروش در پایان ماه',
            before: 'استخراج دستی فروش هر کارشناس در اکسل و بحث و اختلاف روی سقف‌های پورسانت پلکانی.',
            after: 'فروش‌های قطعی هر کارشناس مستقیم وارد بخش حقوق و پورسانت پلکانی برندیار می‌شود.',
          },
        ],
        featuresHeading: 'تمام ابزارهای یک تیم فروش حرفه‌ای در یک صفحه',
        featuresSubheading: 'ساده و سریع برای کارشناس فروش، دقیق و شفاف برای مدیر فروش و مدیرعامل.',
        features: [
          {
            title: 'برد کانبان فروش و تبدیل مستقیم معامله برنده',
            description: 'چیدمان مراحل فروش دلخواه با نمایش ارزش معاملات باز، پیش‌بینی فروش ماهانه و تبدیل مستقیم معامله برنده به پیش‌فاکتور یا سفارش.',
          },
          {
            title: 'پرونده ۳۶۰ درجه و ارزش مشتری قابل ویرایش (LTV)',
            description: 'تاریخچه تماس‌ها، پیگیری سریع، پیش‌فاکتورها، چک‌ها و ارزش مشتری (محاسبه خودکار از فاکتورها یا ویرایش دستی پایه) در یک نگاه.',
          },
          {
            title: 'کارتابل مرکزی پیگیری‌ها و تقویم رنگی شمسی',
            description: 'مدیریت پیگیری مشتریان در لیست، کانبان و تقویم رنگی همراه با زنجیره «تکمیل و پیگیری بعدی» و تب «سپرده‌شده توسط من».',
          },
          {
            title: 'محدوده مشاهده داده ۳ سطحی در کل سیستم و هوش مصنوعی',
            description: 'تنظیم سطح دسترسی «فقط خودش»، «دپارتمان خودش» یا «کل سازمان» روی سرور، حتی هنگام پرسش از دستیار هوشمند.',
          },
          {
            title: 'صدور پیش‌فاکتور هم‌زمان کالا و خدمات',
            description: 'ترکیب کالای انباری و خدمات نصب/مشاوره در یک پیش‌فاکتور رسمی فارسی با تقویم شمسی.',
          },
          {
            title: 'قوانین اتوماسیون و وب‌هوک n8n',
            description: 'ارسال خودکار اعلان، ساخت کار پیگیری یا ارسال پیامک از طریق وب‌هوک هنگام ثبت سرنخ یا بسته شدن معامله.',
          },
        ],
        relatedHeading: 'متصل به تمام بخش‌های دیگر برندیار',
        relatedLinks: [
          {
            routeId: 'module-hr-payroll',
            title: 'محاسبه خودکار پورسانت پلکانی فروش',
            description: 'تبدیل فروش‌های بسته شده در CRM به فیش حقوق و پورسانت کارشناسان.',
          },
          {
            routeId: 'module-accounting',
            title: 'حسابداری دوبل و فاکتور رسمی',
            description: 'اتصال مستقیم سفارش‌های فروش به دفتر کل، خزانه‌داری و مانده مشتریان.',
          },
          {
            routeId: 'free-crm',
            title: 'دنبال CRM رایگان تک‌کاربره آفلاین هستید؟',
            description: 'نسخه رایگان برای ۱ کاربر آفلاین رایگان همیشگی است (یا پرو (LAN) برای ۱۰ تا ۲۵ کاربر).',
          },
          {
            routeId: 'pricing',
            title: '۳۰ روز تست رایگان نسخه ابری',
            description: 'تعرفه شفاف تومانی بدون هزینه‌های پنهان و بدون نیاز به کارت بانکی برای شروع.',
          },
        ],
        faqs: [
          {
            question: 'آیا می‌توان دسترسی کارشناسان فروش و مدیران دپارتمان‌ها را از هم جدا کرد؟',
            answer: 'بله. سیستم محدوده مشاهده داده (Row-Level Data Scope) در ۳ سطح «فقط خودش»، «دپارتمان خودش» و «کل سازمان» روی سرور پیاده‌سازی شده است و روی مشتریان، معاملات، فاکتورها، وظایف، جستجو، خروجی اکسل و دستیار هوش مصنوعی اعمال می‌شود.',
          },
          {
            question: 'آیا سرنخ‌های فرم وب‌سایت مستقیم وارد CRM می‌شوند؟',
            answer: 'بله؛ از طریق فرم عمومی جذب سرنخ یا API آماده، درخواست‌های سایت مستقیم وارد قیف فروش می‌شوند و برای تیم اعلان ارسال می‌شود.',
          },
          {
            question: 'چطور معامله برنده شده به انبار و حسابداری وصل می‌شود؟',
            answer: 'با یک کلیک پیش‌فاکتور به سفارش تبدیل می‌شود؛ کالاها از انبار کسر می‌شوند، در صورت وجود خدمات پروژه تحویل ساخته می‌شود و فاکتور در حسابداری ثبت می‌گردد.',
          },
          {
            question: 'چطور می‌توانیم CRM برندیار را با تیم خود تست کنیم؟',
            answer: 'می‌توانید ۳۰ روز نسخه ابری را کاملاً رایگان امتحان کنید یا نسخه رایگان را رایگان دانلود نمایید. برای تیم ۱۰ تا ۲۵ نفره داخل دفتر، پرو (LAN) ارائه می‌شود.',
          },
        ],
        closingHeading: 'فروش تیمتان را منظم، قابل پیش‌بینی و ایمن کنید.',
        closingBody: '۳۰ روز نسخه ابری برندیار را رایگان امتحان کنید یا نسخه دسکتاپ را رایگان دانلود نمایید.',
      },
    },
  },

  'module-accounting': {
    routeId: 'module-accounting',
    kind: 'module',
    screenshotKey: 'finance',
    locales: {
      en: {
        eyebrow: 'Brandyar Finance · 12-Part Double-Entry Accounting',
        h1: 'Double-entry accounting connected directly to every sale and warehouse.',
        lead: 'Replace manual bookkeeping reconciliation with 12 integrated financial tools: automated Debit === Credit journals, Bank/Cash/POS Treasury, 6-state Checks, Stripe & PayPal payment links, multi-currency FX gain/loss, and live Balance Sheets.',
        highlights: [
          { value: '12 Finance Tools', label: 'Complete operational and general ledger accounting' },
          { value: 'Multi-Currency FX', label: 'Exact-cent storage with automatic FX gain/loss' },
          { value: 'Zero Re-Entry', label: 'Orders, receipts & payroll post balanced journals' },
        ],
        problemsHeading: 'Why finance teams choose Brandyar over disconnected accounting tools.',
        problems: [
          {
            title: 'Month-end reconciliation headaches',
            before: 'Accountants wait weeks for sales invoices, warehouse costs, and payment screenshots from three different tools.',
            after: 'Every confirmed order, online payment, check status change, and payroll run posts balanced entries automatically.',
          },
          {
            title: 'Multi-currency rounding errors',
            before: 'Manually calculating exchange rate differences between invoice date and settlement date in spreadsheets.',
            after: 'Brandyar stores amounts in exact cents and posts realized FX Gain/Loss journals automatically when settled.',
          },
          {
            title: 'Slow invoice collections',
            before: 'Emailing static PDF invoices and chasing bank transfers without knowing who opened or paid.',
            after: 'Share online Stripe or PayPal payment links directly on invoices so paid settlements reconcile automatically.',
          },
        ],
        featuresHeading: 'All 12 finance tools inside one calm workspace.',
        featuresSubheading: 'Engineered for both daily operational speed and accountant-grade ledger rigor.',
        features: [
          {
            title: 'Automated Double-Entry Ledger',
            description: 'Complete Chart of Accounts, manual and automatic journals, Trial Balance, P&L, and Balance Sheet.',
          },
          {
            title: 'Bank, Cash & POS Treasury',
            description: 'Monitor every bank account, cash desk, and terminal with clean inter-account transfer tracking.',
          },
          {
            title: '6-State Check Register',
            description: 'Track received and issued checks across Registered, Deposited, Cleared, Bounced, Endorsed, and Cancelled.',
          },
          {
            title: 'Stripe & PayPal Payment Links',
            description: 'Let clients pay invoices online via Stripe or PayPal and reconcile directly to your General Ledger.',
          },
          {
            title: 'Multi-Currency & FX Gain/Loss',
            description: 'Invoice in USD, EUR, GBP, AED, SAR, CAD, or AUD with automatic realized FX gain/loss journals.',
          },
          {
            title: 'Credit Notes, Aging & Recurring Billing',
            description: 'Track overdue receivables, issue linked credit notes, and automate recurring retainer invoices.',
          },
        ],
        relatedHeading: 'Connected seamlessly with tax compliance, stock & free edition.',
        relatedLinks: [
          {
            routeId: 'module-global-invoicing',
            title: 'PEPPOL UBL, EU VAT & ZATCA QR',
            description: 'Built-in global e-invoicing and regional tax compliance for international businesses.',
          },
          {
            routeId: 'module-inventory',
            title: 'Multi-Warehouse Inventory',
            description: 'Sync purchase orders, stock costs, and sales deductions straight to your books.',
          },
          {
            routeId: 'free-accounting',
            title: 'Start with Free Offline Accounting',
            description: 'Run double-entry accounting offline for 1 user at $0 forever, or upgrade to Pro (LAN, 10–25 seats).',
          },
          {
            routeId: 'pricing',
            title: 'Compare Free vs Cloud Plans',
            description: 'Includes a 30-day free cloud trial with zero credit card required.',
          },
        ],
        faqs: [
          {
            question: 'Does Brandyar enforce strict double-entry accounting?',
            answer: 'Yes. Every journal entry enforces exact Debit === Credit balance, powering real-time Trial Balance, Income Statement (P&L), and Balance Sheet reports.',
          },
          {
            question: 'Can clients pay our invoices online with Stripe or PayPal?',
            answer: 'Yes. Cloud supports native Stripe and PayPal payment links directly on invoices and inside the Customer Portal, updating invoice status and ledger entries automatically.',
          },
          {
            question: 'How does Brandyar handle multiple currencies?',
            answer: 'You can invoice and settle in USD, EUR, GBP, AED, SAR, TRY, CAD, and AUD. When exchange rates differ between invoice date and settlement date, Brandyar posts realized FX gain or loss automatically.',
          },
          {
            question: 'Can we start offline and invite our remote accountant later?',
            answer: 'Yes. Start free on Offline Desktop & LAN, or transfer your workspace seamlessly to Cloud (30-day free trial) whenever you want remote role-based accountant access.',
          },
        ],
        closingHeading: 'Close your books in minutes, not weeks.',
        closingBody: 'Try Cloud free for 30 days, start offline on Start, or deploy Pro (LAN) for 10–25 office seats.',
      },
      fa: {
        eyebrow: 'نرم‌افزار حسابداری دوبل برندیار · ۱۲ بخش کامل مالی و خزانه‌داری',
        h1: 'نرم‌افزار حسابداری دوبل؛ متصل به فروش، انبار، چک صیادی و سامانه مؤدیان.',
        lead: 'به‌جای ثبت تکراری فاکتورها در یک نرم‌افزار حسابداری جدا، همه ۱۲ بخش مالی را یکجا در اختیار داشته باشید: سند دوبل خودکار، خزانه‌داری بانک و کارتخوان، دفتر چک صیادی، لینک پرداخت آنلاین زیبال، شناسه سامانه مؤدیان و گزارش لحظه‌ای سود و زیان.',
        highlights: [
          { value: '۱۲ بخش مالی', label: 'فاکتور، خزانه‌داری، چک صیادی، مالیات و دفتر کل' },
          { value: 'درگاه زیبال و مؤدیان', label: 'لینک پرداخت آنلاین و شناسه ۲۲ کاراکتری مؤدیان' },
          { value: 'بدون دوباره‌کاری', label: 'سند حسابداری هم‌زمان با فروش و دریافت صادر می‌شود' },
        ],
        problemsHeading: 'چرا مدیران مالی و کسب‌وکارها به حسابداری یکپارچه برندیار می‌آیند؟',
        problems: [
          {
            title: 'پایان مغایرت بین فروش و حسابداری',
            before: 'تیم فروش فاکتور می‌زند، انبار کالا می‌فرستد و حسابدار آخر ماه درگیر جمع‌آوری فیش‌ها و رفع مغایرت است.',
            after: 'با تأیید هر سفارش، دریافت از درگاه زیبال یا تغییر وضعیت چک صیادی، سند دوبل دقیق و خودکار ثبت می‌شود.',
          },
          {
            title: 'وصول سریع‌تر مطالبات با لینک پرداخت آنلاین',
            before: 'ارسال شماره کارت و پیگیری فیش واریزی در پیام‌رسان‌ها و ثبت دستی هر واریزی.',
            after: 'روی هر فاکتور لینک پرداخت آنلاین زیبال بسازید تا پس از پرداخت مشتری، فاکتور و خزانه‌داری خودکار تسویه شوند.',
          },
          {
            title: 'تصویر شفاف از نقدینگی و چک‌های پیش‌رو',
            before: 'غافلگیر شدن در روز سررسید چک پرداختی یا فراموش کردن پیگیری چک برگشتی مشتری.',
            after: 'کل موجودی بانک‌ها، صندوق‌ها و وضعیت ۶ مرحله‌ای چک‌های صیادی با تقویم شمسی همیشه آماده گزارش است.',
          },
        ],
        featuresHeading: 'هر ۱۲ بخش مالی در یک محیط آرام و دقیق',
        featuresSubheading: 'هم برای سرعت کار روزمره تیم فروش و هم برای دقت استاندارد حسابداران طراحی شده است.',
        features: [
          {
            title: 'حسابداری دوبل خودکار و کدینگ کامل',
            description: 'صدور خودکار اسناد فروش، خرید، دریافت و پرداخت با تراز قطعی بدهکار و بستانکار همراه با امکان ثبت سند دستی.',
          },
          {
            title: 'خزانه‌داری بانک، صندوق و کارتخوان',
            description: 'ثبت دقیق گردش حساب‌های بانکی، تنخواه، دستگاه پوز و انتقال وجه بین حساب‌ها به تومان و ریال.',
          },
          {
            title: 'دفتر چک صیادی با ۶ وضعیت کامل',
            description: 'مدیریت کامل چک‌های دریافتی و پرداختی: ثبت‌شده، در بانک، پاس‌شده، برگشتی، خرج‌شده و ابطال.',
          },
          {
            title: 'لینک پرداخت آنلاین زیبال (شتاب)',
            description: 'دریافت آنلاین مبلغ فاکتور از طریق درگاه زیبال و ثبت خودکار تسویه در حساب مشتری و بانک.',
          },
          {
            title: 'آماده برای سامانه مؤدیان و مالیات ارزش‌افزوده',
            description: 'تولید شناسه ۲۲ کاراکتری استاندارد سامانه مؤدیان، نگهداری کد اقتصادی و پیگیری وضعیت ارسال فاکتور.',
          },
          {
            title: 'تراز آزمایشی، سود و زیان، ترازنامه و مرور حساب‌ها',
            description: 'گزارش‌های لحظه‌ای مالی، مرور حساب اشخاص، فاکتورهای سررسید گذشته و برگشت از فروش.',
          },
        ],
        relatedHeading: 'متصل به سامانه مؤدیان، انبارداری و نسخه رایگان',
        relatedLinks: [
          {
            routeId: 'module-checks-moadian',
            title: 'صفحه تخصصی چک صیادی و سامانه مؤدیان',
            description: 'جزئیات چرخه ۶ مرحله‌ای چک صیادی، تقویم شمسی و شناسه ۲۲ کاراکتری مؤدیان.',
          },
          {
            routeId: 'module-inventory',
            title: 'انبارداری چندانباره متصل به حسابداری',
            description: 'هماهنگی کامل فاکتور فروش، سفارش خرید و موجودی انبارها با دفتر کل.',
          },
          {
            routeId: 'free-accounting',
            title: 'دنبال نرم‌افزار حسابداری رایگان آفلاین هستید؟',
            description: 'نسخه رایگان برای ۱ کاربر آفلاین رایگان همیشگی است (یا پرو (LAN) برای ۱۰ تا ۲۵ کاربر روی شبکه دفتر).',
          },
          {
            routeId: 'pricing',
            title: 'مشاهده تعرفه و تست ۳۰ روزه رایگان ابری',
            description: 'مقایسه شفاف نسخه رایگان با نسخه ابری و سازمانی.',
          },
        ],
        faqs: [
          {
            question: 'آیا برندیار حسابداری دوبل واقعی با ترازنامه و دفتر کل دارد؟',
            answer: 'بله؛ تمام اسناد مالی با تراز قطعی بدهکار و بستانکار ثبت می‌شوند و گزارش‌های تراز آزمایشی، سود و زیان، ترازنامه و گردش حساب اشخاص به‌صورت لحظه‌ای در دسترس هستند.',
          },
          {
            question: 'آیا امکان اتصال درگاه پرداخت آنلاین روی فاکتور وجود دارد؟',
            answer: 'بله؛ در نسخه ابری اتصال مستقیم به درگاه پرداخت زیبال آماده است تا مشتری با کلیک روی لینک فاکتور آنلاین پرداخت کند و سندش خودکار ثبت شود.',
          },
          {
            question: 'آیا تاریخ‌ها و گزارش‌ها با تقویم شمسی و تومان کار می‌کنند؟',
            answer: 'بله؛ کل بخش مالی، سررسید چک‌ها و چاپ فاکتورهای رسمی در نسخه فارسی کاملاً بر پایه تقویم شمسی و مبالغ تومانی/ریالی است.',
          },
          {
            question: 'آیا می‌توانیم ابتدا آفلاین کار کنیم و بعداً حسابدار را آنلاین اضافه کنیم؟',
            answer: 'بله؛ می‌توانید رایگان با نسخه دسکتاپ شروع کنید و هر زمان خواستید بدون از دست رفتن اطلاعات به نسخه ابری (با ۳۰ روز تست رایگان) منتقل شوید.',
          },
        ],
        closingHeading: 'حسابداری دقیق، شفاف و بدون دوباره‌کاری را تجربه کنید.',
        closingBody: 'نسخه ابری را ۳۰ روز رایگان امتحان کنید یا نسخه دسکتاپ را رایگان دانلود نمایید.',
      },
    },
  },

  'module-inventory': {
    routeId: 'module-inventory',
    kind: 'module',
    screenshotKey: 'inventory',
    locales: {
      en: {
        eyebrow: 'Brandyar Inventory · Multi-Warehouse Stock & Kardex',
        h1: 'Multi-warehouse inventory software synced live to sales, accounting, and your online store.',
        lead: 'Keep every depot, showroom, and online listing in lockstep. Brandyar tracks physical SKUs and services across unlimited warehouses, logs every movement in a Stock Kardex, automates low-stock reorder alerts, and prevents overselling automatically.',
        highlights: [
          { value: 'Multi-Warehouse', label: 'Real-time stock per depot, branch, or showroom' },
          { value: 'Live Kardex', label: 'Audited movement history tied to every order & PO' },
          { value: 'Zero Overselling', label: 'Sales orders & online store share one stock count' },
        ],
        problemsHeading: 'Eliminate stock discrepancies across branches and channels.',
        problems: [
          {
            title: 'Selling out-of-stock products online',
            before: 'Your retail counter sells the last unit while your separate e-commerce site still shows it in stock.',
            after: 'In-office orders and your online Storefront read and deduct from the exact same warehouse inventory.',
          },
          {
            title: 'Blind inter-warehouse transfers',
            before: 'Shipping pallets from main warehouse to a branch office without a matching receipt trail.',
            after: 'Record inter-warehouse transfers cleanly so both source and destination stock Kardexes stay balanced.',
          },
          {
            title: 'Late purchasing and lost sales',
            before: 'Noticing low stock only after customers start asking why an item is unavailable.',
            after: 'Low-stock automation rules alert purchasing or fire webhooks to n8n/Slack before you run dry.',
          },
        ],
        featuresHeading: 'Complete warehouse & supply control without ERP bloat.',
        featuresSubheading: 'Built for wholesalers, distributors, retail shops, and hybrid product + service teams.',
        features: [
          {
            title: 'Unified Product & Service Catalog',
            description: 'Manage physical SKUs alongside installation, consulting, or maintenance services in one catalog.',
          },
          {
            title: 'Unlimited Warehouses & Transfers',
            description: 'Track stock by location and transfer inventory between warehouses with full accountability.',
          },
          {
            title: 'Complete Stock Kardex Audit',
            description: 'Inspect every stock-in, order deduction, return, transfer, and adjustment for any SKU.',
          },
          {
            title: 'Purchase Orders & Supplier Receiving',
            description: 'Issue Purchase Orders, receive partial or full shipments, and update warehouse quantities instantly.',
          },
          {
            title: 'Automated Low-Stock Alerts & Webhooks',
            description: 'Trigger notifications, tasks, or external webhooks automatically when stock hits minimum thresholds.',
          },
          {
            title: 'One-Click Storefront Publishing',
            description: 'Publish selected SKUs straight to Brandyar’s 5-theme Storefront or B2B catalog with live availability.',
          },
        ],
        relatedHeading: 'Works hand-in-hand with Storefront, Accounting & Free Desktop.',
        relatedLinks: [
          {
            routeId: 'module-storefront',
            title: 'Inventory-Synced 5-Theme Storefront',
            description: 'Sell your warehouse catalog online with zero WordPress plugins.',
          },
          {
            routeId: 'module-accounting',
            title: 'Double-Entry Accounting',
            description: 'Sync sales deductions and supplier Purchase Orders directly to your ledger.',
          },
          {
            routeId: 'free-inventory',
            title: 'Free Offline Inventory App',
            description: 'Manage unlimited SKUs and warehouses offline for 1 user at $0 forever.',
          },
          {
            routeId: 'product-automation',
            title: 'Low-Stock Automation & Webhooks',
            description: 'Automate restock notifications and purchasing tasks on stock.low events.',
          },
        ],
        faqs: [
          {
            question: 'Can Brandyar manage multiple warehouses and transfers between them?',
            answer: 'Yes. You can create unlimited warehouses, check per-warehouse availability on orders, and log inter-warehouse transfers with full Kardex history.',
          },
          {
            question: 'Does inventory sync automatically with online storefront orders?',
            answer: 'Yes. Brandyar’s built-in Storefront reads live inventory directly, preventing overselling without third-party sync plugins.',
          },
          {
            question: 'Can we sell both physical products and services on the same order?',
            answer: 'Yes. Physical line items deduct from your chosen warehouse while service items can automatically spawn a delivery project and tasks.',
          },
          {
            question: 'Can we get automatic alerts when a product runs low?',
            answer: 'Yes. Set reorder levels per SKU and use the built-in stock.low automation trigger to notify your buyer or create a restock task.',
          },
        ],
        closingHeading: 'One real-time source of truth across every shelf and channel.',
        closingBody: 'Try Cloud free for 30 days, start offline on Start, or deploy Pro (LAN) for 10–25 office seats.',
      },
      fa: {
        eyebrow: 'نرم‌افزار انبارداری چندانباره برندیار · کاردکس، حواله و اتصال به فروشگاه',
        h1: 'نرم‌افزار انبارداری چندانباره؛ متصل به فروش، حسابداری و فروشگاه اینترنتی.',
        lead: 'موجودی انبار مرکزی، فروشگاه حضوری و سایت فروشگاهی را روی یک عدد دقیق نگه دارید. برندیار با تعریف نامحدود انبار، کاردکس گردش کالا، حواله بین انبارها، سفارش خرید و هشدار کمبود موجودی، مغایرت انبار را برای همیشه حذف می‌کند.',
        highlights: [
          { value: 'چندانباره واقعی', label: 'تفکیک موجودی انبار مرکزی، شعبه‌ها و فروشگاه' },
          { value: 'کاردکس لحظه‌ای', label: 'ثبت تاریخچه دقیق تمام ورود و خروج‌ها به تفکیک فاکتور' },
          { value: 'جلوگیری از فروش ناموجود', label: 'موجودی یکسان برای فروش حضوری و فروشگاه آنلاین' },
        ],
        problemsHeading: 'پایان مغایرت انبار بین فروش حضوری، پخش و سفارش‌های اینترنتی.',
        problems: [
          {
            title: 'فروش کالای تمام‌شده در سایت یا توسط ویزیتور',
            before: 'مغازه آخرین عدد کالا را می‌فروشد اما روی سایت هنوز موجود است و مشتری اینترنتی سفارش می‌دهد.',
            after: 'فروش حضوری، تیم فروش و فروشگاه آنلاین برندیار همگی از یک موجودی لحظه‌ای استفاده می‌کنند.',
          },
          {
            title: 'گم شدن آمار جابه‌جایی کالا بین انبارها',
            before: 'ارسال بار از انبار مرکزی به شعبه بدون ثبت منظم و ایجاد کسری در انبارگردانی پایان فصل.',
            after: 'با حواله انتقال بین انبارها، خروج از انبار مبدأ و ورود به انبار مقصد هم‌زمان در کاردکس ثبت می‌شود.',
          },
          {
            title: 'تأخیر در تأمین کالاهای پرفروش',
            before: 'متوجه شدن اتمام موجودی دقیقاً زمانی که مشتری آماده خرید است.',
            after: 'قوانین اتوماسیون برندیار به محض رسیدن کالا به حداقل موجودی، هشدار ارسال می‌کنند و سفارش خرید آماده می‌شود.',
          },
        ],
        featuresHeading: 'کنترل کامل انبار و تأمین کالا بدون پیچیدگی اضافه',
        featuresSubheading: 'مناسب شرکت‌های پخش، بازرگانی، فروشگاه‌های چندشعبه و مجموعه‌های فروش کالا و خدمات.',
        features: [
          {
            title: 'کاتالوگ یکپارچه کالا و خدمات',
            description: 'مدیریت هم‌زمان کالاهای فیزیکی انباری و خدمات (مثل نصب، ارسال یا گارانتی) در یک فهرست منظم.',
          },
          {
            title: 'تعریف نامحدود انبار و حواله انتقال',
            description: 'مدیریت انبار مرکزی، فروشگاه، شعبه‌ها و ثبت دقیق جابه‌جایی کالا بین انبارها.',
          },
          {
            title: 'کاردکس کامل گردش هر کالا',
            description: 'مشاهده جزئیات تمام رسیدهای خرید، فاکتورهای فروش، برگشتی‌ها و اصلاحات انبارگردانی.',
          },
          {
            title: 'سفارش خرید و رسید انبار تأمین‌کنندگان',
            description: 'صدور سفارش خرید، ثبت تحویل جزئی یا کامل بار و افزایش خودکار موجودی انبار.',
          },
          {
            title: 'هشدار هوشمند کمبود موجودی و وب‌هوک',
            description: 'اعلان خودکار به واحد خرید، ساخت کار پیگیری یا ارسال پیام از طریق وب‌هوک هنگام کاهش موجودی.',
          },
          {
            title: 'انتشار یک‌کلیک در فروشگاه آنلاین',
            description: 'نمایش مستقیم کالاهای انبار در فروشگاه اینترنتی ۵ قالبه برندیار با موجودی زنده و بدون افزونه.',
          },
        ],
        relatedHeading: 'متصل به فروشگاه آنلاین، حسابداری و نسخه رایگان',
        relatedLinks: [
          {
            routeId: 'module-storefront',
            title: 'فروشگاه‌ساز ۵ قالبه متصل به انبار',
            description: 'راه‌اندازی فروشگاه آنلاین متصل به موجودی واقعی بدون نیاز به وردپرس.',
          },
          {
            routeId: 'module-accounting',
            title: 'حسابداری دوبل و سفارش خرید',
            description: 'اتصال خودکار فاکتورهای فروش و خرید انبار به دفاتر مالی.',
          },
          {
            routeId: 'free-inventory',
            title: 'نرم‌افزار انبارداری رایگان تک‌کاربره',
            description: 'شروع رایگان و آفلاین با ثبت نامحدود کالا و انبار برای ۱ کاربر (یا پرو (LAN) برای ۱۰ تا ۲۵ کاربر).',
          },
          {
            routeId: 'product-automation',
            title: 'اتوماسیون هشدار کمبود موجودی',
            description: 'تنظیم اعلان و وب‌هوک خودکار برای کالاهایی که به نقطه سفارش می‌رسند.',
          },
        ],
        faqs: [
          {
            question: 'آیا برندیار از چند انبار مجزا و انتقال بین انبارها پشتیبانی می‌کند؟',
            answer: 'بله؛ می‌توانید تعداد نامحدود انبار تعریف کنید، هنگام فروش انبار خروجی را مشخص نمایید و حواله انتقال بین انبارها را با ثبت کامل در کاردکس انجام دهید.',
          },
          {
            question: 'موجودی انبار چطور با فروشگاه آنلاین هماهنگ می‌شود؟',
            answer: 'فروشگاه آنلاین برندیار مستقیماً به همان کاتالوگ و انبار متصل است و بدون هیچ افزونه واسطی، هر سفارش اینترنتی موجودی را لحظه‌ای به‌روز می‌کند.',
          },
          {
            question: 'آیا می‌توان در یک فاکتور هم کالای انباری و هم خدمات فروخت؟',
            answer: 'بله؛ اقلام کالایی از انبار انتخابی کسر می‌شوند و اقلام خدماتی بدون درگیر کردن موجودی انبار می‌توانند پروژه تحویل بسازند.',
          },
          {
            question: 'آیا سیستم هنگام کم شدن موجودی کالا هشدار می‌دهد؟',
            answer: 'بله؛ برای هر کالا حداقل موجودی تعریف می‌کنید و سیستم به محض رسیدن به آن سطح، هشدار کمبود موجودی و اقدام خودکار را اجرا می‌کند.',
          },
        ],
        closingHeading: 'انبار، فروش و فروشگاه آنلاین را روی یک موجودی دقیق هماهنگ کنید.',
        closingBody: 'نسخه ابری را ۳۰ روز رایگان تست کنید یا نسخه دسکتاپ رایگان را دانلود نمایید.',
      },
    },
  },

  'module-hr-payroll': {
    routeId: 'module-hr-payroll',
    kind: 'module',
    screenshotKey: 'overview',
    locales: {
      en: {
        eyebrow: 'Brandyar HR & Payroll · Tiered Sales Commissions',
        h1: 'Sales commission & HR payroll software connected straight to your CRM.',
        lead: 'Stop spending two days every month reconciling sales sheets and arguing over commission tiers. Brandyar calculates Fixed Salary, Pure Commission, or Base + Tiered Commission (Flat, Marginal, or Non-Marginal) directly from live sales orders, and generates print-ready payslips.',
        highlights: [
          { value: '3 Pay Models', label: 'Fixed Salary, Pure Commission & Base + Commission' },
          { value: '3 Tier Formulas', label: 'Flat, Marginal (progressive) & Non-Marginal' },
          { value: '1-Click Payslips', label: 'Printable payslips synced straight to accounting' },
        ],
        problemsHeading: 'End monthly commission disputes and spreadsheet errors.',
        problems: [
          {
            title: 'Complex tiered commission math in Excel',
            before: 'Nested IF formulas break whenever a rep crosses a sales bracket or returns an order.',
            after: 'Configure Flat, Marginal, or Non-Marginal brackets once and let Brandyar compute every cent transparently.',
          },
          {
            title: 'Zero visibility for sales reps mid-month',
            before: 'Reps constantly ask managers how close they are to the next commission tier.',
            after: 'Commission calculations stay tied directly to verified CRM deals and settled invoices.',
          },
          {
            title: 'Disconnected payroll expenses',
            before: 'Re-typing salary totals and bonuses into your accounting software every payday.',
            after: 'Approved payroll runs flow cleanly into Brandyar’s double-entry accounting and treasury.',
          },
        ],
        featuresHeading: 'Built specifically for teams that pay performance commissions.',
        featuresSubheading: 'Everything from employee profiles and leave records to accurate commission payslips.',
        features: [
          {
            title: '3 Flexible Compensation Models',
            description: 'Support Fixed Salary, Pure Commission, or Base Salary + Sales Commission per employee.',
          },
          {
            title: 'Flat, Marginal & Non-Marginal Tiers',
            description: 'Model progressive tax-like tiers (marginal) or retroactive full-volume tiers (non-marginal) with zero spreadsheet hacks.',
          },
          {
            title: 'Direct CRM & Invoice Attribution',
            description: 'Pull each rep’s verified sales volume directly from closed orders and collected payments.',
          },
          {
            title: 'Bonuses, Deductions & Advances',
            description: 'Track overtime, performance bonuses, staff advances, and deductions clearly on every period.',
          },
          {
            title: 'Print-Ready Monthly Payslips',
            description: 'Generate clean itemized payslips showing base pay, sales tier breakdown, bonuses, and net payout.',
          },
          {
            title: 'Leave Tracking & Staff Directory',
            description: 'Keep employee contracts, roles, attendance/leave balances, and payroll history in one organized HR hub.',
          },
        ],
        relatedHeading: 'Connected directly to CRM sales & double-entry finance.',
        relatedLinks: [
          {
            routeId: 'module-crm',
            title: 'Brandyar CRM & Rep Privacy',
            description: 'Track each salesperson’s own deals and feed closed sales directly into payroll.',
          },
          {
            routeId: 'module-accounting',
            title: 'Double-Entry Accounting',
            description: 'Post payroll expenses and bank payouts straight to your General Ledger.',
          },
          {
            routeId: 'free',
            title: 'Start Free Offline',
            description: 'Includes HR & tiered commission payroll offline for 1 user forever.',
          },
          {
            routeId: 'pricing',
            title: '30-Day Free Cloud Trial',
            description: 'Scale cleanly across 5, 25, or 500 team members.',
          },
        ],
        faqs: [
          {
            question: 'What is the difference between Marginal and Non-Marginal commission tiers?',
            answer: 'In Marginal tiers, each higher percentage applies only to sales above that bracket threshold (like tax brackets). In Non-Marginal tiers, crossing a threshold upgrades the commission rate across the rep’s entire sales volume. Brandyar supports both plus Flat rates.',
          },
          {
            question: 'Can different employees have different pay structures?',
            answer: 'Yes. Operations staff can be on Fixed Salary while account executives use Base + Marginal Commission and outside agents use Pure Commission.',
          },
          {
            question: 'Does Brandyar generate printable payslips?',
            answer: 'Yes. Every payroll run produces clean, itemized payslips displaying base salary, commission tier calculation, adjustments, and net amount payable.',
          },
          {
            question: 'Is commission payroll included in the Desktop editions?',
            answer: 'Yes. Free covers 1 offline user forever, Pro (LAN) is a one-time perpetual license for 10–25 office seats, and Cloud includes a 30-day free trial.',
          },
        ],
        closingHeading: 'Calculate accurate sales commissions in seconds, not days.',
        closingBody: 'Try Cloud free for 30 days, start offline on Start, or deploy Pro (LAN) for 10–25 office seats.',
      },
      fa: {
        eyebrow: 'نرم‌افزار محاسبه پورسانت فروش و حقوق برندیار · متصل به CRM',
        h1: 'نرم‌افزار محاسبه پورسانت پلکانی فروش و حقوق؛ متصل به فروش واقعی.',
        lead: 'دیگر پایان هر ماه دو روز وقت صرف اکسل و رفع اختلاف پورسانت کارشناسان فروش نکنید. برندیار ۳ مدل حقوقی (حقوق ثابت، پورسانت خالص و ثابت + پورسانت) و ۳ روش پورسانت پلکانی را مستقیم از روی فروش‌های ثبت‌شده محاسبه می‌کند و فیش حقوقی چاپی می‌سازد.',
        highlights: [
          { value: '۳ مدل پرداخت', label: 'حقوق ثابت، پورسانت خالص و پایه + پورسانت' },
          { value: 'پورسانت پلکانی دقیق', label: 'ثابت، پلکانی تصاعدی و پلکانی کل فروش' },
          { value: 'فیش حقوقی چاپی', label: 'تفکیک کامل پایه، پورسانت، مساعده و کسورات' },
        ],
        problemsHeading: 'پایان اختلاف‌های پایان ماه روی محاسبه پورسانت تیم فروش.',
        problems: [
          {
            title: 'فرمول‌های شکننده و پیچیده اکسل برای پورسانت پلکانی',
            before: 'با هر برگشت از فروش یا رد شدن کارشناس از سقف پله جدید، فرمول‌های اکسل خطا می‌دهند.',
            after: 'پله‌های پورسانت را یک‌بار تعریف کنید تا سیستم بدون خطا و کاملاً شفاف سهم هر کارشناس را محاسبه کند.',
          },
          {
            title: 'دوباره‌کاری بین گزارش فروش و لیست حقوق',
            before: 'جمع زدن دستی فاکتورهای تسویه‌شده هر فروشنده و انتقال آن به فایل حقوق و دستمزد.',
            after: 'فروش‌های تأییدشده هر کارشناس در CRM مستقیم مبنای محاسبه پورسانت و لیست حقوق قرار می‌گیرد.',
          },
          {
            title: 'شفافیت کامل در فیش حقوقی کارمندان',
            before: 'پرسش‌های مداوم کارشناسان فروش درباره اینکه عدد پورسانت این ماه چطور به دست آمده است.',
            after: 'صدور فیش حقوقی شفاف با نمایش ریز فروش، پله پورسانت، پاداش، مساعده و خالص پرداختی.',
          },
        ],
        featuresHeading: 'ساخته‌شده دقیقاً برای تیم‌هایی که با تارگت و پورسانت کار می‌کنند',
        featuresSubheading: 'از پرونده پرسنلی و مرخصی‌ها تا لیست حقوق و ثبت خودکار هزینه در حسابداری.',
        features: [
          {
            title: '۳ مدل منعطف حقوق و دستمزد',
            description: 'تنظیم حقوق ثابت برای پرسنل اداری، پورسانت خالص برای بازاریاب‌ها و ثابت + پورسانت برای کارشناسان فروش.',
          },
          {
            title: 'پشتیبانی از پورسانت ساده، پلکانی تصاعدی و کل فروش',
            description: 'محاسبه دقیق چه زمانی که درصد پله جدید فقط به مازاد فروش بخورد و چه زمانی که به کل فروش ماه اعمال شود.',
          },
          {
            title: 'اتصال مستقیم به فروش و وصولی هر کارشناس',
            description: 'خواندن خودکار عملکرد هر فروشنده از روی سفارش‌ها و فاکتورهای واقعی ثبت‌شده در سیستم.',
          },
          {
            title: 'پاداش، اضافه‌کاری، مساعده و کسورات',
            description: 'ثبت کامل مزایا، جریمه‌ها و مساعده‌های طول ماه و اعمال دقیق در تسویه پایان ماه.',
          },
          {
            title: 'چاپ فیش حقوقی تمیز با تقویم شمسی',
            description: 'خروجی آماده چاپ برای هر کارمند با جزئیات کامل حقوق پایه، ریز پورسانت و مبلغ نهایی.',
          },
          {
            title: 'پرونده پرسنلی، مرخصی و اتصال به مالی',
            description: 'نگهداری اطلاعات قراردادها، مرخصی‌ها و انتقال یکپارچه سند هزینه حقوق به حسابداری دوبل.',
          },
        ],
        relatedHeading: 'متصل به CRM، حسابداری و نسخه رایگان',
        relatedLinks: [
          {
            routeId: 'module-crm',
            title: 'نرم‌افزار CRM و مدیریت تیم فروش',
            description: 'تفکیک مشتریان هر کارشناس فروش و ارسال خودکار آمار فروش به بخش پورسانت.',
          },
          {
            routeId: 'module-accounting',
            title: 'حسابداری دوبل و خزانه‌داری',
            description: 'ثبت یکپارچه هزینه حقوق و پرداخت‌های بانکی پرسنل در دفاتر مالی.',
          },
          {
            routeId: 'free',
            title: 'شروع رایگان تک‌کاربره شروع',
            description: 'بخش منابع انسانی و محاسبه پورسانت در نسخه رایگان و پرو (LAN) فعال است.',
          },
          {
            routeId: 'pricing',
            title: '۳۰ روز تست رایگان نسخه ابری',
            description: 'مناسب تیم‌های فروش در حال رشد از ۱۰ تا ۵۰۰۰ کاربر.',
          },
        ],
        faqs: [
          {
            question: 'تفاوت پورسانت پلکانی تصاعدی و پلکانی کل فروش چیست؟',
            answer: 'در حالت تصاعدی، درصد پله بالاتر فقط به فروش مازاد آن سقف اعمال می‌شود؛ اما در حالت کل فروش، با عبور از سقف، درصد بالاتر به کل فروش آن ماه محاسبه می‌گردد. برندیار هر دو روش و نرخ ثابت را کامل پشتیبانی می‌کند.',
          },
          {
            question: 'آیا می‌توان برای هر کارمند مدل حقوقی متفاوتی تعریف کرد؟',
            answer: 'بله؛ پرسنل اداری می‌توانند حقوق ثابت داشته باشند، کارشناسان فروش حقوق پایه + پورسانت و بازاریاب‌ها پورسانت خالص.',
          },
          {
            question: 'آیا سیستم فیش حقوقی قابل چاپ می‌دهد؟',
            answer: 'بله؛ برای هر دوره ماهانه فیش حقوقی شفاف با ریز حقوق پایه، پورسانت، مزایا، مساعده و خالص پرداختی قابل چاپ است.',
          },
          {
            question: 'چطور می‌توانیم بخش پورسانت را تست کنیم؟',
            answer: 'می‌توانید ۳۰ روز نسخه ابری برندیار را رایگان امتحان کنید یا نسخه دسکتاپ رایگان را نصب نمایید.',
          },
        ],
        closingHeading: 'محاسبه دقیق پورسانت فروش را در چند ثانیه انجام دهید.',
        closingBody: '۳۰ روز نسخه ابری را رایگان بسنجید یا نسخه دسکتاپ را رایگان دانلود کنید.',
      },
    },
  },

  'module-storefront': {
    routeId: 'module-storefront',
    kind: 'module',
    screenshotKey: 'inventory',
    locales: {
      en: {
        eyebrow: 'Brandyar Storefront · 5 Built-In Themes Synced to Inventory',
        h1: 'Launch an online store synced live to your warehouse, with zero plugins.',
        lead: 'Stop babysitting fragile e-commerce plugins and broken inventory sync bridges. Brandyar’s built-in Storefront Builder includes 5 clean editorial themes, custom domain support, Stripe & PayPal checkout, and a Customer Portal, all reading directly from your real warehouse stock and accounting.',
        highlights: [
          { value: '5 Themes Built-In', label: 'Retail, luxury, minimal & B2B wholesale catalog' },
          { value: 'Live Stock Sync', label: 'Zero plugins, instant deduction on every order' },
          { value: 'Custom Domain', label: 'Connect your own domain with built-in SEO' },
        ],
        problemsHeading: 'Why businesses switch from plugin-heavy online stores to Brandyar.',
        problems: [
          {
            title: 'Broken sync plugins & overselling',
            before: 'Paying for an e-commerce site plus third-party connectors that crash and leave stock counts wrong.',
            after: 'Your Storefront sits directly on top of Brandyar Inventory, orders reserve stock and create accounting invoices natively.',
          },
          {
            title: 'Manual order copying into ERP',
            before: 'Downloading online orders every morning and typing them into your warehouse and accounting apps.',
            after: 'Online checkouts appear immediately inside Brandyar Sales, Inventory, and Finance with zero manual copying.',
          },
          {
            title: 'No clean B2B wholesale ordering',
            before: 'Wholesale buyers emailing messy lists because retail templates are slow for bulk ordering.',
            after: 'Switch on our B2B Supply Catalog theme for fast SKU search, bulk quantities, and repeat customer portals.',
          },
        ],
        featuresHeading: 'Five ready-to-launch themes plus Customer Self-Service Portal.',
        featuresSubheading: 'Included directly inside Cloud, no separate e-commerce subscription needed.',
        features: [
          {
            title: '5 Ready Editorial & B2B Themes',
            description: 'Choose from Minimal Commerce, Boutique Editorial, Modern Tech, Visual Showcase, or B2B Supply Catalog.',
          },
          {
            title: 'Real-Time Warehouse Availability',
            description: 'Publish any catalog SKU with one toggle; sold-out items update instantly across online and offline channels.',
          },
          {
            title: 'Native Stripe & PayPal Checkout',
            description: 'Accept online card and PayPal payments with automatic settlement into your treasury and General Ledger.',
          },
          {
            title: 'Customer Self-Service Portal',
            description: 'Give buyers a dedicated portal to view order status, download PDF invoices, and pay open balances.',
          },
          {
            title: 'Custom Domain & Clean SEO',
            description: 'Connect your own domain name with clean product URLs, structured metadata, and fast mobile pages.',
          },
          {
            title: 'Zero Plugin Maintenance',
            description: 'No security patch panic, no conflicting extensions, and no extra monthly storefront fees.',
          },
        ],
        relatedHeading: 'Powered directly by Brandyar Inventory & Accounting.',
        relatedLinks: [
          {
            routeId: 'module-inventory',
            title: 'Multi-Warehouse Inventory',
            description: 'Control the exact warehouse stock powering your online store.',
          },
          {
            routeId: 'module-accounting',
            title: 'Double-Entry Accounting',
            description: 'Every online checkout posts revenue and payment settlement automatically.',
          },
          {
            routeId: 'docs-ecosystem',
            title: 'Inspect All 5 Storefront Themes',
            description: 'Compare retail, editorial, and B2B supply catalog layouts.',
          },
          {
            routeId: 'pricing',
            title: 'Try Storefront Free for 30 Days',
            description: 'Storefront Builder is included in Cloud with a 30-day free trial.',
          },
        ],
        faqs: [
          {
            question: 'Do I need WordPress, WooCommerce, or Shopify to run Brandyar Storefront?',
            answer: 'No. The 5-theme Storefront Builder is built natively into Brandyar Cloud and reads directly from your Inventory catalog.',
          },
          {
            question: 'Can I connect my own custom domain?',
            answer: 'Yes. Point your custom domain to Brandyar Storefront so customers shop under your own brand identity.',
          },
          {
            question: 'Does Brandyar support B2B wholesale catalogs as well as retail stores?',
            answer: 'Yes. One of the 5 built-in themes is designed specifically as a fast B2B Supply Catalog alongside the Customer Portal for repeat accounts.',
          },
          {
            question: 'Can I test the Storefront before paying?',
            answer: 'Yes. Start a 30-day free Cloud trial with zero credit card required to publish products and preview all 5 themes.',
          },
        ],
        closingHeading: 'Launch a fast, inventory-synced online store in minutes.',
        closingBody: 'Start your 30-day free Cloud trial, Storefront, CRM, Inventory, and Accounting all included.',
      },
      fa: {
        eyebrow: 'فروشگاه‌ساز آنلاین برندیار · ۵ قالب آماده متصل به انبار و درگاه زیبال',
        h1: 'فروشگاه‌ساز متصل به انبار و حسابداری؛ بدون دردسر وردپرس و افزونه.',
        lead: 'دیگر نیازی به سایت فروشگاهی جداگانه، افزونه‌های سنگین و وارد کردن دستی سفارش‌های اینترنتی در حسابداری ندارید. فروشگاه‌ساز داخلی برندیار با ۵ قالب آماده، دامنه اختصاصی، درگاه زیبال و پنل مشتریان، مستقیم روی موجودی واقعی انبار شما کار می‌کند.',
        highlights: [
          { value: '۵ قالب آماده', label: 'فروشگاهی، مینیمال، مدرن و کاتالوگ عمده‌فروشی B2B' },
          { value: 'اتصال زنده به انبار', label: 'کسر خودکار موجودی و ثبت سند بدون افزونه واسط' },
          { value: 'درگاه زیبال و دامنه', label: 'اتصال دامنه اختصاصی و پرداخت آنلاین شتاب' },
        ],
        problemsHeading: 'چرا کسب‌وکارها فروشگاه یکپارچه برندیار را جایگزین سایت‌های پراِفزونه می‌کنند؟',
        problems: [
          {
            title: 'خراب شدن افزونه‌های اتصال به حسابداری',
            before: 'نصب چند افزونه واسط بین سایت و نرم‌افزار حسابداری که با هر آپدیت قطع می‌شوند و موجودی را اشتباه نشان می‌دهند.',
            after: 'فروشگاه آنلاین برندیار بخشی از خود سیستم است؛ هر سفارش لحظه‌ای از انبار کسر و در حسابداری ثبت می‌شود.',
          },
          {
            title: 'تایپ دستی سفارش‌های سایت در سیستم فروش',
            before: 'کپی کردن اسم مشتری، آدرس و اقلام سفارش‌های شب گذشته در نرم‌افزار انبار و صدور مجدد فاکتور.',
            after: 'سفارش اینترنتی به‌صورت خودکار وارد لیست سفارش‌ها، انبار و دفتر کل می‌شود.',
          },
          {
            title: 'نبود بستر مناسب برای سفارش‌گیری عمده (B2B)',
            before: 'مشتریان عمده‌فروش لیست سفارش را در پیام‌رسان می‌فرستند چون قالب‌های عادی برای خرید عمده کند هستند.',
            after: 'با قالب اختصاصی کاتالوگ عمده‌فروشی (B2B) و پنل مشتریان، همکاران سریع سفارش می‌دهند و فاکتورشان را می‌بینند.',
          },
        ],
        featuresHeading: 'پنج قالب آماده همراه با پنل اختصاصی مشتریان',
        featuresSubheading: 'روی نسخه ابری برندیار آماده است، بدون هزینه جداگانه طراحی سایت یا هاست.',
        features: [
          {
            title: '۵ قالب آماده فروشگاهی و عمده‌فروشی',
            description: 'انتخاب سریع بین ۵ قالب حرفه‌ای و راست‌چین برای فروشگاه خرده، برند تخصصی و کاتالوگ B2B.',
          },
          {
            title: 'هماهنگی لحظه‌ای با انبار چندانباره',
            description: 'با یک تیک هر کالا را روی سایت منتشر کنید؛ به محض اتمام موجودی در انبار، فروش آنلاین آن متوقف می‌شود.',
          },
          {
            title: 'پرداخت آنلاین با درگاه زیبال (شتاب)',
            description: 'اتصال مستقیم سبد خرید به درگاه زیبال با ثبت خودکار دریافت در خزانه‌داری و فاکتور فروش.',
          },
          {
            title: 'پنل اختصاصی مشتریان (Customer Portal)',
            description: 'مشتریان وارد پنل خود می‌شوند، وضعیت سفارش را پیگیری می‌کنند و فاکتورهایشان را آنلاین تسویه می‌نمایند.',
          },
          {
            title: 'اتصال دامنه اختصاصی و سئوی آماده',
            description: 'فروشگاه را روی دامنه برند خودتان بالا بیاورید با سرعت بالا و ساختار استاندارد برای موتورهای جستجو.',
          },
          {
            title: 'بدون دغدغه امنیت و به‌روزرسانی افزونه‌ها',
            description: 'بدون نیاز به پشتیبان سایت، بدون خطای تداخل افزونه و بدون پرداخت اشتراک فروشگاه‌ساز جداگانه.',
          },
        ],
        relatedHeading: 'متصل مستقیم به انبارداری و حسابداری برندیار',
        relatedLinks: [
          {
            routeId: 'module-inventory',
            title: 'انبارداری چندانباره',
            description: 'مدیریت دقیق موجودی انبارهایی که مستقیم به فروشگاه آنلاین متصل‌اند.',
          },
          {
            routeId: 'module-accounting',
            title: 'حسابداری دوبل و درگاه زیبال',
            description: 'ثبت خودکار درآمد فروش آنلاین و تسویه درگاه در دفاتر مالی.',
          },
          {
            routeId: 'docs-ecosystem',
            title: 'مشاهده جزئیات هر ۵ قالب فروشگاه',
            description: 'مقایسه سبک و کاربرد قالب‌های فروشگاهی و B2B برندیار.',
          },
          {
            routeId: 'pricing',
            title: 'تست رایگان ۳۰ روزه فروشگاه‌ساز',
            description: 'فروشگاه‌ساز بخشی از کلود است و ۳۰ روز تست رایگان دارد.',
          },
        ],
        faqs: [
          {
            question: 'برای استفاده از فروشگاه‌ساز برندیار نیاز به وردپرس یا هاست جدا داریم؟',
            answer: 'خیر؛ فروشگاه‌ساز به‌صورت داخلی در نسخه ابری برندیار آماده است و مستقیم از کاتالوگ و انبار شما خوانده می‌شود.',
          },
          {
            question: 'می‌توانیم دامنه اختصاصی خودمان را وصل کنیم؟',
            answer: 'بله؛ دامنه اختصاصی برند خودتان را به فروشگاه برندیار متصل می‌کنید تا مشتریان با آدرس خود شما خرید کنند.',
          },
          {
            question: 'پرداخت آنلاین مشتریان در فروشگاه چطور انجام می‌شود؟',
            answer: 'از طریق درگاه پرداخت آنلاین زیبال (شبکه شتاب)؛ پس از پرداخت موفق، سفارش و سند دریافت خودکار ثبت می‌شود.',
          },
          {
            question: 'چطور می‌توانیم فروشگاه‌ساز و قالب‌ها را امتحان کنیم؟',
            answer: 'با شروع تست رایگان ۳۰ روزه نسخه ابری، بدون نیاز به کارت بانکی می‌توانید کالاهایتان را وارد کنید و هر ۵ قالب را زنده ببینید.',
          },
        ],
        closingHeading: 'فروشگاه آنلاین متصل به انبار را در چند دقیقه راه‌اندازی کنید.',
        closingBody: '۳۰ روز نسخه ابری برندیار را رایگان امتحان کنید: فروشگاه‌ساز، انبار، CRM و حسابداری همه با هم.',
      },
    },
  },

  'module-offline-lan': {
    routeId: 'module-offline-lan',
    kind: 'module',
    screenshotKey: 'overview',
    locales: {
      en: {
        eyebrow: 'Offline Desktop & Office LAN · Zero Cloud Dependency',
        h1: 'Business software that runs 100% offline and syncs across your office LAN.',
        lead: 'Keep full sovereignty over your customer and financial records. Install Brandyar Desktop on Windows, macOS, or Linux in one click with zero server setup. Work solo offline for free forever, or connect 10–25 office seats over local Wi-Fi with a one-time perpetual Pro (LAN) license.',
        highlights: [
          { value: '100% Offline', label: 'Works with zero internet and instant local speed' },
          { value: 'Pro (LAN, 10–25 Seats)', label: 'One-time perpetual license · 1 yr free updates' },
          { value: '2-Way Cloud Sync', label: 'Move cleanly between Offline and Cloud anytime' },
        ],
        problemsHeading: 'Why teams refuse to be locked into cloud-only software.',
        problems: [
          {
            title: 'Internet outages stopping sales counters',
            before: 'Whenever office broadband slows down or drops, nobody can issue an invoice or check stock.',
            after: 'Brandyar Desktop runs natively on your computer at instant local speed, even completely disconnected.',
          },
          {
            title: 'Expensive server setup just for office computers',
            before: 'Buying a dedicated Windows Server and paying an IT technician just to share one accounting app.',
            after: 'Toggle Office LAN Host Mode on one office computer; 10–25 licensed teammates join via your local IP (192.168.x.x:3000) in seconds.',
          },
          {
            title: 'Fear of cloud vendor lock-in',
            before: 'Worrying that price hikes or account disputes could block access to years of company books.',
            after: 'Pro (LAN) is a one-time perpetual license: even if you skip optional annual updates (25%) after year 1, the app and LAN never lock.',
          },
        ],
        featuresHeading: 'True deployment freedom without sacrificing modern UX.',
        featuresSubheading: 'The exact same modern interface across Start, Pro (LAN), Cloud, and custom Enterprise.',
        features: [
          {
            title: 'Zero-Setup Native Installers',
            description: 'Signed direct installers for Windows, macOS (Apple Silicon & Intel), and Linux, no database setup required.',
          },
          {
            title: 'Real-Time Multi-User Office LAN Sync',
            description: 'With Pro (LAN), turn any office PC into the local host so changes made by 10–25 teammates appear live across Wi-Fi with zero manual refreshes.',
          },
          {
            title: 'Free Forever · Pro (LAN) Perpetual',
            description: '1 offline seat free forever (no LAN). Scale to 10–25 seats with Pro (LAN, $290 one-time base + $30/extra seat; 1 yr free updates, optional 25%/yr renewal). Existing v1.0.9 and earlier 2–3 seat setups retain their access.',
          },
          {
            title: 'Zero Data Leaves Your Building',
            description: 'Your perpetual Pro (LAN) license works offline with zero internet phone-home, keeping sensitive books 100% inside your office forever. Cloud, AI & Store are separate.',
          },
          {
            title: 'Two-Way Cloud ↔ Offline Transfer',
            description: 'Start offline today and transfer your complete workspace to Cloud (or back to local backup) cleanly.',
          },
          {
            title: 'Flexible Self-Hosted Option for Enterprises',
            description: 'Need a private or tailored setup for your organization? Contact us for a custom Enterprise deployment.',
          },
        ],
        relatedHeading: 'Ready to install or compare deployment modes?',
        relatedLinks: [
          {
            routeId: 'download',
            title: 'Download Brandyar Desktop',
            description: 'Get the latest signed installer for Windows, macOS, and Linux.',
          },
          {
            routeId: 'free',
            title: 'What’s Included in Free?',
            description: 'Review every feature unlocked offline at $0 forever for 1 user.',
          },
          {
            routeId: 'docs-documentation',
            title: 'Office LAN & Migration Setup Guide',
            description: 'Step-by-step instructions for Host/Client LAN mode and Cloud transfers.',
          },
          {
            routeId: 'pricing',
            title: 'Compare All 4 Editions',
            description: 'See the full 14-row comparison across Start, Pro (LAN), Cloud & Enterprise.',
          },
        ],
        faqs: [
          {
            question: 'Do I need to install a separate database server for Offline Desktop?',
            answer: 'No. Brandyar Desktop includes built-in embedded PGlite storage out of the box—just run the installer and start working immediately.',
          },
          {
            question: 'How does Office LAN mode (Pro LAN) work for multiple computers?',
            answer: 'Enable Host Mode on one office PC; Brandyar displays your local network address (such as 192.168.x.x:3000) so 10–25 licensed teammates on the same Wi-Fi can connect in seconds.',
          },
          {
            question: 'What happens after year 1 on a perpetual Pro (LAN) license?',
            answer: 'Nothing locks or stops. You own that version forever on your local network. After year 1, renewing updates & support (25% of license total/yr) is completely optional—cloud sync, AI, and storefront remain separate add-ons.',
          },
          {
            question: 'What if we later need remote access from home or other cities?',
            answer: 'You can transfer your workspace directly into Cloud (with a 30-day free trial) or contact us for a self-hosted or custom Enterprise setup.',
          },
        ],
        closingHeading: 'Own your software and data, online or completely offline.',
        closingBody: 'Download Brandyar Desktop free now, or book an Enterprise self-hosted walkthrough.',
      },
      fa: {
        eyebrow: 'نرم‌افزار آفلاین و تحت شبکه داخلی دفتر (LAN) · بدون وابستگی به اینترنت',
        h1: 'نرم‌افزار فروش، CRM و حسابداری صددرصد آفلاین و تحت شبکه داخلی دفتر.',
        lead: 'کار شما نباید با اختلال اینترنت متوقف شود و اطلاعات شرکتتان نباید گروگان اشتراک باشد. دسکتاپ برندیار با یک کلیک روی ویندوز، مک و لینوکس نصب می‌شود؛ تک‌کاربره شروع برای همیشه رایگان است و برای ۱۰ تا ۲۵ کاربر روی شبکه داخلی دفتر، لایسنس دائمی و یک‌بار پرداخت پرو (LAN) ارائه می‌شود.',
        highlights: [
          { value: 'صددرصد آفلاین', label: 'سرعت فوری بدون نیاز به اینترنت و بدون سرور اضافه' },
          { value: 'پرو (LAN، ۱۰ تا ۲۵ کاربر)', label: 'لایسنس دائمی یک‌بار پرداخت · ۱ سال آپدیت رایگان' },
          { value: 'انتقال دوطرفه', label: 'جابه‌جایی راحت اطلاعات بین آفلاین و نسخه ابری' },
        ],
        problemsHeading: 'چرا بسیاری از شرکت‌ها و فروشگاه‌های ایران نسخه آفلاین و شبکه دفتر را انتخاب می‌کنند؟',
        problems: [
          {
            title: 'توقف کار هنگام قطعی یا کندی اینترنت',
            before: 'در شلوغ‌ترین ساعت روز اینترنت قطع می‌شود و نه فاکتور صادر می‌شود و نه موجودی انبار دیده می‌شود.',
            after: 'برندیار دسکتاپ روی سیستم خودتان نصب است و حتی بدون یک کیلوبایت اینترنت با سرعت لحظه‌ای کار می‌کند.',
          },
          {
            title: 'هزینه سنگین سرور و کارشناس شبکه برای دفتر',
            before: 'خرید سرور جداگانه و هزینه راه‌اندازی شبکه فقط برای اینکه تیم دفتر روی یک نرم‌افزار کار کند.',
            after: 'روی یک کامپیوتر حالت «میزبان شبکه دفتر» را روشن کنید تا ۱۰ تا ۲۵ کاربر با لایسنس پرو (LAN) روی وای‌فای دفتر به آدرس محلی وصل شوند.',
          },
          {
            title: 'دغدغه محرمانگی اطلاعات مالی و مشتریان',
            before: 'نگرانی از نگهداری کل اطلاعات فروش، قیمت‌ها و دفاتر مالی روی سرورهای بیرونی.',
            after: 'در نسخه آفلاین هیچ اطلاعاتی خارج نمی‌شود؛ لایسنس پرو (LAN) دائمی است و پس از سال اول حتی بدون تمدید آپدیت (۲۵٪ اختیاری) هرگز قفل نمی‌شود.',
          },
        ],
        featuresHeading: 'آزادی کامل در نحوه استفاده، بدون از دست دادن رابط کاربری مدرن',
        featuresSubheading: 'دقیقاً همان نرم‌افزار شیک و یکپارچه روی Free، پرو (LAN)، کلود و سرور اختصاصی.',
        features: [
          {
            title: 'نصب سریع بدون نیاز به تنظیمات فنی',
            description: 'نصاب مستقیم و امضاشده برای ویندوز، مک (Apple Silicon و Intel) و لینوکس؛ بدون نیاز به نصب دیتابیس جداگانه.',
          },
          {
            title: 'همگام‌سازی لحظه‌ای چندکاربره در شبکه داخلی (LAN)',
            description: 'با پرو (LAN) یک سیستم را میزبان کنید تا تغییرات ۱۰ تا ۲۵ همکار به‌صورت زنده و بدون نیاز به رفرش صفحه نمایش داده شود.',
          },
          {
            title: 'شروع رایگان همیشگی · پرو (LAN) دائمی (یک‌بار پرداخت)',
            description: '۱ کاربر آفلاین رایگان همیشگی (بدون LAN). برای ۱۰ تا ۲۵ کاربر: ۱۴٬۹۰۰٬۰۰۰ تومان یک‌بار پرداخت (۱۰ کاربر پایه، کاربر اضافه ۱٬۵۰۰٬۰۰۰ تومان)، شامل ۱ سال آپدیت رایگان و تمدید اختیاری ۲۵٪ سالانه. کاربران قبلی نسخه ۱.۰.۹ و قبل‌تر (۲ یا ۳ نفره) دسترسی خود را حفظ می‌کنند.',
          },
          {
            title: 'محرمانگی کامل و مالکیت دائمی محلی',
            description: 'لایسنس دائمی آفلاین بدون نیاز به اینترنت کار می‌کند و هیچ داده‌ای از محیط شرکت خارج نمی‌شود. سرویس‌های ابری، هوش مصنوعی (AI) و فروشگاه مجزا هستند.',
          },
          {
            title: 'انتقال دوطرفه بین آفلاین و نسخه ابری',
            description: 'هر زمان خواستید از خارج دفتر هم دسترسی داشته باشید، اطلاعاتتان را کامل به نسخه ابری منتقل کنید یا برعکس.',
          },
          {
            title: 'نصب اختصاصی روی سرور شرکت (Enterprise)',
            description: 'برای سازمان‌هایی که نیاز به استقرار اختصاصی یا سفارشی دارند، پلن سازمانی با شرایط توافقی آماده است.',
          },
        ],
        relatedHeading: 'آماده دانلود یا مطالعه راهنمای شبکه داخلی هستید؟',
        relatedLinks: [
          {
            routeId: 'download',
            title: 'دانلود نسخه دسکتاپ برندیار',
            description: 'دریافت آخرین نسخه رسمی ویندوز، مک و لینوکس به‌صورت مستقیم.',
          },
          {
            routeId: 'free',
            title: 'همه امکانات نسخه رایگان',
            description: 'مرور دقیق تمام بخش‌های باز در نسخه رایگان تک‌کاربره آفلاین.',
          },
          {
            routeId: 'docs-documentation',
            title: 'راهنمای راه‌اندازی شبکه دفتر (LAN)',
            description: 'آموزش گام‌به‌گام فعال‌سازی حالت میزبان و اتصال همکاران در دفتر.',
          },
          {
            routeId: 'pricing',
            title: 'مقایسه ۴ نسخه برندیار',
            description: 'جدول کامل مقایسه ۱۴ ویژگی میان Free، پرو (LAN)، کلود و سازمانی.',
          },
        ],
        faqs: [
          {
            question: 'برای نصب نسخه آفلاین نیاز به نصب SQL یا دیتابیس جداگانه هست؟',
            answer: 'خیر؛ ذخیره‌سازی محلی به‌صورت داخلی (PGlite) در خود نصاب قرار دارد و با چند کلیک ساده نرم‌افزار آماده کار می‌شود.',
          },
          {
            question: 'راه‌اندازی شبکه داخلی دفتر (پرو LAN) سخت است؟',
            answer: 'خیلی ساده است؛ روی کامپیوتر اصلی حالت میزبان را روشن می‌کنید و سیستم یک آدرس داخلی (مثل 192.168.x.x:3000) نمایش می‌دهد تا ۱۰ تا ۲۵ کاربر روی همان وای‌فای وصل شوند.',
          },
          {
            question: 'پس از پایان سال اول لایسنس دائمی پرو (LAN) چه اتفاقی می‌افتد؟',
            answer: 'هیچ قفل یا محدودیتی ایجاد نمی‌شود. تمدید سالانه آپدیت و پشتیبانی (۲۵٪ مبلغ لایسنس) کاملاً اختیاری است و اگر تمدید نکنید، برنامه و شبکه داخلی روی همان نسخه برای همیشه فعال می‌مانند.',
          },
          {
            question: 'اگر بعدها بخواهیم از موبایل یا شعبه دیگر وصل شویم چطور؟',
            answer: 'هر زمان خواستید می‌توانید کل اطلاعات را بدون حذف سابقه به نسخه ابری برندیار (با ۳۰ روز تست رایگان) منتقل کنید یا روی سرور اختصاصی خودتان نصب نمایید.',
          },
        ],
        closingHeading: 'نرم‌افزار و اطلاعات کسب‌وکارتان واقعاً متعلق به خودتان باشد.',
        closingBody: 'همین الان نسخه دسکتاپ را رایگان دانلود کنید یا برای نصب اختصاصی سازمانی مشاوره بگیرید.',
      },
    },
  },

  // FA-ONLY Market-Specific Page (Zero cross-market leakage!)
  'module-checks-moadian': {
    routeId: 'module-checks-moadian',
    kind: 'module',
    screenshotKey: 'finance',
    locales: {
      fa: {
        eyebrow: 'تخصصی بازار ایران · مدیریت چک صیادی، سامانه مؤدیان و تقویم شمسی',
        h1: 'نرم‌افزار مدیریت چک صیادی و آماده‌سازی سامانه مؤدیان؛ متصل به حسابداری دوبل.',
        lead: 'به‌جای دفترچه کاغذی چک و فایل‌های پراکنده مالیاتی، چرخه ۶ مرحله‌ای چک‌های صیادی و تولید شناسه ۲۲ کاراکتری استاندارد سامانه مؤدیان را مستقیم داخل حسابداری دوبل و فاکتورهای برندیار مدیریت کنید.',
        highlights: [
          { value: '۶ وضعیت چک صیادی', label: 'ثبت‌شده، در بانک، پاس‌شده، برگشتی، خرج‌شده، ابطال' },
          { value: 'شناسه ۲۲ کاراکتری', label: 'تولید استاندارد شماره مالیاتی سامانه مؤدیان' },
          { value: 'تقویم کامل شمسی', label: 'سررسید چک‌ها، گزارش‌ها و فاکتور رسمی به تومان و ریال' },
        ],
        problemsHeading: 'چرا مدیریت چک و مؤدیان نباید از فروش و حسابداری جدا باشد؟',
        problems: [
          {
            title: 'فراموشی سررسید چک‌های دریافتی و پرداختی',
            before: 'یادداشت تاریخ چک‌ها در تقویم رومیزی و متوجه شدن چک برگشتی یا سررسید پرداختی در آخرین لحظه.',
            after: 'کل چک‌های دریافتی و پرداختی با تاریخ شمسی، شماره صیادی و وضعیت لحظه‌ای در دفتر چک ثبت و پیگیری می‌شوند.',
          },
          {
            title: 'مغایرت سند حسابداری هنگام خرج کردن یا برگشت چک',
            before: 'تغییر وضعیت یک چک (مثلاً خرج شدن برای تأمین‌کننده یا برگشت خوردن) باعث بهم ریختن مانده حساب مشتری می‌شود.',
            after: 'با تغییر وضعیت هر چک در برندیار، آثار آن در خزانه‌داری و مانده حساب طرفین به‌طور منظم ثبت می‌گردد.',
          },
          {
            title: 'دردسر آماده‌سازی اطلاعات فاکتور برای سامانه مؤدیان',
            before: 'کنترل دستی شناسه ملی، کد اقتصادی، ارزش‌افزوده و وضعیت ارسال تک‌تک فاکتورها در اکسل.',
            after: 'کد اقتصادی و شناسه ملی در پرونده مشتری ذخیره می‌شود، شناسه ۲۲ کاراکتری استاندارد تولید می‌گردد و وضعیت ارسال هر فاکتور مشخص است.',
          },
        ],
        featuresHeading: 'امکانات تخصصی مالی و مالیاتی منطبق با قوانین ایران',
        featuresSubheading: 'طراحی‌شده به‌صورت بومی برای کسب‌وکارها، شرکت‌های پخش و حسابداران ایرانی.',
        features: [
          {
            title: 'چرخه کامل ۶ وضعیتی چک صیادی',
            description: 'پیگیری دقیق چک از لحظه ثبت تا واگذاری به بانک، پاس شدن، برگشت خوردن، خرج کردن یا ابطال.',
          },
          {
            title: 'تولید شناسه ۲۲ کاراکتری سامانه مؤدیان',
            description: 'ساخت استاندارد شناسه یکتای مالیاتی همراه با نگهداری شناسه حافظه مالیاتی در تنظیمات مالی.',
          },
          {
            title: 'پیگیری وضعیت ارسال فاکتور الکترونیک',
            description: 'تفکیک روشن فاکتورها در وضعیت‌های پیش‌نویس، آماده ارسال، ارسال‌شده، تأییدشده و ردشده.',
          },
          {
            title: 'پروفایل کامل مالیاتی مشتریان',
            description: 'ثبت کد اقتصادی، شناسه ملی، کد پستی و نشانی دقیق در پرونده هر مشتری برای چاپ روی فاکتور رسمی.',
          },
          {
            title: 'درگاه پرداخت زیبال و تسویه ریالی/تومانی',
            description: 'ارسال لینک پرداخت آنلاین شتاب روی فاکتورها با محاسبه دقیق بدون خطای گرد کردن.',
          },
          {
            title: 'تقویم شمسی و چاپ فاکتور رسمی',
            description: 'تاریخ شمسی در تمام گزارش‌ها، سررسید چک‌ها و خروجی چاپی استاندارد فاکتور با محاسبه ارزش‌افزوده.',
          },
        ],
        relatedHeading: 'متصل به حسابداری دوبل، فروش و نسخه رایگان',
        relatedLinks: [
          {
            routeId: 'module-accounting',
            title: '۱۲ بخش کامل حسابداری دوبل برندیار',
            description: 'دفتر کل، خزانه‌داری، سود و زیان و ترازنامه متصل به چک‌ها و فاکتورها.',
          },
          {
            routeId: 'free-accounting',
            title: 'شروع رایگان با حسابداری آفلاین',
            description: 'دفتر چک صیادی و حسابداری دوبل برای ۱ کاربر آفلاین رایگان است (یا پرو (LAN) برای ۱۰ تا ۲۵ کاربر).',
          },
          {
            routeId: 'product-integrations',
            title: 'درگاه زیبال و سایر یکپارچه‌سازی‌ها',
            description: 'آشنایی با درگاه پرداخت، وب‌هوک n8n و استقرار سازمانی اختصاصی.',
          },
          {
            routeId: 'pricing',
            title: 'مشاهده تعرفه تومانی و تست ۳۰ روزه',
            description: 'مقایسه ۴ نسخه رایگان، پرو (LAN)، کلود و سازمانی.',
          },
        ],
        faqs: [
          {
            question: 'چک‌های صیادی در برندیار چه وضعیت‌هایی را پوشش می‌دهند؟',
            answer: 'هر چک دریافتی یا پرداختی در ۶ وضعیت کامل شامل ثبت‌شده، واگذار به بانک، پاس‌شده، برگشتی، خرج‌شده و ابطال قابل پیگیری است.',
          },
          {
            question: 'آیا امکان ساخت شناسه ۲۲ کاراکتری سامانه مؤدیان وجود دارد؟',
            answer: 'بله؛ برندیار شناسه یکتای ۲۲ کاراکتری استاندارد سامانه مؤدیان را تولید می‌کند و وضعیت ارسال هر صورتحساب را مرحله‌به‌مرحله نگه می‌دارد.',
          },
          {
            question: 'آیا دفتر چک صیادی در نسخه رایگان هم فعال است؟',
            answer: 'بله؛ مدیریت چک صیادی و حسابداری دوبل در نسخه رایگان برای ۱ کاربر آفلاین رایگان همیشگی و در پرو (LAN) برای ۱۰ تا ۲۵ کاربر روی شبکه دفتر در دسترس است.',
          },
          {
            question: 'گزارش سررسید چک‌ها با تقویم شمسی نمایش داده می‌شود؟',
            answer: 'بله؛ تمام تاریخ‌های سررسید، فیلترهای زمانی و چاپ فاکتورها در نسخه فارسی کاملاً با تقویم شمسی کار می‌کنند.',
          },
        ],
        closingHeading: 'چک‌های صیادی و فاکتورهای مالیاتی را دقیق و بی‌دغدغه مدیریت کنید.',
        closingBody: 'نسخه دسکتاپ را رایگان دانلود کنید یا ۳۰ روز نسخه ابری برندیار را رایگان امتحان نمایید.',
      },
    },
  },

  // EN-ONLY Market-Specific Page (Zero cross-market leakage!)
  'module-global-invoicing': {
    routeId: 'module-global-invoicing',
    kind: 'module',
    screenshotKey: 'finance',
    locales: {
      en: {
        eyebrow: 'Global E-Invoicing & Multi-Currency · EU, UK, US & GCC',
        h1: 'PEPPOL BIS 3.0 UBL XML, ZATCA QR & multi-currency invoicing built in.',
        lead: 'Bill across borders without gluing together regional invoicing add-ons. Brandyar generates PEPPOL BIS 3.0 (UBL 2.1 XML), handles EU VAT & Reverse Charge, produces Saudi ZATCA TLV Base64 QR codes, tracks UAE TRN, and settles multi-currency invoices via Stripe and PayPal with automatic FX gain/loss.',
        highlights: [
          { value: 'PEPPOL UBL 2.1', label: 'Server-generated EU B2B e-invoice XML exports' },
          { value: 'ZATCA TLV QR', label: 'Saudi Phase 1/2 ready Base64 QR on every invoice' },
          { value: '8+ Currencies', label: 'Exact-cent FX with automatic realized gain/loss' },
        ],
        problemsHeading: 'Cross-border billing without manual XML tools or FX guesswork.',
        problems: [
          {
            title: 'Different e-invoicing mandates per country',
            before: 'Using one billing tool for EU clients, another for GCC VAT/QR compliance, and Excel to combine revenue.',
            after: 'Preconfigured country tax profiles (DE, GB, FR, NL, US, CA, AU, SG, AE, SA, TR, QA, OM) live inside one unified ledger.',
          },
          {
            title: 'Manual EU Reverse Charge & VAT ID checks',
            before: 'Editing invoice templates manually whenever billing cross-border EU B2B customers.',
            after: 'Store supplier and buyer VAT IDs/TRNs cleanly with built-in EU Reverse Charge handling and compliant XML output.',
          },
          {
            title: 'Hidden currency conversion losses',
            before: 'Invoicing in EUR or AED and forgetting to book the exchange rate difference when funds land in USD.',
            after: 'Brandyar posts exact realized FX Gain/Loss journals automatically upon multi-currency payment settlement.',
          },
        ],
        featuresHeading: 'Engineered for international agencies, exporters & multi-region teams.',
        featuresSubheading: 'Compliance, payment collection, and double-entry accounting in one place.',
        features: [
          {
            title: 'PEPPOL BIS Billing 3.0 (UBL 2.1 XML)',
            description: 'Export standards-compliant UBL 2.1 XML invoices with complete supplier, buyer, VAT, and line-item structure.',
          },
          {
            title: 'Saudi ZATCA TLV Base64 QR Codes',
            description: 'Automatic TLV Base64 QR generation encoding Seller Name, VAT Number, Timestamp, Invoice Total, and VAT Total.',
          },
          {
            title: 'EU VAT, Reverse Charge & UAE TRN',
            description: 'Support European cross-border Reverse Charge wording, UK VAT, UAE 5% TRN rules, and 13+ country profiles.',
          },
          {
            title: 'Multi-Currency Invoicing & FX Gain/Loss',
            description: 'Bill in USD, EUR, GBP, AED, SAR, TRY, CAD, and AUD with exact-cent storage and automatic FX journals.',
          },
          {
            title: 'Stripe & PayPal Payment Links',
            description: 'Collect international card and PayPal payments online with automatic reconciliation to your General Ledger.',
          },
          {
            title: 'Customer Portal & Printable PDFs',
            description: 'Give global clients instant access to download PDF invoices, XML files, and settle balances online.',
          },
        ],
        relatedHeading: 'Connected seamlessly with Accounting, CRM & Integrations.',
        relatedLinks: [
          {
            routeId: 'module-accounting',
            title: '12-Part Double-Entry Accounting',
            description: 'General Ledger, Treasury, Checks, P&L, and Balance Sheet behind every invoice.',
          },
          {
            routeId: 'product-integrations',
            title: 'Stripe, PayPal, Webhooks & MCP',
            description: 'Explore all native payment gateways and open developer integrations.',
          },
          {
            routeId: 'module-crm',
            title: 'Global Sales CRM',
            description: 'Manage international accounts, multi-currency quotes, and sales reps.',
          },
          {
            routeId: 'pricing',
            title: '30-Day Free Cloud Trial',
            description: 'Test global e-invoicing and multi-currency books free for 30 days.',
          },
        ],
        faqs: [
          {
            question: 'Which e-invoicing standards are built into Brandyar?',
            answer: 'Brandyar includes server-side PEPPOL BIS Billing 3.0 (UBL 2.1 XML) export for Europe, EU VAT Reverse Charge support, UAE TRN formatting, and Saudi ZATCA TLV Base64 QR generation.',
          },
          {
            question: 'Which currencies and payment gateways are supported?',
            answer: 'Brandyar supports USD, EUR, GBP, AED, SAR, TRY, CAD, and AUD alongside native Stripe and PayPal payment links for online invoice settlement.',
          },
          {
            question: 'How does Brandyar calculate FX Gain/Loss?',
            answer: 'When an invoice is issued in a foreign currency and later settled at a different exchange rate, Brandyar calculates the exact-cent difference and posts a balanced FX Gain/Loss journal entry automatically.',
          },
          {
            question: 'Can we test global invoicing before committing?',
            answer: 'Yes. Start a 30-day free Cloud trial with zero credit card required to generate sample PEPPOL XML, ZATCA QR invoices, and multi-currency statements.',
          },
        ],
        closingHeading: 'Invoice globally with built-in tax compliance and clean FX books.',
        closingBody: 'Start your 30-day free Cloud trial today, no credit card required.',
      },
    },
  },
};
