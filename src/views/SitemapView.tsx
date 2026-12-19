import { ArrowLeft, ArrowRight, FileCode2 } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { AUDIENCE_TABS, BUSINESS_NEEDS_MENU, CLOUD_APP_URL } from '../data/content';
import {
  buildLocalePath,
  ENABLED_LOCALES,
  type RouteId,
  type SupportedLocale,
} from '../i18n/config';

interface SitemapViewProps {
  locale: SupportedLocale;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

interface SitemapLinkItem {
  routeId: RouteId;
  hash?: string;
  label: { fa: string; en: string };
  note?: { fa: string; en: string };
}

export function SitemapView({ locale, onNavigate }: SitemapViewProps) {
  const isFa = locale === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;

  const coreModuleLinks: SitemapLinkItem[] = [
    {
      routeId: 'module-crm',
      label: { fa: 'نرم‌افزار CRM فارسی', en: 'CRM & Sales Pipeline' },
      note: { fa: 'قیف فروش، پرونده مشتری و تفکیک کارشناسان فروش', en: 'Customer 360°, Kanban pipeline & rep privacy' },
    },
    {
      routeId: 'module-sales-invoicing',
      label: { fa: 'سفارش فروش، پیش‌فاکتور و صدور فاکتور', en: 'Hybrid Sales Orders & Invoicing' },
      note: { fa: 'یک ثبت = پنج خروجی خودکار در انبار، پروژه، مالی و پورسانت', en: 'Confirm one order for 5 automatic operational updates' },
    },
    {
      routeId: 'module-accounting',
      label: { fa: 'نرم‌افزار حسابداری دوبل', en: 'Double-Entry Accounting' },
      note: { fa: '۱۲ بخش مالی، خزانه‌داری، سود و زیان و درگاه زیبال', en: '12 finance tools, ledger, multi-currency FX & Stripe/PayPal' },
    },
    isFa
      ? {
          routeId: 'module-checks-moadian',
          label: { fa: 'مدیریت چک صیادی و سامانه مؤدیان', en: 'Checks & Moadian' },
          note: { fa: 'چرخه ۶ مرحله‌ای چک صیادی و شناسه ۲۲ کاراکتری مؤدیان', en: 'Localized finance' },
        }
      : {
          routeId: 'module-global-invoicing',
          label: { fa: 'فاکتور بین‌المللی', en: 'PEPPOL UBL & ZATCA E-Invoicing' },
          note: { fa: 'حسابداری چندارزی', en: 'PEPPOL BIS 3.0 UBL 2.1 XML, EU VAT & Saudi ZATCA QR' },
        },
    {
      routeId: 'module-inventory',
      label: { fa: 'نرم‌افزار انبارداری چندانباره', en: 'Multi-Warehouse Inventory' },
      note: { fa: 'کاردکس کالا، حواله انتقال و هماهنگی زنده با فروش', en: 'Stock Kardex, transfers, POs & low-stock alerts' },
    },
    {
      routeId: 'module-projects-contracts',
      label: { fa: 'مدیریت پروژه، قرارداد ۶ مرحله‌ای و زمان‌سنجی', en: 'Projects, Contracts & Billable Time' },
      note: { fa: 'کانبان، خط زمانی، ثبت ساعات کارکرد و صدور فاکتور قسطی', en: 'Kanban, Timeline, live timers & one-click milestone billing' },
    },
    {
      routeId: 'module-hr-payroll',
      label: { fa: 'حقوق و پورسانت پلکانی فروش', en: 'HR & Sales Commission Payroll' },
      note: { fa: '۳ مدل پرداخت، پورسانت پلکانی و فیش حقوقی چاپی', en: 'Flat, marginal & non-marginal sales tiers + payslips' },
    },
    {
      routeId: 'module-storefront',
      label: { fa: 'فروشگاه‌ساز متصل به انبار', en: 'Inventory-Synced Storefront' },
      note: { fa: '۵ قالب آماده فروشگاهی و B2B بدون نیاز به وردپرس', en: '5 built-in themes, custom domain & Customer Portal' },
    },
    {
      routeId: 'module-offline-lan',
      label: { fa: 'نرم‌افزار آفلاین و شبکه داخلی دفتر', en: 'Offline Desktop & Office LAN' },
      note: { fa: 'کار صددرصد آفلاین و همگام‌سازی شبکه دفتر تا ۳ کاربر', en: 'Zero-setup offline desktop & local Wi-Fi LAN sync' },
    },
    {
      routeId: 'deploy-self-hosted',
      label: { fa: 'استقرار روی سرور اختصاصی (Self-Hosted)', en: 'Self-Hosted Enterprise Deployment' },
      note: { fa: 'نصب اختصاصی با داکر روی سرور شرکت تا ۵۰۰ کاربر', en: 'Private Docker & Coolify deployment up to 500 seats' },
    },
    {
      routeId: 'security',
      label: { fa: 'امنیت، تفکیک داده و مالکیت اطلاعات', en: 'Security, Role Privacy & Data Sovereignty' },
      note: { fa: 'محدودیت «فقط اطلاعات خودش» در سرور و گزارش کامل تغییرات', en: 'Server-enforced Own Data Only privacy & full audit trail' },
    },
  ];

  const freeEditionLinks: SitemapLinkItem[] = [
    {
      routeId: 'free',
      label: { fa: 'نسخه رایگان همیشگی برندیار', en: 'Free Business Software Hub' },
      note: { fa: 'CRM، حسابداری و انبارداری رایگان تا ۳ کاربر + ۳۰ روز ابری', en: 'Forever-free Desktop & LAN up to 3 seats + 30-day Cloud trial' },
    },
    {
      routeId: 'free-crm',
      label: { fa: 'نرم‌افزار CRM رایگان فارسی', en: 'Free Offline CRM Software' },
      note: { fa: 'ثبت نامحدود مشتری و قیف فروش رایگان بدون محدودیت زمانی', en: 'Unlimited leads, pipeline & rep privacy for $0' },
    },
    {
      routeId: 'free-accounting',
      label: { fa: 'نرم‌افزار حسابداری رایگان آفلاین', en: 'Free Double-Entry Accounting' },
      note: { fa: 'حسابداری دوبل، چک صیادی و فاکتور نامحدود بدون هزینه', en: '12 finance tools & unlimited invoices offline for $0' },
    },
    {
      routeId: 'free-inventory',
      label: { fa: 'نرم‌افزار انبارداری رایگان', en: 'Free Inventory & Warehouse App' },
      note: { fa: 'انبارداری چندانباره و کاردکس کالا بدون سقف تعداد کالا', en: 'Unlimited SKUs, warehouses & Stock Kardex for $0' },
    },
    {
      routeId: 'tools',
      label: { fa: 'ابزارهای آنلاین رایگان کسب‌وکار', en: 'Free Online Business Calculators' },
      note: { fa: 'مجموعه ماشین‌حساب‌های رایگان بدون نیاز به ثبت‌نام', en: 'Zero-signup browser utilities for sales, tax, and cost planning' },
    },
    {
      routeId: 'tool-commission',
      label: { fa: 'محاسبه‌گر پورسانت پلکانی فروش', en: 'Tiered Sales Commission Calculator' },
      note: { fa: 'محاسبه نرخ ثابت، پلکانی تصاعدی و کل فروش با فیش حقوقی', en: 'Flat, Marginal & Non-Marginal commission payout breakdown' },
    },
    {
      routeId: 'tool-invoice-vat',
      label: { fa: 'محاسبه‌گر مالیات ارزش‌افزوده و حاشیه سود', en: 'VAT & Profit Margin Invoice Calculator' },
      note: { fa: 'ارزش‌افزوده مستقیم و معکوس، تخفیف و سود ناخالص فاکتور', en: 'Forward/reverse VAT, regional tax presets & gross margin' },
    },
    {
      routeId: 'tool-stack-savings',
      label: { fa: 'محاسبه‌گر صرفه‌جویی جایگزینی نرم‌افزارها', en: 'SaaS Stack Consolidation Savings Calculator' },
      note: { fa: 'مقایسه هزینه سالانه اشتراک‌های جدا در برابر برندیار', en: 'Compare annual multi-app SaaS spend against Brandyar' },
    },
  ];

  const industrySolutionLinks: SitemapLinkItem[] = [
    {
      routeId: 'solution-sales-teams',
      label: { fa: 'نرم‌افزار تیم‌های فروش و پورسانت', en: 'CRM & Commission Software for Sales Teams' },
      note: { fa: 'تفکیک مشتریان فروشندگان، برد کانبان و پورسانت پلکانی', en: 'Rep privacy, visual Kanban pipeline & tiered payroll' },
    },
    {
      routeId: 'solution-wholesale',
      label: { fa: 'نرم‌افزار شرکت‌های پخش و بازرگانی', en: 'Software for Wholesale & Distribution' },
      note: { fa: 'چندانباره، کاردکس کالا، دفتر چک صیادی و فروشگاه B2B', en: 'Multi-warehouse Kardex, supplier POs & B2B catalog' },
    },
    {
      routeId: 'solution-agencies',
      label: { fa: 'نرم‌افزار آژانس‌ها و شرکت‌های خدماتی', en: 'Software for Agencies & Service Firms' },
      note: { fa: 'قرارداد مرحله‌ای، ثبت زمان کارکرد و پورتال مشتریان', en: 'Milestone contracts, live timers & Client Portal' },
    },
    {
      routeId: 'solution-retail',
      label: { fa: 'نرم‌افزار فروشگاه‌ها و خرده‌فروشی', en: 'Software for Retail & Online Stores' },
      note: { fa: 'فروشگاه‌ساز ۵ قالبه متصل به انبار و حسابداری دوبل', en: '5-theme storefront synced live to warehouse stock' },
    },
    ...(!isFa
      ? [
          {
            routeId: 'solution-international' as RouteId,
            label: { fa: 'کسب‌وکارهای بازرگانی', en: 'Software for International & Export Businesses' },
            note: { fa: 'مدیریت یکپارچه', en: 'Multi-currency FX accounting, EU PEPPOL XML, UAE TRN & ZATCA QR' },
          },
        ]
      : []),
  ];

  const comparisonLinks: SitemapLinkItem[] = [
    {
      routeId: 'compare-spreadsheets',
      label: { fa: 'جایگزین اکسل برای فروش و حسابداری', en: 'Replace Spreadsheets with Unified Operations' },
      note: { fa: 'پایان خطای فرمول، تداخل فایل‌ها و دوباره کاری', en: 'Replace scattered spreadsheets with one balanced ledger' },
    },
    {
      routeId: 'compare-offline-vs-cloud',
      label: { fa: 'مقایسه نسخه آفلاین در برابر نسخه ابری', en: 'Offline Desktop vs Cloud Business Software' },
      note: { fa: 'جدول کامل تفاوت‌ها و انتقال دوطرفه بدون قفل‌شدن', en: 'Full edition comparison plus two-way workspace transfer' },
    },
    ...(isFa
      ? [
          {
            routeId: 'compare-wordpress-store' as RouteId,
            label: { fa: 'برندیار در برابر وردپرس و ووکامرس', en: 'Storefront Comparison' },
            note: { fa: 'فروشگاه متصل به انبار و حسابداری بدون دردسر افزونه', en: 'Zero-plugin storefront' },
          },
          {
            routeId: 'compare-all-in-one' as RouteId,
            label: { fa: 'نرم‌افزار یکپارچه در برابر نرم‌افزارهای جداگانه', en: 'All-in-One Comparison' },
            note: { fa: 'چرا یک محیط واحد به‌صرفه‌تر از ۵ نرم‌افزار جداست', en: 'One workspace vs disconnected apps' },
          },
        ]
      : [
          {
            routeId: 'compare-odoo' as RouteId,
            label: { fa: 'مقایسه برندیار', en: 'Brandyar vs Odoo' },
            note: { fa: 'مقایسه فنی', en: 'Predictable seat pricing, offline desktop & zero consultant fees' },
          },
          {
            routeId: 'compare-zoho' as RouteId,
            label: { fa: 'مقایسه برندیار', en: 'Brandyar vs Zoho One' },
            note: { fa: 'مقایسه فنی', en: 'One unified workspace with offline LAN & native double-entry' },
          },
        ]),
  ];

  const productLinks: SitemapLinkItem[] = [
    {
      routeId: 'home',
      label: { fa: 'صفحه اصلی', en: 'Home' },
      note: { fa: 'معرفی نرم‌افزار یکپارچه مدیریت کسب‌وکار برندیار', en: 'Brandyar unified business platform overview' },
    },
    {
      routeId: 'product-overview',
      label: { fa: 'نمای کلی محصول', en: 'Product Overview' },
      note: { fa: 'چطور همه بخش‌ها از سرنخ تا حسابداری به هم وصل‌اند', en: 'Unified architecture & 5-stage connected flow' },
    },
    {
      routeId: 'product-modules',
      label: { fa: 'فهرست تمام امکانات', en: 'All Features' },
      note: { fa: 'CRM، فروش، ۱۲ بخش مالی، انبار، پروژه، فروشگاه و منابع انسانی', en: 'CRM, Sales, 12 Finance tools, Inventory, Projects & HR' },
    },
    {
      routeId: 'product-automation',
      label: { fa: 'اتوماسیون هوشمند', en: 'Automation' },
      note: { fa: 'قوانین خودکار، گزارش اجرا، وب‌هوک و کسر خودکار انبار', en: 'Event-driven rules, run logs & automated order workflows' },
    },
    {
      routeId: 'product-ai',
      label: { fa: 'هوش مصنوعی و تحلیل', en: 'AI & Intelligence' },
      note: { fa: 'دستیار هوشمند با ۱۸ ابزار، پیش‌بینی فروش و سرور MCP', en: 'Pro Cloud AI Copilot, forecasts & MCP Server' },
    },
    {
      routeId: 'product-integrations',
      label: { fa: 'یکپارچه‌سازی‌ها', en: 'Integrations' },
      note: {
        fa: 'درگاه زیبال، سامانه مؤدیان، کلیدهای API و نصب اختصاصی',
        en: 'Stripe, PayPal, EU/GCC e-invoicing, API Keys & Docker',
      },
    },
  ];

  const docsAndCompanyLinks: SitemapLinkItem[] = [
    {
      routeId: 'docs-documentation',
      label: { fa: 'راهنمای فنی و نصب', en: 'Setup & Deployment Guides' },
      note: { fa: 'نسخه آفلاین، شبکه داخلی دفتر، انتقال ابری و Docker', en: 'Offline Desktop, Office LAN, Cloud transfer & Docker' },
    },
    {
      routeId: 'docs-api',
      label: { fa: 'مرجع API و MCP', en: 'API & MCP Reference' },
      note: { fa: 'نقاط پایانی عمومی، کلیدهای API و سرور MCP', en: 'Public endpoints, Scoped API Keys & MCP Server' },
    },
    {
      routeId: 'docs-ecosystem',
      label: { fa: 'اکوسیستم برندیار', en: 'Brandyar Ecosystem' },
      note: { fa: 'اپ دسکتاپ، فروشگاه ۵ قالبه، پنل مشتری و استودیو ترجمه', en: 'Desktop App, 5-Theme Storefront, Portal & Studio' },
    },
    {
      routeId: 'pricing',
      label: { fa: 'قیمت‌گذاری و محاسبه هزینه', en: 'Pricing & Seat Calculator' },
      note: {
        fa: 'دسکتاپ رایگان، ۳۰ روز تست ابری و تعرفه شفاف تومانی',
        en: 'Free Desktop, 30-day Cloud trial & USD/EUR calculator',
      },
    },
    {
      routeId: 'download',
      label: { fa: 'مرکز دانلود دسکتاپ', en: 'Desktop Download Center' },
      note: { fa: 'نسخه ویندوز، مک (Apple Silicon و Intel) و لینوکس', en: 'Windows, macOS (Apple Silicon/Intel) & Linux' },
    },
    {
      routeId: 'demo',
      label: { fa: 'درخواست دمو و مشاوره', en: 'Request Demo & Enterprise' },
      note: { fa: 'رزرو جلسه معرفی متناسب با روند کاری کسب‌وکار شما', en: 'Tailored walkthrough & self-hosted rollout' },
    },
    {
      routeId: 'changelog',
      label: { fa: 'تاریخچه نسخه‌ها و تغییرات', en: 'Product Changelog & Releases' },
      note: { fa: 'آخرین انتشار زنده دسکتاپ و گزارش نسخه‌های جدید', en: 'Live desktop version feed and release milestones' },
    },
    {
      routeId: 'about',
      label: { fa: 'درباره ما', en: 'About Brandyar' },
      note: { fa: 'داستان برندیار، مالکیت اطلاعات و سوالات متداول', en: 'Product principles, data ownership & FAQs' },
    },
  ];

  const renderLinkList = (items: SitemapLinkItem[]) => (
    <ul className="mt-5 space-y-4">
      {items.map((item) => (
        <li key={item.routeId}>
          <AppLink
            locale={locale}
            routeId={item.routeId}
            onNavigate={onNavigate}
            className="group block"
          >
            <span className="text-[15.5px] font-medium text-[#0066cc] group-hover:underline dark:text-[#4aa8ff]">
              {item.label[locale]}
            </span>
            {item.note && (
              <span className="mt-0.5 block text-[13px] text-[#6e6e73] dark:text-[#a1a1aa]">
                {item.note[locale]}
              </span>
            )}
            <span
              dir="ltr"
              className="font-mono-code mt-0.5 block text-[11.5px] text-[#86868b] dark:text-[#71717a]"
            >
              {buildLocalePath(locale, item.routeId)}
            </span>
          </AppLink>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="bg-white dark:bg-[#09090b]">
      <section className="py-20 sm:py-28 dark:bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(255,255,255,0.045),transparent_70%)]">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {isFa ? 'فهرست کامل صفحات' : 'Complete Site Directory'}
            </p>
            <h1 className="mt-3 text-[36px] font-semibold leading-[1.1] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
              {isFa ? 'نقشه سایت برندیار' : 'Brandyar Sitemap'}
            </h1>
            <p className="mt-4 text-[17px] leading-[1.65] text-[#6e6e73] dark:text-[#a1a1aa]">
              {isFa
                ? 'دسترسی سریع به صفحات تخصصی امکانات، نسخه‌های رایگان، راهکارهای کسب‌وکار، راهنمای فنی، تعرفه‌ها و فایل XML برای موتورهای جستجو.'
                : 'Direct access to every Brandyar Core Feature landing page, Free edition, industry solution, guide, pricing plan, and search engine XML sitemap.'}
            </p>
          </div>

          {/* Primary SEO Landing Pages Directory (Core Features + Free Editions) */}
          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            <div className="border-t border-black/[0.08] pt-7 dark:border-white/[0.08]">
              <h2 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'صفحات تخصصی امکانات اصلی' : 'Core Feature Landing Pages'}
              </h2>
              {renderLinkList(coreModuleLinks)}
            </div>

            <div className="border-t border-black/[0.08] pt-7 dark:border-white/[0.08]">
              <h2 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'صفحات نسخه رایگان همیشگی' : 'Forever-Free Edition Pages'}
              </h2>
              {renderLinkList(freeEditionLinks)}
            </div>
          </div>

          {/* Phase 2 SEO Landing Pages Directory (Industry Solutions + Comparisons) */}
          <div className="mt-14 grid gap-12 lg:grid-cols-2">
            <div className="border-t border-black/[0.08] pt-7 dark:border-white/[0.08]">
              <h2 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'صفحات تخصصی صنف‌ها و صنایع' : 'Dedicated Industry Solution Pages'}
              </h2>
              {renderLinkList(industrySolutionLinks)}
            </div>

            <div className="border-t border-black/[0.08] pt-7 dark:border-white/[0.08]">
              <h2 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'صفحات مقایسه و تصمیم‌گیری' : 'Comparison & Evaluation Pages'}
              </h2>
              {renderLinkList(comparisonLinks)}
            </div>
          </div>

          {/* 3-Column Platform, Solutions & Company Directory */}
          <div className="mt-14 grid gap-12 lg:grid-cols-3">
            {/* Column 1: Product */}
            <div className="border-t border-black/[0.08] pt-7 dark:border-white/[0.08]">
              <h2 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'محصول و معماری' : 'Product & Platform'}
              </h2>
              {renderLinkList(productLinks)}
            </div>

