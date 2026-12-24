import {
  AI_COPILOT_TOOLS,
  AUDIENCE_TABS,
  AUTOMATION_ACTIONS,
  AUTOMATION_TRIGGERS,
  CONNECTED_FLOW_STEPS,
  DEPLOYMENT_MODES,
  FAQ_ITEMS,
  MCP_TOOLS,
  MODULES_INVENTORY,
  ONBOARDING_TEMPLATES,
  REPLACED_TOOLS,
  STOREFRONT_THEMES,
} from '../data/content';
import { getSeoPageContent } from '../data/seoPages';
import { getToolPageCopy } from '../data/toolsContent';
import {
  buildLocalePath,
  DEFAULT_LOCALE,
  ENABLED_LOCALES,
  getRouteLocales,
  isSeoLandingRoute,
  isToolRoute,
  LOCALE_REGISTRY,
  pickLocale,
  ROUTE_SLUGS,
  type LocalizedRecord,
  type RouteId,
  type SupportedLocale,
} from '../i18n/config';
import { EU_ROUTE_SEO, type EuLocale } from './euRouteMeta';

export interface RouteSeoEntry {
  title: LocalizedRecord<string>;
  description: LocalizedRecord<string>;
  keywords: LocalizedRecord<string>;
  h1: LocalizedRecord<string>;
  summary: LocalizedRecord<string>;
  breadcrumb: LocalizedRecord<string>;
  parent?: RouteId;
  priority: number;
}

