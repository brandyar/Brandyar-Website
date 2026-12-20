import type { SeoLandingPageSpec } from './seoFreePages';

type PillarRouteId =
  | 'security'
  | 'deploy-self-hosted'
  | 'module-projects-contracts'
  | 'module-sales-invoicing'
  | 'solution-international';

export const SEO_PILLAR_PAGES: Record<PillarRouteId, SeoLandingPageSpec> = {
  security: {
    routeId: 'security',
    kind: 'deploy',
    screenshotKey: 'overview',
    locales: {
      en: {
        eyebrow: 'Security, Privacy & Data Sovereignty',
        h1: 'Your business data stays under your lock, on your desk or your server',
        lead: 'Brandyar enforces role and record privacy on the server, logs every critical change in an immutable audit trail, and lets you run 100% offline with zero cloud lock-in.',
        highlights: [
          {
            value: '3-Level Scope',
            label: 'Server-enforced Row-Level Data Scope (Own, HR Department, or All Organization)',
          },
          {
            value: 'Full Audit Trail',
            label: 'Every invoice edit, stock adjustment, and permission change recorded by user and time',
          },
          {
            value: 'Zero Cloud Lock-In',
            label: 'Run offline on desktop, over office LAN with live sync, or on your own private server',
          },
        ],
        problemsHeading: 'Why growing companies hesitate before adopting business software',
        problems: [
          {
            title: 'Fear of sales reps exporting the entire client list',
            before:
              'In shared spreadsheets and weak CRMs, any rep can see every lead, phone number, and deal history across the whole company, risking customer poaching if someone leaves.',
            after:
              'Brandyar enforces 3-level Row-Level Data Scope (Own, Own HR Department, or All Organization) at the server level. Reps see only their assigned records, department leads see their team, and executives see the full company.',
          },
          {
            title: 'No visibility into who altered prices or deleted records',
            before:
              'When an invoice total changes or stock counts drift, teams waste hours guessing who edited the record and when it happened.',
            after:
              'Every sensitive action writes an automatic audit log entry capturing the user, timestamp, record reference, and before/after values so accountability is built in.',
          },
          {
            title: 'Being held hostage by a cloud vendor',
            before:
              'Cloud-only platforms can raise prices, suffer outages, or restrict exports right when you need your financial and operational history most.',
            after:
              'Start locally on Windows, macOS, or Linux, back up your entire workspace in one click, or host on your own server. Your data never belongs to a vendor.',
          },
        ],
        featuresHeading: 'Practical security engineered for real operations',
        featuresSubheading:
          'Granular access control, verifiable activity logs, and flexible hosting without requiring a dedicated security team.',
        features: [
          {
            title: '3-Level Row-Level Data Scope (Own, Department, Organization)',
            description:
              'Go beyond module permissions. Scope any role or teammate to "Own Records", "Own HR Department", or "All Organization", enforced server-side across lists, tasks, search, CSV exports, and AI Copilot, with creator-safe task deletion.',
          },
          {
            title: 'Fine-Grained Role Permissions',
            description:
              'Separate duties cleanly across sales, warehouse staff, accountants, HR, and executives so each person sees only the actions required for their job.',
          },
          {
            title: 'Immutable Activity & Audit Log',
            description:
              'Track sign-ins, quote approvals, invoice postings, credit notes, inventory transfers, and payroll runs with searchable user and date filters.',
          },
          {
            title: 'Scoped API Keys & Signed Webhooks',
            description:
              'Generate API keys limited to specific read/write permissions with optional expiry dates, and verify outgoing webhooks using cryptographic signatures.',
          },
          {
            title: 'True Offline & Live Office LAN Sync',
            description:
              'Keep sensitive customer lists and financial books strictly inside your office Wi-Fi network with real-time multi-user sync and zero mandatory external cloud sync.',
          },
          {
            title: 'One-Click Local Backups & Clean Exports',
            description:
              'Create portable workspace snapshots before major updates and export clean CSV, Excel, or accounting reports anytime you want.',
          },
        ],
        freeComparisonHeading: 'Brandyar Security vs Typical Small-Business Tools',
        freeComparisonSubheading:
          'Enterprise-grade access boundaries without paying enterprise consulting fees.',
        comparisonColA: 'Brandyar Security Architecture',
        comparisonColB: 'Typical Cloud SMB Tools',
        freeComparisonRows: [
          {
            criterion: 'Row-level data visibility scope',
            brandyarFree: '3-level server-enforced scope (Own, HR Department, or All) across CRM, tasks, orders, exports & AI',
            typicalCompetitor: 'Often only hides UI columns, lacks department scope, or locks privacy to top enterprise tiers',
          },
          {
            criterion: 'Offline data residency',
            brandyarFree: '100% local desktop & real-time Office LAN option with zero cloud dependency',
            typicalCompetitor: 'Mandatory third-party cloud storage only',
          },
          {
            criterion: 'Self-hosted option',
            brandyarFree: 'Self-hosted or any deployment setup tailored to your organization',
            typicalCompetitor: 'Not available or requires expensive custom licensing',
          },
          {
            criterion: 'API key scoping',
            brandyarFree: 'Per-key feature scopes, read-only modes, and instant revocation',
            typicalCompetitor: 'Single global admin token with unrestricted access',
          },
        ],
        relatedHeading: 'Explore related deployment and governance pages',
        relatedLinks: [
          {
            routeId: 'deploy-self-hosted',
            title: 'Self-Hosted Enterprise Deployment',
            description:
              'Host Brandyar on your own server or private cloud for up to 500 seats with complete data residency.',
          },
          {
            routeId: 'module-offline-lan',
            title: 'Offline Desktop & Office LAN',
            description:
              'Run Brandyar completely offline on Windows, macOS, or Linux and share live over local Wi-Fi.',
          },
          {
            routeId: 'solution-sales-teams',
            title: 'Built for Multi-Rep Sales Teams',
            description:
              'See how 3-level Row-Level Data Scope (own, department, or all) pairs with tiered commission automation.',
          },
          {
            routeId: 'docs-api',
            title: 'API Keys, Webhooks & MCP Docs',
            description:
              'Inspect scoped API authentication, webhook signing, and read-only AI integrations.',
          },
        ],
        faqs: [
          {
            question: 'Can sales reps and department managers be scoped to their own records or team without browser bypass?',
            answer:
              'Yes. Brandyar enforces 3-level server-side Row-Level Data Visibility Scope (own, department, or all) per role or individual user before any response is returned, isolating customers, deals, orders, invoices, tasks, CSV exports, search, and AI Copilot automatically.',
          },
          {
            question: 'Does the free desktop edition send our company data to external servers?',
            answer:
              'No. When you run Brandyar in Desktop Offline or Office LAN mode, your customers, stock counts, and accounting entries stay strictly on your own computer and local network.',
          },
          {
            question: 'Can we migrate from Offline Desktop to Cloud or Self-Hosted later without losing history?',
            answer:
              'Yes. All editions share the exact same core structure, so you can export your workspace backup and move seamlessly to Cloud or your own Self-Hosted server whenever your team grows.',
          },
          {
            question: 'Can we restrict API keys for third-party integrations or AI tools?',
            answer:
              'Yes. Every API key can be scoped to specific features and read-only or write permissions, and revoked in one click without affecting other integrations.',
          },
        ],
        closingHeading: 'Own your workflow and your data from day one',
        closingBody:
          'Install Free offline today at $0 forever, activate Pro (Offline) for 10–25 office seats, or test Cloud free for 30 days with full role privacy enabled.',
      },
      fa: {
        eyebrow: 'امنیت، حریم خصوصی و مالکیت داده',
        h1: 'اطلاعات کسب‌وکار شما فقط در اختیار خودتان می‌ماند؛ روی میز کار یا سرور اختصاصی',
        lead: 'برندیار تفکیک دسترسی کارشناسان را در سطح سرور اعمال می‌کند، تمام تغییرات حساس مالی و انبار را در گزارش رویدادها ثبت می‌کند و اجازه می‌دهد بدون وابستگی اجباری به ابر، کاملاً آفلاین یا روی سرور خودتان کار کنید.',
        highlights: [
          {
            value: 'دسترسی ۳ سطحی در سرور',
            label: 'محدوده مشاهده داده در ۳ سطح (فقط خودش، دپارتمان خودش، کل سازمان) غیرقابل دور زدن',
          },
          {
            value: 'ثبت کامل تاریخچه تغییرات',
            label: 'ثبت نام کاربر و زمان دقیق برای هر ویرایش فاکتور، حواله انبار و تغییر دسترسی',
          },
          {
            value: 'بدون قفل شدن در ابر',
            label: 'اجرای ۱۰۰٪ آفلاین روی سیستم دفتر، همگام‌سازی زنده شبکه LAN یا سرور اختصاصی شرکت',
          },
        ],
        problemsHeading: 'دغدغه‌های امنیتی واقعی مدیران پیش از انتخاب نرم‌افزار',
        problems: [
          {
            title: 'نگرانی از خروج لیست مشتریان توسط کارشناس فروش',
            before:
              'در اکسل‌های مشترک و بسیاری از CRMهای ساده، هر کارشناس فروش می‌تواند شماره تماس و سابقه خرید مشتریان سایر کارشناسان را ببیند یا هنگام ترک شرکت کل بانک مشتری را ببرد.',
            after:
              'در برندیار محدوده مشاهده داده در ۳ سطح «فقط خودش»، «دپارتمان خودش» و «کل سازمان» روی سرور قفل می‌شود. هر کارشناس فقط پرونده‌های خودش، مدیر دپارتمان تیمش و مدیرعامل کل سازمان را می‌بیند.',
          },
          {
            title: 'مشخص نبودن اینکه چه کسی قیمت یا موجودی را تغییر داده است',
            before:
              'وقتی جمع فاکتوری دستکاری می‌شود یا موجودی انبار مغایرت دارد، تیم مجبور است با حدس و گمان و پرس‌وجو دنبال مقصر بگردد.',
            after:
              'گزارش کامل تاریخچه تغییرات (Audit Trail) هر ورود، تغییر قیمت، ابطال فاکتور، حواله انبار و تغییر سطح دسترسی را با نام دقیق کاربر و ساعت ثبت می‌کند.',
          },
          {
            title: 'ترس از قطعی اینترنت یا قفل شدن اطلاعات روی سرور دیگران',
            before:
              'در نرم‌افزارهای تمام‌ابری، اگر اینترنت دفتر قطع شود یا اشتراک تمدید نشود، دسترسی به حساب‌ها و پرونده مشتریان متوقف می‌شود.',
            after:
              'می‌توانید همین امروز نسخه دسکتاپ را بدون اینترنت روی رایانه و وای‌فای دفتر اجرا کنید، هر زمان خواستید بکاپ کامل بگیرید یا کل سامانه را روی سرور اختصاصی شرکت خودتان میزبانی کنید.',
          },
        ],
        featuresHeading: 'امنیت عملی و بدون پیچیدگی برای کسب‌وکارهای در حال رشد',
        featuresSubheading:
          'تفکیک دقیق نقش‌ها، نظارت بر تغییرات و آزادی کامل در محل نگهداری داده‌ها بدون نیاز به تیم امنیت اختصاصی.',
        features: [
          {
            title: 'محدوده مشاهده داده در ۳ سطح (فرد، دپارتمان، کل سازمان)',
            description:
              'دسترسی کاربران فقط محدود به ماژول‌ها نیست. برای هر نقش یا عضو تعیین کنید که «فقط اطلاعات خودش»، «اطلاعات دپارتمان خودش» (متصل به چارت منابع انسانی) یا «کل سازمان» را ببیند. این محدودیت در سمت سرور روی لیست‌ها، وظایف، جستجو، خروجی اکسل و حتی دستیار هوش مصنوعی اعمال می‌شود.',
          },
          {
            title: 'نقش‌های کاربری دقیق برای هر واحد',
            description:
              'وظایف فروشنده، انباردار، حسابدار، منابع انسانی و مدیرعامل را کاملاً جدا کنید تا هر فرد فقط به ابزارها و گزارش‌های مرتبط با کار خود دسترسی داشته باشد.',
          },
          {
            title: 'گزارش تاریخچه فعالیت‌ها (Audit Trail)',
            description:
              'تمام عملیات کلیدی شامل ثبت و ویرایش سند، صدور فاکتور، جابه‌جایی انبار و پرداخت حقوق با فیلتر کاربر و تاریخ قابل پیگیری و بررسی است.',
          },
          {
            title: 'کلیدهای API محدود و وب‌هوک‌های امضاشده',
            description:
              'برای اتصال به سامانه یا سایت دیگر، کلید API با دسترسی دقیق (فقط خواندنی یا بخش مشخص) بسازید و هر لحظه با یک کلیک آن را باطل کنید.',
          },
          {
            title: 'اجرای کاملاً آفلاین با همگام‌سازی زنده در شبکه داخلی (LAN)',
            description:
              'اطلاعات مشتریان، وظایف، چک‌ها و اسناد مالی شما بدون نیاز به اینترنت و بدون خروج از شبکه وای‌فای دفتر به‌صورت زنده و بدون رفرش بین همکاران همگام‌سازی می‌شود.',
          },
          {
            title: 'پشتیبان‌گیری یک‌کلیکه و خروجی استاندارد',
            description:
              'هر زمان مایل بودید از کل فضای کاری خود نسخه پشتیبان بگیرید و گزارش‌های فروش، انبار و حسابداری را با فرمت تمیز اکسل خروجی بگیرید.',
          },
        ],
        freeComparisonHeading: 'مقایسه امنیت برندیار با نرم‌افزارهای رایج بازار',
        freeComparisonSubheading:
          'کنترل واقعی دسترسی‌ها و مالکیت کامل داده بدون هزینه‌های سنگین سازمانی.',
        comparisonColA: 'معماری امنیتی برندیار',
        comparisonColB: 'نرم‌افزارهای رایج بازار',
        freeComparisonRows: [
          {
            criterion: 'محدوده مشاهده داده (Row-Level Scope)',
            brandyarFree: 'اعمال مستقیم در سرور در ۳ سطح «فقط خودش»، «دپارتمان خودش» و «کل سازمان» در CRM، وظایف، سفارش، اکسل و AI',
            typicalCompetitor: 'معمولاً فقط در پلن‌های بسیار گران، بدون سطح دپارتمان یا صرفاً مخفی‌سازی ظاهری در صفحه',
          },
          {
            criterion: 'مالکیت و محل نگهداری داده',
            brandyarFree: 'آفلاین روی سیستم دفتر، همگام‌سازی زنده شبکه LAN، ابری یا سرور اختصاصی به انتخاب شما',
            typicalCompetitor: 'محدود به سرور شرکت ارائه‌دهنده بدون گزینه آفلاین یا سرور اختصاصی',
          },
          {
            criterion: 'گزارش تغییرات و پیگیری خطا',
            brandyarFree: 'ثبت کامل تاریخچه عملیات کاربران با زمان دقیق و فیلتر جستجو',
            typicalCompetitor: 'گزارش محدود یا نبود سابقه ویرایش فاکتور و انبار',
          },
          {
            criterion: 'توقف کار هنگام قطعی اینترنت',
            brandyarFree: 'صفر؛ نسخه دسکتاپ و شبکه داخلی بدون اینترنت به کار ادامه می‌دهد',
            typicalCompetitor: 'توقف کامل فروش و حسابداری تا زمان وصل شدن اینترنت',
          },
        ],
        relatedHeading: 'صفحات مرتبط با استقرار و مدیریت دسترسی',
        relatedLinks: [
          {
            routeId: 'deploy-self-hosted',
            title: 'استقرار روی سرور اختصاصی (Self-Hosted)',
            description:
              'نصب برندیار روی سرور شرکتی یا ابری اختصاصی خودتان تا ۵۰۰ کاربر با کنترل کامل داده.',
          },
          {
            routeId: 'module-offline-lan',
            title: 'نسخه دسکتاپ آفلاین و شبکه داخلی LAN',
            description:
              'نصب رایگان تک‌کاربره روی ویندوز، مک و لینوکس یا کار هم‌زمان ۱۰ تا ۲۵ نفر روی وای‌فای دفتر با Pro (Offline).',
          },
          {
            routeId: 'solution-sales-teams',
            title: 'راهکار تیم‌های فروش و پورسانت',
            description:
              'ببینید محدوده مشاهده داده ۳ سطحی چگونه در کنار محاسبه خودکار پورسانت پلکانی عمل می‌کند.',
          },
          {
            routeId: 'docs-api',
            title: 'مستندات API و وب‌هوک‌ها',
            description:
              'آشنایی با کلیدهای دسترسی محدود، وب‌هوک‌های امن و اتصال به سامانه‌های دیگر.',
          },
        ],
        faqs: [
          {
            question: 'آیا می‌توان دسترسی کارشناسان فروش و مدیران دپارتمان‌ها را بدون امکان دور زدن در مرورگر جدا کرد؟',
            answer:
              'بله. سیستم محدوده مشاهده داده (Row-Level Data Scope) در ۳ سطح «فقط خودش»، «دپارتمان خودش» و «کل سازمان» روی سرور پیاده‌سازی شده است و روی مشتریان، معاملات، فاکتورها، وظایف، جستجو، خروجی اکسل و دستیار هوش مصنوعی اعمال می‌شود.',
          },
          {
            question: 'آیا در نسخه دسکتاپ رایگان اطلاعات شرکت ما به سرور خارجی ارسال می‌شود؟',
            answer:
              'خیر. در حالت دسکتاپ آفلاین و شبکه داخلی LAN، تمام اطلاعات مشتریان، فاکتورها و اسناد حسابداری منحصراً روی رایانه و شبکه داخلی دفتر شما ذخیره می‌شود.',
          },
          {
            question: 'اگر امروز با نسخه آفلاین شروع کنیم و سال بعد بخواهیم به نسخه ابری یا سرور اختصاصی برویم، اطلاعاتمان منتقل می‌شود؟',
            answer:
              'بله. هسته هر ۴ نسخه کاملاً یکسان است؛ با گرفتن نسخه پشتیبان از فضای کاری می‌توانید بدون از دست رفتن سابقه فاکتورها و مشتریان، بین Free، Pro (Offline)، نسخه ابری یا سرور اختصاصی مهاجرت کنید.',
          },
          {
            question: 'آیا می‌توان دسترسی حسابدار را طوری تنظیم کرد که فقط بخش مالی را ببیند؟',
            answer:
              'بله. در بخش نقش‌ها می‌توانید دسترسی هر همکار را به تفکیک هر بخش (فروش، انبار، حسابداری، منابع انسانی و تنظیمات) و سطح اقدام (مشاهده، ثبت، ویرایش، تایید) تنظیم کنید.',
          },
        ],
        closingHeading: 'همین امروز با خیال راحت و مالکیت کامل داده شروع کنید',
        closingBody:
          'نسخه دسکتاپ رایگان برندیار را بدون نیاز به ثبت‌نام نصب کنید یا به مدت ۳۰ روز نسخه ابری را با تمام سطوح دسترسی تست کنید.',
      },
    },
  },

  'deploy-self-hosted': {
    routeId: 'deploy-self-hosted',
    kind: 'deploy',
    screenshotKey: 'overview',
    locales: {
      en: {
        eyebrow: 'Enterprise Self-Hosted Deployment',
        h1: 'Deploy Brandyar on your own server with full data residency',
        lead: 'Run the complete Brandyar Business OS self-hosted on your company infrastructure, private cloud, or any deployment model tailored to your organization—with full control over your domain, access policies, and backups.',
        highlights: [
          {
            value: 'Flexible Scale',
            label: 'Tailored for multi-branch enterprises, distributors, and regulated organizations',
          },
          {
            value: 'Self-Hosted or Custom',
            label: 'Deploy on your own infrastructure or any environment that fits your policy',
          },
          {
            value: '100% Data Residency',
            label: 'Keep financial ledgers, HR payroll, and customer files strictly inside your network',
          },
        ],
        problemsHeading: 'Why established teams choose Self-Hosted over SaaS-only ERP',
        problems: [
          {
            title: 'Strict compliance and internal IT governance',
            before:
              'Regulated businesses, financial advisors, and multi-branch distributors often cannot store payroll, customer contracts, and accounting records on multi-tenant public SaaS servers.',
            after:
              'Self-Hosted Brandyar runs inside your own VPC or on-premise Linux server behind your corporate firewall, VPN, and SSL certificates.',
          },
          {
            title: 'Per-seat SaaS pricing exploding as departments join',
            before:
              'Traditional cloud ERPs punish growth with steep per-user monthly fees and paid add-on charges for every new department or warehouse branch.',
            after:
              'Start with predictable Enterprise licensing for up to 500 users across sales, accounting, inventory, projects, and HR on hardware you already control.',
          },
          {
            title: 'Heavy ERP rollouts that take months of consultants',
            before:
              'Legacy on-premise ERPs require complex database tuning, fragile Windows servers, and expensive external integrators just to upgrade.',
            after:
              'Brandyar deploys cleanly in your preferred environment with guided updates, dedicated file storage, and built-in backup routines.',
          },
        ],
        featuresHeading: 'Everything teams need for a calm private rollout',
        featuresSubheading:
          'Flexible enterprise deployment paired with the full Brandyar application suite.',
        features: [
          {
            title: 'Self-Hosted or Tailored Deployment',
            description:
              'Launch the complete workspace, storefront, client portal, and automation workflows in whichever environment suits your organization best.',
          },
          {
            title: 'Custom Domain, SSL & Corporate VPN Support',
            description:
              'Host internally on your private intranet or expose your storefront and client portal securely under your company domain.',
          },
          {
            title: 'Local Disk or S3-Compatible File Vault',
            description:
              'Store product photos, signed contracts, expense receipts, and invoice PDFs on your own disk volume or private S3-compatible object storage.',
          },
          {
            title: 'Seamless Desktop-to-Server Migration',
            description:
              'Teams that start on Free Desktop or Office LAN can move their entire workspace history to a Self-Hosted server with zero re-entry.',
          },
          {
            title: 'Full API, Webhooks & Private MCP Access',
            description:
              'Connect internal BI dashboards, custom apps, and private AI workflows directly to your self-hosted instance over local network speeds.',
          },
          {
            title: 'Dedicated Onboarding & SLA Support',
            description:
              'Work directly with our engineering team for initial sizing, data import, custom role setup, and ongoing update guidance.',
          },
        ],
        freeComparisonHeading: 'Choose the Brandyar deployment that fits your stage',
        freeComparisonSubheading:
          'Same unified software across all four editions. Move up whenever you need.',
        comparisonColA: 'Self-Hosted Enterprise',
        comparisonColB: 'Cloud / Pro (Offline) / Free',
        freeComparisonRows: [
          {
            criterion: 'Where your data lives',
            brandyarFree: 'Your own Linux server, private VPC, or corporate data center',
            typicalCompetitor: 'Managed Brandyar Cloud (Pro) or your office PC & LAN (Free / Pro (Offline))',
          },
          {
            criterion: 'Team capacity',
            brandyarFree: '10 to 500 seats across branches and departments',
            typicalCompetitor: '1 seat on Free · 10–25 on Pro (Offline) · 10–500 on Cloud',
          },
          {
            criterion: 'Network & firewall control',
            brandyarFree: 'Full corporate VPN, IP allow-listing, and custom backup policies',
            typicalCompetitor: 'Zero server maintenance required on Cloud or Desktop',
          },
          {
            criterion: 'Storefront, Client Portal & API',
            brandyarFree: 'All features included on your own domain and infrastructure',
            typicalCompetitor: 'Included on Cloud; local internal operation on Free Desktop',
          },
        ],
        relatedHeading: 'Compare editions and governance controls',
        relatedLinks: [
          {
            routeId: 'security',
            title: 'Security, Roles & Audit Trail',
            description:
              'Review server-enforced 3-level Row-Level Data Scope (own, department, or all), scoped API keys, and audit logs.',
          },
          {
            routeId: 'module-offline-lan',
            title: 'Free & Pro (Offline, Offline Desktop)',
            description:
              'Want to evaluate locally right now? Install in 2 minutes on Windows, macOS, or Linux.',
          },
          {
            routeId: 'pricing',
            title: 'Transparent Pricing & Licensing',
            description:
              'Compare Free Desktop, Cloud, and Self-Hosted Enterprise side by side.',
          },
          {
            routeId: 'demo',
            title: 'Request Architecture & Enterprise Demo',
            description:
              'Talk with our team about server sizing, migration, and multi-branch onboarding.',
          },
        ],
        faqs: [
          {
            question: 'What deployment options are available for Enterprise?',
            answer:
              'Brandyar can be deployed self-hosted on your own infrastructure, in a dedicated private environment, or in any setup tailored to your organization. Contact us to discuss your requirements and custom quote.',
          },
          {
            question: 'Can we test Brandyar locally before committing to a Self-Hosted license?',
            answer:
              'Yes. Download the free Desktop edition today to test the exact same workflows with your real data, or request a guided Enterprise walkthrough with our team.',
          },
          {
            question: 'Can we run Brandyar purely on a private intranet with no public internet exposure?',
            answer:
              'Yes. Your IT team can restrict access strictly to your office LAN or corporate VPN while keeping every core feature fully functional.',
          },
          {
            question: 'How do updates work on Self-Hosted installations?',
            answer:
              'Updates ship as versioned container releases with automatic safe migrations, so your IT team can schedule upgrades during planned maintenance windows after taking a snapshot.',
          },
        ],
        closingHeading: 'Bring the complete Business OS inside your own infrastructure',
        closingBody:
          'Request a Self-Hosted Enterprise architecture call, or install the free Desktop edition right now to test every workflow firsthand.',
      },
      fa: {
        eyebrow: 'استقرار روی سرور اختصاصی (Self-Hosted)',
        h1: 'برندیار را روی سرور اختصاصی شرکت خودتان نصب و میزبانی کنید',
        lead: 'نسخه کامل برندیار را به‌صورت اختصاصی (Self-Hosted) روی زیرساخت خودتان یا هر مدل استقرار متناسب با نیاز سازمان راه‌اندازی کنید. مناسب شرکت‌های چندشعبه‌ای و هلدینگ‌ها با مالکیت ۱۰۰ درصدی داده.',
        highlights: [
          {
            value: 'ظرفیت منعطف سازمانی',
            label: 'طراحی‌شده برای شرکت‌های پخش، هلدینگ‌ها و سازمان‌های چندشعبه‌ای',
          },
          {
            value: 'Self-Hosted یا سفارشی',
            label: 'استقرار روی سرور خودتان یا هر مدلی که با سیاست‌های سازمان هماهنگ است',
          },
          {
            value: 'مالکیت ۱۰۰٪ زیرساخت',
            label: 'نگهداری اسناد مالی، حقوق، انبار و لیست مشتریان منحصراً در اختیار خودتان',
          },
        ],
        problemsHeading: 'چرا شرکت‌های بزرگ‌تر استقرار روی سرور اختصاصی را انتخاب می‌کنند؟',
        problems: [
          {
            title: 'الزام نگهداری داده‌های مالی و مشتریان در سرور داخلی',
            before:
              'بسیاری از شرکت‌های بازرگانی، تولیدی و خدماتی بزرگ اجازه ندارند فهرست مشتریان، قراردادها و تراز مالی خود را روی سرور اشتراکی شرکت‌های دیگر قرار دهند.',
            after:
              'نسخه Self-Hosted برندیار کاملاً روی سرور اختصاصی شما (در دیتاسنتر داخلی یا اتاق سرور شرکت) نصب می‌شود و تمام کنترل فایروال، دامنه و بکاپ در اختیار واحد فناوری اطلاعات شماست.',
          },
          {
            title: 'افزایش شدید هزینه اشتراک با رشد تعداد شعب و پرسنل',
            before:
              'در سیستم‌های ابری سنتی، با اضافه شدن هر شعبه یا کارشناس جدید و فعال کردن هر بخش اضافه، هزینه ماهانه به شکل غیرقابل‌پیش‌بینی بالا می‌رود.',
            after:
              'با لایسنس شفاف سازمانی برندیار می‌توانید تا ۵۰۰ کاربر را در واحدهای فروش، انبار، حسابداری، پروژه و منابع انسانی روی سرور خودتان مدیریت کنید.',
          },
          {
            title: 'دردسرهای نصب و نگهداری نرم‌افزارهای تحت‌سرور قدیمی',
            before:
              'نرم‌افزارهای قدیمی داخلی معمولاً فقط روی ویندوز سرور سنگین نصب می‌شوند، نیاز به حضور مداوم کارشناس دارند و هنگام آپدیت باعث قطعی طولانی می‌شوند.',
            after:
              'برندیار متناسب با زیرساخت سازمان شما و با مستندات روشن و بکاپ‌گیری منظم راه‌اندازی می‌شود تا تیم شما بدون دردسر از آن استفاده و به‌روزرسانی کند.',
          },
        ],
        featuresHeading: 'امکانات آماده برای تیم‌های فنی و مدیران سازمان',
        featuresSubheading:
          'استقرار منعطف در کنار تمام امکانات عملیاتی برندیار بدون وابستگی خارجی.',
        features: [
          {
            title: 'استقرار اختصاصی یا هر مدل دلخواه شما',
            description:
              'راه‌اندازی کامل پنل مدیریت، فروشگاه آنلاین، پورتال مشتری و وظایف خودکار پس‌زمینه دقیقاً مطابق با ساختار مدنظر سازمان شما.',
          },
          {
            title: 'دامنه اختصاصی، SSL و اجرا در شبکه خصوصی',
            description:
              'امکان دسترسی صرفاً داخل شبکه اینترانت و VPN شرکت یا اتصال عمومی روی دامنه رسمی سازمان برای فروشندگان بیرونی و فروشگاه.',
          },
          {
            title: 'ذخیره‌سازی فایل‌ها روی دیسک سرور یا فضای ابری S3',
            description:
              'تصاویر محصولات، قراردادهای اسکن‌شده، رسید هزینه‌ها و پی‌دی‌اف فاکتورها دقیقاً در فضای ذخیره‌سازی اختصاصی خودتان نگهداری می‌شود.',
          },
          {
            title: 'مهاجرت بی‌دردسر از نسخه دسکتاپ آفلاین به سرور اختصاصی',
            description:
              'اگر امروز با نسخه دسکتاپ رایگان شروع کنید، هر زمان سازمانتان بزرگ شد می‌توانید تمام سوابق مالی و مشتریان را بدون ورود مجدد به سرور اختصاصی منتقل کنید.',
          },
          {
            title: 'دسترسی کامل به API، وب‌هوک و اتوماسیون داخلی',
            description:
              'اتصال مستقیم به سامانه‌های داخلی سازمان، داشبوردهای هوش تجاری و سرویس‌های پیامکی و بانکی با سرعت شبکه داخلی.',
          },
          {
            title: 'همراهی تیم فنی در استقرار و آموزش',
            description:
              'مشاوره انتخاب سخت‌افزار مناسب، انتقال اولیه اطلاعات، چیدمان نقش‌های کاربری و پشتیبانی مستقیم هنگام راه‌اندازی.',
          },
        ],
        freeComparisonHeading: 'مقایسه نسخه سرور اختصاصی با سه نسخه دیگر برندیار',
        freeComparisonSubheading:
          'یک هسته واحد در هر ۴ مدل استقرار؛ متناسب با اندازه امروز کسب‌وکارتان انتخاب کنید.',
        comparisonColA: 'نسخه سرور اختصاصی (Enterprise)',
        comparisonColB: 'کلود / Pro (Offline) / Free',
        freeComparisonRows: [
          {
            criterion: 'محل نگهداری اطلاعات',
            brandyarFree: 'سرور اختصاصی شرکت یا دیتاسنتر انتخابی خودتان',
            typicalCompetitor: 'سرور ابری برندیار (Pro) یا رایانه و شبکه دفتر (Free / Pro (Offline))',
          },
          {
            criterion: 'ظرفیت کاربران',
            brandyarFree: '۱۰ تا ۵۰۰ کاربر هم‌زمان در تمام شعب و واحدها',
            typicalCompetitor: '۱ کاربر در رایگان · ۱۰ تا ۲۵ در پرو آفلاین · ۱۰ تا ۵۰۰ در کلود',
          },
          {
            criterion: 'سیاست بکاپ و شبکه',
            brandyarFree: 'کنترل کامل تیم فنی شما روی فایروال، VPN و برنامه بکاپ',
            typicalCompetitor: 'بدون نیاز به سرور و تیم فنی در نسخه ابری و دسکتاپ',
          },
          {
            criterion: 'فروشگاه آنلاین، پورتال مشتری و API',
            brandyarFree: 'همه امکانات فعال روی دامنه و زیرساخت اختصاصی شرکت',
            typicalCompetitor: 'فعال در نسخه ابری؛ اجرای داخلی در نسخه دسکتاپ رایگان',
          },
        ],
        relatedHeading: 'آشنایی بیشتر با امنیت و مدل‌های استقرار برندیار',
        relatedLinks: [
          {
            routeId: 'security',
            title: 'امنیت، تفکیک داده و گزارش تغییرات',
            description:
              'جزئیات محدوده مشاهده داده ۳ سطحی (فرد، دپارتمان، کل سازمان)، نقش‌های کاربری و ثبت تاریخچه عملیات.',
          },
          {
            routeId: 'module-offline-lan',
            title: 'نسخه دسکتاپ آفلاین و شبکه داخلی LAN',
            description:
              'همین الان رایگان روی رایانه دفتر تست کنید و محیط واقعی سیستم را ببینید.',
          },
          {
            routeId: 'pricing',
            title: 'تعرفه و مقایسه پلن‌ها',
            description:
              'مقایسه شفاف نسخه رایگان دسکتاپ، نسخه ابری و نسخه سرور اختصاصی.',
          },
          {
            routeId: 'demo',
            title: 'درخواست جلسه مشاوره و دموی سازمانی',
            description:
              'گفت‌وگو با تیم فنی درباره مشخصات سرور، مهاجرت داده‌ها و راه‌اندازی شعب.',
          },
        ],
        faqs: [
          {
            question: 'چه مدل‌هایی برای استقرار نسخه سازمانی وجود دارد؟',
            answer:
              'برندیار می‌تواند به‌صورت اختصاصی (Self-Hosted) روی زیرساخت خودتان، در محیط ابری مجزا یا هر مدل استقرار دلخواه سازمان شما راه‌اندازی شود. برای بررسی نیازها و دریافت پیشنهاد اختصاصی با ما تماس بگیرید.',
          },
          {
            question: 'آیا پیش از خرید نسخه سرور اختصاصی می‌توانیم نرم‌افزار را تست کنیم؟',
            answer:
              'بله. می‌توانید همین امروز نسخه دسکتاپ رایگان را دانلود و تست کنید یا جلسه دموی اختصاصی با تیم ما رزرو کنید.',
          },
          {
            question: 'آیا امکان اجرای کاملاً داخلی بدون اتصال به اینترنت عمومی وجود دارد؟',
            answer:
              'بله. تیم فناوری اطلاعات شما می‌تواند دسترسی را کاملاً به شبکه داخلی شرکت یا VPN سازمانی محدود کند و تمام امکانات اصلی بدون نیاز به اینترنت عمومی کار کنند.',
          },
          {
            question: 'به‌روزرسانی‌های جدید برندیار روی سرور اختصاصی چگونه انجام می‌شود؟',
            answer:
              'نسخه‌های جدید به صورت بسته‌های نسخه‌بندی‌شده و آماده ارائه می‌شوند تا تیم شما پس از گرفتن بکاپ، در زمان مناسب و در چند دقیقه سامانه را به‌روزرسانی کند.',
          },
        ],
        closingHeading: 'سیستم‌عامل کسب‌وکارتان را روی زیرساخت خودتان مستقر کنید',
        closingBody:
          'برای دریافت مشاوره استقرار سازمانی با ما در تماس باشید یا همین امروز نسخه دسکتاپ رایگان را نصب کنید و امکانات را از نزدیک ببینید.',
      },
    },
  },

  'module-projects-contracts': {
    routeId: 'module-projects-contracts',
    kind: 'module',
    screenshotKey: 'projects',
    locales: {
      en: {
        eyebrow: 'Projects, Contracts & Billable Time',
        h1: 'Turn closed deals into tracked projects, signed contracts, and milestone invoices',
        lead: 'Stop losing billable hours and contract milestones between disconnected task boards and accounting tools. Brandyar connects CRM deals directly to Kanban/Timeline delivery, live time tracking, 6-state contracts, and one-click invoicing.',
        highlights: [
          {
            value: '3 Project Views',
            label: 'Switch seamlessly between Kanban board, structured List, and Timeline schedule',
          },
          {
            value: '6-State Contracts',
            label: 'Track Draft, Sent, Active, Completed, On Hold, and Renewals with milestone billing',
          },
          {
            value: 'Live Billable Timers',
            label: 'Convert logged team hours directly into clean client invoices and profitability reports',
          },
        ],
        problemsHeading: 'Where agencies and service businesses bleed margin',
        problems: [
          {
            title: 'Sales closes a deal, and delivery starts from scratch',
            before:
              'Account managers paste scopes from emails into a separate task app while finance forgets to invoice the kickoff deposit on time.',
            after:
              'Confirming a service order or contract in Brandyar automatically opens the project workspace, assigns deliverables, and schedules the milestone invoice.',
          },
          {
            title: 'Unbilled scope creep and forgotten retainer renewals',
            before:
              'Team members forget to log hours in a separate time tracker, and monthly retainers slip through the cracks when nobody checks spreadsheet dates.',
            after:
              'Start live timers directly on project tasks and automate recurring retainer invoices so every billable hour and monthly renewal is captured.',
          },
          {
            title: 'Zero clarity on which projects are actually profitable',
            before:
              'Task tools know who is busy, and accounting knows bank balances, but neither tells you if a fixed-fee project went over budget.',
            after:
              'Because time logs, project expenses, and invoices share one core ledger, you see live project margin before a project finishes.',
          },
        ],
        featuresHeading: 'Delivery, contracts, and billing wired into one flow',
        featuresSubheading:
          'Everything agencies, consultancies, installers, and B2B service teams need from kickoff to final payment.',
        features: [
          {
            title: 'Kanban, List & Timeline Views',
            description:
              'Organize tasks, priorities, assignees, checklists, and deadlines the way your delivery team works best without switching tools.',
          },
          {
            title: 'Live Task Timers & Timesheets',
            description:
              'Track billable and non-billable hours right inside tasks with hourly rates per role or contract, ready to convert into invoice lines.',
          },
          {
            title: '6-State Contract Lifecycle',
            description:
              'Manage contracts from Draft to Active and Renewal with expiry alerts, attached documents, and structured payment milestones.',
          },
          {
            title: 'One-Click Milestone Invoicing',
            description:
              'When a deliverable is approved, generate the official invoice and double-entry accounting journal in a single click.',
          },
          {
            title: 'Automated Recurring Retainers',
            description:
              'Set up monthly or quarterly recurring invoices for maintenance, SEO, software support, or consulting retainers.',
          },
          {
            title: 'Client Portal Visibility',
            description:
              'Give clients a clean self-service portal to review contract milestones, approve deliverables, and pay invoices online.',
          },
        ],
        relatedHeading: 'Connect projects with the rest of your workflow',
        relatedLinks: [
          {
            routeId: 'solution-agencies',
            title: 'Brandyar for Agencies & Service Firms',
            description:
              'See the full agency playbook from lead pipeline to retainer billing and team margin.',
          },
          {
            routeId: 'module-sales-invoicing',
            title: 'Hybrid Sales Orders & Invoicing',
            description:
              'Combine physical hardware or products with installation services on the same order.',
          },
          {
            routeId: 'module-accounting',
            title: 'Connected Double-Entry Accounting',
            description:
              'Every milestone invoice and project expense posts cleanly into your P&L and balance sheet.',
          },
          {
            routeId: 'module-crm',
            title: 'CRM & Sales Pipeline',
            description:
              'Convert won CRM opportunities into active contracts and projects with zero re-typing.',
          },
        ],
        faqs: [
          {
            question: 'Can we bill both fixed-price milestones and hourly time logs in the same workspace?',
            answer:
              'Yes. You can configure fixed milestone schedules inside contracts, track hourly billable time on tasks, or combine both for hybrid projects.',
          },
          {
            question: 'Can clients see their invoices and contract status without emailing us?',
            answer:
              'Yes. On Cloud and Self-Hosted, the built-in Client Portal lets customers view active orders, contract milestones, and invoices under your brand.',
          },
          {
            question: 'Does Brandyar support projects that include both physical products and services?',
            answer:
              'Yes. Unlike pure task tools, Brandyar lets you deduct equipment or spare parts from inventory while tracking installation tasks and service hours on the exact same project.',
          },
          {
            question: 'Is project and contract tracking included in the Desktop editions?',
            answer:
              'Yes. Run CRM, Projects, Contracts, Accounting, and Inventory offline solo for free, or across 10–25 office seats on Pro (Offline) monthly or annual licensing.',
          },
        ],
        closingHeading: 'Deliver on time and bill every milestone automatically',
        closingBody:
          'Download Free offline at $0, equip 10–25 office seats on Pro (Offline), or try Cloud free for 30 days with Client Portal enabled.',
      },
      fa: {
        eyebrow: 'مدیریت پروژه، قراردادها و زمان‌سنجی',
        h1: 'از نهایی شدن فروش تا تحویل پروژه، قرارداد ۶‌مرحله‌ای و صدور فاکتور قسطی',
        lead: 'دیگر لازم نیست پروژه‌ها در یک نرم‌افزار، قراردادها در فایل ورد و صورت‌حساب‌ها در اکسل پراکنده باشند. در برندیار سفارش تاییدشده مستقیماً پروژه می‌سازد، زمان کار تیم ثبت می‌شود و با رسیدن هر مرحله قرارداد، فاکتور و سند مالی آن با یک کلیک صادر می‌شود.',
        highlights: [
          {
            value: '۳ نمای اجرایی پروژه',
            label: 'مدیریت کارها در نمای کانبان، فهرست دقیق و خط زمانی (Timeline)',
          },
          {
            value: 'قرارداد ۶‌وضعیتی',
            label: 'پیگیری پیش‌نویس، ارسال‌شده، فعال، تعلیق، تکمیل‌شده و تمدیدها با اقساط دقیق',
          },
          {
            value: 'زمان‌سنج زنده تسک‌ها',
            label: 'ثبت ساعات قابل صورت‌حساب تیم و تبدیل مستقیم آن‌ها به فاکتور و گزارش سود پروژه',
          },
        ],
        problemsHeading: 'چرا آژانس‌ها و شرکت‌های پیمانکاری و خدماتی بخشی از سود خود را از دست می‌دهند؟',
        problems: [
          {
            title: 'گسست بین تیم فروش، تیم اجرا و واحد مالی',
            before:
              'فروشنده قرارداد را می‌بندد، اما شرح خدمات در پیام‌رسان گم می‌شود و حسابدار یادش می‌رود پیش‌پرداخت یا قسط دوم را به موقع فاکتور کند.',
            after:
              'به محض تایید سفارش یا قرارداد در برندیار، فضای پروژه خودکار ساخته می‌شود، تسک‌ها به تیم اجرا ارجاع داده می‌شود و سررسید اقساط در بخش مالی ثبت می‌گردد.',
          },
          {
            title: 'فراموش شدن ساعات کار اضافه و تمدید قراردادهای ماهانه',
            before:
              'کارشناسان ثبت ساعت کار را در ابزار جداگانه فراموش می‌کنند و تاریخ تمدید قراردادهای پشتیبانی یا ریتینر ماهانه فقط با پیگیری دستی یادآوری می‌شود.',
            after:
              'زمان‌سنج زنده روی هر تسک فعال است و فاکتورهای دوره‌ای ماهانه به صورت خودکار ساخته می‌شوند تا هیچ ساعت کار یا تمدیدی از قلم نیفتد.',
          },
          {
            title: 'نامشخص بودن سود و زیان واقعی هر پروژه',
            before:
              'ابزار مدیریت تسک فقط می‌گوید کارها انجام شده، اما مشخص نمی‌کند آیا پروژه با توجه به ساعات کار و هزینه‌های جانبی واقعاً سودده بوده است یا نه.',
            after:
              'چون زمان کار تیم، هزینه‌های پروژه و فاکتورها در یک هسته مالی واحد ثبت می‌شوند، حاشیه سود هر پروژه را پیش از پایان کار می‌بینید.',
          },
        ],
        featuresHeading: 'اجرای پروژه، قرارداد و صورت‌حساب در یک جریان یکپارچه',
        featuresSubheading:
          'طراحی‌شده برای آژانس‌های دیجیتال، شرکت‌های مهندسی، تیم‌های نصب و اجرا و کسب‌وکارهای خدماتی.',
        features: [
          {
            title: 'نمای کانبان، فهرست و خط زمانی',
            description:
              'کارهای پروژه را با اولویت، مسئول اجرا، چک‌لیست و مهلت تحویل دقیقاً به سبکی که تیم شما راحت‌تر است مدیریت کنید.',
          },
          {
            title: 'زمان‌سنج زنده و گزارش کارکرد',
            description:
              'ساعات قابل صورت‌حساب و داخلی را روی هر تسک ثبت کنید و با نرخ ساعتی مشخص، مستقیم به ردیف فاکتور تبدیل کنید.',
          },
          {
            title: 'چرخه کامل قراردادهای ۶‌مرحله‌ای',
            description:
              'قراردادها را از پیش‌نویس تا فعال و تمدید با هشدار پایان اعتبار، فایل پیوست و جدول مراحل پرداخت مدیریت کنید.',
          },
          {
            title: 'صدور فاکتور مرحله‌ای با یک کلیک',
            description:
              'با تایید هر مرحله تحویل (Milestone)، فاکتور رسمی و سند حسابداری دوبل آن بدون دوباره‌کاری صادر می‌شود.',
          },
          {
            title: 'فاکتورهای دوره‌ای و قراردادهای پشتیبانی',
            description:
              'برای قراردادهای نگهداری، سئو، پشتیبانی فنی و مشاوره، صدور خودکار فاکتور ماهانه یا فصلی تعریف کنید.',
          },
          {
            title: 'پورتال اختصاصی مشتریان',
            description:
              'در نسخه ابری و سرور اختصاصی، مشتری می‌تواند وضعیت مراحل قرارداد، فاکتورها و پرداخت‌های خود را آنلاین مشاهده کند.',
          },
        ],
        relatedHeading: 'امکانات متصل به مدیریت پروژه و قرارداد',
        relatedLinks: [
          {
            routeId: 'solution-agencies',
            title: 'راهکار آژانس‌ها و شرکت‌های خدماتی',
            description:
              'ببینید کل مسیر از جذب سرنخ تا تحویل پروژه و سودآوری تیم چگونه در برندیار اجرا می‌شود.',
          },
          {
            routeId: 'module-sales-invoicing',
            title: 'سفارش و فاکتور ترکیبی کالا و خدمات',
            description:
              'ثبت هم‌زمان تجهیزات انباری و خدمات نصب و اجرا در یک سفارش و یک فاکتور.',
          },
          {
            routeId: 'module-accounting',
            title: 'حسابداری دوبل متصل به پروژه‌ها',
            description:
              'ثبت خودکار درآمد قراردادها و هزینه‌های پروژه در سود و زیان شرکت.',
          },
          {
            routeId: 'module-crm',
            title: 'CRM و پیگیری فرصت‌های فروش',
            description:
              'تبدیل مستقیم فرصت فروش موفق به قرارداد فعال و پروژه بدون تایپ مجدد.',
          },
        ],
        faqs: [
          {
            question: 'آیا می‌توان هم قراردادهای مقطوع مرحله‌ای و هم پروژه‌های ساعتی را مدیریت کرد؟',
            answer:
              'بله. هم می‌توانید برای قرارداد جدول اقساط و مراحل تحویل تعریف کنید و هم ساعات ثبت‌شده روی تسک‌ها را به صورت دقیق در فاکتور لحاظ کنید.',
          },
          {
            question: 'اگر پروژه ما هم فروش کالا دارد و هم خدمات نصب و اجرا، برندیار پشتیبانی می‌کند؟',
            answer:
              'بله. برخلاف ابزارهای صرفاً مدیریت تسک، در برندیار می‌توانید هم‌زمان کالا و تجهیزات را از انبار کسر کنید و مراحل اجرا و خدمات پروژه را روی همان سفارش مدیریت کنید.',
          },
          {
            question: 'آیا یادآور تاریخ تمدید قراردادها و اقساط وجود دارد؟',
            answer:
              'بله. وضعیت قراردادها، تاریخ انقضا و سررسید هر مرحله پرداخت به شکل شفاف در پنل نمایش داده می‌شود تا هیچ قسط یا تمدیدی فراموش نشود.',
          },
          {
            question: 'آیا بخش پروژه و قرارداد در نسخه‌های دسکتاپ فعال است؟',
            answer:
              'بله. در نسخه رایگان (تک‌کاربره آفلاین رایگان) و لایسنس پرو آفلاین (ماهانه یا سالانه) (۱۰ تا ۲۵ کاربر روی شبکه دفتر) تمام امکانات پروژه، قرارداد، CRM، انبار و حسابداری در دسترس شماست.',
          },
        ],
        closingHeading: 'پروژه‌ها را منظم تحویل دهید و هیچ قسطی را جا نیندازید',
        closingBody:
          'نسخه دسکتاپ رایگان برندیار را بدون ثبت‌نام دانلود کنید یا ۳۰ روز نسخه ابری را با پورتال مشتری امتحان کنید.',
      },
    },
  },

  'module-sales-invoicing': {
    routeId: 'module-sales-invoicing',
    kind: 'module',
    screenshotKey: 'finance',
    locales: {
      en: {
        eyebrow: 'Sales Orders, Quotes & Invoicing',
        h1: 'Confirm one sales order and trigger five automatic updates',
        lead: 'Handle physical products and billable services on the exact same quote or invoice. The moment you confirm an order in Brandyar, stock deducts, delivery tasks open, the invoice posts, balanced accounting entries record, and rep commission calculates automatically.',
        highlights: [
          {
            value: '1 Entry = 5 Outcomes',
            label: 'Stock deduction, project creation, invoice, double-entry journal, and commission in one click',
          },
          {
            value: 'Goods + Services Hybrid',
            label: 'Mix tracked SKU products and billable installation or service lines on one order',
          },
          {
            value: 'Zero Double-Typing',
            label: 'Convert Quote to Sales Order to Official Invoice to Credit Note with full traceability',
          },
        ],
        problemsHeading: 'Why disconnected invoicing slows down every department',
        problems: [
          {
            title: 'Selling items that are already out of stock',
            before:
              'Sales sends quotes from a separate invoicing tool without seeing live warehouse stock or reserved orders, leading to embarrassing backorders.',
            after:
              'Live available stock displays right while building the quote, and confirming the order reserves or deducts inventory instantly across warehouses.',
          },
          {
            title: 'Re-entering every invoice into accounting at month-end',
            before:
              'Bookkeepers spend days copying PDF invoices and customer receipts from the sales app into accounting software, introducing tax and receivable errors.',
            after:
              'Every posted invoice, partial payment, and sales return writes balanced double-entry accounting entries automatically in real time.',
          },
          {
            title: 'Messy credit notes, returns, and sales rep commissions',
            before:
              'When a customer returns part of an order, nobody remembers to reverse the rep commission or restock the warehouse consistently.',
            after:
              'Linked returns and credit notes restock returned items, reverse revenue and tax accounts cleanly, and keep rep commissions accurate.',
          },
        ],
        featuresHeading: 'From first quote to paid receipt without switching apps',
        featuresSubheading:
          'Built for wholesale, retail, hybrid equipment-plus-service teams, and B2B sales desks.',
        features: [
          {
            title: 'Quotes & Proformas to Confirmed Orders',
            description:
              'Draft polished PDF quotes with discounts, tax rules, and validity dates, then convert approved quotes into orders in one click.',
          },
          {
            title: 'Hybrid & Direct Manual Invoicing',
            description:
              'Issue direct manual/ad-hoc invoices without pre-entering inventory products, or combine physical SKUs with billable services on one clean invoice.',
          },
          {
            title: 'Instant 5-Way Operational Cascade',
            description:
              'Order confirmation updates inventory stock, spawns delivery projects when needed, posts the invoice, records accounting, and computes rep commission.',
          },
          {
            title: 'Returns, Partial Deliveries & Credit Notes',
            description:
              'Handle partial shipments, partial payments, and linked credit notes while keeping customer statements and stock counts completely reconciled.',
          },
          {
            title: 'Multi-Currency & Global Tax Readiness',
            description:
              'Issue invoices in USD, EUR, GBP, AED, or SAR with automatic tax calculation and compliant e-invoicing exports where needed.',
          },
          {
            title: 'Online Payment Links & Customer Statements',
            description:
              'Send shareable invoice links on Cloud so clients can view their statement and pay online via Stripe or PayPal.',
          },
        ],
        relatedHeading: 'Connected modules powered by every sales order',
        relatedLinks: [
          {
            routeId: 'module-inventory',
            title: 'Multi-Warehouse Inventory',
            description:
              'Automatic stock deduction, low-stock alerts, and warehouse transfers tied to every order.',
          },
          {
            routeId: 'module-accounting',
            title: 'Double-Entry Accounting',
            description:
              'Real-time receivables, revenue recognition, and tax ledgers without manual re-entry.',
          },
          {
            routeId: 'module-hr-payroll',
            title: 'Tiered Sales Commissions',
            description:
              'Automatic commission calculation linked directly to confirmed sales and collections.',
          },
          {
            routeId: 'module-global-invoicing',
            title: 'Global E-Invoicing (PEPPOL & ZATCA)',
            description:
              'Export EU PEPPOL XML, UAE TRN, and Saudi ZATCA QR compliant invoices natively.',
          },
        ],
        faqs: [
          {
            question: 'What exactly happens automatically when we confirm a sales order?',
            answer:
              'Confirming a sales order deducts or reserves stock from the chosen warehouse, opens a delivery project if service items are linked, issues the invoice, posts balanced double-entry accounting journals, and calculates the assigned sales rep commission.',
          },
          {
            question: 'Can we put physical products and services on the same quote or invoice?',
            answer:
              'Yes. Brandyar is built natively for hybrid businesses, so a single invoice can include stock-tracked products alongside billable services or installation fees.',
          },
          {
            question: 'How does Brandyar handle partial payments and installment collections?',
            answer:
              'You can record multiple partial payments against any invoice, track the remaining open balance on the customer ledger, and see overdue receivables instantly.',
          },
          {
            question: 'Can we start using Sales & Invoicing free without a cloud subscription?',
            answer:
              'Yes. The full Quotes, Orders, Invoicing, Inventory, and Accounting workflow is included in Free (1 offline seat forever) and Pro (Offline, 10–25 office seats, monthly or annual Ed25519 license).',
          },
        ],
        closingHeading: 'Stop re-typing orders across four different tools',
        closingBody:
          'Install Brandyar Desktop free today and experience confirming one order that updates inventory, accounting, and commissions in seconds.',
      },
      fa: {
        eyebrow: 'سفارش فروش، پیش‌فاکتور و صدور فاکتور',
        h1: 'یک ثبت سفارش در برندیار؛ پنج خروجی خودکار در کل کسب‌وکار',
        lead: 'کالا و خدمات را هم‌زمان در یک پیش‌فاکتور یا فاکتور ثبت کنید. به محض تایید سفارش در برندیار، موجودی انبار کم می‌شود، در صورت نیاز پروژه اجرایی ساخته می‌شود، فاکتور رسمی صادر می‌گردد، سند حسابداری دوبل تراز می‌خورد و پورسانت کارشناس فروش خودکار محاسبه می‌شود.',
        highlights: [
          {
            value: 'یک ثبت = پنج خروجی',
            label: 'کسر انبار، ساخت پروژه، صدور فاکتور، سند حسابداری دوبل و محاسبه پورسانت با یک تایید',
          },
          {
            value: 'ترکیبی کالا + خدمات',
            label: 'امکان ثبت هم‌زمان کالای انباری و خدمات نصب، ارسال یا مشاوره در یک فاکتور واحد',
          },
          {
            value: 'حذف کامل دوباره‌کاری',
            label: 'تبدیل یک‌کلیکه پیش‌فاکتور به سفارش، فاکتور رسمی و برگشت از فروش با ردگیری کامل',
          },
        ],
        problemsHeading: 'چرا فاکتورنویسی جدا از انبار و حسابداری به کسب‌وکار آسیب می‌زند؟',
        problems: [
          {
            title: 'فروش کالایی که موجودی آن در انبار تمام شده است',
            before:
              'فروشنده از فایل اکسل یا نرم‌افزار جداگانه پیش‌فاکتور می‌فرستد، اما بعد از واریز مشتری متوجه می‌شود کالا در انبار موجود نیست.',
            after:
              'هنگام صدور پیش‌فاکتور و سفارش، موجودی لحظه‌ای انبارها نمایش داده می‌شود و با تایید سفارش، موجودی به صورت دقیق کسر یا رزرو می‌گردد.',
          },
          {
            title: 'دوباره‌کاری حسابدار برای وارد کردن فاکتورهای فروش',
            before:
              'حسابدار آخر هر هفته مجبور است ده‌ها فاکتور فروش و رسید واریزی را دوباره در نرم‌افزار حسابداری تایپ کند و درگیر مغایرت ریالی شود.',
            after:
              'به محض نهایی شدن هر فاکتور یا دریافت وجه، سند حسابداری دوبل، مانده حساب مشتری و مالیات ارزش افزوده خودکار و بدون خطا ثبت می‌شود.',
          },
          {
            title: 'به‌هم‌ریختگی در مرجوعی کالا و محاسبه پورسانت فروشنده',
            before:
              'وقتی مشتری بخشی از سفارش را مرجوع می‌کند، اصلاح موجودی انبار، سند حسابداری و کسر پورسانت فروشنده به شکل دستی و پرخطا انجام می‌شود.',
            after:
              'فاکتور برگشت از فروش به صورت متصل به سفارش اصلی ثبت می‌شود؛ کالا به انبار برمی‌گردد، سند مالی اصلاح می‌شود و محاسبه پورسانت دقیق می‌ماند.',
          },
        ],
        featuresHeading: 'از اولین پیش‌فاکتور تا تسویه کامل مشتری در یک جریان پیوسته',
        featuresSubheading:
          'مناسب شرکت‌های پخش و بازرگانی، فروشگاه‌ها، تیم‌های فروش تلفنی و کسب‌وکارهای کالا و خدمات.',
        features: [
          {
            title: 'تبدیل پیش‌فاکتور به سفارش و فاکتور رسمی',
            description:
              'پیش‌فاکتور چاپی و پی‌دی‌اف تمیز با تخفیف ردیفی، ارزش افزوده و تاریخ شمسی بسازید و پس از تایید مشتری با یک کلیک تبدیل به فاکتور کنید.',
          },
          {
            title: 'فروش ترکیبی کالا و خدمات + صدور فاکتور مستقیم بدون انبار',
            description:
              'صدور فاکتور مستقیم و دستی بدون نیاز به تعریف قبلی کالا در انبار (مناسب کسب‌وکارهای خدماتی)، یا ترکیب اقلام انباری با خدمات نصب و پشتیبانی در یک فاکتور واحد.',
          },
          {
            title: 'زنجیره خودکار پنج‌مرحله‌ای پس از تایید سفارش',
            description:
              'یک بار سفارش را تایید کنید تا انبار، پروژه، فاکتور، دفتر کل حسابداری و پورسانت کارشناس فروش هم‌زمان به‌روز شوند.',
          },
          {
            title: 'تحویل مرحله‌ای، دریافت اقساطی و مرجوعی متصل',
            description:
              'دریافت‌های چندمرحله‌ای، چک‌های صیادی متصل به فاکتور و برگشت از فروش را با حفظ تراز دقیق حساب مشتری ثبت کنید.',
          },
          {
            title: 'آماده برای سامانه مؤدیان و فاکتور رسمی',
            description:
              'ساختار استاندارد اطلاعات خریدار، کد اقتصادی، مالیات ارزش افزوده و آماده‌سازی صورت‌حساب الکترونیکی برای ارسال دقیق.',
          },
          {
            title: 'لینک پرداخت آنلاین و صورت‌حساب مشتری',
            description:
              'در نسخه ابری می‌توانید لینک مشاهده و پرداخت آنلاین فاکتور را با درگاه‌های بانکی ایرانی برای مشتری بفرستید.',
          },
        ],
        relatedHeading: 'بخش‌هایی که با هر ثبت سفارش خودکار به‌روز می‌شوند',
        relatedLinks: [
          {
            routeId: 'module-inventory',
            title: 'انبارداری و مدیریت چندانباره',
            description:
              'کسر خودکار موجودی، هشدار نقطه سفارش و حواله‌های بین انبارها متصل به فروش.',
          },
          {
            routeId: 'module-accounting',
            title: 'حسابداری دوبل خودکار',
            description:
              'ثبت آنی سند فروش، دریافت و پرداخت، ترازنامه و سود و زیان بدون تایپ مجدد.',
          },
          {
            routeId: 'module-checks-moadian',
            title: 'چک صیادی و سامانه مؤدیان',
            description:
              'مدیریت سررسید چک‌های دریافتی و پرداختی و صدور صورت‌حساب الکترونیکی استاندارد.',
          },
          {
            routeId: 'module-hr-payroll',
            title: 'محاسبه خودکار پورسانت فروشندگان',
            description:
              'پورسانت پلکانی متصل به فاکتورهای تاییدشده و وصولی هر کارشناس فروش.',
          },
        ],
        faqs: [
          {
            question: 'دقیقاً چه کارهایی با تایید یک سفارش فروش به صورت خودکار انجام می‌شود؟',
            answer:
              'با تایید سفارش، موجودی انبار انتخاب‌شده کسر می‌شود، در صورت وجود ردیف خدماتی پروژه مربوطه ساخته می‌شود، فاکتور فروش صادر می‌گردد، سند حسابداری دوبل تراز ثبت می‌شود و پورسانت کارشناس فروش محاسبه می‌شود.',
          },
          {
            question: 'آیا می‌توان روی یک فاکتور هم کالا و هم هزینه خدمات یا نصب درج کرد؟',
            answer:
              'بله. برندیار به صورت بومی برای کسب‌وکارهای ترکیبی طراحی شده و می‌توانید اقلام انباری و خدمات را در یک پیش‌فاکتور و فاکتور واحد ترکیب کنید.',
          },
          {
            question: 'پرداخت‌های ترکیبی مثل بخشی نقدی، بخشی کارت‌خوان و بخشی چک صیادی پشتیبانی می‌شود؟',
            answer:
              'بله. برای هر فاکتور می‌توانید چند دریافت مختلف (نقد، کارت‌به‌کارت، درگاه و چک صیادی) ثبت کنید تا مانده دقیق مشتری همیشه شفاف باشد.',
          },
          {
            question: 'آیا برای استفاده از بخش سفارش و صدور فاکتور نیاز به اینترنت دائمی هست؟',
            answer:
              'خیر. با نسخه رایگان (تک‌کاربره آفلاین رایگان) یا لایسنس پرو آفلاین (ماهانه یا سالانه) (۱۰ تا ۲۵ کاربر روی شبکه دفتر) می‌توانید کاملاً آفلاین فاکتور صادر کنید و موجودی انبار و حسابداری را به‌روز نگه دارید.',
          },
        ],
        closingHeading: 'دوباره‌کاری بین فروش، انبار و حسابداری را همین امروز تمام کنید',
        closingBody:
          'نسخه دسکتاپ رایگان برندیار را دانلود کنید و سرعت «یک ثبت = پنج خروجی خودکار» را در کسب‌وکار واقعی خودتان تجربه کنید.',
      },
    },
  },

  'solution-international': {
    routeId: 'solution-international',
    kind: 'solution',
    screenshotKey: 'finance',
    locales: {
      en: {
        eyebrow: 'Solution for Cross-Border & Export Businesses',
        h1: 'One Business OS built for multi-currency trade, FX accounting, and global e-invoicing',
        lead: 'Run international agencies, export distributors, and multi-region trading desks across Europe, the UAE, Saudi Arabia, and North America without juggling separate billing, FX spreadsheets, and local compliance plugins.',
        highlights: [
          {
            value: 'Multi-Currency + FX',
            label: 'Invoice in USD, EUR, GBP, AED, or SAR with automatic realized and unrealized FX gain/loss',
          },
          {
            value: 'PEPPOL, UAE & ZATCA',
            label: 'Built-in EU PEPPOL BIS 3.0 XML, UAE TRN VAT invoices, and Saudi ZATCA TLV QR codes',
          },
          {
            value: 'Offline, Cloud or Self-Hosted',
            label: 'Zero cloud lock-in with native Stripe, PayPal, REST API, and MCP automation',
          },
        ],
        problemsHeading: 'Why cross-border teams outgrow domestic-only software',
        problems: [
          {
            title: 'Manual FX reconciliation in fragile spreadsheets',
            before:
              'Billing in EUR or AED while reporting in USD forces bookkeepers to recalculate exchange differences by hand whenever a wire arrives weeks later.',
            after:
              'Brandyar tracks invoice currency, settlement rate, and base reporting currency natively, posting accurate FX gain/loss entries automatically when payments settle.',
          },
          {
            title: 'Fragmented e-invoicing mandates across regions',
            before:
              'Selling to clients in the EU, UAE, and Saudi Arabia usually forces teams to bolt on three separate regional invoicing tools that break accounting sync.',
            after:
              'Generate EU PEPPOL BIS 3.0 UBL 2.1 XML, UAE TRN tax invoices, and KSA ZATCA Phase-ready QR invoices directly from the same order and ledger engine.',
          },
          {
            title: 'Paying for separate CRM, inventory, billing, and storefront subscriptions',
            before:
              'International SMEs stack five USD SaaS tools that do not share stock levels, multi-currency customer balances, or project time logs.',
            after:
              'Brandyar unifies CRM, multi-warehouse inventory, projects, double-entry FX accounting, and multi-currency storefront checkout under one fast core.',
          },
        ],
        featuresHeading: 'Engineered for modern global SMEs and cross-border teams',
        featuresSubheading:
          'Everything you need to sell, deliver, collect, and close your books across borders.',
        features: [
          {
            title: 'Native Multi-Currency Ledger & FX Gain/Loss',
            description:
              'Maintain customer receivables, vendor payables, and bank accounts in multiple currencies while reporting unified P&L and balance sheets in your base currency.',
          },
          {
            title: 'EU PEPPOL BIS 3.0 (UBL 2.1 XML)',
            description:
              'Export structured European e-invoices ready for cross-border B2B and public-sector billing without third-party conversion scripts.',
          },
          {
            title: 'GCC Compliance: UAE TRN & KSA ZATCA QR',
            description:
              'Include Tax Registration Numbers, bilingual tax labels, and standards-compliant TLV QR codes for Gulf region trading and consulting.',
          },
          {
            title: 'Stripe & PayPal Online Invoice Checkout',
            description:
              'Attach online payment links directly to quotes, recurring retainers, and storefront orders so international clients pay in seconds.',
          },
          {
            title: 'Hybrid Export Goods & Consulting Services',
            description:
              'Manage multi-warehouse shipments alongside consulting milestones, retainer contracts, and billable hours in one workspace.',
          },
          {
            title: 'Local-First Privacy + AI Copilot & MCP',
            description:
              'Start free offline on Windows, macOS, or Linux, or scale to Cloud and Self-Hosted with scoped API keys and native MCP Server access.',
          },
        ],
        freeComparisonHeading: 'Brandyar vs Pieced-Together Cross-Border Stacks',
        freeComparisonSubheading:
          'Stop paying for five disconnected tools plus custom compliance bridges.',
        comparisonColA: 'Brandyar International Stack',
        comparisonColB: 'Fragmented SaaS Tools',
        freeComparisonRows: [
          {
            criterion: 'Multi-currency FX accounting',
            brandyarFree: 'Native currency rates plus automatic FX gain/loss journals',
            typicalCompetitor: 'Requires top-tier accounting plans or manual journal fixes',
          },
          {
            criterion: 'Regional e-invoicing (PEPPOL / ZATCA / UAE)',
            brandyarFree: 'Built directly into the core invoicing engine',
            typicalCompetitor: 'Requires separate paid regional connectors',
          },
          {
            criterion: 'Offline Desktop + Self-Hosted freedom',
            brandyarFree: 'Free offline, Pro (Offline, 10–25), Cloud, or Self-Hosted',
            typicalCompetitor: 'Cloud-only vendor lock-in with rising per-seat fees',
          },
          {
            criterion: 'Goods + Services on one invoice',
            brandyarFree: 'Native inventory deduction + project milestones on one order',
            typicalCompetitor: 'Forces separate tools for stock and consulting delivery',
          },
        ],
        relatedHeading: 'Explore related global capabilities',
        relatedLinks: [
          {
            routeId: 'module-global-invoicing',
            title: 'Global E-Invoicing (PEPPOL, UAE & ZATCA)',
            description:
              'Deep dive into structured XML exports, VAT compliance, and QR e-invoicing.',
          },
          {
            routeId: 'module-accounting',
            title: 'Multi-Currency Double-Entry Accounting',
            description:
              'See how automatic journals, bank feeds, and FX reporting work together.',
          },
          {
            routeId: 'deploy-self-hosted',
            title: 'Self-Hosted Enterprise Deployment',
            description:
              'Meet strict regional data residency rules by hosting on your own cloud or server.',
          },
          {
            routeId: 'compare-odoo',
            title: 'Brandyar vs Odoo',
            description:
              'See why lean international teams choose Brandyar over heavy ERP implementations.',
          },
        ],
        faqs: [
          {
            question: 'Which currencies and e-invoicing standards are supported out of the box?',
            answer:
              'Brandyar supports multi-currency invoicing and accounting across USD, EUR, GBP, AED, SAR, and more, alongside native EU PEPPOL BIS 3.0 UBL 2.1 XML, UAE TRN VAT invoices, and Saudi ZATCA TLV QR codes.',
          },
          {
            question: 'How does Brandyar handle exchange rate differences between invoice date and payment date?',
            answer:
              'When an invoice settles at a different exchange rate than the issue date, Brandyar calculates the realized FX gain or loss and posts the balanced double-entry accounting adjustment automatically.',
          },
          {
            question: 'Can distributed teams collaborate across time zones while keeping strict role privacy?',
            answer:
              'Yes. Cloud and Self-Hosted editions support remote teams globally with live multi-user sync and server-enforced 3-level Row-Level Data Scope (own, department, or all) per rep, team, or branch.',
          },
          {
            question: 'Can we try multi-currency invoicing and FX accounting free before subscribing?',
            answer:
              'Yes. Download the free Desktop app with zero signup required, or start a 30-day free trial of Cloud with Stripe and PayPal payment links ready.',
          },
        ],
        closingHeading: 'Scale across borders without scaling software complexity',
        closingBody:
          'Download Free offline for $0, deploy Pro (Offline) for 10–25 office seats, or launch a 30-day Cloud trial built for multi-currency international operations.',
      },
    },
  },
};