            {/* Column 2: Solutions (Real Types & Needs) */}
            <div className="border-t border-black/[0.08] pt-7 dark:border-white/[0.08]">
              <h2 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'راهکارها بر اساس نوع کسب‌وکار' : 'Solutions · By Business Type'}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {AUDIENCE_TABS.map((t) => (
                  <li key={t.id}>
                    <AppLink
                      locale={locale}
                      routeId="solutions-business-type"
                      hash={t.id}
                      onNavigate={onNavigate}
                      className="group block"
                    >
                      <span className="text-[15px] font-medium text-[#0066cc] group-hover:underline dark:text-[#4aa8ff]">
                        {t.label[locale]}
                      </span>
                      <span className="mt-0.5 block text-[12.5px] text-[#6e6e73] dark:text-[#a1a1aa]">
                        {t.modulesUsed[locale].slice(0, 3).join(' · ')}
                      </span>
                    </AppLink>
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 border-t border-black/[0.06] pt-6 text-[14px] font-semibold text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#fafafa]">
                {isFa ? 'راهکارها بر اساس نیاز کسب‌وکار' : 'Solutions · By Business Need'}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {BUSINESS_NEEDS_MENU.map((n) => (
                  <li key={n.id}>
                    <AppLink
                      locale={locale}
                      routeId="solutions-business-need"
                      hash={n.id}
                      onNavigate={onNavigate}
                      className="group block"
                    >
                      <span className="text-[15px] font-medium text-[#0066cc] group-hover:underline dark:text-[#4aa8ff]">
                        {n.label[locale]}
                      </span>
                      <span className="mt-0.5 block text-[12.5px] text-[#6e6e73] dark:text-[#a1a1aa]">
                        {n.shortDesc[locale]}
                      </span>
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Docs, Pricing & Company */}
            <div className="border-t border-black/[0.08] pt-7 dark:border-white/[0.08]">
              <h2 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'مستندات، قیمت‌گذاری و شرکت' : 'Docs, Pricing & Company'}
              </h2>
              {renderLinkList(docsAndCompanyLinks)}
            </div>
          </div>

          {/* Search Engine XML Sitemap & Language Roots */}
          <div className="mt-16 grid gap-6 rounded-[24px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08] md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                <FileCode2 className="h-4 w-4" />
                <span>{isFa ? 'نقشه XML و زبان‌های پشتیبانی‌شده' : 'XML Sitemap & Language Roots'}</span>
              </div>
              <h2 className="mt-2.5 text-[22px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa
                  ? 'آماده ایندکس موتورهای جستجو با hreflang خودکار'
                  : 'Search-engine ready XML sitemap with hreflang alternates'}
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1aa]">
                {isFa
                  ? 'نسخه XML نقشه سایت به همراه robots.txt به‌صورت پویا تمامی مسیرهای انگلیسی، فارسی و صفحات تخصصی هر بازار را در اختیار گوگل قرار می‌دهد.'
                  : 'Our dynamically generated XML sitemap and robots.txt publish every localized URL, market-specific landing page, and xhtml:link alternate automatically.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 md:justify-end">
              <a
                href="/sitemap.xml"
                className="emil-press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1d1d1f] px-5 text-[14px] font-medium text-white hover:bg-[#333336] dark:bg-white/[0.12] dark:text-[#fafafa] dark:ring-1 dark:ring-white/[0.14] dark:hover:bg-white/[0.18]"
              >
                <span dir="ltr">/sitemap.xml</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
              <a
                href="/robots.txt"
                className="emil-press inline-flex min-h-[44px] items-center rounded-full bg-white px-5 text-[14px] font-medium text-[#1d1d1f] ring-1 ring-black/10 hover:bg-[#f5f5f7] dark:bg-white/[0.06] dark:text-[#fafafa] dark:ring-white/[0.12] dark:hover:bg-white/[0.12]"
              >
                <span dir="ltr">/robots.txt</span>
              </a>
              <a
                href={CLOUD_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="emil-press inline-flex min-h-[44px] items-center rounded-full bg-[#0071e3] px-5 text-[14px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
              >
                {isFa ? '۳۰ روز تست رایگان ابری' : '30-Day Free Cloud Trial'}
              </a>
            </div>
          </div>

          {/* Language Roots */}
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-black/[0.06] pt-6 text-[13.5px] text-[#6e6e73] dark:border-white/[0.08] dark:text-[#a1a1aa]">
            <span>{isFa ? 'مسیرهای زبان:' : 'Localized URL roots:'}</span>
            {ENABLED_LOCALES.map((loc) => (
              <AppLink
                key={loc.code}
                locale={loc.code}
                routeId="sitemap"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 font-medium text-[#1d1d1f] hover:text-[#0071e3] dark:text-[#fafafa] dark:hover:text-[#2997ff]"
              >
                <span>{loc.nativeLabel}</span>
                <span dir="ltr" className="font-mono-code text-[12px] text-[#86868b] dark:text-[#71717a]">
                  {loc.pathPrefix || '/'}
                </span>
              </AppLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