export const ROUTE_SEO: Record<RouteId, RouteSeoEntry> = {
  home: {
    title: {
      en: 'Brandyar | Business OS: Start with CRM, Stock or Accounting (Offline, LAN & Cloud)',
      fa: 'برندیار | نرم‌افزار یکپارچه کسب‌وکار: با فروش، انبار یا حسابداری شروع کنید (آفلاین، LAN و ابری)',
    },
    description: {
      en: 'Start with the one bottleneck hurting today (CRM, Inventory, or Double-Entry Accounting) and turn on the rest anytime. Confirm one order for 5 automatic updates. Start free forever (1 seat), Pro (LAN, 10–25 seats), or 30-day Cloud trial.',
      fa: 'با همان بخشی شروع کنید که امروز بیشترین درد را دارد (فروش و CRM، انبارداری یا حسابداری دوبل) و هر زمان آماده بودید بقیه بخش‌ها را بدون اکسل و دوباره‌کاری روشن کنید. یک ثبت = پنج خروجی خودکار. شروع رایگان (۱ کاربر آفلاین)، پرو (LAN) یا تست کلود.',
    },
    keywords: {
      en: 'Brandyar, Local-First Offline Desktop ERP, Office LAN Business Software, Hybrid Goods and Services ERP, Double-Entry Accounting Software, Multi-Warehouse Inventory, Sales Commission Payroll, PEPPOL ZATCA E-Invoicing, Free Desktop CRM',
      fa: 'برندیار, نرم‌افزار یکپارچه مدیریت کسب‌وکار, نرم‌افزار CRM فارسی آفلاین, نرم‌افزار حسابداری دوبل, نرم‌افزار انبارداری چندانباره, نرم‌افزار سامانه مؤدیان و چک صیادی, محاسبه پورسانت پلکانی فروش, فروشگاه‌ساز متصل به انبار, نرم‌افزار شبکه داخلی LAN بدون اینترنت, دانلود رایگان نرم‌افزار کسب‌وکار',
    },
    h1: {
      en: 'Start with the one bottleneck hurting today. Turn on the rest anytime.',
      fa: 'با همان بخشی شروع کنید که امروز بیشترین درد را دارد.',
    },
    summary: {
      en: 'One unified core, zero double-entry: confirm a single order to update stock, projects, invoice, balanced accounting, and sales commissions. Start free forever; scale to Pro (LAN) or Cloud as your team grows.',
      fa: 'یک هسته واحد؛ ورود از درد مشخص. با تایید یک سفارش در برندیار هم‌زمان انبار کم می‌شود، پروژه ساخته می‌شود، فاکتور و سند حسابداری دوبل ثبت می‌شود و پورسانت فروشنده محاسبه می‌گردد. شروع رایگان تک‌کاربره آفلاین.',
    },
    breadcrumb: { en: 'Home', fa: 'خانه' },
    priority: 1.0,
  },
  'product-overview': {
    title: {
      en: 'Brandyar Product Overview | Connected Features & 5-Stage Business Flow',
      fa: 'معرفی برندیار | امکانات یکپارچه و چرخه کامل از سرنخ تا سند حسابداری و پورسانت',
    },
    description: {
      en: 'See how Brandyar unites 14 toggleable feature areas, 5 starter templates, combined product + service orders, instant inventory-to-accounting updates, and automated sales commission payroll.',
      fa: 'آشنایی با ساختار یکپارچه برندیار: ۱۴ بخش امکانات قابل انتخاب، ۵ قالب آماده شروع کار، فروش هم‌زمان کالا و خدمات، به‌روزرسانی خودکار انبار و حسابداری دوبل و محاسبه پورسانت تیم فروش.',
    },
    keywords: {
      en: 'Unified Business Software Overview, Order to Cash Automation, Product and Service Sales Software, Unified Business Workspace, Ready-to-Use Business Templates',
      fa: 'معرفی نرم‌افزار برندیار, فروش هم‌زمان کالا و خدمات, اتصال خودکار فروش به انبار و حسابداری, قالب آماده مدیریت کسب‌وکار, نرم‌افزار ابری و آفلاین شرکتی',
    },
    h1: {
      en: 'One unified platform with 14 toggleable features for your whole business.',
      fa: 'یک نرم‌افزار یکپارچه با ۱۴ بخش متصل برای تمام نیازهای کسب‌وکار.',
    },
    summary: {
      en: 'Confirm one order and Brandyar automatically updates multi-warehouse stock, delivery projects, double-entry accounting, and sales rep commissions together.',
      fa: 'با تأیید یک سفارش، موجودی انبارها، پروژه تحویل، سند حسابداری دوبل و پورسانت کارشناس فروش به‌صورت خودکار و هم‌زمان ثبت می‌شود.',
    },
    breadcrumb: { en: 'Product Overview', fa: 'نمای کلی محصول' },
    priority: 0.9,
  },
  'product-modules': {
    title: {
      en: 'All Brandyar Features | CRM, 12-Part Finance, Inventory, HR & Storefront',
      fa: 'امکانات کامل برندیار | CRM، ۱۲ بخش مالی دوبل، انبار، حقوق و پورسانت و فروشگاه‌ساز',
    },
    description: {
      en: 'Explore all 14 toggleable Brandyar feature areas: Executive Overview, Customer 360° CRM, Product & Service Sales, 12 Double-Entry Finance tools, Multi-Warehouse Inventory, Projects, Contracts, Commission HR, 5-Theme Storefront, AI & MCP.',
      fa: 'بررسی کامل تمام امکانات برندیار شامل داشبورد مدیریت، پرونده کامل مشتری در CRM، فروش کالا و خدمات، ۱۲ بخش حسابداری دوبل و چک صیادی، انبار چندانباره، پروژه، قرارداد، حقوق پورسانتی، فروشگاه ۵ قالبه و هوش مصنوعی.',
    },
    keywords: {
      en: 'Brandyar Features, Customer 360 CRM, 12-Part Double-Entry Accounting, Multi-Warehouse Stock Kardex, Milestone Contract Billing, Tiered Sales Commission Payroll, 5-Theme Online Storefront Builder',
      fa: 'امکانات برندیار, نرم‌افزار CRM فارسی, ۱۲ بخش حسابداری دوبل, انبارداری چندانباره و کاردکس کالا, مدیریت قراردادهای مرحله‌ای, حقوق و دستمزد با پورسانت پلکانی, فروشگاه‌ساز ۵ قالبه متصل به انبار',
    },
    h1: {
      en: 'Fourteen connected feature areas inside one calm workspace.',
      fa: 'تمام امکانات کسب‌وکار در ۱۴ بخش متصل و قابل انتخاب.',
    },
    summary: {
      en: 'Turn any feature area on or off anytime without losing history, from CRM and 12-part Finance to Multi-Warehouse Stock, Commission Payroll, and 5-Theme Storefront.',
      fa: 'هر کدام از ۱۴ بخش امکانات را هر زمان خواستید بدون پاک شدن سوابق روشن یا خاموش کنید، از CRM و ۱۲ بخش مالی تا انبارداری، حقوق پورسانتی و فروشگاه آنلاین.',
    },
    breadcrumb: { en: 'Features', fa: 'امکانات' },
    parent: 'product-overview',
    priority: 0.9,
  },
  'product-automation': {
    title: {
      en: 'Brandyar Workflow Automation | 5 Event Triggers, Webhooks & Run History',
      fa: 'اتوماسیون کاری برندیار | ۵ رویداد عملیاتی، اتصال به n8n و تاریخچه کامل اجرا',
    },
    description: {
      en: 'Automate follow-ups with 5 real workspace triggers (order.confirmed, deal.won, invoice.paid, stock.low, lead.captured), 3 actions, outbound n8n/Zapier webhooks, and 1-click Test Run.',
      fa: 'خودکارسازی کارهای تکراری با ۵ رویداد واقعی (تأیید سفارش، برنده شدن فرصت فروش، پرداخت فاکتور، کمبود موجودی، ثبت سرنخ جدید)، ۳ اقدام خودکار، وب‌هوک به n8n و تست یک‌کلیک.',
    },
    keywords: {
      en: 'Business Workflow Automation, order.confirmed Webhook, stock.low Alert Automation, n8n Business Integration, Zapier ERP Webhooks, Event-Driven Rules, Automation Run History',
      fa: 'اتوماسیون فرآیندهای کسب‌وکار, قوانین خودکار فروش و انبار, اتصال نرم‌افزار به n8n و وب‌هوک, هشدار خودکار کمبود موجودی انبار, گزارش اجرای اتوماسیون',
    },
    h1: {
      en: 'Instant cross-department updates paired with 5 custom event triggers.',
      fa: 'به‌روزرسانی خودکار بین بخش‌ها در کنار ۵ رویداد و ۳ اقدام قابل تنظیم.',
    },
    summary: {
      en: 'Combine built-in sales-to-accounting sync with custom rules that notify your team, create follow-up tasks, or send JSON webhooks with 1-click Test Run.',
      fa: 'در کنار همگام‌سازی خودکار فروش و مالی، قوانین دلخواه بسازید تا هنگام رخدادهای مهم اعلان بفرستد، کار جدید بسازد یا به n8n و سرویس‌های بیرونی وب‌هوک ارسال کند.',
    },
    breadcrumb: { en: 'Automation', fa: 'اتوماسیون' },
    parent: 'product-overview',
    priority: 0.85,
  },
  'product-ai': {
    title: {
      en: 'Brandyar AI Copilot (18 Permission-Aware Tools) & Native MCP Server (6 Tools)',
      fa: 'دستیار هوشمند برندیار (۱۸ ابزار با رعایت دسترسی‌ها) و سرور بومی MCP (۶ ابزار)',
    },
    description: {
      en: 'Explore Brandyar’s 18 audited AI Copilot tools (10 read + 8 action) strictly respecting user roles and sales rep privacy, plus the 6-tool JSON-RPC MCP Server for Claude Desktop and Cursor.',
      fa: 'آشنایی با ۱۸ ابزار عملیاتی دستیار هوشمند برندیار (۱۰ ابزار گزارش‌گیری + ۸ ابزار ثبت و اقدام با رعایت کامل سطح دسترسی هر کاربر) و سرور بومی MCP با ۶ ابزار برای اتصال به Claude و Cursor.',
    },
    keywords: {
      en: 'Permission-Aware AI Copilot, 18 AI Business Tools, JSON-RPC MCP Server, Claude Desktop Business Integration, Cursor MCP Tools, Audited AI Sales and Finance Assistant',
      fa: 'دستیار هوشمند فارسی کسب‌وکار, هوش مصنوعی با رعایت سطح دسترسی کارمندان, سرور بومی MCP, اتصال نرم‌افزار فروش به Claude و Cursor, دستیار هوشمند فروش و مالی',
    },
    h1: {
      en: '18 live AI Copilot tools and 6 MCP tools, strictly respecting every permission.',
      fa: '۱۸ ابزار عملیاتی دستیار هوشمند و ۶ ابزار سرور MCP با رعایت کامل سطح دسترسی.',
    },
    summary: {
      en: 'Ask for live sales and cash KPIs or create quotes, deals, tasks, and orders conversationally with zero permission bypass, and connect external AI clients securely over MCP.',
      fa: 'از وضعیت فروش و نقدینگی بپرسید یا با یک پیام پیش‌فاکتور، فرصت فروش، کار و سفارش ثبت کنید، بدون آنکه کسی به اطلاعات غیرمجاز دسترسی پیدا کند.',
    },
    breadcrumb: { en: 'AI & MCP', fa: 'هوش مصنوعی و MCP' },
    parent: 'product-overview',
    priority: 0.85,
  },
  'product-integrations': {
    title: {
      en: 'Brandyar Integrations | Stripe, PayPal, PEPPOL UBL, ZATCA QR & Webhooks',
      fa: 'یکپارچه‌سازی‌های برندیار | درگاه زیبال، سامانه مؤدیان، چک صیادی و وب‌هوک',
    },
    description: {
      en: 'Native Stripe & PayPal payment links, multi-currency FX gain/loss, PEPPOL BIS 3.0 UBL 2.1 XML, KSA ZATCA TLV QR, EU Reverse Charge, n8n/Zapier webhooks, Scoped API Keys & custom Enterprise integrations.',
      fa: 'اتصال مستقیم به درگاه زیبال (شبکه شتاب)، تولید شناسه ۲۲ کاراکتری سامانه مؤدیان، مدیریت ۶ مرحله‌ای چک صیادی، تقویم شمسی، وب‌هوک n8n، کلیدهای API محدودشده و یکپارچه‌سازی اختصاصی سازمانی.',
    },
    keywords: {
      en: 'Stripe Invoice Payment Link, PayPal Settlement, PEPPOL BIS 3.0 UBL 2.1 XML, KSA ZATCA TLV Base64 QR, EU VAT Reverse Charge Software, Multi-Currency FX Gain Loss, Scoped API Keys',
      fa: 'اتصال به درگاه پرداخت زیبال, شناسه ۲۲ کاراکتری سامانه مؤدیان, نرم‌افزار مدیریت چک صیادی, مالیات ارزش‌افزوده و تقویم شمسی, کلید API و وب‌هوک n8n',
    },
    h1: {
      en: 'Native global gateways, PEPPOL & ZATCA tax compliance, webhooks & MCP.',
      fa: 'متصل به درگاه زیبال، سامانه مؤدیان، وب‌هوک‌ها و زیرساخت سازمانی.',
    },
    summary: {
      en: 'Built-in Stripe and PayPal settlement, PEPPOL/ZATCA e-invoicing, Scoped API Keys, outbound webhooks, and custom Enterprise integrations.',
      fa: 'درگاه پرداخت زیبال، صدور شناسه سامانه مؤدیان، دفتر چک صیادی، وب‌هوک‌ها، کلید API و یکپارچه‌سازی اختصاصی سازمانی.',
    },
    breadcrumb: { en: 'Integrations', fa: 'یکپارچه‌سازی‌ها' },
    parent: 'product-overview',
    priority: 0.85,
  },
  'solutions-business-type': {
    title: {
      en: 'Brandyar Solutions by Business Type | Sales Teams, Commerce, Agencies & Global',
      fa: 'راهکارهای برندیار بر اساس نوع کسب‌وکار | تیم فروش، بازرگانی، آژانس و چندشعبه',
    },
    description: {
      en: 'Industry playbooks and 5 starter templates for multi-rep sales teams with commission payroll, multi-warehouse retail/B2B commerce, service agencies, and global multi-currency firms.',
      fa: 'راهکارهای آماده برای تیم‌های فروش چندنفره با پورسانت پلکانی، شرکت‌های پخش و فروشگاهی چندانباره، آژانس‌ها و شرکت‌های خدماتی و مجموعه‌های چندشعبه.',
    },
    keywords: {
      en: 'CRM for Multi-Rep Sales Teams, Software for Retail and Wholesale Commerce, B2B Supply Catalog Storefront, ERP for Agencies and Contractors, Multi-Currency Cross-Border Business Software',
      fa: 'نرم‌افزار تیم فروش و محاسبه پورسانت, نرم‌افزار پخش و بازرگانی چندانباره, نرم‌افزار مدیریت آژانس و شرکت خدماتی, نرم‌افزار شرکت‌های چندشعبه',
    },
    h1: {
      en: 'Shaped around how your industry actually runs.',
      fa: 'هماهنگ با روش واقعی کار در صنف و کسب‌وکار شما.',
    },
    summary: {
      en: 'Four field-tested industry playbooks backed by 5 built-in starter templates, so every team starts clean.',
      fa: 'چهار راهکار تخصصی به همراه ۵ قالب آماده شروع کار تا هر تیمی بدون شلوغی و اضافه‌کاری شروع کند.',
    },
    breadcrumb: { en: 'By Business Type', fa: 'بر اساس نوع کسب‌وکار' },
    priority: 0.85,
  },
  'solutions-business-need': {
    title: {
      en: 'Brandyar Solutions by Need | Sales Privacy, Offline LAN, Double-Entry & Storefront',
      fa: 'راهکارهای برندیار بر اساس نیاز | تفکیک فروشندگان، کار آفلاین و LAN، حسابداری دوبل و فروشگاه',
    },
    description: {
      en: 'Solve real operational bottlenecks: zero-leakage sales rep privacy, 100% offline Desktop & Office LAN, 12-part double-entry accounting, combined product + service sales, and 5-theme storefronts.',
      fa: 'راه‌حل چالش‌های روزمره کسب‌وکار: تفکیک کامل مشتریان هر کارشناس فروش، کار صددرصد آفلاین و تحت شبکه داخلی دفتر، ۱۲ بخش حسابداری دوبل و چک صیادی، فروش هم‌زمان کالا و خدمات و فروشگاه‌ساز ۵قالبه.',
    },
    keywords: {
      en: '3-Level Row-Level Data Scope CRM, Own Department All Permissions, Offline Desktop Business Software, Real-Time Office LAN ERP, True Double-Entry Accounting, Synced Online Storefront',
      fa: 'محدوده مشاهده داده در ۳ سطح, دسترسی دپارتمان و کارشناس فروش CRM, نرم‌افزار حسابداری و CRM آفلاین بدون اینترنت, همگام‌سازی زنده شبکه داخلی دفتر, حسابداری دوبل و دفتر چک صیادی, فروشگاه آنلاین متصل به انبار',
    },
    h1: {
      en: 'Practical answers to five everyday operational needs.',
      fa: 'پاسخ روشن به پنج دغدغه اصلی مدیریت، فروش و مالی.',
    },
    summary: {
      en: 'From strict sales rep privacy and offline LAN independence to 12-part double-entry accounting and 5-theme storefronts.',
      fa: 'از جداسازی اطلاعات کارشناسان فروش و کار بدون نیاز به اینترنت تا ۱۲ بخش حسابداری دوبل و فروشگاه آنلاین متصل به انبار.',
    },
    breadcrumb: { en: 'By Business Need', fa: 'بر اساس نیاز کسب‌وکار' },
    priority: 0.85,
  },
  'docs-api': {
    title: {
      en: 'Brandyar API, Webhooks & MCP Reference | Endpoints, Seat Formula & 6 MCP Tools',
      fa: 'مرجع API، وب‌هوک و MCP برندیار | نقاط پایانی، فرمول کاربران و ۶ ابزار MCP',
    },
    description: {
      en: 'Developer reference for Brandyar desktop release feeds, public billing plans API, deterministic seat formula, CRM lead forms API, 5 outbound webhook events, Scoped API Keys, and 6 MCP tools.',
      fa: 'مرجع فنی توسعه‌دهندگان برندیار شامل آدرس دریافت آخرین نسخه دسکتاپ، API پلن‌های قیمت‌گذاری، ثبت سرنخ CRM، ۵ رویداد وب‌هوک، کلیدهای API محدودشده و ۶ ابزار سرور MCP.',
    },
    keywords: {
      en: 'Brandyar API Documentation, JSON-RPC MCP Server Tools, Scoped API Keys, Public CRM Lead Form API, Desktop Release JSON Feed, Webhook Event Payloads',
      fa: 'مستندات API برندیار, ابزارهای سرور MCP, کلیدهای API محدودشده, وب‌هوک اتوماسیون, API ثبت سرنخ CRM, وب‌سرویس نرم‌افزار فروش',
    },
    h1: {
      en: 'Live public APIs, Scoped API Keys, Webhooks & JSON-RPC MCP.',
      fa: 'مرجع زنده API، کلیدهای محدودشده، وب‌هوک‌ها و سرور MCP.',
    },
    summary: {
      en: 'Exact JSON contracts for desktop releases, public pricing, CRM lead capture, 6 MCP tools, and 5 automation webhook events.',
      fa: 'ساختار دقیق درخواست‌ها و پاسخ‌های JSON برای نسخه‌های دسکتاپ، تعرفه‌ها، جذب سرنخ CRM، ۶ ابزار MCP و ۵ رویداد وب‌هوک.',
    },
    breadcrumb: { en: 'API & MCP', fa: 'مرجع API و MCP' },
    parent: 'docs-documentation',
    priority: 0.8,
  },
  'docs-documentation': {
    title: {
      en: 'Brandyar Guides | Offline Desktop, Office LAN, Cloud Migration & Self-Hosting',
      fa: 'راهنمای راه‌اندازی برندیار | دسکتاپ آفلاین، شبکه داخلی دفتر، انتقال ابری و نصب اختصاصی',
    },
    description: {
      en: 'Step-by-step setup guides for zero-config Offline Desktop, Office LAN Host/Client networking (192.168.x.x:3000), two-way Cloud ↔ Offline migration, sales rep permissions, and Enterprise deployment.',
      fa: 'راهنمای گام‌به‌گام نصب دسکتاپ آفلاین بدون نیاز به تنظیمات، راه‌اندازی شبکه داخلی دفتر (LAN)، انتقال دوطرفه اطلاعات بین ابر و آفلاین، تنظیم دسترسی کارشناسان فروش و استقرار سازمانی.',
    },
    keywords: {
      en: 'Brandyar Setup Guides, Offline Desktop Install, Office LAN Host Client Setup, Cloud to Offline Migration, Sales Rep Access Control, Enterprise Self-Hosted ERP',
      fa: 'راهنمای نصب برندیار, راهنمای نسخه آفلاین دسکتاپ, راه‌اندازی شبکه داخلی دفتر LAN, انتقال اطلاعات بین نسخه ابری و آفلاین, تنظیم دسترسی فروشندگان, استقرار سازمانی',
    },
    h1: {
      en: 'Guides for Offline Desktop, Office LAN, Cloud Migration & Enterprise.',
      fa: 'راهنمای نصب دسکتاپ آفلاین، شبکه دفتر، انتقال ابری و نصب اختصاصی.',
    },
    summary: {
      en: 'Complete setup guides and a 14-point comparison across Start, Pro (LAN), Cloud, and Self-Hosted Enterprise.',
      fa: 'راهنمای کامل راه‌اندازی به همراه جدول مقایسه نسخه‌های شروع، پرو (LAN)، کلود (Cloud) و استقرار اختصاصی.',
    },
    breadcrumb: { en: 'Documentation', fa: 'مستندات' },
    priority: 0.85,
  },
  'docs-ecosystem': {
    title: {
      en: 'Brandyar Ecosystem | Native Desktop, 5 Storefront Themes, File Vault & Studio',
      fa: 'اکوسیستم برندیار | اپ دسکتاپ، فروشگاه ۵قالبه، مخزن فایل و استودیو ترجمه',
    },
    description: {
      en: 'Explore every surface of the Brandyar ecosystem: native Desktop App, Managed Cloud, 5 built-in Storefront themes, Customer Portal, Local/S3 File Vault, and Live Translation Studio.',
      fa: 'آشنایی با اجزای اکوسیستم برندیار: اپلیکیشن دسکتاپ آفلاین و LAN، نسخه ابری آماده، ۵ قالب فروشگاه آنلاین، پورتال مشتریان، مخزن فایل محلی و S3 و استودیو ترجمه زنده.',
    },
    keywords: {
      en: 'Brandyar Desktop App, 5 Built-In Storefront Themes, B2B Supply Catalog Theme, Customer Self-Service Portal, S3 File Vault, Live Translation Studio',
      fa: 'اکوسیستم برندیار, ۵ قالب فروشگاه‌ساز برندیار, قالب کاتالوگ عمده‌فروشی B2B, پورتال اختصاصی مشتریان, مخزن فایل محلی و S3, استودیو ترجمه زنده',
    },
    h1: {
      en: 'One cohesive ecosystem across Desktop, Cloud, 5-Theme Storefront & Studio.',
      fa: 'اکوسیستم یکپارچه از اپلیکیشن دسکتاپ تا فروشگاه ۵قالبه و پورتال مشتریان.',
    },
    summary: {
      en: 'Every Brandyar surface, from offline desktop and office LAN to 5-theme storefronts and MCP, stays in sync inside one platform.',
      fa: 'تمام بخش‌های برندیار از دسکتاپ آفلاین و شبکه دفتر تا فروشگاه آنلاین و پورتال مشتری به‌صورت یکپارچه به هم متصل‌اند.',
    },
    breadcrumb: { en: 'Ecosystem', fa: 'اکوسیستم' },
    parent: 'docs-documentation',
    priority: 0.8,
  },
  pricing: {
    title: {
      en: 'Brandyar Pricing | Start, Pro (LAN), Cloud & Enterprise Seat Calculator',
      fa: 'تعرفه و قیمت برندیار | رایگان، پرو (LAN)، کلود و محاسبه‌گر سازمانی',
    },
    description: {
      en: 'Transparent pricing: Start (1 local seat forever), Pro (LAN, 10–25 seats LAN, $29/mo or $290/yr), Cloud (10–500 seats, $49/mo or $490/yr, 30-day free trial), plus custom Self-Hosted Enterprise deployments.',
      fa: 'تعرفه شفاف: رایگان (۱ کاربر آفلاین)، پرو (LAN) (پایه ۱۰ تا ۲۵ کاربر شبکه دفتر، ماهانه یا سالانه)، کلود (پایه ۱۰ تا ۵۰۰ کاربر با ۳۰ روز تست رایگان) و استقرار اختصاصی (توافقی).',
    },
    keywords: {
      en: 'Brandyar Pricing, Free Offline Business Software, Pro (LAN) LAN License, Cloud ERP Pricing, 30-Day Free Cloud Trial, Per-Seat Pricing Calculator, Custom Self-Hosted Enterprise',
      fa: 'قیمت نرم‌افزار برندیار, تعرفه تومانی CRM و حسابداری, لایسنس شبکه داخلی پرو (LAN), تست رایگان ۳۰ روزه کلود, محاسبه‌گر تعرفه کاربر اضافه, قیمت استقرار اختصاصی',
    },
    h1: {
      en: 'Start offline for free today. Scale to Pro (LAN) or Cloud whenever your team grows.',
      fa: 'رایگان و آفلاین شروع کنید؛ با رشد تیم، روی شبکه دفتر یا کلود مقیاس‌پذیر شوید.',
    },
    summary: {
      en: 'Base-10 seat pricing for Pro (LAN, 10–25 seats) and Cloud (10–500 seats, 30-day trial), Start free forever for 1 local user, plus custom Self-Hosted Enterprise plans.',
      fa: 'تعرفه شفاف بر پایه ۱۰ کاربر برای پرو (LAN) (۱۰ تا ۲۵) و کلود (۱۰ تا ۵۰۰)، رایگان همیشگی برای ۱ کاربر آفلاین و استقرار اختصاصی توافقی.',
    },
    breadcrumb: { en: 'Pricing', fa: 'قیمت‌گذاری' },
    priority: 0.95,
  },
  about: {
    title: {
      en: 'About Brandyar | Unified Operations, Data Ownership & Honest Engineering',
      fa: 'درباره برندیار | یکپارچگی واقعی، مالکیت اطلاعات و شفافیت کامل',
    },
    description: {
      en: 'Why Brandyar was built: 14 toggleable features in one workspace, zero cloud lock-in, strict Debit === Credit accounting, server-enforced privacy, and complete honesty about what ships today.',
      fa: 'چرا برندیار را ساختیم: ۱۴ بخش امکانات قابل انتخاب در یک نرم‌افزار، مالکیت کامل اطلاعات بدون وابستگی اجباری به ابر، حسابداری دوبل دقیق و شفافیت صادقانه در قابلیت‌ها.',
    },
    keywords: {
      en: 'About Brandyar, Data Ownership Software, Zero Cloud Lock-In Business Platform, Double-Entry Accounting Philosophy, Honest Software Capabilities',
      fa: 'درباره برندیار, مالکیت واقعی اطلاعات کسب‌وکار, نرم‌افزار بدون وابستگی اجباری به اینترنت, شفافیت امکانات نرم‌افزار',
    },
    h1: {
      en: 'Built for operational calm and true data ownership.',
      fa: 'ساخته‌شده برای آرامش مدیریت و مالکیت واقعی اطلاعات کسب‌وکار.',
    },
    summary: {
      en: 'Created to end spreadsheet patchwork and disconnected apps with double-entry accuracy, team privacy, and full deployment freedom.',
      fa: 'ساخته‌شده برای پایان دادن به اکسل‌های پراکنده و نرم‌افزارهای جدا از هم، با دقت حسابداری دوبل و آزادی انتخاب بین آفلاین، شبکه دفتر و ابر.',
    },
    breadcrumb: { en: 'About', fa: 'درباره ما' },
    priority: 0.75,
  },
  download: {
    title: {
      en: 'Download Brandyar Desktop | Free Offline & LAN App for Windows, macOS & Linux',
      fa: 'دانلود دسکتاپ برندیار | نسخه آفلاین و شبکه دفتر رایگان برای ویندوز، مک و لینوکس',
    },
    description: {
      en: 'Download the latest signed Brandyar Desktop installer for Windows, macOS (Apple Silicon & Intel), and Linux. Start (1 local seat forever) or activate a signed monthly/annual Pro (LAN) license for 10–25 seats.',
      fa: 'دانلود آخرین نصاب رسمی و امضاشده برندیار برای ویندوز، مک (Apple Silicon و Intel) و لینوکس. استفاده رایگان همیشگی (۱ کاربر آفلاین) یا فعال‌سازی لایسنس ماهانه/سالانه پرو (LAN) برای ۱۰ تا ۲۵ کاربر.',
    },
    keywords: {
      en: 'Download Brandyar Desktop, Free Offline Business App Windows, macOS Apple Silicon Accounting App, Linux AppImage ERP, Office LAN Business Software Download',
      fa: 'دانلود برندیار دسکتاپ, دانلود نرم‌افزار حسابداری و CRM آفلاین رایگان, نصاب ویندوز برندیار, نسخه مک برندیار, نرم‌افزار تحت شبکه داخلی دفتر رایگان',
    },
    h1: {
      en: 'Native Desktop App. Zero Setup, 100% Offline.',
      fa: 'نسخه دسکتاپ برندیار؛ نصب سریع و کار صددرصد آفلاین.',
    },
    summary: {
      en: 'Signed direct installers fetched live from dl.brandyar.com with automatic OS detection, Office LAN Host/Client mode, and release notes.',
      fa: 'نصاب‌های رسمی و مستقیم از dl.brandyar.com با تشخیص خودکار سیستم‌عامل، قابلیت شبکه داخلی دفتر و یادداشت تغییرات هر نسخه.',
    },
    breadcrumb: { en: 'Download', fa: 'دانلود دسکتاپ' },
    priority: 0.9,
  },
  demo: {
    title: {
      en: 'Request a Brandyar Demo & Self-Hosted Enterprise Consultation',
      fa: 'درخواست دموی زنده و مشاوره استقرار سازمانی برندیار',
    },
    description: {
      en: 'Book a tailored walkthrough of Brandyar’s 14 features, sales commission payroll, double-entry finance, or discuss a custom Enterprise deployment tailored to your organization.',
      fa: 'جلسه دموی زنده برندیار را متناسب با فرآیندهای فروش، انبار، حسابداری دوبل و پورسانت تیم خود رزرو کنید یا برای استقرار سازمانی متناسب با نیاز شرکتتان مشاوره بگیرید.',
    },
    keywords: {
      en: 'Book Brandyar Demo, Enterprise Deployment Consultation, Custom Business Platform Walkthrough',
      fa: 'درخواست دمو برندیار, مشاوره استقرار نرم‌افزار سازمانی, دموی زنده CRM و حسابداری دوبل, نصب اختصاصی برندیار',
    },
    h1: {
      en: 'Request a live walkthrough or Enterprise consultation.',
      fa: 'درخواست دموی زنده و مشاوره استقرار.',
    },
    summary: {
      en: 'Requests go straight into Brandyar CRM so our team prepares a session tailored to Pro Cloud, Office LAN, or custom Enterprise deployment.',
      fa: 'درخواست شما مستقیم در CRM برندیار ثبت می‌شود تا جلسه دقیقاً مطابق نیاز تیم شما (ابری، شبکه داخلی دفتر یا نصب اختصاصی) برگزار شود.',
    },
    breadcrumb: { en: 'Request Demo', fa: 'درخواست دمو' },
    priority: 0.8,
  },
  sitemap: {
    title: {
      en: 'Brandyar Sitemap | Complete Directory of Product, Free & Core Feature Pages',
      fa: 'نقشه سایت برندیار | فهرست کامل صفحات محصول، نسخه رایگان و امکانات اصلی',
    },
    description: {
      en: 'Browse every page on Brandyar: Free Offline CRM, Accounting & Inventory, dedicated Core Feature pages, Solutions, API Docs, Pricing, Desktop Downloads, and XML Sitemap.',
      fa: 'دسترسی سریع به تمام صفحات وب‌سایت رسمی برندیار شامل صفحات نسخه رایگان، امکانات تخصصی CRM و حسابداری و انبارداری، راهکارها، تعرفه‌ها، دانلود دسکتاپ و نقشه XML.',
    },
    keywords: {
      en: 'Brandyar Sitemap, Brandyar Site Directory, Brandyar Pages, Brandyar XML Sitemap',
      fa: 'نقشه سایت برندیار, فهرست صفحات برندیار, راهنمای بخش‌های سایت برندیار, نقشه XML سایت',
    },
    h1: {
      en: 'Brandyar Sitemap',
      fa: 'نقشه سایت برندیار',
    },
    summary: {
      en: 'Complete directory of every Brandyar page, Free edition, Core Feature landing page, and search engine XML sitemap.',
      fa: 'فهرست کامل و دسته‌بندی‌شده تمام صفحات محصول، نسخه رایگان، امکانات تخصصی، راهنماها و نقشه XML.',
    },
    breadcrumb: { en: 'Sitemap', fa: 'نقشه سایت' },
    priority: 0.6,
  },

  // =========================================================================
  // PHASE 1 SEO LANDING PAGES: FREE HUB & SPECIALIZED FREE PAGES
  // =========================================================================
  free: {
    title: {
      en: 'Free Offline CRM, Accounting & Inventory Software (Desktop) | Brandyar',
      fa: 'نرم‌افزار رایگان CRM، حسابداری و انبارداری (تک‌کاربره آفلاین) | برندیار',
    },
    description: {
      en: 'Download genuinely free CRM, double-entry accounting, and multi-warehouse inventory software for Windows, macOS & Linux. Forever free for 1 offline user, or scale to Pro (LAN, 10–25 seats) and Cloud (10–500 seats).',
      fa: 'دانلود نرم‌افزار رایگان مدیریت کسب‌وکار، CRM فارسی، حسابداری دوبل و انبارداری چندانباره. رایگان همیشگی برای ۱ کاربر آفلاین با امکان ارتقا به پرو (LAN) (۱۰ تا ۲۵ کاربر) یا کلود (۳۰ روز تست رایگان).',
    },
    keywords: {
      en: 'Free Business Software, Free Offline ERP, Free CRM and Accounting Software, Forever Free Desktop Business App, Unlimited Free Invoices',
      fa: 'نرم‌افزار رایگان مدیریت کسب‌وکار, نرم‌افزار فروش و حسابداری رایگان, نرم‌افزار CRM رایگان فارسی, نرم‌افزار حسابداری رایگان آفلاین, نرم‌افزار انبارداری رایگان, نسخه رایگان برندیار',
    },
    h1: {
      en: 'Free offline CRM, double-entry accounting, and inventory, with no expiration timer.',
      fa: 'نرم‌افزار رایگان CRM، حسابداری دوبل و انبارداری؛ تک‌کاربره آفلاین و بدون محدودیت زمانی.',
    },
    summary: {
      en: 'Genuinely free forever for 1 offline user on Desktop with unlimited invoices, contacts, and SKUs. Scale to Pro (LAN, 10–25 seats) or Cloud (10–500 seats, 30-day free trial) whenever your team grows.',
      fa: 'رایگان همیشگی برای ۱ کاربر آفلاین روی دسکتاپ با ثبت نامحدود مشتری، فاکتور و کالا. با رشد تیم می‌توانید به پرو (LAN) (۱۰ تا ۲۵ کاربر) یا کلود ارتقا دهید.',
    },
    breadcrumb: { en: 'Free Edition', fa: 'نسخه رایگان' },
    priority: 0.95,
  },
  'free-crm': {
    title: {
      en: 'Free Offline CRM Software (Unlimited Leads & Quotes) | Brandyar',
      fa: 'نرم‌افزار CRM رایگان فارسی (تک‌کاربره آفلاین و نامحدود) | برندیار',
    },
    description: {
      en: 'Get genuinely free CRM software with visual Kanban pipeline, Customer 360° profiles, follow-ups, and PDF quotes. Start free forever for 1 local user with no contact caps; scale to Pro (LAN) or Cloud for teams.',
      fa: 'دانلود نرم‌افزار CRM رایگان فارسی با برد کانبان فروش، پرونده مشتری، تقویم پیگیری و صدور پیش‌فاکتور. رایگان همیشگی تک‌کاربره آفلاین بدون سقف مشتری، با امکان ارتقا به شبکه دفتر و کلود برای تیم‌ها.',
    },
    keywords: {
      en: 'Free CRM Software, Free Offline CRM, Free Small Business CRM, Free Sales Pipeline Software, Unlimited Contacts Free CRM',
      fa: 'نرم‌افزار CRM رایگان, دانلود CRM رایگان فارسی, نرم‌افزار مدیریت مشتریان رایگان, CRM آفلاین رایگان, CRM تک‌کاربره رایگان, نرم‌افزار پیگیری فروش رایگان',
    },
    h1: {
      en: 'Free offline CRM software that never expires.',
      fa: 'نرم‌افزار CRM رایگان فارسی؛ بدون سقف مشتری و بدون محدودیت زمانی.',
    },
    summary: {
      en: 'Visual Kanban pipeline, Customer 360° profiles, and PDF quotes, forever free offline for 1 user on Desktop. Upgrade to Pro (LAN) or Cloud for multi-user teams.',
      fa: 'برد کانبان فروش، پرونده کامل مشتری و صدور پیش‌فاکتور، رایگان همیشگی برای ۱ کاربر آفلاین روی دسکتاپ با امکان ارتقا برای تیم‌ها.',
    },
    breadcrumb: { en: 'Free CRM', fa: 'CRM رایگان' },
    parent: 'free',
    priority: 0.92,
  },
  'free-accounting': {
    title: {
      en: 'Free Double-Entry Accounting Software (Offline, Unlimited Invoices) | Brandyar',
      fa: 'نرم‌افزار حسابداری رایگان آفلاین (دوبل، چک صیادی و فاکتور نامحدود) | برندیار',
    },
    description: {
      en: 'Run true double-entry accounting free forever for 1 offline user on Desktop. Includes unlimited invoices, General Ledger, Bank/Cash Treasury, Checks, P&L, and Balance Sheet. Scale to Pro (LAN) or Cloud for teams.',
      fa: 'دانلود نرم‌افزار حسابداری رایگان آفلاین تک‌کاربره با حسابداری دوبل واقعی، فاکتور نامحدود، خزانه‌داری، دفتر چک صیادی و تقویم شمسی. برای تیم‌ها، پرو (LAN) و کلود در دسترس است.',
    },
    keywords: {
      en: 'Free Accounting Software, Free Double-Entry Accounting, Free Offline Accounting Software, Free Invoicing and Bookkeeping App, Free Balance Sheet Software',
      fa: 'نرم‌افزار حسابداری رایگان, دانلود نرم‌افزار حسابداری رایگان آفلاین, نرم‌افزار حسابداری دوبل رایگان, نرم‌افزار فاکتور رایگان, نرم‌افزار حسابداری رایگان ویندوز و مک',
    },
    h1: {
      en: 'Free double-entry accounting software, without monthly invoice caps.',
      fa: 'نرم‌افزار حسابداری رایگان با حسابداری دوبل، چک صیادی و فاکتور نامحدود.',
    },
    summary: {
      en: 'All 12 finance tools, General Ledger, Bank/Cash Treasury, 6-state Checks, P&L, and Balance Sheet, forever free offline for 1 solo user.',
      fa: 'هر ۱۲ بخش مالی شامل سند دوبل خودکار، خزانه‌داری، دفتر چک صیادی، سود و زیان و ترازنامه، رایگان همیشگی برای ۱ کاربر آفلاین.',
    },
    breadcrumb: { en: 'Free Accounting', fa: 'حسابداری رایگان' },
    parent: 'free',
    priority: 0.92,
  },
  'free-inventory': {
    title: {
      en: 'Free Multi-Warehouse Inventory & Stock Kardex Software (Offline) | Brandyar',
      fa: 'نرم‌افزار انبارداری رایگان (چندانباره، کاردکس کالا و تک‌کاربره آفلاین) | برندیار',
    },
    description: {
      en: 'Track unlimited SKUs across multiple warehouses free forever for 1 offline user on Desktop. Includes Stock Kardex, transfers, Purchase Orders, and automatic sales stock deduction. Upgrade to Pro (LAN) for 10–25 seats.',
      fa: 'دانلود نرم‌افزار انبارداری رایگان تک‌کاربره آفلاین با ثبت نامحدود کالا و انبار، کاردکس گردش کالا، حواله بین انبارها و کسر خودکار موجودی با فاکتور فروش. برای تیم‌ها، پرو (LAN) و کلود آماده است.',
    },
    keywords: {
      en: 'Free Inventory Software, Free Warehouse Management Software, Free Stock Kardex App, Free Multi-Warehouse Stock Control, Offline Inventory App Free',
      fa: 'نرم‌افزار انبارداری رایگان, دانلود نرم‌افزار انبارداری رایگان آفلاین, نرم‌افزار انبارداری چندانباره رایگان, کاردکس انبار رایگان, نرم‌افزار کنترل موجودی انبار رایگان',
    },
    h1: {
      en: 'Free inventory & warehouse software with live Kardex and zero SKU limits.',
      fa: 'نرم‌افزار انبارداری رایگان؛ چندانباره، با کاردکس کالا و بدون سقف ثبت.',
    },
    summary: {
      en: 'Unlimited SKUs, multiple warehouses, Stock Kardex, inter-warehouse transfers, and Purchase Orders, forever free offline for 1 solo user.',
      fa: 'ثبت نامحدود کالا و انبار، کاردکس دقیق گردش کالا، حواله انتقال و سفارش خرید، رایگان همیشگی برای ۱ کاربر آفلاین.',
    },
    breadcrumb: { en: 'Free Inventory', fa: 'انبارداری رایگان' },
    parent: 'free',
    priority: 0.92,
  },

  // =========================================================================
  // PHASE 1 SEO LANDING PAGES: CORE MODULE MONEY PAGES
  // =========================================================================
  'module-crm': {
    title: {
      en: 'CRM Software with Sales Pipeline, Rep Privacy & Invoicing | Brandyar',
      fa: 'نرم‌افزار CRM فارسی: مدیریت مشتریان، قیف فروش و تفکیک فروشندگان | برندیار',
    },
    description: {
      en: 'Close more deals with Brandyar CRM: visual Kanban pipeline, Customer 360° timelines, server-enforced sales rep privacy, website lead forms, and 1-click conversion to orders, stock, and invoices.',
      fa: 'نرم‌افزار CRM فارسی برندیار با برد کانبان فروش، پرونده ۳۶۰ درجه مشتری، تفکیک قطعی کارشناسان فروش، فرم جذب سرنخ وب‌سایت و تبدیل یک‌کلیک به پیش‌فاکتور، انبار و حسابداری.',
    },
    keywords: {
      en: 'CRM Software, Customer 360 CRM, Sales Pipeline Management, Sales Rep Privacy CRM, Website Lead Capture CRM, CRM Connected to Accounting and Inventory',
      fa: 'نرم‌افزار CRM فارسی, بهترین نرم‌افزار CRM ایرانی, نرم‌افزار مدیریت مشتریان و فروش, تفکیک مشتریان کارشناسان فروش, CRM متصل به انبار و حسابداری, قیف فروش کانبان',
    },
    h1: {
      en: 'CRM software built to protect your pipeline and close deals faster.',
      fa: 'نرم‌افزار CRM فارسی برای نظم‌دهی به تیم فروش و حفظ کامل مشتریان.',
    },
    summary: {
      en: 'Kanban pipeline, Customer 360° timelines, strict sales rep privacy, public web lead forms, and direct sync to Inventory, Accounting, and Commission Payroll.',
      fa: 'برد کانبان فروش، پرونده ۳۶۰ درجه مشتری، تفکیک فروشندگان در سطح سرور، فرم جذب سرنخ سایت و اتصال مستقیم به انبار، مالی و پورسانت.',
    },
    breadcrumb: { en: 'CRM', fa: 'نرم‌افزار CRM' },
    parent: 'product-modules',
    priority: 0.95,
  },
  'module-accounting': {
    title: {
      en: 'Double-Entry Accounting Software: 12 Finance Tools & Multi-Currency | Brandyar',
      fa: 'نرم‌افزار حسابداری دوبل: ۱۲ بخش مالی، خزانه‌داری و درگاه زیبال | برندیار',
    },
    description: {
      en: 'Complete 12-part double-entry accounting connected directly to CRM and Inventory: automated Debit === Credit journals, Bank/Cash Treasury, Checks, Stripe & PayPal links, and multi-currency FX.',
      fa: 'نرم‌افزار حسابداری دوبل برندیار با ۱۲ بخش کامل مالی: سند دوبل خودکار، خزانه‌داری بانک و کارتخوان، دفتر چک صیادی، لینک پرداخت آنلاین زیبال، سامانه مؤدیان و گزارش لحظه‌ای سود و زیان.',
    },
    keywords: {
      en: 'Double-Entry Accounting Software, Multi-Currency Accounting ERP, General Ledger Software, Bank and Check Treasury Software, Stripe PayPal Invoice Links, Automated Bookkeeping',
      fa: 'نرم‌افزار حسابداری دوبل, نرم‌افزار حسابداری شرکتی, نرم‌افزار خزانه‌داری و چک صیادی, نرم‌افزار حسابداری آنلاین و آفلاین, لینک پرداخت زیبال روی فاکتور, گزارش سود و زیان و ترازنامه',
    },
    h1: {
      en: 'Double-entry accounting connected directly to every sale and warehouse.',
      fa: 'نرم‌افزار حسابداری دوبل؛ متصل به فروش، انبار، چک صیادی و سامانه مؤدیان.',
    },
    summary: {
      en: '12 integrated financial modules including General Ledger, Bank/Cash/POS Treasury, 6-state Checks, online payment links, and real-time Balance Sheets.',
      fa: '۱۲ بخش یکپارچه مالی شامل دفتر کل، خزانه‌داری، چک صیادی ۶ مرحله‌ای، درگاه زیبال و ترازنامه لحظه‌ای.',
    },
    breadcrumb: { en: 'Accounting', fa: 'حسابداری دوبل' },
    parent: 'product-modules',
    priority: 0.95,
  },
  'module-inventory': {
    title: {
      en: 'Multi-Warehouse Inventory & Stock Kardex Software | Brandyar',
      fa: 'نرم‌افزار انبارداری چندانباره: کاردکس کالا، حواله و اتصال به فروشگاه | برندیار',
    },
    description: {
      en: 'Manage multiple warehouses, live Stock Kardex, inter-warehouse transfers, Purchase Orders, and low-stock alerts, synced natively with sales orders, accounting, and your online storefront.',
      fa: 'نرم‌افزار انبارداری چندانباره برندیار با کاردکس لحظه‌ای گردش کالا، حواله بین انبارها، سفارش خرید و هشدار کمبود موجودی، متصل مستقیم به فروش، حسابداری و فروشگاه آنلاین.',
    },
    keywords: {
      en: 'Multi-Warehouse Inventory Software, Stock Kardex Management, Inter-Warehouse Transfer Software, Purchase Order Inventory System, Inventory Synced with Storefront',
      fa: 'نرم‌افزار انبارداری چندانباره, نرم‌افزار انبارداری شرکتی, کاردکس گردش کالا, حواله انتقال بین انبارها, هشدار نقطه سفارش انبار, انبارداری متصل به فروشگاه اینترنتی',
    },
    h1: {
      en: 'Multi-warehouse inventory software synced live to sales, accounting, and your online store.',
      fa: 'نرم‌افزار انبارداری چندانباره؛ متصل به فروش، حسابداری و فروشگاه اینترنتی.',
    },
    summary: {
      en: 'Track physical SKUs and services across unlimited warehouses with Stock Kardex, transfers, Purchase Orders, and zero overselling.',
      fa: 'مدیریت نامحدود انبار و کالا همراه با کاردکس لحظه‌ای، حواله انتقال، سفارش خرید و هماهنگی کامل با فروش حضوری و آنلاین.',
    },
    breadcrumb: { en: 'Inventory', fa: 'انبارداری' },
    parent: 'product-modules',
    priority: 0.95,
  },
  'module-hr-payroll': {
    title: {
      en: 'Sales Commission & HR Payroll Software (Tiered Brackets) | Brandyar',
      fa: 'نرم‌افزار محاسبه پورسانت پلکانی فروش و حقوق و دستمزد | برندیار',
    },
    description: {
      en: 'Automate Fixed Salary, Pure Commission, or Base + Tiered Sales Commission (Flat, Marginal & Non-Marginal) directly from CRM orders, with print-ready payslips synced to accounting.',
      fa: 'نرم‌افزار منابع انسانی و محاسبه پورسانت فروش برندیار با ۳ مدل حقوقی و محاسبه دقیق پورسانت ساده، پلکانی تصاعدی و کل فروش متصل به CRM به همراه فیش حقوقی قابل چاپ.',
    },
    keywords: {
      en: 'Sales Commission Software, Tiered Commission Payroll, Marginal Commission Calculator Software, HR Payroll Connected to CRM, Sales Rep Commission Tracking',
      fa: 'نرم‌افزار محاسبه پورسانت فروش, نرم‌افزار پورسانت پلکانی فروشندگان, نرم‌افزار حقوق و دستمزد پورسانتی, فیش حقوقی فروشندگان, اتصال پورسانت فروش به CRM',
    },
    h1: {
      en: 'Sales commission & HR payroll software connected straight to your CRM.',
      fa: 'نرم‌افزار محاسبه پورسانت پلکانی فروش و حقوق؛ متصل به فروش واقعی.',
    },
    summary: {
      en: '3 compensation models, Flat/Marginal/Non-Marginal commission tiers pulled directly from verified CRM sales, and clean printable payslips.',
      fa: '۳ مدل پرداخت، محاسبه خودکار پورسانت پلکانی از روی فروش‌های واقعی CRM و صدور فیش حقوقی شفاف و قابل چاپ.',
    },
    breadcrumb: { en: 'HR & Commissions', fa: 'حقوق و پورسانت' },
    parent: 'product-modules',
    priority: 0.92,
  },
  'module-storefront': {
    title: {
      en: 'Inventory-Synced Online Storefront Builder (5 Themes, Zero Plugins) | Brandyar',
      fa: 'فروشگاه‌ساز متصل به انبار و حسابداری (۵ قالب، درگاه زیبال) | برندیار',
    },
    description: {
      en: 'Launch a retail or B2B wholesale online store synced natively to your Brandyar warehouse inventory and accounting. Includes 5 built-in themes, custom domain, Stripe/PayPal, and Customer Portal.',
      fa: 'راه‌اندازی فروشگاه اینترنتی متصل به انبار و حسابداری بدون نیاز به وردپرس و افزونه. ۵ قالب آماده فروشگاهی و B2B، اتصال دامنه اختصاصی، درگاه پرداخت زیبال و پنل مشتریان.',
    },
    keywords: {
      en: 'Inventory-Synced Storefront Builder, Zero-Plugin Online Store, B2B Wholesale Catalog Storefront, ERP with Built-in E-Commerce, Customer Self-Service Portal',
      fa: 'فروشگاه‌ساز متصل به انبار, فروشگاه‌ساز متصل به حسابداری, فروشگاه اینترنتی بدون وردپرس, ساخت سایت فروشگاهی عمده‌فروشی B2B, پنل مشتریان آنلاین',
    },
    h1: {
      en: 'Launch an online store synced live to your warehouse, with zero plugins.',
      fa: 'فروشگاه‌ساز متصل به انبار و حسابداری، بدون دردسر وردپرس و افزونه.',
    },
    summary: {
      en: '5 ready-to-launch editorial and B2B themes synced live to warehouse inventory, online checkout, custom domain, and Customer Portal.',
      fa: '۵ قالب آماده فروشگاهی و B2B متصل به موجودی واقعی انبار، درگاه پرداخت آنلاین زیبال، دامنه اختصاصی و پنل مشتریان.',
    },
    breadcrumb: { en: 'Storefront', fa: 'فروشگاه‌ساز' },
    parent: 'product-modules',
    priority: 0.92,
  },
  'module-offline-lan': {
    title: {
      en: 'Offline Desktop & Office LAN Business Software (Zero Cloud Lock-In) | Brandyar',
      fa: 'نرم‌افزار فروش، CRM و حسابداری آفلاین و تحت شبکه داخلی دفتر (LAN) | برندیار',
    },
    description: {
      en: 'Run CRM, Inventory, and Double-Entry Accounting 100% offline free on Windows, macOS, or Linux, or connect 10–25 office computers over local LAN with Pro (LAN) monthly or annual Ed25519 licensing.',
      fa: 'نرم‌افزار یکپارچه CRM، انبار و حسابداری صددرصد آفلاین روی ویندوز، مک و لینوکس (رایگان ۱ کاربر)، یا اتصال ۱۰ تا ۲۵ سیستم روی شبکه داخلی دفتر با لایسنس ماهانه یا سالانه پرو (LAN).',
    },
    keywords: {
      en: 'Offline Desktop ERP, Office LAN Business Software, Pro (LAN) Ed25519 License, Local Network Accounting and CRM, No-Internet Business Software, Zero Cloud Lock-In ERP',
      fa: 'نرم‌افزار حسابداری آفلاین, نرم‌افزار CRM آفلاین, نرم‌افزار تحت شبکه داخلی دفتر LAN, لایسنس پرو (LAN), نرم‌افزار فروش بدون نیاز به اینترنت, نرم‌افزار شرکتی روی وای‌فای دفتر',
    },
    h1: {
      en: 'Business software that runs 100% offline, and syncs across your office LAN.',
      fa: 'نرم‌افزار فروش، CRM و حسابداری صددرصد آفلاین و تحت شبکه داخلی دفتر.',
    },
    summary: {
      en: 'Free for 1 offline user forever, or activate Pro (LAN, 10–25 seats, monthly or annual Ed25519 signed license with 14-day grace period) over your local Wi-Fi.',
      fa: 'رایگان همیشگی برای ۱ کاربر آفلاین یا اتصال ۱۰ تا ۲۵ سیستم روی وای‌فای دفتر با لایسنس ماهانه/سالانه پرو (LAN) و دوره تنفس ۱۴ روزه.',
    },
    breadcrumb: { en: 'Offline & LAN', fa: 'آفلاین و شبکه دفتر' },
    parent: 'product-overview',
    priority: 0.92,
  },

  // =========================================================================
  // MARKET-SPECIFIC SINGLE-LOCALE LANDING PAGES
  // =========================================================================
  'module-checks-moadian': {
    title: {
      en: 'Brandyar Finance | Double-Entry Accounting',
      fa: 'نرم‌افزار مدیریت چک صیادی و سامانه مؤدیان (متصل به حسابداری دوبل) | برندیار',
    },
    description: {
      en: 'Double-entry accounting and check management inside Brandyar.',
      fa: 'مدیریت ۶ مرحله‌ای چک‌های صیادی، تولید شناسه ۲۲ کاراکتری استاندارد سامانه مؤدیان، کد اقتصادی، تقویم شمسی و چاپ فاکتور رسمی متصل به حسابداری دوبل برندیار.',
    },
    keywords: {
      en: 'Brandyar Finance, Double-Entry Accounting',
      fa: 'نرم‌افزار چک صیادی, نرم‌افزار سامانه مؤدیان, شناسه ۲۲ کاراکتری سامانه مؤدیان, مدیریت سررسید چک با تقویم شمسی, صدور فاکتور رسمی ارزش‌افزوده, نرم‌افزار مالیاتی ایرانی',
    },
    h1: {
      en: 'Brandyar Finance',
      fa: 'نرم‌افزار مدیریت چک صیادی و آماده‌سازی سامانه مؤدیان، متصل به حسابداری دوبل.',
    },
    summary: {
      en: 'Integrated accounting inside Brandyar.',
      fa: 'چرخه کامل ۶ وضعیتی چک صیادی، تولید شناسه ۲۲ کاراکتری استاندارد سامانه مؤدیان، تقویم شمسی و اتصال مستقیم به دفتر کل و خزانه‌داری.',
    },
    breadcrumb: { en: 'Finance', fa: 'چک صیادی و سامانه مؤدیان' },
    parent: 'module-accounting',
    priority: 0.92,
  },
  'module-global-invoicing': {
    title: {
      en: 'PEPPOL BIS 3.0 UBL XML, ZATCA QR & Multi-Currency Invoicing | Brandyar',
      fa: 'حسابداری و فاکتور رسمی برندیار',
    },
    description: {
      en: 'Generate PEPPOL BIS 3.0 (UBL 2.1 XML), EU VAT Reverse Charge, Saudi ZATCA TLV Base64 QR codes, and multi-currency invoices with automatic FX gain/loss and Stripe/PayPal payment links.',
      fa: 'صدور فاکتور رسمی و حسابداری یکپارچه در برندیار.',
    },
    keywords: {
      en: 'PEPPOL BIS 3.0 UBL 2.1 XML Software, Saudi ZATCA TLV QR Invoicing, EU VAT Reverse Charge Billing, UAE TRN Invoicing Software, Multi-Currency FX Gain Loss Accounting',
      fa: 'نرم‌افزار فاکتور رسمی برندیار',
    },
    h1: {
      en: 'PEPPOL BIS 3.0 UBL XML, ZATCA QR & multi-currency invoicing built in.',
      fa: 'فاکتور رسمی و حسابداری دوبل برندیار.',
    },
    summary: {
      en: 'Built-in PEPPOL UBL 2.1 XML export, Saudi ZATCA TLV Base64 QR, EU VAT Reverse Charge, UAE TRN, 8+ currencies, and Stripe/PayPal payment links.',
      fa: 'صدور فاکتور و مدیریت مالی یکپارچه در برندیار.',
    },
    breadcrumb: { en: 'Global E-Invoicing', fa: 'حسابداری' },
    parent: 'module-accounting',
    priority: 0.92,
  },

  // =========================================================================
  // PHASE 2 SEO LANDING PAGES: DEDICATED INDUSTRY SOLUTIONS
  // =========================================================================
  'solution-sales-teams': {
    title: {
      en: 'CRM & Commission Software for Multi-Rep Sales Teams | Brandyar',
      fa: 'نرم‌افزار CRM، مدیریت تیم فروش و پورسانت پلکانی | برندیار',
    },
    description: {
      en: 'Give every sales rep a clean Kanban pipeline and server-enforced client privacy while automating flat, marginal, and non-marginal sales commission payroll.',
      fa: 'مدیریت حرفه‌ای تیم فروش با تفکیک قطعی مشتریان هر کارشناس فروش در سطح سرور، برد کانبان فروش و محاسبه خودکار پورسانت پلکانی در فیش حقوقی.',
    },
    keywords: {
      en: 'CRM for Sales Teams, Sales Rep Privacy CRM, Tiered Sales Commission Software, Multi-Rep Pipeline CRM, Sales Payroll Software',
      fa: 'نرم‌افزار تیم فروش, نرم‌افزار CRM برای کارشناسان فروش, تفکیک مشتریان فروشندگان, نرم‌افزار محاسبه پورسانت فروش, مدیریت قیف فروش',
    },
    h1: {
      en: 'CRM and tiered commission payroll built for multi-rep sales teams.',
      fa: 'نرم‌افزار CRM و پورسانت پلکانی؛ مخصوص تیم‌های فروش چندنفره.',
    },
    summary: {
      en: 'Strict sales rep privacy enforced on the server, visual Kanban pipeline, and automated commission tiers tied straight to confirmed orders.',
      fa: 'تفکیک کامل مشتریان هر کارشناس فروش، برد کانبان پیگیری معاملات و اتصال مستقیم فروش‌های قطعی به پورسانت پلکانی در فیش حقوقی.',
    },
    breadcrumb: { en: 'Sales Teams', fa: 'تیم‌های فروش' },
    parent: 'solutions-business-type',
    priority: 0.9,
  },
  'solution-wholesale': {
    title: {
      en: 'Wholesale & Distribution ERP: Multi-Warehouse, POs & B2B Store | Brandyar',
      fa: 'نرم‌افزار پخش و بازرگانی: انبار چندانباره، چک صیادی و فروش B2B | برندیار',
    },
    description: {
      en: 'Manage wholesale orders, multi-warehouse Stock Kardex, inter-warehouse transfers, supplier POs, double-entry accounting, and a B2B catalog storefront in one system.',
      fa: 'مدیریت کامل شرکت‌های پخش و بازرگانی: انبارداری چندانباره، کاردکس کالا، حواله انتقال، دفتر چک صیادی، حسابداری دوبل و کاتالوگ سفارش‌گیری B2B.',
    },
    keywords: {
      en: 'Wholesale ERP Software, Distribution Inventory Management, B2B Wholesale Catalog Storefront, Multi-Warehouse Kardex Software, Supplier Purchase Order ERP',
      fa: 'نرم‌افزار پخش و بازرگانی, نرم‌افزار عمده‌فروشی و انبارداری, نرم‌افزار پخش مویرگی و انبار چندانباره, مدیریت چک صیادی بازرگانی, کاتالوگ آنلاین B2B',
    },
    h1: {
      en: 'Multi-warehouse stock, supplier POs, and double-entry books for wholesalers.',
      fa: 'نرم‌افزار یکپارچه پخش و بازرگانی؛ از انبار چندانباره تا چک صیادی و حسابداری.',
    },
    summary: {
      en: 'Real-time Stock Kardex across branches, supplier purchase orders, B2B storefront catalog, and balanced double-entry accounting.',
      fa: 'کنترل لحظه‌ای موجودی شعب، حواله بین انبارها، سفارش خرید، مدیریت ۶ مرحله‌ای چک صیادی و ثبت خودکار سند حسابداری دوبل.',
    },
    breadcrumb: { en: 'Wholesale & Distribution', fa: 'پخش و بازرگانی' },
    parent: 'solutions-business-type',
    priority: 0.9,
  },
  'solution-agencies': {
    title: {
      en: 'Agency & Service Firm Software: Projects, Contracts & Billing | Brandyar',
      fa: 'نرم‌افزار مدیریت آژانس و شرکت خدماتی: پروژه، قرارداد و صورتحساب | برندیار',
    },
    description: {
      en: 'Unite CRM proposals, Kanban/Timeline delivery projects, live billable timers, milestone contracts, double-entry accounting, and a self-service Client Portal.',
      fa: 'اتصال کامل CRM، مدیریت پروژه، ثبت زمان کارکرد تیم، قراردادهای مرحله‌ای، فاکتور دوره‌ای، حسابداری دوبل و پورتال اختصاصی مشتریان در یک سیستم.',
    },
    keywords: {
      en: 'Agency Management Software, Milestone Contract Billing, Service Firm ERP, Client Portal Invoicing Software, Project Time Tracking and Accounting',
      fa: 'نرم‌افزار مدیریت آژانس دیجیتال مارکتینگ, نرم‌افزار شرکت خدماتی و پیمانکاری, مدیریت قراردادهای مرحله‌ای, پورتال مشتریان و صدور فاکتور دوره‌ای',
    },
    h1: {
      en: 'Unite proposals, delivery projects, milestone contracts, and client billing.',
      fa: 'مدیریت پروژه، قرارداد مرحله‌ای و صورتحساب آژانس‌ها و شرکت‌های خدماتی.',
    },
    summary: {
      en: 'Turn approved quotes into delivery projects with timers, milestone invoices, double-entry P&L, and a branded Client Portal.',
      fa: 'تبدیل پیش‌فاکتور به پروژه اجرایی، زمان‌سنجی کارکرد، صدور یک‌کلیک فاکتور هر قسط قرارداد و پورتال آنلاین برای مشتریان.',
    },
    breadcrumb: { en: 'Agencies & Services', fa: 'آژانس‌ها و خدمات' },
    parent: 'solutions-business-type',
    priority: 0.9,
  },
  'solution-retail': {
    title: {
      en: 'Retail & Online Store Software: 5-Theme Storefront & Live Stock | Brandyar',
      fa: 'نرم‌افزار فروشگاه و خرده‌فروشی: فروشگاه آنلاین متصل به انبار و حسابداری | برندیار',
    },
    description: {
      en: 'Sell in-store and online from one shared inventory. Includes 5 built-in storefront themes, variant SKUs, Stripe & PayPal checkout, and automated double-entry accounting.',
      fa: 'فروش حضوری و آنلاین روی یک موجودی مشترک. شامل فروشگاه‌ساز ۵ قالبه متصل به انبار، مدیریت تنوع رنگ و سایز، درگاه پرداخت زیبال و حسابداری دوبل خودکار.',
    },
    keywords: {
      en: 'Retail Management Software, Inventory-Synced Online Store, Multi-Variant SKU Inventory, Storefront and Accounting Software, Omnichannel Retail ERP',
      fa: 'نرم‌افزار فروشگاهی و انبارداری, فروشگاه‌ساز متصل به انبار و حسابداری, مدیریت فروش حضوری و آنلاین, نرم‌افزار خرده‌فروشی با درگاه زیبال',
    },
    h1: {
      en: 'One shared inventory for your physical retail counter and online store.',
      fa: 'یک موجودی مشترک برای فروش حضوری، فروشگاه آنلاین و حسابداری فروشگاه شما.',
    },
    summary: {
      en: 'Sync variants, pricing, warehouse stock, online checkout, and balanced accounting automatically without fragile plugins.',
      fa: 'هماهنگی لحظه‌ای موجودی، تنوع کالا، درگاه پرداخت آنلاین زیبال و سند حسابداری دوبل بدون نیاز به افزونه‌های فروشگاهی.',
    },
    breadcrumb: { en: 'Retail & Stores', fa: 'فروشگاه‌ها و خرده‌فروشی' },
    parent: 'solutions-business-type',
    priority: 0.9,
  },

  // =========================================================================
  // PHASE 2 SEO LANDING PAGES: HIGH-INTENT COMPARISON PAGES
  // =========================================================================
  'compare-spreadsheets': {
    title: {
      en: 'Replace Excel & Spreadsheets with Unified CRM, Stock & Finance | Brandyar',
      fa: 'جایگزین اکسل برای مدیریت فروش، انبارداری و حسابداری دوبل | برندیار',
    },
    description: {
      en: 'Outgrow fragile Excel sheets and Google Sheets. Move to Brandyar for live Stock Kardex, 3-level data scope privacy, and automatic double-entry accounting—starting free offline solo.',
      fa: 'جایگزین حرفه‌ای اکسل برای مدیریت مشتریان، موجودی انبار، چک صیادی و حسابداری دوبل. شروع رایگان تک‌کاربره آفلاین روی دسکتاپ با امکان ارتقا به شبکه دفتر و ابری.',
    },
    keywords: {
      en: 'Excel Alternative for Small Business, Replace Spreadsheets for Inventory and Accounting, Move Off Excel CRM, Free Desktop Alternative to Excel ERP',
      fa: 'جایگزین اکسل برای حسابداری و انبارداری, جایگزین اکسل برای CRM و فروش, نرم‌افزار جایگزین اکسل شرکتی, انتقال از اکسل به نرم‌افزار یکپارچه',
    },
    h1: {
      en: 'Outgrow scattered spreadsheets without drowning in enterprise bloat.',
      fa: 'جایگزین یکپارچه اکسل برای فروش، انبارداری، چک و حسابداری دوبل.',
    },
    summary: {
      en: 'Replace broken formulas and conflicting files with live inventory, sales rep privacy, and automatic Debit === Credit books, starting free solo on Desktop.',
      fa: 'پایان تداخل فایل‌های اکسل و خطاهای دستی با یک سیستم یکپارچه که از دسکتاپ رایگان تک‌کاربره آفلاین شروع می‌شود.',
    },
    breadcrumb: { en: 'Replace Spreadsheets', fa: 'جایگزین اکسل' },
    parent: 'solutions-business-need',
    priority: 0.9,
  },
  'compare-offline-vs-cloud': {
    title: {
      en: 'Offline Desktop vs Cloud Business Software: Compare Editions | Brandyar',
      fa: 'مقایسه نرم‌افزار آفلاین در برابر نرم‌افزار ابری (و انتقال دوطرفه) | برندیار',
    },
    description: {
      en: 'Compare Offline Desktop & Office LAN vs Pro Cloud vs custom Enterprise. Brandyar gives you the same 14 modules across every deployment mode with two-way data transfer.',
      fa: 'مقایسه کامل نسخه دسکتاپ آفلاین و شبکه داخلی دفتر با نسخه ابری و نصب اختصاصی. با قابلیت انتقال کامل و دوطرفه اطلاعات هر زمان که بخواهید.',
    },
    keywords: {
      en: 'Offline vs Cloud ERP, Offline Desktop vs SaaS Accounting, Hybrid Offline and Cloud CRM, Office LAN Business Software Comparison',
      fa: 'مقایسه نرم‌افزار حسابداری آفلاین و ابری, تفاوت CRM آفلاین و ابری, نرم‌افزار تحت شبکه داخلی یا ابری, انتقال اطلاعات از آفلاین به ابری',
    },
    h1: {
      en: 'Offline Desktop vs Cloud business software: why choose just one?',
      fa: 'نرم‌افزار آفلاین یا ابری؟ مقایسه کامل و آزادی جابه‌جایی بین هر دو.',
    },
    summary: {
      en: 'Side-by-side comparison of Offline Desktop & Office LAN, Pro Cloud, and Enterprise Self-Hosted with full bidirectional workspace transfer.',
      fa: 'مقایسه شفاف امکانات، هزینه و مالکیت اطلاعات بین نسخه آفلاین دسکتاپ، شبکه دفتر، ابری حرفه‌ای و نصب اختصاصی.',
    },
    breadcrumb: { en: 'Offline vs Cloud', fa: 'آفلاین در برابر ابری' },
    parent: 'docs-documentation',
    priority: 0.9,
  },
  'compare-wordpress-store': {
    title: {
      en: 'Brandyar Storefront Comparison | Brandyar',
      fa: 'مقایسه فروشگاه‌ساز برندیار با وردپرس و ووکامرس (متصل به انبار و حسابداری) | برندیار',
    },
    description: {
      en: 'Compare Brandyar native inventory-synced storefront.',
      fa: 'چرا فروشگاه‌ساز بومی برندیار جایگزین بهتری از وردپرس و ووکامرس برای کسب‌وکارهای کالا محور است: اتصال مستقیم به انبار، حسابداری دوبل، درگاه زیبال و بدون دردسر افزونه.',
    },
    keywords: {
      en: 'Brandyar Storefront',
      fa: 'مقایسه فروشگاه‌ساز با وردپرس و ووکامرس, جایگزین ووکامرس متصل به انبار, فروشگاه اینترنتی متصل به حسابداری بدون وردپرس, فروشگاه‌ساز ایرانی متصل به CRM',
    },
    h1: {
      en: 'Brandyar Storefront',
      fa: 'برندیار در برابر وردپرس و ووکامرس؛ فروشگاه متصل به انبار بدون دردسر افزونه.',
    },
    summary: {
      en: 'Inventory-synced online storefront inside Brandyar.',
      fa: 'مقایسه واقعی نگهداری سایت وردپرسی و افزونه‌های رابط با فروشگاه‌ساز ۵ قالبه برندیار که مستقیم به انبار، CRM و حسابداری دوبل متصل است.',
    },
    breadcrumb: { en: 'Storefront Compare', fa: 'در برابر وردپرس و ووکامرس' },
    parent: 'module-storefront',
    priority: 0.9,
  },
  'compare-all-in-one': {
    title: {
      en: 'Unified Business Software vs Disconnected Apps | Brandyar',
      fa: 'نرم‌افزار یکپارچه در برابر نرم‌افزارهای جداگانه CRM، انبار و حسابداری | برندیار',
    },
    description: {
      en: 'Compare unified operations against disconnected business apps.',
      fa: 'مقایسه هزینه، سرعت و دقت یک پلتفرم یکپارچه مانند برندیار با استفاده از ۵ نرم‌افزار جداگانه برای CRM، انبارداری، حسابداری، پورسانت و فروشگاه اینترنتی.',
    },
    keywords: {
      en: 'All-in-One Business Software',
      fa: 'نرم‌افزار یکپارچه کسب‌وکار یا نرم‌افزارهای جدا, مقایسه ERP یکپارچه با نرم‌افزارهای پراکنده, اتصال خودکار CRM به حسابداری و انبار, کاهش هزینه نرم‌افزارهای شرکتی',
    },
    h1: {
      en: 'Unified Business Software vs Disconnected Apps',
      fa: 'نرم‌افزار یکپارچه در برابر ۵ نرم‌افزار جدا؛ هزینه پنهان پراکنده کاری چقدر است؟',
    },
    summary: {
      en: 'One unified workspace replacing separate CRM, stock, and accounting subscriptions.',
      fa: 'چرا یکپارچه کردن فروش، انبار، حسابداری دوبل، پروژه و فروشگاه اینترنتی در برندیار، هم هزینه‌ها را کم می‌کند و هم خطای دوباره کاری را صفر می‌نماید.',
    },
    breadcrumb: { en: 'All-in-One Compare', fa: 'یکپارچه در برابر جداگانه' },
    parent: 'product-overview',
    priority: 0.9,
  },
  'compare-odoo': {
    title: {
      en: 'Brandyar vs Odoo: Offline Desktop, Simple Pricing & Fast Setup | Brandyar',
      fa: 'مقایسه پلتفرم یکپارچه برندیار',
    },
    description: {
      en: 'Compare Brandyar vs Odoo across offline desktop & LAN freedom, predictable per-seat pricing, zero consultant overhead, built-in sales rep privacy, and commission payroll.',
      fa: 'مقایسه قابلیت‌های یکپارچه پلتفرم برندیار.',
    },
    keywords: {
      en: 'Brandyar vs Odoo, Odoo Alternative for Small Business, Offline ERP Alternative to Odoo, Simpler Odoo Alternative with Accounting and CRM',
      fa: 'نرم‌افزار یکپارچه برندیار',
    },
    h1: {
      en: 'Brandyar vs Odoo: unified ERP power without consultant bloat.',
      fa: 'برندیار؛ مدیریت یکپارچه بدون پیچیدگی اضافه.',
    },
    summary: {
      en: 'Transparent side-by-side comparison of Brandyar and Odoo across Offline Desktop/LAN, seat pricing, implementation speed, and built-in commission payroll.',
      fa: 'مقایسه شفاف امکانات یکپارچه برندیار.',
    },
    breadcrumb: { en: 'Brandyar vs Odoo', fa: 'مقایسه برندیار' },
    parent: 'product-overview',
    priority: 0.9,
  },
  'compare-zoho': {
    title: {
      en: 'Brandyar vs Zoho One: One Workspace, Offline LAN & Double-Entry | Brandyar',
      fa: 'مقایسه پلتفرم یکپارچه برندیار',
    },
    description: {
      en: 'Compare Brandyar vs Zoho One. Get one unified workspace instead of 40 separate apps, native Offline Desktop & Office LAN mode, and real-time inventory-to-ledger sync.',
      fa: 'مقایسه قابلیت‌های یکپارچه پلتفرم برندیار.',
    },
    keywords: {
      en: 'Brandyar vs Zoho, Zoho One Alternative, Offline Alternative to Zoho CRM and Books, Unified CRM and Accounting Software',
      fa: 'نرم‌افزار یکپارچه برندیار',
    },
    h1: {
      en: 'Brandyar vs Zoho One: one calm workspace instead of dozens of apps.',
      fa: 'برندیار؛ یک فضای کاری واحد به جای ده‌ها ابزار جدا.',
    },
    summary: {
      en: 'Side-by-side comparison of Brandyar and Zoho One across single-app simplicity, Offline Desktop/LAN ownership, and native double-entry finance.',
      fa: 'مقایسه شفاف یکپارچگی برندیار.',
    },
    breadcrumb: { en: 'Brandyar vs Zoho', fa: 'مقایسه برندیار' },
    parent: 'product-overview',
    priority: 0.9,
  },

  // =========================================================================
  // PHASE 2 TRUST & FRESHNESS: LIVE CHANGELOG
  // =========================================================================
  changelog: {
    title: {
      en: 'Brandyar Changelog & Desktop Release Notes (Live Feed) | Brandyar',
      fa: 'تاریخچه نسخه‌ها و تغییرات جدید برندیار (به‌روزرسانی زنده) | برندیار',
    },
    description: {
      en: 'Follow live Brandyar Desktop releases from dl.brandyar.com alongside major platform updates across CRM, 12-part Double-Entry Accounting, Inventory, Storefront, and AI Copilot.',
      fa: 'مشاهده آخرین نسخه زنده اپلیکیشن دسکتاپ برندیار و گزارش تغییرات و امکانات جدید در CRM، حسابداری دوبل، انبارداری، فروشگاه‌ساز و دستیار هوشمند.',
    },
    keywords: {
      en: 'Brandyar Changelog, Brandyar Release Notes, Brandyar Desktop Latest Version, Brandyar Product Updates',
      fa: 'تاریخچه نسخه‌های برندیار, تغییرات نسخه جدید برندیار, آخرین نسخه دسکتاپ برندیار, آپدیت‌های نرم‌افزار برندیار',
    },
    h1: {
      en: 'Brandyar Changelog & Release Notes',
      fa: 'تاریخچه نسخه‌ها و به‌روزرسانی‌های برندیار',
    },
    summary: {
      en: 'Live desktop release feed paired with chronological milestones across Offline Desktop, Office LAN, Pro Cloud, and Enterprise Self-Hosted.',
      fa: 'اتصال زنده به سرور انتشار دسکتاپ همراه با گزارش مرحله‌به‌مرحله امکانات جدید در نسخه آفلاین، شبکه دفتر و نسخه ابری.',
    },
    breadcrumb: { en: 'Changelog', fa: 'تاریخچه نسخه‌ها' },
    parent: 'docs-documentation',
    priority: 0.85,
  },

  // =========================================================================
  // EXPERT SEO ARCHITECTURE: SECURITY, SELF-HOSTED, PROJECTS, SALES & GLOBAL
  // =========================================================================
  security: {
    title: {
      en: 'Security, Role Privacy & Offline Data Sovereignty | Brandyar',
      fa: 'امنیت، تفکیک داده کارشناسان و مالکیت اطلاعات | برندیار',
    },
    description: {
      en: 'Server-enforced 3-level Row-Level Data Scope (own, department, or all), full audit trail, scoped API keys, and 100% offline desktop or self-hosted data sovereignty with zero cloud lock-in.',
      fa: 'محدوده مشاهده داده ۳ سطحی (فقط خودش، دپارتمان خودش، کل سازمان) در سطح سرور، گزارش کامل تاریخچه تغییرات، کلیدهای API محدود و مالکیت ۱۰۰ درصدی داده با اجرای آفلاین، شبکه داخلی یا سرور اختصاصی.',
    },
    keywords: {
      en: 'Business Software Security, 3-Level Row Level Data Scope, Department Scoped CRM, Offline Data Sovereignty, ERP Audit Trail, Scoped API Keys, Zero Cloud Lock-in',
      fa: 'امنیت نرم‌افزار CRM, محدوده مشاهده داده ۳ سطحی, تفکیک دسترسی دپارتمان و فروشنده, گزارش تغییرات حسابداری و انبار, مالکیت داده کسب‌وکار, نرم‌افزار آفلاین امن',
    },
    h1: {
      en: 'Your business data stays under your lock, on your desk or your server',
      fa: 'اطلاعات کسب‌وکار شما فقط در اختیار خودتان می‌ماند؛ روی میز کار یا سرور اختصاصی',
    },
    summary: {
      en: 'Server-enforced 3-level Row-Level Data Scope (own, department, or all), complete audit logging, and true offline or self-hosted ownership for growing teams.',
      fa: 'محدوده مشاهده داده ۳ سطحی (فرد، دپارتمان، کل سازمان) روی سرور، تاریخچه کامل عملیات و اختیار کامل در نگهداری داده‌ها روی سیستم دفتر یا سرور اختصاصی.',
    },
    breadcrumb: { en: 'Security & Privacy', fa: 'امنیت و مالکیت داده' },
    parent: 'product-overview',
    priority: 0.9,
  },
  'deploy-self-hosted': {
    title: {
      en: 'Self-Hosted & Custom Enterprise ERP & CRM | Brandyar',
      fa: 'استقرار سازمانی و اختصاصی (Self-Hosted) برندیار',
    },
    description: {
      en: 'Deploy Brandyar self-hosted on your own infrastructure or in any setup tailored to your organization. Full data ownership and flexible capacity for growing enterprises.',
      fa: 'استقرار اختصاصی برندیار (Self-Hosted) روی زیرساخت شرکت یا هر مدل متناسب با نیاز سازمان شما، با مالکیت کامل داده و ظرفیت منعطف برای تیم‌های بزرگ.',
    },
    keywords: {
      en: 'Self-Hosted ERP, Self-Hosted CRM and Accounting, On-Premise Business Software, Custom Enterprise Deployment, Private Cloud CRM, Data Residency ERP',
      fa: 'نرم‌افزار CRM روی سرور اختصاصی, استقرار اختصاصی ERP, نرم‌افزار حسابداری و انبار روی سرور شرکت, نسخه سازمانی برندیار, استقرار Self-Hosted',
    },
    h1: {
      en: 'Deploy Brandyar on your own infrastructure with full data ownership',
      fa: 'برندیار را به‌صورت اختصاصی و متناسب با نیاز سازمانتان راه‌اندازی کنید',
    },
    summary: {
      en: 'Self-hosted or tailored Enterprise deployment with complete data ownership, multi-workspace governance, and custom pricing.',
      fa: 'استقرار اختصاصی (Self-Hosted) یا هر مدل دلخواه سازمان شما با مالکیت کامل داده و تعرفه توافقی.',
    },
    breadcrumb: { en: 'Enterprise Deployment', fa: 'استقرار سازمانی' },
    parent: 'docs-documentation',
    priority: 0.9,
  },
  'module-projects-contracts': {
    title: {
      en: 'Project Management, 6-State Contracts & Milestone Billing | Brandyar',
      fa: 'نرم‌افزار مدیریت پروژه، قرارداد ۶ مرحله‌ای و زمان‌سنجی | برندیار',
    },
    description: {
      en: 'Connect CRM deals straight to Kanban, List, and Timeline projects, live billable timers, 6-state contracts, recurring retainers, and one-click milestone invoicing.',
      fa: 'اتصال مستقیم فروش به مدیریت پروژه در نمای کانبان، فهرست و خط زمانی، زمان‌سنج زنده تسک‌ها، قرارداد ۶ وضعیتی، فاکتور دوره‌ای و صدور فاکتور مرحله‌ای با یک کلیک.',
    },
    keywords: {
      en: 'Project Management and Invoicing Software, Contract Milestone Billing, Agency Time Tracking and Accounting, Kanban Timeline ERP, Recurring Retainer Invoicing',
      fa: 'نرم‌افزار مدیریت پروژه و قرارداد فارسی, زمان‌سنجی پروژه و صدور فاکتور, قرارداد مرحله‌ای و قسطی, نرم‌افزار مدیریت پروژه متصل به حسابداری, مدیریت پروژه کانبان و تایم‌لاین',
    },
    h1: {
      en: 'Turn closed deals into tracked projects, signed contracts, and milestone invoices',
      fa: 'از نهایی شدن فروش تا تحویل پروژه، قرارداد ۶‌مرحله‌ای و صدور فاکتور قسطی',
    },
    summary: {
      en: 'Kanban, List, and Timeline project delivery wired directly into billable timers, 6-state contracts, and double-entry invoicing.',
      fa: 'مدیریت پروژه، ثبت ساعت کارکرد و چرخه کامل قراردادها متصل به صدور فاکتور و حسابداری دوبل.',
    },
    breadcrumb: { en: 'Projects & Contracts', fa: 'پروژه و قرارداد' },
    parent: 'product-modules',
    priority: 0.9,
  },
  'module-sales-invoicing': {
    title: {
      en: 'Hybrid Sales Orders, Quotes & Automatic Invoicing | Brandyar',
      fa: 'نرم‌افزار سفارش فروش، پیش‌فاکتور و صدور فاکتور خودکار | برندیار',
    },
    description: {
      en: 'Confirm one product and service order to automatically deduct inventory, open projects, issue invoices, record balanced double-entry journals, and compute sales commissions.',
      fa: 'یک ثبت سفارش = پنج خروجی خودکار: کسر موجودی انبار، ساخت پروژه، صدور فاکتور رسمی، ثبت سند حسابداری دوبل تراز و محاسبه پورسانت فروشنده در یک کلیک.',
    },
    keywords: {
      en: 'Sales Order and Invoicing Software, Hybrid Product and Service Invoicing, Quote to Cash Automation, Inventory Synced Invoicing, Credit Notes and Returns ERP',
      fa: 'نرم‌افزار صدور فاکتور و پیش‌فاکتور, ثبت سفارش متصل به انبار و حسابداری, نرم‌افزار فروش ترکیبی کالا و خدمات, فاکتور برگشت از فروش و مرجوعی, یک ثبت پنج خروجی خودکار',
    },
    h1: {
      en: 'Confirm one sales order and trigger five automatic updates',
      fa: 'یک ثبت سفارش در برندیار؛ پنج خروجی خودکار در کل کسب‌وکار',
    },
    summary: {
      en: 'From quotes and hybrid product + service orders to official invoices, returns, stock deduction, accounting, and sales commissions in one step.',
      fa: 'از پیش‌فاکتور و سفارش ترکیبی کالا و خدمات تا فاکتور رسمی، کسر انبار، سند مالی و پورسانت بدون دوباره‌کاری.',
    },
    breadcrumb: { en: 'Sales & Invoicing', fa: 'فروش و فاکتور' },
    parent: 'product-modules',
    priority: 0.9,
  },
  'solution-international': {
    title: {
      en: 'Multi-Currency ERP for International & Export Businesses (FX, PEPPOL, ZATCA) | Brandyar',
      fa: 'راهکار جامع مدیریت کسب‌وکار برندیار',
    },
    description: {
      en: 'Built for cross-border agencies, exporters, and multi-region trading teams. Native multi-currency FX gain/loss accounting, EU PEPPOL BIS 3.0 XML, UAE TRN, Saudi ZATCA QR, Stripe & PayPal.',
      fa: 'راهکار یکپارچه مدیریت فروش، انبار و حسابداری برندیار.',
    },
    keywords: {
      en: 'Multi-Currency ERP for Small Business, Export Business Accounting Software, FX Gain Loss Double Entry, EU PEPPOL BIS 3.0 Software, Saudi ZATCA QR Invoicing, UAE TRN VAT ERP',
      fa: 'برندیار, مدیریت کسب‌وکار',
    },
    h1: {
      en: 'One Business OS built for multi-currency trade, FX accounting, and global e-invoicing',
      fa: 'مدیریت یکپارچه فروش، انبار و حسابداری برندیار',
    },
    summary: {
      en: 'Cross-border CRM, inventory, multi-currency FX accounting, EU PEPPOL XML, UAE TRN, and KSA ZATCA QR in one local-first or cloud platform.',
      fa: 'مدیریت یکپارچه کسب‌وکار برندیار.',
    },
    breadcrumb: { en: 'International & Export', fa: 'کسب‌وکارهای بازرگانی' },
    parent: 'solutions-business-type',
    priority: 0.9,
  },

  // =========================================================================
  // INTERACTIVE FREE ONLINE TOOLS & CALCULATORS
  // =========================================================================
  tools: {
    title: {
      en: 'Free Online Business Calculators (Commission, VAT Invoice & SaaS Savings) | Brandyar',
      fa: 'ابزارهای آنلاین رایگان کسب‌وکار (پورسانت، ارزش‌افزوده و صرفه‌جویی) | برندیار',
    },
    description: {
      en: 'Free browser-based business calculators with zero signup: model tiered sales commissions, compute multi-currency VAT and profit margin, and calculate SaaS stack consolidation savings.',
      fa: 'محاسبه‌گرهای آنلاین و رایگان بدون نیاز به ثبت‌نام: محاسبه پورسانت پلکانی تیم فروش، مالیات ارزش‌افزوده و حاشیه سود فاکتور و برآورد صرفه‌جویی جایگزینی نرم‌افزارهای پراکنده.',
    },
    keywords: {
      en: 'Free Business Calculators, Tiered Sales Commission Calculator, VAT and Profit Margin Calculator, SaaS Savings Calculator, Free Accounting Utilities',
      fa: 'ابزارهای آنلاین رایگان کسب‌وکار, محاسبه‌گر پورسانت فروش, محاسبه آنلاین مالیات ارزش افزوده, محاسبه‌گر حاشیه سود فاکتور, محاسبه صرفه‌جویی نرم‌افزار',
    },
    h1: {
      en: 'Free online calculators for commissions, VAT invoices, and SaaS savings.',
      fa: 'ابزارهای آنلاین رایگان برای مدیریت فروش، فاکتور و هزینه نرم‌افزار.',
    },
    summary: {
      en: 'Instant zero-signup business utilities running directly in your browser for sales payroll, VAT invoicing, and software cost planning.',
      fa: 'ابزارهای محاسباتی رایگان و فوری برای مدیران فروش، حسابداران و صاحبان کسب‌وکار بدون نیاز به ثبت‌نام.',
    },
    breadcrumb: { en: 'Free Tools', fa: 'ابزارهای رایگان' },
    priority: 0.88,
  },
  'tool-commission': {
    title: {
      en: 'Free Tiered Sales Commission Calculator (Flat, Marginal & Non-Marginal) | Brandyar',
      fa: 'محاسبه‌گر آنلاین پورسانت پلکانی فروش و حقوق کارشناسان | برندیار',
    },
    description: {
      en: 'Calculate sales rep payouts across Flat, Marginal (progressive), and Non-Marginal (cliff) commission tiers with base salary, advances, and an itemized payslip preview.',
      fa: 'محاسبه دقیق پورسانت کارشناسان فروش با سه روش نرخ ثابت، پلکانی تصاعدی و کل فروش همراه با حقوق پایه، کسر مساعده و پیش‌نمایش فیش حقوقی.',
    },
    keywords: {
      en: 'Tiered Sales Commission Calculator, Marginal vs Non-Marginal Commission, Sales Rep Payout Calculator, Commission Payroll Tool',
      fa: 'محاسبه‌گر پورسانت فروش, محاسبه پورسانت پلکانی تصاعدی, فرمول پورسانت فروشندگان, ماشین حساب حقوق و پورسانت',
    },
    h1: {
      en: 'Free Tiered Sales Commission Calculator (Flat, Marginal & Non-Marginal).',
      fa: 'محاسبه‌گر آنلاین پورسانت پلکانی فروش و حقوق کارشناسان.',
    },
    summary: {
      en: 'Model tiered sales commission structures side by side with base salary and advances straight in your browser.',
      fa: 'شبیه‌سازی سه مدل پورسانت فروش با پله‌های قابل ویرایش و نمایش دقیق خالص پرداختی.',
    },
    breadcrumb: { en: 'Sales Commission Calculator', fa: 'محاسبه‌گر پورسانت فروش' },
    parent: 'tools',
    priority: 0.85,
  },
  'tool-invoice-vat': {
    title: {
      en: 'Free VAT, Profit Margin & Multi-Currency Invoice Calculator | Brandyar',
      fa: 'محاسبه‌گر آنلاین مالیات ارزش‌افزوده، فاکتور رسمی و حاشیه سود | برندیار',
    },
    description: {
      en: 'Calculate forward or reverse VAT (EU, UK, KSA 15%, UAE 5%), line-item discounts, markup, and gross profit margin across USD, EUR, GBP, AED, and SAR.',
      fa: 'محاسبه مستقیم و معکوس مالیات بر ارزش‌افزوده ۱۰ درصد، تخفیف ردیفی، بهای تمام‌شده و حاشیه سود واقعی فاکتورهای چندقلمی.',
    },
    keywords: {
      en: 'Free VAT Calculator, Reverse VAT Calculator, Profit Margin and Markup Calculator, Multi-Currency Invoice Calculator',
      fa: 'محاسبه آنلاین مالیات بر ارزش افزوده, محاسبه معکوس ارزش افزوده, ماشین حساب فاکتور رسمی, محاسبه‌گر حاشیه سود',
    },
    h1: {
      en: 'Free VAT, Profit Margin & Multi-Currency Invoice Calculator.',
      fa: 'محاسبه‌گر آنلاین مالیات ارزش‌افزوده، فاکتور رسمی و حاشیه سود.',
    },
    summary: {
      en: 'Compute forward or reverse VAT, discounts, and true gross profit margin on multi-line invoices instantly.',
      fa: 'محاسبه فوری ارزش‌افزوده، تخفیف و سود ناخالص فاکتورهای چندقلمی بدون خطای گرد کردن.',
    },
    breadcrumb: { en: 'Invoice & VAT Calculator', fa: 'محاسبه‌گر فاکتور و ارزش‌افزوده' },
    parent: 'tools',
    priority: 0.85,
  },
  'tool-stack-savings': {
    title: {
      en: 'SaaS Stack Consolidation & Annual Savings Calculator | Brandyar',
      fa: 'محاسبه‌گر صرفه‌جویی جایگزینی نرم‌افزارهای پراکنده با برندیار | برندیار',
    },
    description: {
      en: 'Compare your annual spend across separate CRM, accounting, inventory, storefront, and project subscriptions against Brandyar Start Desktop and Pro Cloud.',
      fa: 'برآورد هزینه سالانه اشتراک‌های جداگانه CRM، حسابداری، انبارداری و فروشگاه‌ساز در برابر یکپارچه‌سازی در برندیار و صرفه‌جویی زمان تیم.',
    },
    keywords: {
      en: 'SaaS Savings Calculator, Software Consolidation ROI Calculator, CRM and Accounting Cost Comparison',
      fa: 'محاسبه هزینه نرم‌افزارهای شرکتی, صرفه‌جویی جایگزینی نرم‌افزارهای پراکنده, مقایسه هزینه CRM و حسابداری',
    },
    h1: {
      en: 'SaaS Stack Consolidation & Annual Savings Calculator.',
      fa: 'محاسبه‌گر صرفه‌جویی جایگزینی نرم‌افزارهای پراکنده با برندیار.',
    },
    summary: {
      en: 'Estimate annual subscription savings and manual reconciliation hours saved when unifying your business stack.',
      fa: 'مقایسه زنده هزینه سالانه ابزارهای جداگانه و ساعات دوباره‌کاری در برابر برندیار.',
    },
    breadcrumb: { en: 'SaaS Savings Calculator', fa: 'محاسبه‌گر صرفه‌جویی هزینه' },
    parent: 'tools',
    priority: 0.85,
  },
};

for (const [routeKey, locales] of Object.entries(EU_ROUTE_SEO)) {
  const entry = ROUTE_SEO[routeKey as RouteId];
  if (!entry || !locales) continue;
  for (const loc of ['de', 'it', 'es'] as EuLocale[]) {
    const fields = locales[loc];
    if (!fields) continue;
    entry.title[loc] = fields.title;
    entry.description[loc] = fields.description;
    entry.keywords[loc] = fields.keywords;
    entry.h1[loc] = fields.h1;
    entry.summary[loc] = fields.summary;
    entry.breadcrumb[loc] = fields.breadcrumb;
  }
}

export function getRouteSeo(routeId: RouteId, locale: SupportedLocale) {
  const entry = ROUTE_SEO[routeId];
  return {
    title: pickLocale(entry.title, locale),
    description: pickLocale(entry.description, locale),
    keywords: pickLocale(entry.keywords, locale),
    h1: pickLocale(entry.h1, locale),
    summary: pickLocale(entry.summary, locale),
    breadcrumb: pickLocale(entry.breadcrumb, locale),
    parent: entry.parent,
    priority: entry.priority,
  };
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildStructuredData(
  origin: string,
  locale: SupportedLocale,
  routeId: RouteId,
  releaseVersion?: string,
): Record<string, unknown>[] {
  const seo = ROUTE_SEO[routeId];
  const canonicalUrl = `${origin}${buildLocalePath(locale, routeId)}`;
  const homeUrl = `${origin}${buildLocalePath(locale, 'home')}`;
  const logoUrl = `${origin}/assets/aistudio/brandyar-icon_0e82e893.png`;
  const siteName = locale === 'fa' ? 'برندیار' : 'Brandyar';

  const orgSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteName,
    alternateName: locale === 'fa' ? 'Brandyar' : 'Brandyar Business Platform',
    url: origin,
    logo: {
      '@type': 'ImageObject',
      url: logoUrl,
    },
    sameAs: ['https://my.brandyar.com', 'https://dl.brandyar.com'],
  };

  const websiteSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: homeUrl,
    inLanguage: LOCALE_REGISTRY[locale].htmlLang,
    publisher: {
      '@type': 'Organization',
      name: siteName,
      url: origin,
    },
  };

  const softwareSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: siteName,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: pickLocale(
      {
        fa: 'CRM، حسابداری دوبل، انبارداری چندانباره، منابع انسانی، پورسانت فروش و فروشگاه‌ساز',
        en: 'CRM, Double-Entry Accounting, Multi-Warehouse Inventory, Commission Payroll, Storefront',
        de: 'CRM, Doppelte Buchführung, Mehrlager-Bestandsführung, Provisionsabrechnung, Onlineshop',
        it: 'CRM, Contabilità in Partita Doppia, Magazzino Multi-Sede, Provvigioni, Storefront',
        es: 'CRM, Contabilidad de Partida Doble, Inventario Multialmacén, Comisiones, Tienda Online',
      },
      locale,
    ),
    operatingSystem: 'Windows, macOS, Linux, Web',
    softwareVersion: releaseVersion || '1.0.9',
    url: canonicalUrl,
    image: logoUrl,
    description: pickLocale(seo.description, locale),
    keywords: pickLocale(seo.keywords, locale),
    inLanguage: LOCALE_REGISTRY[locale].htmlLang,
    featureList: pickLocale(
      {
        fa: [
          'کارتابل مرکزی وظایف، پیگیری‌ها و تقویم رنگی (شمسی/میلادی) با تب «سپرده‌شده توسط من» و همگام‌سازی زنده چندکاربره',
          'CRM با پرونده کامل مشتری، ارزش مشتری قابل ویرایش (LTV) و محدوده مشاهده داده ۳ سطحی (فرد، دپارتمان، کل سازمان)',
          'فروش هم‌زمان کالا و خدمات، صدور فاکتور مستقیم بدون انبار و به‌روزرسانی خودکار انبار، پروژه و دفتر کل',
          '۱۲ بخش حسابداری دوبل، خزانه‌داری، مدیریت ۶ مرحله‌ای چک صیادی، درگاه زیبال و شناسه ۲۲ کاراکتری سامانه مؤدیان',
          'انبارداری چندانباره، کاردکس گردش کالا، انتقال بین انبارها و سفارش خرید',
          'منابع انسانی با ۳ مدل پرداخت و محاسبه خودکار پورسانت پلکانی فروش و فیش حقوقی قابل چاپ',
          'فروشگاه‌ساز بومی با ۵ قالب آماده متصل به انبار و پورتال اختصاصی مشتریان',
          '۱۸ ابزار عملیاتی دستیار هوشمند با رعایت کامل دسترسی ۳ سطحی، سرور MCP با ۶ ابزار و ۵ رویداد وب‌هوک',
          'اپلیکیشن دسکتاپ آفلاین رایگان همیشگی (۱ کاربر)، پرو (LAN) شبکه داخلی دفتر (۱۰ تا ۲۵ کاربر، ماهانه یا سالانه)، کلود (۱۰ تا ۵۰۰ کاربر، ۳۰ روز تست رایگان) و استقرار اختصاصی (توافقی)',
        ],
        en: [
          'Central Tasks, Follow-ups & color-coded Smart Calendar (List, Kanban, Calendar) with real-time multi-user sync',
          'Customer 360° CRM with editable Customer Value (LTV) and server-enforced 3-level Row-Level Data Scope (own, department, or all)',
          'Combined product & service orders, direct manual invoicing without catalog setup, and automatic stock, project & ledger updates',
          '12-part double-entry accounting, Bank/Cash/POS Treasury, 6-state Checks, FX Gain/Loss, PEPPOL BIS 3.0 UBL XML, ZATCA TLV QR, Stripe & PayPal',
          'Multi-warehouse inventory Kardex, inter-warehouse transfers, low-stock alerts, and Purchase Orders',
          'HR Commission Payroll with flat, marginal, and non-marginal sales tiers and printable payslips',
          'Zero-plugin 5-theme Storefront Builder synced live to inventory plus Customer Portal',
          '18 audited permission-aware AI Copilot tools, 6-tool JSON-RPC MCP Server, and 5 automation webhook triggers',
          'Start (1 local seat forever), Pro (LAN, 10–25 seats monthly/annual license), Cloud (10–500 seats, 30-day free trial), and custom Self-Hosted Enterprise',
        ],
        de: [
          'Zentrale Aufgaben, Wiedervorlagen & farbcodierter Kalender (Liste, Kanban, Kalender) mit Echtzeit-Synchronisierung',
          'Kundenakte 360° CRM mit bearbeitbarem Kundenwert (LTV) und serverseitigem 3-Stufen-Datenschutz (eigen, Abteilung, Unternehmen)',
          'Kombinierte Produkt- & Dienstleistungsaufträge, Direktrechnung ohne Katalog und automatische Bestands-, Projekt- & Buchungsupdates',
          '12 Finanzmodule mit doppelter Buchführung, Kasse/Bank/POS, Fremdwährungskursgewinnen, EU-PEPPOL UBL XML, Stripe & PayPal',
          'Mehrlager-Bestandsführung mit Lagerkartei (Kardex), Umlagerungen, Mindestbestandswarnungen und Einkaufsbestellungen',
          'HR & Provisionsabrechnung mit festen und gestaffelten Provisionsmodellen direkt auf der Lohnabrechnung',
          'Integrierter Onlineshop mit 5 Themes in Echtzeit mit dem Lager verknüpft sowie Kundenportal',
          '18 berechtigungsgesteuerte KI-Copilot-Werkzeuge, 6-Tool-MCP-Server und 5 Automatisierungs-Webhooks',
          'Start (1 lokaler Platz dauerhaft kostenlos), Pro (LAN, 10–25 Plätze im Büronetzwerk), Cloud (10–500 Plätze, 30 Tage kostenlos testen) und Self-Hosted Enterprise',
        ],
        it: [
          'Attività centrali, follow-up e calendario a colori (Lista, Kanban, Calendario) con sincronizzazione live multiutente',
          'CRM con anagrafica clienti 360°, valore cliente (LTV) modificabile e visibilità a 3 livelli (proprio, reparto, azienda)',
          'Ordini misti di prodotti e servizi, fatturazione diretta senza catalogo e aggiornamento automatico di magazzino, progetti e contabilità',
          '12 strumenti finanziari con partita doppia, tesoreria banca/cassa/POS, cambi valutari, PEPPOL UBL XML, Stripe e PayPal',
          'Magazzino multi-sede con scheda movimenti, trasferimenti tra depositi, avvisi scorta minima e ordini fornitori',
          'HR e calcolo automatico delle provvigioni fisse o a scaglioni direttamente nei cedolini',
          'Storefront integrato con 5 temi collegato al magazzino live e Portale Clienti dedicato',
          '18 strumenti AI Copilot con rispetto dei permessi, server MCP a 6 strumenti e 5 trigger webhook',
          'Start (1 utente locale gratis per sempre), Pro (LAN, 10–25 utenti in rete d’ufficio), Cloud (10–500 utenti, 30 giorni di prova) ed Enterprise dedicato',
        ],
        es: [
          'Tareas centrales, seguimientos y calendario por colores (Lista, Kanban, Calendario) con sincronización en tiempo real',
          'CRM con ficha de cliente 360°, valor del cliente (LTV) editable y privacidad en 3 niveles (propio, departamento, empresa)',
          'Pedidos combinados de productos y servicios, factura directa sin catálogo y actualización automática de stock, proyectos y libros',
          '12 herramientas financieras con partida doble, tesorería banco/caja/TPV, diferencias de cambio, PEPPOL UBL XML, Stripe y PayPal',
          'Inventario multialmacén con kárdex de movimientos, traslados, alertas de stock mínimo y órdenes de compra',
          'RR. HH. y cálculo automático de comisiones fijas o escalonadas integrado en nóminas imprimibles',
          'Tienda online integrada con 5 temas conectada al stock en vivo y Portal de Clientes',
          '18 herramientas de AI Copilot con control de permisos, servidor MCP de 6 herramientas y 5 webhooks de automatización',
          'Start (1 usuario local gratis para siempre), Pro (LAN, 10–25 usuarios en red de oficina), Cloud (10–500 usuarios, prueba de 30 días) y Enterprise propio',
        ],
      },
      locale,
    ),
    offers:
      locale === 'fa'
        ? [
            {
              '@type': 'Offer',
              name: 'شروع (۱ کاربر محلی، رایگان همیشگی، بدون شبکه دفتر)',
              price: '0',
              priceCurrency: 'IRR',
            },
            {
              '@type': 'Offer',
              name: 'پرو (LAN) (۱۰ کاربر پایه تا ۲۵ کاربر، ماهانه یا سالانه)',
              price: '14900000',
              priceCurrency: 'IRR',
            },
            {
              '@type': 'Offer',
              name: 'کلود (Cloud · ۱۰ کاربر پایه تا ۵۰۰ کاربر، ۳۰ روز تست رایگان)',
              price: '24900000',
              priceCurrency: 'IRR',
            },
          ]
        : locale === 'de'
          ? [
              {
                '@type': 'Offer',
                name: 'Start (1 lokaler Benutzer, dauerhaft kostenlos, ohne LAN)',
                price: '0',
                priceCurrency: 'EUR',
              },
              {
                '@type': 'Offer',
                name: 'Pro (LAN · 10 Benutzer inklusive, bis 25, monatlich oder jährlich)',
                price: '27',
                priceCurrency: 'EUR',
              },
              {
                '@type': 'Offer',
                name: 'Cloud (10 Benutzer inklusive, bis 500, 30 Tage kostenlos testen)',
                price: '45',
                priceCurrency: 'EUR',
              },
            ]
          : locale === 'it'
            ? [
                {
                  '@type': 'Offer',
                  name: 'Start (1 utente locale gratis per sempre, senza LAN)',
                  price: '0',
                  priceCurrency: 'EUR',
                },
                {
                  '@type': 'Offer',
                  name: 'Pro (LAN · 10 utenti inclusi, fino a 25, mensile o annuale)',
                  price: '27',
                  priceCurrency: 'EUR',
                },
                {
                  '@type': 'Offer',
                  name: 'Cloud (10 utenti inclusi, fino a 500, prova gratuita di 30 giorni)',
                  price: '45',
                  priceCurrency: 'EUR',
                },
              ]
            : locale === 'es'
              ? [
                  {
                    '@type': 'Offer',
                    name: 'Start (1 usuario local gratis para siempre, sin LAN)',
                    price: '0',
                    priceCurrency: 'EUR',
                  },
                  {
                    '@type': 'Offer',
                    name: 'Pro (LAN · 10 usuarios incluidos, hasta 25, mensual o anual)',
                    price: '27',
                    priceCurrency: 'EUR',
                  },
                  {
                    '@type': 'Offer',
                    name: 'Cloud (10 usuarios incluidos, hasta 500, prueba gratis de 30 días)',
                    price: '45',
                    priceCurrency: 'EUR',
                  },
                ]
              : [
                  {
                    '@type': 'Offer',
                    name: 'Start (1 local seat free forever, no LAN)',
                    price: '0',
                    priceCurrency: 'USD',
                  },
                  {
                    '@type': 'Offer',
                    name: 'Pro (LAN · 10 included seats, up to 25, monthly or annual)',
                    price: '29',
                    priceCurrency: 'USD',
                  },
                  {
                    '@type': 'Offer',
                    name: 'Cloud (10 included seats, up to 500, 30-day free trial)',
                    price: '49',
                    priceCurrency: 'USD',
                  },
                ],
  };

  const breadcrumbItems: Array<Record<string, unknown>> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: pickLocale(ROUTE_SEO.home.breadcrumb, locale),
      item: homeUrl,
    },
  ];

  if (seo.parent) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: pickLocale(ROUTE_SEO[seo.parent].breadcrumb, locale),
      item: `${origin}${buildLocalePath(locale, seo.parent)}`,
    });
  }

  if (routeId !== 'home') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: breadcrumbItems.length + 1,
      name: pickLocale(seo.breadcrumb, locale),
      item: canonicalUrl,
    });
  }

  const breadcrumbSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  const schemas: Record<string, unknown>[] = [
    orgSchema,
    websiteSchema,
    softwareSchema,
    breadcrumbSchema,
  ];

  if (routeId === 'home' || routeId === 'pricing' || routeId === 'about') {
    const selectedFaqs = routeId === 'home' ? FAQ_ITEMS.slice(0, 6) : FAQ_ITEMS;
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: selectedFaqs.map((item) => ({
        '@type': 'Question',
        name: pickLocale(item.question, locale),
        acceptedAnswer: {
          '@type': 'Answer',
          text: pickLocale(item.answer, locale),
        },
      })),
    });
  } else if (isSeoLandingRoute(routeId)) {
    const pageContent = getSeoPageContent(routeId, locale);
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: pageContent.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  } else if (isToolRoute(routeId)) {
    const toolCopy = getToolPageCopy(routeId, locale);
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: toolCopy.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  if (routeId === 'product-modules') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: pickLocale(
        {
          fa: 'امکانات یکپارچه برندیار',
          en: 'All 14 Brandyar Workspace Features',
          de: 'Alle 14 integrierten Brandyar-Module',
          it: 'Tutti i 14 moduli integrati di Brandyar',
          es: 'Los 14 módulos integrados de Brandyar',
        },
        locale,
      ),
      numberOfItems: MODULES_INVENTORY.length,
      itemListElement: MODULES_INVENTORY.map((mod, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: pickLocale(mod.name, locale),
        description: pickLocale(mod.description, locale),
      })),
    });
  }

  if (routeId === 'product-overview') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: pickLocale(
        {
          fa: 'چرخه ۵ مرحله‌ای از ثبت سرنخ تا سند حسابداری و پورسانت فروش در برندیار',
          en: 'Five-Stage Connected Business Flow from Lead Capture to Double-Entry Ledger & Payroll',
          de: '5-stufiger Geschäftsprozess vom Lead bis zur doppelten Buchführung und Provisionsabrechnung',
          it: 'Flusso aziendale in 5 fasi dal lead alla contabilità in partita doppia e provvigioni',
          es: 'Flujo empresarial en 5 etapas desde el lead hasta la contabilidad y comisiones',
        },
        locale,
      ),
      step: CONNECTED_FLOW_STEPS.map((step, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: pickLocale(step.title, locale),
        text: pickLocale(step.summary, locale),
      })),
    });
  }

  return schemas;
}

export function renderSeoHeadTags(
  origin: string,
  locale: SupportedLocale,
  routeId: RouteId,
  releaseVersion?: string,
): string {
  const seo = ROUTE_SEO[routeId];
  const localeCfg = LOCALE_REGISTRY[locale];
  const title = escapeHtml(pickLocale(seo.title, locale));
  const description = escapeHtml(pickLocale(seo.description, locale));
  const keywords = escapeHtml(pickLocale(seo.keywords, locale));
  const canonicalUrl = `${origin}${buildLocalePath(locale, routeId)}`;
  const ogImage = `${origin}/assets/aistudio/Screenshot_2026-12-17_at_10.46.57_AM_57a58e48.png`;

  const routeLocales = getRouteLocales(routeId);
  const hreflangLinks = routeLocales.map(
    (code) =>
      `    <link rel="alternate" hreflang="${code}" href="${escapeHtml(`${origin}${buildLocalePath(code, routeId)}`)}" />`,
  );
  if (routeLocales.includes(DEFAULT_LOCALE)) {
    hreflangLinks.push(
      `    <link rel="alternate" hreflang="x-default" href="${escapeHtml(`${origin}${buildLocalePath(DEFAULT_LOCALE, routeId)}`)}" />`,
    );
  }

  const ogAlternates = routeLocales
    .filter((code) => code !== locale)
    .map(
      (code) => `    <meta property="og:locale:alternate" content="${LOCALE_REGISTRY[code].ogLocale}" />`,
    )
    .join('\n');

  const schemas = buildStructuredData(origin, locale, routeId, releaseVersion);
  const ldJsonScripts = schemas
    .map(
      (schema) =>
        `    <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
    )
    .join('\n');

  return [
    `<title>${title}</title>`,
    `    <meta name="description" content="${description}" />`,
    `    <meta name="keywords" content="${keywords}" />`,
    `    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />`,
    `    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    ...hreflangLinks,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:site_name" content="${locale === 'fa' ? 'برندیار' : 'Brandyar'}" />`,
    `    <meta property="og:locale" content="${localeCfg.ogLocale}" />`,
    ogAlternates,
    `    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `    <meta property="og:title" content="${title}" />`,
    `    <meta property="og:description" content="${description}" />`,
    `    <meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `    <meta property="og:image:alt" content="${title}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${title}" />`,
    `    <meta name="twitter:description" content="${description}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
    ldJsonScripts,
  ]
    .filter(Boolean)
    .join('\n');
}

function renderRouteSpecificCrawlerSections(locale: SupportedLocale, routeId: RouteId): string {
  const sections: string[] = [];
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);

  if (isSeoLandingRoute(routeId)) {
    const content = getSeoPageContent(routeId, locale);

    if (content.freeComparisonRows && content.freeComparisonRows.length > 0) {
      sections.push(
        `<section><h2>${escapeHtml(content.freeComparisonHeading || '')}</h2><table><tbody>${content.freeComparisonRows
          .map(
            (r) =>
              `<tr><th>${escapeHtml(r.criterion)}</th><td>${escapeHtml(r.brandyarFree)}</td><td>${escapeHtml(r.typicalCompetitor)}</td></tr>`,
          )
          .join('')}</tbody></table></section>`,
      );
    }

    sections.push(
      `<section><h2>${escapeHtml(content.problemsHeading)}</h2><ul>${content.problems
        .map(
          (p) =>
            `<li><strong>${escapeHtml(p.title)}:</strong> ${escapeHtml(p.after)}</li>`,
        )
        .join('')}</ul></section>`,
    );

    sections.push(
      `<section><h2>${escapeHtml(content.featuresHeading)}</h2><ul>${content.features
        .map(
          (f) =>
            `<li><strong>${escapeHtml(f.title)}:</strong> ${escapeHtml(f.description)}</li>`,
        )
        .join('')}</ul></section>`,
    );

    sections.push(
      `<section><h2>${escapeHtml(t({ fa: 'پرسش‌های متداول', en: 'Frequently Asked Questions', de: 'Häufig gestellte Fragen', it: 'Domande frequenti', es: 'Preguntas frecuentes' }))}</h2><dl>${content.faqs
        .map(
          (f) =>
            `<dt>${escapeHtml(f.question)}</dt><dd>${escapeHtml(f.answer)}</dd>`,
        )
        .join('')}</dl></section>`,
    );

    return sections.join('\n');
  }

  if (routeId === 'home') {
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: 'جایگزین ۶ ابزار پراکنده', en: 'Replaces Six Disconnected Tools', de: 'Ersetzt sechs getrennte Tools', it: 'Sostituisce sei strumenti separati', es: 'Reemplaza seis herramientas separadas' }))}</h2><ul>${REPLACED_TOOLS.map(
        (r) =>
          `<li><strong>${escapeHtml(pickLocale(r.category, locale))}:</strong> ${escapeHtml(pickLocale(r.unifiedAfter, locale))}</li>`,
      ).join('')}</ul></section>`,
    );
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: 'یک ثبت. پنج به‌روزرسانی خودکار.', en: 'Confirm Once. Five Automatic Updates.', de: 'Einmal bestätigen. Fünf automatische Updates.', it: 'Conferma una volta. Cinque aggiornamenti automatici.', es: 'Confirma una vez. Cinco actualizaciones automáticas.' }))}</h2><ol>${CONNECTED_FLOW_STEPS.map(
        (s) =>
          `<li><strong>${escapeHtml(pickLocale(s.title, locale))}:</strong> ${escapeHtml(pickLocale(s.summary, locale))}</li>`,
      ).join('')}</ol></section>`,
    );
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: `${MODULES_INVENTORY.length} بخش امکانات یکپارچه در یک فضای کاری`, en: `${MODULES_INVENTORY.length} Toggleable Features in One Workspace`, de: `${MODULES_INVENTORY.length} zuschaltbare Module in einem Arbeitsbereich`, it: `${MODULES_INVENTORY.length} moduli attivabili in un unico workspace`, es: `${MODULES_INVENTORY.length} módulos activables en un solo espacio` }))}</h2><ul>${MODULES_INVENTORY.map(
        (m) =>
          `<li><strong>${escapeHtml(pickLocale(m.name, locale))}:</strong> ${escapeHtml(pickLocale(m.tagline, locale))}</li>`,
      ).join('')}</ul></section>`,
    );
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: '۴ نسخه استقرار با مالکیت کامل اطلاعات', en: 'Four Editions with Full Data Ownership', de: 'Vier Editionen mit voller Datenhoheit', it: 'Quattro edizioni con piena proprietà dei dati', es: 'Cuatro ediciones con control total de tus datos' }))}</h2><ul>${DEPLOYMENT_MODES.map(
        (d) =>
          `<li><strong>${escapeHtml(pickLocale(d.title, locale))}</strong> (${escapeHtml(pickLocale(d.eyebrow, locale))}): ${escapeHtml(pickLocale(d.description, locale))}</li>`,
      ).join('')}</ul></section>`,
    );
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: 'سوالات متداول', en: 'Frequently Asked Questions', de: 'Häufig gestellte Fragen', it: 'Domande frequenti', es: 'Preguntas frecuentes' }))}</h2><dl>${FAQ_ITEMS.slice(
        0,
        6,
      )
        .map(
          (f) =>
            `<dt>${escapeHtml(pickLocale(f.question, locale))}</dt><dd>${escapeHtml(pickLocale(f.answer, locale))}</dd>`,
        )
        .join('')}</dl></section>`,
    );
  } else if (routeId === 'product-overview') {
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: 'چرخه ۵ مرحله‌ای متصل', en: 'Five Connected Operational Stages', de: 'Fünf vernetzte Prozessphasen', it: 'Cinque fasi operative connesse', es: 'Cinco etapas operativas conectadas' }))}</h2><ol>${CONNECTED_FLOW_STEPS.map(
        (s) =>
          `<li><h3>${escapeHtml(pickLocale(s.title, locale))}</h3><p>${escapeHtml(pickLocale(s.summary, locale))}</p></li>`,
      ).join('')}</ol></section>`,
    );
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: '۵ قالب آماده شروع کار', en: '5 Built-In Starter Templates', de: '5 fertige Startvorlagen', it: '5 modelli pronti per iniziare', es: '5 plantillas listas para empezar' }))}</h2><ul>${ONBOARDING_TEMPLATES.map(
        (tp) =>
          `<li><strong>${escapeHtml(pickLocale(tp.name, locale))}:</strong> ${escapeHtml(pickLocale(tp.includedModules, locale))}</li>`,
      ).join('')}</ul></section>`,
    );
  } else if (routeId === 'product-modules') {
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: `فهرست کامل ${MODULES_INVENTORY.length} بخش امکانات برندیار`, en: `Complete Directory of ${MODULES_INVENTORY.length} Production Features`, de: `Übersicht aller ${MODULES_INVENTORY.length} Brandyar-Module`, it: `Elenco completo dei ${MODULES_INVENTORY.length} moduli Brandyar`, es: `Directorio completo de los ${MODULES_INVENTORY.length} módulos de Brandyar` }))}</h2>${MODULES_INVENTORY.map(
        (m) =>
          `<article><h3>${escapeHtml(pickLocale(m.name, locale))}</h3><p>${escapeHtml(pickLocale(m.description, locale))}</p><ul>${pickLocale(m.capabilities, locale)
            .map((c) => `<li>${escapeHtml(c)}</li>`)
            .join('')}</ul></article>`,
      ).join('')}</section>`,
    );
  } else if (routeId === 'product-automation') {
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: '۵ رویداد واقعی اتوماسیون', en: '5 Workspace Event Triggers', de: '5 Automatisierungs-Auslöser', it: '5 trigger di automazione', es: '5 disparadores de automatización' }))}</h2><ul>${AUTOMATION_TRIGGERS.map(
        (tr) =>
          `<li><code>${escapeHtml(tr.event)}</code>: <strong>${escapeHtml(pickLocale(tr.title, locale))}</strong>, ${escapeHtml(pickLocale(tr.description, locale))}</li>`,
      ).join('')}</ul></section>`,
    );
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: '۳ اقدام خودکار', en: '3 Automation Actions', de: '3 automatische Aktionen', it: '3 azioni automatiche', es: '3 acciones automáticas' }))}</h2><ul>${AUTOMATION_ACTIONS.map(
        (a) =>
          `<li><code>${escapeHtml(a.action)}</code>: <strong>${escapeHtml(pickLocale(a.title, locale))}</strong>, ${escapeHtml(pickLocale(a.description, locale))}</li>`,
      ).join('')}</ul></section>`,
    );
  } else if (routeId === 'product-ai') {
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: '۱۸ ابزار عملیاتی دستیار هوشمند (با رعایت سطح دسترسی)', en: '18 Audited Permission-Aware AI Copilot Tools', de: '18 berechtigungsgesteuerte KI-Copilot-Werkzeuge', it: '18 strumenti AI Copilot con controllo permessi', es: '18 herramientas AI Copilot con control de permisos' }))}</h2><ul>${AI_COPILOT_TOOLS.map(
        (tool) =>
          `<li><code>${escapeHtml(tool.name)}</code>: ${escapeHtml(pickLocale(tool.description, locale))}</li>`,
      ).join('')}</ul></section>`,
    );
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: '۶ ابزار سرور JSON-RPC MCP', en: '6 Live JSON-RPC MCP Server Tools', de: '6 JSON-RPC-MCP-Server-Werkzeuge', it: '6 strumenti server JSON-RPC MCP', es: '6 herramientas del servidor JSON-RPC MCP' }))}</h2><ul>${MCP_TOOLS.map(
        (tool) => `<li><code>${escapeHtml(tool.name)}</code>: ${escapeHtml(pickLocale(tool.purpose, locale))}</li>`,
      ).join('')}</ul></section>`,
    );
  } else if (routeId === 'solutions-business-type') {
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: 'راهکارها بر اساس نوع کسب‌وکار', en: 'Industry Playbooks', de: 'Lösungen nach Geschäftsmodell', it: 'Soluzioni per tipo di azienda', es: 'Soluciones por tipo de negocio' }))}</h2>${AUDIENCE_TABS.map(
        (a) =>
          `<article><h3>${escapeHtml(pickLocale(a.label, locale))}: ${escapeHtml(pickLocale(a.headline, locale))}</h3><p>${escapeHtml(pickLocale(a.description, locale))}</p></article>`,
      ).join('')}</section>`,
    );
  } else if (routeId === 'docs-ecosystem') {
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: '۵ قالب آماده فروشگاه آنلاین', en: '5 Built-In Storefront Themes', de: '5 integrierte Shop-Themes', it: '5 temi integrati per lo storefront', es: '5 temas integrados para tienda online' }))}</h2><ul>${STOREFRONT_THEMES.map(
        (th) =>
          `<li><strong>${escapeHtml(pickLocale(th.name, locale))}:</strong> ${escapeHtml(pickLocale(th.style, locale))} (${escapeHtml(pickLocale(th.bestFor, locale))})</li>`,
      ).join('')}</ul></section>`,
    );
  } else if (routeId === 'pricing' || routeId === 'about') {
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: `${FAQ_ITEMS.length} پرسش و پاسخ واقعی درباره برندیار`, en: `${FAQ_ITEMS.length} Frequently Asked Questions`, de: `${FAQ_ITEMS.length} häufig gestellte Fragen zu Brandyar`, it: `${FAQ_ITEMS.length} domande frequenti su Brandyar`, es: `${FAQ_ITEMS.length} preguntas frecuentes sobre Brandyar` }))}</h2><dl>${FAQ_ITEMS.map(
        (f) =>
          `<dt>${escapeHtml(pickLocale(f.question, locale))}</dt><dd>${escapeHtml(pickLocale(f.answer, locale))}</dd>`,
      ).join('')}</dl></section>`,
    );
  } else if (routeId === 'docs-api') {
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: 'ابزارهای سرور MCP و وب‌هوک‌ها', en: 'MCP Tools & Automation Webhooks', de: 'MCP-Werkzeuge & Automatisierungs-Webhooks', it: 'Strumenti MCP e webhook di automazione', es: 'Herramientas MCP y webhooks de automatización' }))}</h2><ul>${MCP_TOOLS.map(
        (tool) => `<li><code>${escapeHtml(tool.name)}</code>: ${escapeHtml(pickLocale(tool.purpose, locale))}</li>`,
      ).join('')}</ul></section>`,
    );
  } else if (routeId === 'changelog') {
    sections.push(
      `<section><h2>${escapeHtml(t({ fa: 'انتشارهای رسمی و تغییرات برندیار', en: 'Official Brandyar Releases & Updates', de: 'Offizielle Brandyar-Releases & Updates', it: 'Rilasci e aggiornamenti ufficiali di Brandyar', es: 'Lanzamientos y actualizaciones oficiales de Brandyar' }))}</h2><ul><li><strong>v1.0.9:</strong> ${escapeHtml(t({ fa: 'کارتابل مرکزی وظایف و تقویم هوشمند، محدوده مشاهده داده در ۳ سطح (خودش، دپارتمان، کل سازمان)، همگام‌سازی زنده چندکاربره، صدور فاکتور دستی و ارزش مشتری قابل ویرایش', en: 'Central Tasks & Smart Calendar, 3-level Row-Level Data Scope (own/department/all), real-time multi-user sync (Cloud & Office LAN), direct manual invoicing, and editable customer value (LTV)', de: 'Zentrale Aufgaben & Kalender, 3-Stufen-Datenschutz (eigen/Abteilung/alle), Echtzeit-Synchronisierung in Cloud & Büronetzwerk (LAN), Direktrechnung und bearbeitbarer Kundenwert (LTV)', it: 'Attività centrali e calendario, visibilità a 3 livelli (proprio/reparto/tutti), sincronizzazione live in Cloud e LAN, fatturazione diretta e valore cliente modificabile (LTV)', es: 'Tareas centrales y calendario, privacidad en 3 niveles (propio/departamento/todos), sincronización en tiempo real en Cloud y LAN, factura directa y valor del cliente editable (LTV)' }))}</li><li><strong>v1.0.7:</strong> ${escapeHtml(t({ fa: 'ثبات بیشتر شبکه داخلی دفتر، انتقال دوطرفه ابری و بخش‌های امکانات یکپارچه', en: 'Office LAN stability, bidirectional Cloud transfer, and modular toggleable features', de: 'Stabileres Büronetzwerk (LAN), bidirektionaler Cloud-Transfer und zuschaltbare Module', it: 'Maggiore stabilità LAN in ufficio, trasferimento Cloud bidirezionale e moduli attivabili', es: 'Mayor estabilidad en red LAN, transferencia bidireccional con Cloud y módulos activables' }))}</li><li><strong>v1.0.6:</strong> ${escapeHtml(t({ fa: '۱۸ ابزار دستیار هوشمند با رعایت دسترسی، ۶ ابزار سرور MCP و ۵ قالب فروشگاه‌ساز', en: '18 permission-aware AI Copilot tools, 6 MCP server tools, and 5-theme Storefront Builder', de: '18 berechtigungsgesteuerte KI-Copilot-Werkzeuge, 6 MCP-Tools und Onlineshop mit 5 Themes', it: '18 strumenti AI Copilot con controllo permessi, 6 strumenti MCP e storefront a 5 temi', es: '18 herramientas AI Copilot con permisos, 6 herramientas MCP y tienda online con 5 temas' }))}</li><li><strong>v1.0.5:</strong> ${escapeHtml(t({ fa: 'تکمیل ۱۲ بخش حسابداری دوبل، چک صیادی، سامانه مؤدیان و پورسانت پلکانی', en: 'Complete 12-part double-entry accounting, PEPPOL UBL XML, ZATCA QR, and tiered commission payroll', de: 'Vollständige 12-teilige doppelte Buchführung, PEPPOL UBL XML, ZATCA QR und gestaffelte Provisionsabrechnung', it: 'Contabilità in partita doppia a 12 moduli, PEPPOL UBL XML, ZATCA QR e provvigioni a scaglioni', es: 'Contabilidad completa de partida doble en 12 módulos, PEPPOL UBL XML, ZATCA QR y comisiones escalonadas' }))}</li></ul></section>`,
    );
  }

  return sections.join('\n');
}

export function renderCrawlerBodyShell(locale: SupportedLocale, routeId: RouteId): string {
  const seo = ROUTE_SEO[routeId];
  const h1 = escapeHtml(pickLocale(seo.h1, locale));
  const summary = escapeHtml(pickLocale(seo.summary, locale));
  const navLinks: RouteId[] = (Object.keys(ROUTE_SLUGS) as RouteId[]).filter((id) =>
    getRouteLocales(id).includes(locale),
  );

  const linksHtml = navLinks
    .map((id) => {
      const href = buildLocalePath(locale, id);
      const label = escapeHtml(pickLocale(ROUTE_SEO[id].breadcrumb, locale));
      return `<a href="${href}">${label}</a>`;
    })
    .join(' · ');

  const richSections = renderRouteSpecificCrawlerSections(locale, routeId);

  return `<div style="max-width:960px;margin:0 auto;padding:64px 24px;font-family:sans-serif;color:#1d1d1f">
  <header style="margin-bottom:32px"><strong>${locale === 'fa' ? 'برندیار' : 'Brandyar'}</strong></header>
  <main>
    <h1 style="font-size:36px;line-height:1.15;margin:0 0 16px">${h1}</h1>
    <p style="font-size:18px;line-height:1.6;color:#6e6e73;margin:0 0 32px">${summary}</p>
    ${richSections}
  </main>
  <nav aria-label="Site directory" style="margin-top:40px;font-size:14px;line-height:2">${linksHtml}</nav>
</div>`;
}

export function generateSitemapXml(origin: string): string {
  const allRouteIds = Object.keys(ROUTE_SLUGS) as RouteId[];
  const today = new Date().toISOString().slice(0, 10);

  const urlNodes: string[] = [];

  for (const routeId of allRouteIds) {
    const priority = ROUTE_SEO[routeId].priority.toFixed(1);
    const routeLocales = getRouteLocales(routeId);

    for (const locCode of routeLocales) {
      const locUrl = `${origin}${buildLocalePath(locCode, routeId)}`;
      const alternates = routeLocales.map(
        (altCode) =>
          `    <xhtml:link rel="alternate" hreflang="${altCode}" href="${escapeHtml(`${origin}${buildLocalePath(altCode, routeId)}`)}" />`,
      );
      if (routeLocales.includes(DEFAULT_LOCALE)) {
        alternates.push(
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(`${origin}${buildLocalePath(DEFAULT_LOCALE, routeId)}`)}" />`,
        );
      }

      urlNodes.push(
        `  <url>\n    <loc>${escapeHtml(locUrl)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n${alternates.join('\n')}\n  </url>`,
      );
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlNodes.join('\n')}\n</urlset>\n`;
}
