import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Download,
  Lock,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { PricingSection } from '../components/PricingSection';
import { ProductFrame } from '../components/ProductFrame';
import {
  AI_COPILOT_TOOLS,
  ARCHITECTURE_STATS,
  AUDIENCE_TABS,
  AUTOMATION_TRIGGERS,
  CLOUD_APP_URL,
  CONNECTED_FLOW_STEPS,
  DEPLOYMENT_MODES,
  FAQ_ITEMS,
  MCP_TOOLS,
  ONBOARDING_TEMPLATES,
  PLATFORM_META,
  REPLACED_TOOLS,
} from '../data/content';
import type { RouteId, SupportedLocale } from '../i18n/config';
import type { PlatformKey, PublicPlan, ReleaseManifest, ScreenshotKey } from '../types/brandyar';

interface HomeViewProps {
  locale: SupportedLocale;
  release: ReleaseManifest;
  detectedOS: PlatformKey;
  plans: PublicPlan[];
  plansLoading: boolean;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

const HERO_PREVIEW_TABS: { key: ScreenshotKey; fa: string; en: string }[] = [
  { key: 'overview', fa: 'داشبورد', en: 'Overview' },
  { key: 'pipeline', fa: 'CRM و فروش', en: 'CRM Pipeline' },
  { key: 'inventory', fa: 'انبارداری', en: 'Inventory' },
  { key: 'projects', fa: 'پروژه‌ها', en: 'Projects' },
  { key: 'finance', fa: 'مالی و حسابداری', en: 'Finance' },
];

export function HomeView({
  locale,
  release,
  detectedOS,
  plans,
  plansLoading,
  onNavigate,
}: HomeViewProps) {
  const isFa = locale === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;

  const [heroPreview, setHeroPreview] = useState<ScreenshotKey>('overview');
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [activeAudienceId, setActiveAudienceId] = useState(AUDIENCE_TABS[0].id);
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);

  const activeStep = CONNECTED_FLOW_STEPS[activeStepIdx];
  const activeAudience =
    AUDIENCE_TABS.find((t) => t.id === activeAudienceId) || AUDIENCE_TABS[0];
  const osMeta = PLATFORM_META[detectedOS];

  const bentoPillars: {
    wide?: boolean;
    kicker: string;
    title: string;
    body: string;
    specs: string[];
    routeId: RouteId;
    linkLabel: string;
  }[] = isFa
    ? [
        {
          wide: true,
          kicker: 'جدید در نسخه v1.0.9 · کارتابل یکپارچه روزانه',
          title: 'کارتابل مرکزی وظایف، پیگیری‌ها و تقویم',
          body: 'تمام کارهای روزمره، پیگیری مشتریان، معاملات، قراردادها، فاکتورها و وظایف پروژه‌ها در یک نمای لیست، کانبان و تقویم رنگی (شمسی/میلادی). با تب «سپرده‌شده توسط من»، ثبت پیگیری مستقیم از هر بخش و زنجیره «تکمیل و پیگیری بعدی» هیچ قولی فراموش نمی‌شود.',
          specs: [
            'لیست، کانبان و تقویم رنگی (شمسی/میلادی) با پنل جزئیات کامل',
            'ثبت سریع پیگیری از پرونده مشتری، معامله، قرارداد و فاکتور + زنجیره «تکمیل و پیگیری بعدی»',
            'تب «سپرده‌شده توسط من» + همگام‌سازی لحظه‌ای چندکاربره (ابری و شبکه دفتر) بدون رفرش',
          ],
          routeId: 'product-modules',
          linkLabel: 'مشاهده کارتابل وظایف و تقویم',
        },
        {
          kicker: 'CRM، فروش کالا و خدمات و دسترسی ۳ سطحی',
          title: 'پرونده یکپارچه مشتریان با ارزش مشتری قابل ویرایش و دسترسی ۳ سطحی.',
          body: 'همه سرنخ‌ها، مشتریان و تأمین‌کنندگان در یک دفترچه با پرونده ۳۶۰ درجه و ارزش مشتری قابل ویرایش (LTV) نگهداری می‌شوند؛ محدوده مشاهده داده در ۳ سطح (فرد، دپارتمان، کل سازمان) روی سرور اعمال می‌شود.',
          specs: [
            'برد فروش کانبان و تبدیل مستقیم معامله برنده به پیش‌فاکتور یا سفارش',
            'محدوده مشاهده داده ۳ سطحی (فقط خودش، دپارتمان، کل سازمان) در کل سیستم و AI',
            'محاسبه خودکار یا ویرایش دستی ارزش مشتری (LTV) برای تیم‌های خدماتی',
          ],
          routeId: 'product-modules',
          linkLabel: 'بررسی CRM و فروش',
        },
        {
          kicker: '۱۲ بخش کامل مالی و حسابداری دوبل',
          title: 'حسابداری دوبل واقعی، فاکتور دستی مستقیم، خزانه‌داری و سامانه مؤدیان.',
          body: 'فراتر از یک فاکتورساز ساده: صدور فاکتور مستقیم و دستی بدون نیاز به تعریف قبلی کالا در انبار، کدینگ حساب‌ها، دفتر کل تراز (بدهکار = بستانکار)، خزانه‌داری، ۶ وضعیت چک صیادی و شناسه ۲۲ کاراکتری مؤدیان.',
          specs: [
            'صدور فاکتور مستقیم و دستی بدون نیاز به انبار (مناسب کسب‌وکارهای خدماتی)',
            'سود و زیان و ترازنامه زنده + دفتر چک صیادی با ۶ وضعیت',
            'لینک پرداخت آنلاین زیبال روی فاکتور',
          ],
          routeId: 'product-modules',
          linkLabel: 'مشاهده ۱۲ بخش مالی',
        },
        {
          kicker: 'انبارداری چندانباره و خرید کالا',
          title: 'چند انبار، کاردکس دقیق گردش کالا و سفارش خرید.',
          body: 'تعریف تنوع کالا (سایز و رنگ)، انتقال بین انبارها، موجودی رزروشده و قابل فروش، هشدار خودکار کمبود موجودی و تبدیل سفارش خرید به فاکتور تأمین‌کننده.',
          specs: ['کاردکس دقیق ورود و خروج کالا', 'برگشت خودکار کالا هنگام مرجوعی فروش'],
          routeId: 'module-inventory',
          linkLabel: 'امکانات انبار و خرید',
        },
        {
          kicker: 'پروژه‌ها، ثبت زمان و قراردادها',
          title: 'از امضای قرارداد تا اجرای پروژه و صدور فاکتور هر مرحله.',
          body: 'ساخت خودکار پروژه از سفارش خدماتی با برد کانبان، لیست، تایم‌لاین و تایمر ثبت زمان، کنار قراردادهای مرحله‌ای با تبدیل یک‌کلیک هر قسط به فاکتور رسمی.',
          specs: ['محاسبه ساعات قابل صورتحساب تیم', 'آرشیو فایل‌ها متصل به هر قرارداد'],
          routeId: 'module-projects-contracts',
          linkLabel: 'پروژه‌ها و قراردادها',
        },
        {
          kicker: 'فروشگاه اینترنتی ۵ قالبه و پنل مشتری',
          title: 'فروشگاه آنلاین متصل به انبار، بدون وردپرس و افزونه.',
          body: '۵ قالب آماده (از مینیمال تا کاتالوگ عمده‌فروشی B2B)، صفحه‌ساز بلوکی، وبلاگ، سئو، اتصال دامنه اختصاصی و پنل مشتری برای تأیید پیش‌فاکتور و پرداخت آنلاین.',
          specs: ['به‌روزرسانی آنی موجودی و قیمت از انبار', 'پنل پیگیری سفارش و پرداخت با زیبال'],
          routeId: 'docs-ecosystem',
          linkLabel: 'فروشگاه‌ساز و قالب‌ها',
        },
        {
          kicker: 'منابع انسانی، پورسانت فروش و اتوماسیون',
          title: 'محاسبه خودکار پورسانت پلکانی و اتوماسیون کارهای تکراری.',
          body: '۳ مدل حقوقی و محاسبه پورسانت ثابت یا پلکانی در فیش حقوقی، دپارتمان‌های متصل به دسترسی ۳ سطحی، ۵ رویداد اتوماسیون، وب‌هوک برای n8n، دستیار هوشمند با ۱۸ ابزار و سرور MCP.',
          specs: ['کسر خودکار مساعده‌ها در فیش حقوقی', 'تست یک‌کلیک قوانین و گزارش اجرا'],
          routeId: 'product-automation',
          linkLabel: 'اتوماسیون و منابع انسانی',
        },
      ]
    : [
        {
          wide: true,
          kicker: 'New in v1.0.9 · Daily Operational Hub',
          title: 'Central Tasks, Follow-ups & Smart Calendar',
          body: 'Unify daily to-dos, customer & deal follow-ups, contracts, invoices, and project tasks across List, Kanban, and a color-coded Calendar. Track handed-off work in "Delegated by Me" and close calls with one-step "Complete & Schedule Next Follow-up".',
          specs: [
            'List, Kanban & color-coded Calendar (Jalali/Gregorian) with full Task Inspector',
            'Quick follow-up creation from Customers, Deals, Contracts & Invoices + next-step chaining',
            '"Delegated by Me" tab + Real-Time Multi-User Sync (Cloud & Office LAN) with zero refresh',
          ],
          routeId: 'product-modules',
          linkLabel: 'Explore Tasks & Smart Calendar',
        },
        {
          kicker: 'CRM, Hybrid Sales & 3-Level Data Scope',
          title: 'Unified Customer 360° with editable LTV and 3-level scope.',
          body: 'Every lead, customer, vendor, and partner shares one unified directory with a 360° drawer, editable Customer Value (LTV), hybrid product + service orders, and 3-level Row-Level Data Scope (own, department, or all).',
          specs: [
            'Kanban Pipeline & direct Won Deal to Quote / Order conversion',
            '3-Level Server Scope (Own, HR Department, All) across UI & AI',
            'Auto invoice-calculated or manually editable Customer Value (LTV)',
          ],
          routeId: 'product-modules',
          linkLabel: 'Inspect CRM & Sales',
        },
        {
          kicker: '12 Double-Entry Finance Tools',
          title: 'True Debit === Credit books, Direct Manual Invoicing & FX.',
          body: 'Not a toy invoice app: issue direct manual/ad-hoc invoices without pre-entering inventory products, plus full Chart of Accounts, General Ledger, Bank/Cash/POS treasury, 6-state checks, PEPPOL XML & ZATCA QR.',
          specs: [
            'Direct manual/ad-hoc invoicing (no Inventory catalog required)',
            'Live P&L, Balance Sheet, PEPPOL BIS 3.0 & ZATCA QR',
            'Stripe & PayPal Pay Links',
          ],
          routeId: 'product-modules',
          linkLabel: 'Explore 12 Finance tools',
        },
        {
          kicker: 'Multi-Warehouse Stock & Procurement',
          title: 'Multiple warehouses, Stock Kardex & Supplier POs.',
          body: 'Manage SKU variants, inter-warehouse transfers, reserved vs available counts, low-stock alerts, and partial/full Purchase Order receiving straight to Vendor Bills.',
          specs: ['Immutable Stock Kardex', 'Auto Stock Reversal on Returns'],
          routeId: 'product-modules',
          linkLabel: 'Inventory & Purchasing',
        },
        {
          kicker: 'Projects, Timesheets & Contracts',
          title: 'Milestone contracts, auto-spawned projects & billable hours.',
          body: 'Service orders spin up linked delivery projects with Kanban, List, Timeline, and live timers, paired with 6-state contracts converting Payment Milestones into invoices in one click.',
          specs: ['Billable vs Unbilled Time', 'File Vault Attached to Records'],
          routeId: 'product-modules',
          linkLabel: 'Projects & Contracts',
        },
        {
          kicker: '5-Theme Storefront & Customer Portal',
          title: 'Zero-plugin online store synced live to your warehouses.',
          body: 'Ship a branded storefront on your custom domain with 5 editorial themes (including B2B Supply Catalog), modular sections, blog, SEO, and a self-service Client Portal in Pro Cloud.',
          specs: ['Live Inventory & Price Sync', 'Quote Approval & Online Pay'],
          routeId: 'module-storefront',
          linkLabel: 'Explore Storefront & Themes',
        },
        {
          kicker: 'HR Commission Payroll, Automation & AI',
          title: 'Tiered sales commissions, event webhooks & 18-tool AI Copilot.',
          body: 'Compute flat, marginal, or non-marginal rep commissions straight from confirmed orders into printable payslips, link HR Departments to 3-level data scope, plus 5 workflow triggers, webhooks, AI Copilot & 6 MCP tools.',
          specs: ['Auto Advance Deductions', '1-Click Test Run & Run Logs'],
          routeId: 'module-hr-payroll',
          linkLabel: 'Explore HR & Commissions',
        },
      ];

  const homeFaqs = FAQ_ITEMS.slice(0, 6);

  return (
    <div>
      {/* =====================================================================
          1. HERO: Serene Presentation Stage (#ffffff / dark obsidian)
         ===================================================================== */}
      <section className="bg-white pb-20 pt-16 dark:bg-[#09090b] sm:pb-28 sm:pt-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <p className="emil-hero-stagger emil-stagger-1 text-[13.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
              {isFa
                ? 'سیستم‌عامل یکپارچه کسب‌وکار · رایگان، پرو آفلاین، کلود و Self-Hosted'
                : 'Unified Business OS · Free, Pro (Offline), Cloud & Self-Hosted'}
            </p>

            <h1 className="emil-hero-stagger emil-stagger-2 mt-4 text-[38px] font-semibold leading-[1.1] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[56px]">
              {isFa
                ? 'با همان بخشی شروع کنید که امروز بیشترین درد را دارد.'
                : 'Start with the one bottleneck hurting today. Turn on the rest anytime.'}
            </h1>

            <p className="emil-hero-stagger emil-stagger-3 mx-auto mt-6 max-w-[700px] text-[17.5px] leading-[1.72] text-[#6e6e73] dark:text-[#b4b4bd]">
              {isFa
                ? 'تک‌کاربره آفلاین را رایگان شروع کنید؛ با رشد تیم، با ۱۰ کاربر پایه روی شبکه دفتر (پرو آفلاین تا ۲۵ کاربر) کار کنید یا روی کلود (۱۰ تا ۵۰۰ کاربر) مقیاس‌پذیر شوید.'
                : 'Start offline solo for free today. Scale with 10 base seats on Office LAN (Pro Offline, up to 25) or Cloud (up to 500) whenever your team grows.'}
            </p>

            {/* Primary PLG CTA pair: Zero-Friction Free Desktop Wedge + 30-Day Cloud Trial */}
            <div className="emil-hero-stagger emil-stagger-4 mt-9 flex flex-wrap items-center justify-center gap-5">
              <AppLink
                locale={locale}
                routeId="download"
                onNavigate={onNavigate}
                className="emil-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0071e3] px-7 py-3 text-[15px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span className="whitespace-nowrap tabular-nums">
                  {isFa
                    ? `دانلود رایگان دسکتاپ (${release.version})`
                    : `Download Desktop v${release.version} (Free)`}
                </span>
              </AppLink>

              <a
                href={CLOUD_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] items-center gap-1.5 text-[15.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
              >
                <span className="whitespace-nowrap">
                  {isFa ? 'شروع ۳۰ روز تست رایگان ابری' : 'Start 30-Day Free Cloud Trial'}
                </span>
                <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
              </a>
            </div>

            <p className="emil-hero-stagger emil-stagger-4 mt-4 text-[12.5px] text-[#86868b] tabular-nums dark:text-[#8e8e98]">
              {isFa
                ? `${osMeta.name.fa} · ۱ کاربر آفلاین رایگان همیشگی · پرو آفلاین ۱۰ تا ۲۵ کاربر · انتقال آزاد بین ابر و آفلاین`
                : `${osMeta.name.en} · 1 offline user free forever · Pro (Offline) 10–25 seats · Zero lock-in`}
            </p>
          </div>

          {/* Pain-Point Entry Shortcuts (Single crisp row on desktop) */}
          <div className="emil-hero-stagger emil-stagger-4 mt-7 flex flex-wrap items-center justify-center gap-2 text-[12.5px] lg:flex-nowrap">
            <span className="whitespace-nowrap text-[#86868b] dark:text-[#8e8e98]">
              {isFa ? 'ورود مستقیم از نیاز امروز:' : 'Enter from your priority:'}
            </span>
            {(
              [
                { routeId: 'module-crm' as RouteId, fa: 'CRM و فروش', en: 'CRM & Pipeline' },
                { routeId: 'module-accounting' as RouteId, fa: 'حسابداری و چک', en: 'Double-Entry Finance' },
                { routeId: 'module-inventory' as RouteId, fa: 'انبارداری', en: 'Inventory' },
                { routeId: 'module-offline-lan' as RouteId, fa: 'آفلاین و شبکه دفتر', en: 'Offline & LAN' },
                { routeId: 'security' as RouteId, fa: 'امنیت و تفکیک فروش', en: 'Privacy & Security' },
              ] as const
            ).map((entry) => (
              <AppLink
                key={entry.routeId}
                locale={locale}
                routeId={entry.routeId}
                onNavigate={onNavigate}
                className="emil-press-sm inline-flex items-center whitespace-nowrap rounded-full bg-[#f5f5f7] px-3.5 py-1.5 font-medium text-[#1d1d1f] ring-1 ring-black/[0.05] hover:bg-[#e8e8ed] dark:bg-white/[0.06] dark:text-[#e4e4e7] dark:ring-white/[0.08] dark:hover:bg-white/[0.12] dark:hover:text-[#fafafa]"
              >
                {isFa ? entry.fa : entry.en}
              </AppLink>
            ))}
          </div>

          {/* Interactive Hero Feature Preview Switcher (Project-standard Apple pill segmented control) */}
          <div className="emil-hero-stagger emil-stagger-5 mt-11 flex justify-center">
            <div
              role="tablist"
              aria-label={isFa ? 'پیش‌نمایش بخش‌های برندیار' : 'Brandyar feature previews'}
              className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-[#e8e8ed]/85 p-1 dark:bg-white/[0.07] dark:ring-1 dark:ring-white/[0.08]"
            >
              {HERO_PREVIEW_TABS.map((tab) => {
                const active = heroPreview === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setHeroPreview(tab.key)}
                    className={`emil-segment shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] ${
                      active
                        ? 'bg-white font-semibold text-[#1d1d1f] shadow-[0_1px_3px_rgba(0,0,0,0.08)] dark:bg-white/[0.15] dark:text-[#fafafa] dark:shadow-[0_1px_3px_rgba(0,0,0,0.45)]'
                        : 'font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                    }`}
                  >
                    {isFa ? tab.fa : tab.en}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dominant Real Product Showcase */}
          <div className="emil-hero-stagger emil-stagger-5 mt-6">
            <ProductFrame screenshotKey={heroPreview} locale={locale} priority />
          </div>

          {/* Three Rare Brandyar Differentiators */}
          <div className="mt-14 grid gap-6 border-t border-black/[0.07] pt-10 dark:border-white/[0.08] md:grid-cols-3">
            <div className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
              <p className="text-[12px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                {isFa ? '۰۱. آزادی استقرار' : '01. Deployment Freedom'}
              </p>
              <h2 className="mt-2 text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa
                  ? 'آفلاین دسکتاپ + شبکه داخلی دفتر + ابر'
                  : 'Offline Desktop, Office LAN, or Cloud'}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa
                  ? 'تک‌کاربره آفلاین روی ویندوز، مک یا لینوکس رایگان شروع کنید؛ با رشد تیم، با پرو آفلاین (۱۰ تا ۲۵ کاربر، ماهانه یا سالانه) یا کلود (تا ۵۰۰ کاربر) مقیاس‌پذیر شوید.'
                  : 'Start free offline on Windows, macOS, or Linux; scale to 10–25 seats on Pro (Offline) or up to 500 seats on Cloud anytime.'}
              </p>
            </div>

            <div className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
              <p className="text-[12px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                {isFa ? '۰۲. حذف کامل دوباره‌کاری' : '02. Zero Double Entry'}
              </p>
              <h2 className="mt-2 text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'یک ثبت = پنج خروجی خودکار' : 'One Entry = Five Automatic Outcomes'}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa
                  ? 'تأیید یک سفارش هم‌زمان موجودی انبار را کم می‌کند، پروژه می‌سازد، فاکتور مالیاتی می‌زند، سند حسابداری دوبل تراز ثبت می‌کند و پورسانت فروشنده را حساب می‌کند.'
                  : 'Confirming one order deducts warehouse stock, spawns the delivery project, issues the invoice, posts balanced double-entry books, and calculates rep commission.'}
              </p>
            </div>

            <div className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
              <p className="text-[12px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                {isFa ? '۰۳. طراحی مدرن + واقع‌گرایی بومی' : '03. Local-First + Global Precision'}
              </p>
              <h2 className="mt-2 text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa
                  ? 'دقیق برای بازار ایران، با سرعت و کیفیت جهانی'
                  : 'Modern desktop speed with global compliance'}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa
                  ? 'تقویم شمسی، تومان بدون خطای گرد کردن، چک صیادی، سامانه مؤدیان و درگاه زیبال، همراه با رابط کاربری تمیز و اجرای روان روی ویندوز، مک و لینوکس.'
                  : 'Multi-currency FX gain/loss, PEPPOL BIS 3.0 UBL XML, UAE TRN, KSA ZATCA TLV QR, Stripe & PayPal, plus permission-aware AI Copilot and native MCP.'}
              </p>
            </div>
          </div>

          {/* Real Product Proof Strip */}
          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-black/[0.07] pt-8 dark:border-white/[0.08] lg:grid-cols-4">
            {ARCHITECTURE_STATS.map((stat) => (
              <div key={stat.value.en}>
                <p className="text-[22px] font-semibold tracking-tight text-[#1d1d1f] tabular-nums dark:text-[#fafafa] sm:text-[26px]">
                  {stat.value[locale]}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                  {stat.label[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WHAT BRANDYAR REPLACES: Problem vs Unified OS (#f5f5f7)
         ===================================================================== */}
      <section className="bg-[#f5f5f7] py-24 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-32">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {isFa ? 'خداحافظی با نرم‌افزارهای پراکنده و اکسل' : 'End Tool Fragmentation'}
            </p>
            <h2 className="mt-3 text-[32px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[44px]">
              {isFa
                ? 'جایگزین ۶ ابزار جداگانه که هیچ‌وقت آمارشان با هم نمی‌خواند.'
                : 'Replaces six disconnected tools that never stay in sync.'}
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
              {isFa
                ? 'دیگر نیازی نیست هر شب فاکتورها را از CRM توی نرم‌افزار حسابداری دوباره بزنید، موجودی انبار را دستی کم کنید یا آخر ماه برای پورسانت فروشندگان اکسل بنویسید. همه تیم روی یک سیستم واحد کار می‌کنند.'
                : 'Stop manually re-typing orders from CRM into spreadsheets, legacy accounting, task boards, and commission sheets. Every department reads and writes the same live source of truth.'}
            </p>
          </div>

          <div className="mt-12 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
            {REPLACED_TOOLS.map((row) => (
              <div key={row.id} className="grid gap-5 py-6 md:grid-cols-12 md:items-start">
                <div className="md:col-span-3">
                  <h3 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {row.category[locale]}
                  </h3>
                </div>
                <div className="md:col-span-4">
                  <p className="text-[12px] font-medium text-[#86868b] dark:text-[#8e8e98]">
                    {isFa ? 'قبل از برندیار' : 'Fragmented Stack'}
                  </p>
                  <p className="mt-1 text-[14.5px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {row.fragmentedBefore[locale]}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <p className="text-[12px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                    {isFa ? 'در برندیار' : 'Unified in Brandyar'}
                  </p>
                  <p className="mt-1 text-[14.5px] leading-[1.68] text-[#1d1d1f] dark:text-[#e4e4e7]">
                    {row.unifiedAfter[locale]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. CONNECTED FLOW: Confirm Once, Five Modules Update (#ffffff)
         ===================================================================== */}
      <section className="bg-white py-24 dark:bg-[#09090b] sm:py-32">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {isFa ? 'یک ثبت = پنج خروجی خودکار' : 'One Entry = Five Automatic Outcomes'}
            </p>
            <h2 className="mt-3 text-[34px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[46px]">
              {isFa
                ? 'یک سفارش را تأیید کنید؛ انبار، پروژه، فاکتور، سند دوبل و پورسانت هم‌زمان ثبت می‌شوند.'
                : 'Confirm one order: stock, project, invoice, ledger, and commission update together.'}
            </h2>
          </div>

          <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
            <div className="divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08] lg:col-span-5">
              {CONNECTED_FLOW_STEPS.map((step, index) => {
                const isActive = index === activeStepIdx;
                return (
                  <div key={step.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => setActiveStepIdx(index)}
                      aria-expanded={isActive}
                      className="flex w-full items-baseline gap-4 text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0071e3]"
                    >
                      <span
                        className={`text-[13px] font-semibold tabular-nums ${
                          isActive
                            ? 'text-[#0071e3] dark:text-[#2997ff]'
                            : 'text-[#86868b] dark:text-[#8e8e98]'
                        }`}
                      >
                        {isFa ? `${step.indexFa}.` : `${step.indexEn}.`}
                      </span>
                      <span
                        className={`text-[17px] font-semibold transition-colors ${
                          isActive
                            ? 'text-[#1d1d1f] dark:text-[#fafafa]'
                            : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                        }`}
                      >
                        {step.shortLabel[locale]}
                      </span>
                    </button>

                    <div className="emil-accordion" data-open={isActive}>
                      <div className="emil-accordion-inner">
                        <div className="ps-8 pt-3">
                          <p className="text-[15px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                            {step.summary[locale]}
                          </p>
                          <ul className="mt-3 space-y-1.5 text-[13.5px] leading-relaxed text-[#1d1d1f] dark:text-[#e4e4e7]">
                            {step.highlights[locale].slice(0, 2).map((h) => (
                              <li key={h} className="flex items-start gap-2">
                                <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="pt-6">
                <AppLink
                  locale={locale}
                  routeId="product-overview"
                  onNavigate={onNavigate}
                  className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                >
                  <span>
                    {isFa ? 'ببینید همه بخش‌ها چطور به هم وصل‌اند' : 'Explore full product overview'}
                  </span>
                  <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ProductFrame
                screenshotKey={activeStep.screenshot as ScreenshotKey}
                locale={locale}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. 14 MODULES BENTO GRID (#f5f5f7)
         ===================================================================== */}
      <section className="bg-[#f5f5f7] py-24 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-32">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {isFa ? 'یک هسته واحد؛ ورود از دردِ مشخص' : 'One Unified Core, Modular By Design'}
              </p>
              <h2 className="mt-3 text-[34px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[46px]">
                {isFa
                  ? 'فقط بخشی که امروز لازم دارید را روشن کنید؛ بقیه منتظر رشد شما می‌مانند.'
                  : 'Turn on only what you need today. Activate more with zero rework.'}
              </h2>
            </div>

            <AppLink
              locale={locale}
              routeId="product-modules"
              onNavigate={onNavigate}
              className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
            >
              <span>{isFa ? 'مشاهده فهرست تمام امکانات' : 'Explore all features'}</span>
              <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
            </AppLink>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {bentoPillars.map((card) => (
              <div
                key={card.title}
                className={`flex flex-col justify-between rounded-[16px] bg-white p-8 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.08] sm:p-9 ${
                  card.wide ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <p className="text-[12.5px] font-medium text-[#0071e3] dark:text-[#2997ff]">{card.kicker}</p>
                  <h3 className="mt-2.5 text-[23px] font-semibold leading-snug tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                    {card.title}
                  </h3>
                  <p className={`mt-3 text-[15px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd] ${card.wide ? 'max-w-4xl' : ''}`}>
                    {card.body}
                  </p>
                  <ul
                    className={`mt-5 border-t border-black/[0.06] pt-5 text-[13.5px] text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#e4e4e7] ${
                      card.wide ? 'grid gap-3 md:grid-cols-3' : 'space-y-2'
                    }`}
                  >
                    {card.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <AppLink
                    locale={locale}
                    routeId={card.routeId}
                    onNavigate={onNavigate}
                    className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                  >
                    <span>{card.linkLabel}</span>
                    <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                  </AppLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. DARK CINEMA CHAPTER: 4-Edition Deployment Freedom (#000000)
         ===================================================================== */}
      <section className="bg-black py-24 text-white dark:border-y dark:border-white/[0.08] dark:bg-[#050507] sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium tracking-wide text-[#2997ff]">
              {isFa ? 'اطلاعات شما، زیرساخت شما · بدون هیچ قفلی' : 'Your Data. Your Deployment. Zero Lock-In.'}
            </p>
            <h2 className="mt-3 text-[34px] font-semibold leading-[1.12] tracking-tight text-white sm:text-[48px]">
              {isFa
                ? 'تک‌کاربره آفلاین را رایگان شروع کنید؛ با ۱۰ کاربر پایه روی شبکه دفتر یا ابر مقیاس‌پذیر شوید.'
                : 'Start offline solo for free today. Scale with 10 base seats on Office LAN or Cloud.'}
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.7] text-[#a1a1a6]">
              {isFa
                ? 'اطلاعات شما هیچ‌وقت در یک سرویس ابری قفل نمی‌شود. نسخه رایگان دسکتاپ برای ۱ کاربر روی کامپیوتر خودتان اجرا می‌شود، با پلن پرو آفلاین (ماهانه یا سالانه، ۱۰ کاربر پایه تا ۲۵ نفر) در دفتر کار کنید، با کلود تا ۵۰۰ کاربر رشد کنید یا برای استقرار اختصاصی با ما تماس بگیرید.'
                : 'Your data is never trapped in one cloud. Run Free locally (1 seat), activate a monthly or annual Pro (Offline) license (10–25 seats over Office LAN), scale on Cloud (10–500 seats), or contact us for a tailored Self-Hosted setup.'}
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {DEPLOYMENT_MODES.map((mode) => (
              <div
                key={mode.id}
                className="flex flex-col justify-between rounded-[16px] bg-[#161617] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]"
              >
                <div>
                  <p className="text-[12.5px] font-medium text-[#2997ff]">
                    {mode.eyebrow[locale]}
                  </p>
                  <h3 className="mt-3 text-[23px] font-semibold leading-snug tracking-tight text-white">
                    {mode.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[#86868b]">{mode.subtitle[locale]}</p>
                  <p className="mt-4 text-[14.5px] leading-[1.7] text-[#a1a1a6]">
                    {mode.description[locale]}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-[13.5px] leading-relaxed text-[#d2d2d7]">
                    {mode.points[locale].map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#2997ff]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  {mode.ctaAction === 'cloud' ? (
                    <a
                      href={CLOUD_APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#2997ff] hover:underline"
                    >
                      <span>{mode.ctaLabel[locale]}</span>
                      <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                    </a>
                  ) : (
                    <AppLink
                      locale={locale}
                      routeId={mode.ctaAction === 'download' ? 'download' : 'demo'}
                      onNavigate={onNavigate}
                      className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#2997ff] hover:underline"
                    >
                      <span>{mode.ctaLabel[locale]}</span>
                      <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                    </AppLink>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. BUILT FOR YOUR TEAM: Segmented Industry Playbooks (#ffffff)
         ===================================================================== */}
      <section className="bg-white py-24 dark:bg-[#09090b] sm:py-32">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {isFa ? 'مناسب انواع مدل‌های کسب‌وکار' : 'Built For How Your Team Operates'}
            </p>
            <h2 className="mt-3 text-[34px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[46px]">
              {isFa
                ? 'یک نرم‌افزار؛ هماهنگ با روش کار کسب‌وکار شما.'
                : 'One unified platform. Tailored to your industry.'}
            </h2>
          </div>

          {/* Project-standard single-row Apple pill segmented control */}
          <div className="mt-9 flex justify-center">
            <div
              role="tablist"
              aria-label={isFa ? 'انتخاب نوع کسب‌وکار' : 'Select business type'}
              className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-[#e8e8ed]/85 p-1 dark:bg-white/[0.07] dark:ring-1 dark:ring-white/[0.08]"
            >
              {AUDIENCE_TABS.map((tab) => {
                const selected = tab.id === activeAudience.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveAudienceId(tab.id)}
                    className={`emil-segment shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] ${
                      selected
                        ? 'bg-white font-semibold text-[#1d1d1f] shadow-[0_1px_3px_rgba(0,0,0,0.08)] dark:bg-white/[0.15] dark:text-[#fafafa] dark:shadow-[0_1px_3px_rgba(0,0,0,0.45)]'
                        : 'font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                    }`}
                  >
                    {tab.label[locale]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
            <div key={activeAudience.id} className="emil-swap lg:col-span-5">
              <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                {activeAudience.label[locale]}
              </p>
              <h3 className="mt-2.5 text-[26px] font-semibold leading-snug tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {activeAudience.headline[locale]}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.72] text-[#6e6e73] dark:text-[#b4b4bd]">
                {activeAudience.description[locale]}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-black/[0.08] pt-6 text-[14px] leading-relaxed text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#e4e4e7]">
                {activeAudience.capabilities[locale].map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <AppLink
                  locale={locale}
                  routeId="solutions-business-type"
                  hash={activeAudience.id}
                  onNavigate={onNavigate}
                  className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                >
                  <span>{isFa ? 'مشاهده کامل این راهکار' : 'Read full industry playbook'}</span>
                  <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ProductFrame screenshotKey={activeAudience.screenshot} locale={locale} />
            </div>
          </div>

          {/* 5 Built-in Onboarding Templates */}
          <div className="mt-20 border-t border-black/[0.08] pt-14 dark:border-white/[0.08]">
            <div className="max-w-2xl">
              <p className="text-[12.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa ? '۵ الگوی آماده شروع سریع' : '5 Built-In Onboarding Templates'}
              </p>
              <h3 className="mt-2 text-[24px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa
                  ? 'در کمتر از یک دقیقه، دقیقاً با بخش‌های مورد نیازتان شروع کنید.'
                  : 'Start clean with only the features your workflow requires.'}
              </h3>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {ONBOARDING_TEMPLATES.map((tpl) => (
                <div key={tpl.id} className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                  <h4 className="text-[15.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {tpl.name[locale]}
                  </h4>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                    {tpl.audience[locale]}
                  </p>
                  <p className="mt-3 border-t border-black/[0.06] pt-3 text-[12px] leading-relaxed text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#d4d4d8]">
                    {tpl.includedModules[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. SECURITY, PRIVACY & REGIONAL COMPLIANCE (#f5f5f7)
         ===================================================================== */}
      <section className="bg-[#f5f5f7] py-24 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-32">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {isFa ? 'امنیت اطلاعات و تطابق با بازار ایران' : 'Security & Regional Compliance'}
              </p>
              <h2 className="mt-3 text-[32px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[42px]">
                {isFa
                  ? 'خیالتان از امنیت داده‌ها و قوانین مالی ایران راحت باشد.'
                  : 'Server-authoritative privacy and native global compliance.'}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa
                  ? 'اطلاعات هر شرکت و شعبه کاملاً جداست، محدوده مشاهده داده در ۳ سطح (فرد، دپارتمان، کل سازمان) روی سرور اعمال می‌شود و هر تغییر حساس در گزارش تاریخچه تغییرات ثبت می‌گردد.'
                  : 'Every workspace is strictly isolated, 3-level Row-Level Data Scope (own, department, or all) is enforced server-side across every screen, task, and export, and all sensitive actions are captured in an immutable Audit Trail.'}
              </p>
              <div className="mt-7 flex flex-wrap gap-5">
                <AppLink
                  locale={locale}
                  routeId="solutions-business-need"
                  hash="sales-privacy"
                  onNavigate={onNavigate}
                  className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                >
                  <span>{isFa ? 'بیشتر درباره امنیت و دسترسی‌ها' : 'Explore security & privacy'}</span>
                  <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                </AppLink>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {(isFa
                ? [
                    {
                      icon: Lock,
                      title: 'محدوده مشاهده داده در ۳ سطح (فرد، دپارتمان، کل سازمان)',
                      body: 'دسترسی کاربران فقط محدود به ماژول‌ها نیست. برای هر نقش یا عضو تعیین کنید که «فقط اطلاعات خودش»، «اطلاعات دپارتمان خودش» (متصل به چارت منابع انسانی) یا «کل سازمان» را ببیند. این محدودیت در سمت سرور روی لیست‌ها، وظایف، جستجو، خروجی اکسل و حتی دستیار هوش مصنوعی اعمال می‌شود.',
                    },
                    {
                      icon: ShieldCheck,
                      title: 'نقش‌های سفارشی و گزارش کامل تغییرات',
                      body: 'برای هر سمت سازمانی نقش و دسترسی دقیق بسازید و تاریخچه تمام تغییرات مهم از اسناد مالی و تغییر وضعیت چک‌ها تا ویرایش دسترسی‌ها را همیشه ببینید.',
                    },
                    {
                      icon: Check,
                      title: 'سامانه مؤدیان، چک صیادی و تقویم شمسی',
                      body: 'ساخت شناسه ۲۲ کاراکتری استاندارد سامانه مؤدیان، پیگیری ۶ وضعیت چک صیادی، مالیات ارزش‌افزوده، تقویم شمسی کامل و حسابداری دقیق تومانی و ریالی.',
                    },
                    {
                      icon: Check,
                      title: 'درگاه پرداخت آنلاین زیبال و تسویه فوری',
                      body: 'لینک پرداخت آنلاین زیبال را کنار هر فاکتور برای مشتری بفرستید تا مستقیم پرداخت کند و سند دریافت آن خودکار در خزانه‌داری و حسابداری ثبت شود.',
                    },
                  ]
                : [
                    {
                      icon: Lock,
                      title: '3-Level Row-Level Data Scope (Own, Department, Organization)',
                      body: 'Go beyond module permissions. Scope any role or teammate to "Own Records", "Own HR Department", or "All Organization", enforced server-side across lists, tasks, search, CSV exports, and AI Copilot, with creator-safe task deletion.',
                    },
                    {
                      icon: ShieldCheck,
                      title: 'Custom Roles & Immutable Audit Trail',
                      body: 'Create unlimited custom permission roles with encrypted credentials, secure sessions, rate limiting, and permanent logs for every role, check, ledger, and AI action.',
                    },
                    {
                      icon: Check,
                      title: 'PEPPOL BIS 3.0, ZATCA QR & Multi-Currency FX',
                      body: 'Server-side PEPPOL UBL 2.1 XML, EU Reverse Charge, UAE TRN, KSA ZATCA TLV Base64 QR, and exact-cent FX accounting posting realized gain/loss automatically.',
                    },
                    {
                      icon: Check,
                      title: 'Native Stripe & PayPal Settlement',
                      body: 'Share public invoice payment links or let clients settle inside the Customer Portal via Stripe and PayPal, automatically posting balanced cash receipts to your General Ledger.',
                    },
                  ]
              ).map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-[16px] bg-white p-7 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.08]">
                    <Icon className="h-5 w-5 text-[#0071e3] dark:text-[#2997ff]" />
                    <h3 className="mt-4 text-[18px] font-semibold leading-snug text-[#1d1d1f] dark:text-[#fafafa]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">{item.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. AI COPILOT (18 TOOLS), AUTOMATION & OPEN MCP (#ffffff)
         ===================================================================== */}
      <section className="bg-white py-24 dark:bg-[#09090b] sm:py-32">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {isFa ? 'دستیار هوشمند و اتصال به ابزارهای بیرونی' : 'Permission-Safe AI Copilot & Open MCP'}
              </p>
              <h2 className="mt-3 text-[32px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[42px]">
                {isFa
                  ? 'دستیار هوشمند با ۱۸ ابزار، ۶ ابزار سرور MCP و ۵ رویداد وب‌هوک.'
                  : '18 live AI Copilot tools, 6 MCP tools, and event webhooks.'}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa
                  ? 'در نسخه ابری حرفه‌ای، از دستیار هوشمند به زبان فارسی گزارش فروش، چک‌ها و بدهکاران را بخواهید یا مستقیم پیش‌فاکتور، کار و هزینه ثبت کنید، دقیقاً در چارچوب دسترسی خودتان. در نسخه سازمانی هم Claude Desktop، Cursor و n8n را به برندیار وصل کنید.'
                  : 'In Pro Cloud, ask Brandyar AI Copilot to analyze overdue receivables or draft quotes, deals, tasks, and orders, enforcing exact user permissions. On Enterprise, connect Claude Desktop, Cursor, or n8n via JSON-RPC MCP and webhooks.'}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                  <p className="text-[26px] font-semibold text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                    {isFa ? '۱۰ + ۸' : '10 + 8'}
                  </p>
                  <p className="mt-1 text-[13.5px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                    {isFa ? 'ابزار گزارش‌گیری و اقدام هوشمند' : 'Read & Action AI Tools'}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                    {isFa
                      ? 'با رعایت کامل سطح دسترسی هر کاربر و ثبت همه اقدامات در تاریخچه.'
                      : 'Strictly scoped to user permissions with full audit logging.'}
                  </p>
                </div>
                <div className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                  <p className="text-[26px] font-semibold text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                    {isFa ? '۶ ابزار + ۵ رویداد' : '6 MCP + 5 Events'}
                  </p>
                  <p className="mt-1 text-[13.5px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                    {isFa ? 'سرور MCP و وب‌هوک‌های اتوماسیون' : 'JSON-RPC MCP & Webhooks'}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                    {isFa
                      ? 'کلیدهای API، وب‌هوک برای n8n و پنل پیامکی با تست یک‌کلیک.'
                      : 'Scoped API Keys, n8n/Zapier JSON webhooks & 1-click Test Run.'}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <AppLink
                  locale={locale}
                  routeId="product-ai"
                  onNavigate={onNavigate}
                  className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                >
                  <span>{isFa ? 'مشاهده کامل ۱۸ ابزار هوشمند و MCP' : 'Inspect all 18 AI & 6 MCP tools'}</span>
                  <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                </AppLink>
                <AppLink
                  locale={locale}
                  routeId="docs-api"
                  onNavigate={onNavigate}
                  className="text-[14.5px] font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]"
                >
                  {isFa ? 'مرجع API' : 'API Reference'}
                </AppLink>
              </div>
            </div>

            {/* Clean Real Tool Manifest Card */}
            <div className="rounded-[16px] bg-[#161617] p-7 text-white dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.1] sm:p-8 lg:col-span-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <Terminal className="h-4 w-4 text-[#2997ff]" aria-hidden="true" />
                  <span className="text-[13.5px] font-medium text-white">
                    {isFa ? 'ابزارهای سرور MCP و رویدادهای وب‌هوک' : 'Live MCP & Automation Surface'}
                  </span>
                </div>
                <span dir="ltr" className="font-mono-code text-[11.5px] text-[#9a9aa4]">
                  JSON-RPC · API
                </span>
              </div>

              <div className="mt-5">
                <p className="text-[12px] font-semibold text-[#9a9aa4]">
                  {isFa ? '۶ ابزار آماده سرور MCP' : '6 Live MCP Server Tools'}
                </p>
                <ul className="mt-3 divide-y divide-white/[0.08]">
                  {MCP_TOOLS.map((tool) => (
                    <li
                      key={tool.name}
                      className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center sm:gap-4"
                    >
                      <code dir="ltr" className="font-mono-code text-[12.5px] text-[#2997ff]">
                        {tool.name}
                      </code>
                      <span className="text-[12.5px] text-[#b4b4bd]">{tool.purpose[locale]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-[12px] font-semibold text-[#9a9aa4]">
                  {isFa ? '۵ رویداد اتوماسیون و وب‌هوک' : '5 Automation Event Triggers'}
                </p>
                <div dir="ltr" className="mt-3 flex flex-wrap gap-2">
                  {AUTOMATION_TRIGGERS.map((tr) => (
                    <code
                      key={tr.event}
                      className="font-mono-code rounded-[6px] bg-white/[0.07] px-2.5 py-1 text-[12px] text-[#d2d2d7]"
                    >
                      {tr.event}
                    </code>
                  ))}
                </div>
                <p className="mt-4 text-[12px] text-[#9a9aa4]">
                  {isFa
                    ? `به‌علاوه ${AI_COPILOT_TOOLS.length} ابزار داخلی دستیار هوشمند مستقیم در پنل ابری برندیار.`
                    : `Plus ${AI_COPILOT_TOOLS.length} native AI Copilot tools directly inside the Pro Cloud workspace sidebar.`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. PRICING: Interactive Live Seat Calculator (#f5f5f7)
         ===================================================================== */}
      <section className="bg-[#f5f5f7] py-24 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-32">
        <div className="mx-auto mb-12 max-w-[760px] px-5 text-center sm:px-8">
          <p className="text-[13px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
            {isFa ? 'قیمت‌گذاری شفاف · ۱۰ کاربر پایه در پرو آفلاین و کلود · ۲ ماه رایگان در پرداخت سالانه' : 'Transparent Pricing · 10 Base Seats on Pro (Offline) & Cloud · 2 Months Free Annually'}
          </p>
          <h2 className="mt-3 text-[34px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[46px]">
            {isFa
              ? 'تک‌کاربره رایگان شروع کنید؛ با رشد تیم روی شبکه دفتر یا کلود مقیاس‌پذیر شوید.'
              : 'Start free solo offline. Scale to Pro (Offline) or Cloud anytime.'}
          </h2>
        </div>

        <PricingSection
          locale={locale}
          plans={plans}
          plansLoading={plansLoading}
          onNavigate={onNavigate}
          surface="gray"
        />
      </section>

      {/* =====================================================================
          10. AUTHENTIC BUYER FAQS (#ffffff)
         ===================================================================== */}
      <section className="bg-white py-24 dark:bg-[#09090b] sm:py-28">
        <div className="mx-auto max-w-[840px] px-5 sm:px-8">
          <div className="text-center">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {isFa ? 'پاسخ شفاف و کوتاه' : 'Clear, Honest Answers'}
            </p>
            <h2 className="mt-2.5 text-[30px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[40px]">
              {isFa ? 'سوالات پرتکرار درباره برندیار' : 'Frequently Asked Questions'}
            </h2>
          </div>

          <div className="mt-12 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
            {homeFaqs.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex w-full items-center justify-between gap-4 text-start"
                  >
                    <span className="text-[16.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                      {item.question[locale]}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#6e6e73] transition-transform duration-[200ms] ease-[var(--ease-out)] dark:text-[#b4b4bd] ${
                        isOpen ? 'rotate-180 text-[#0071e3] dark:text-[#2997ff]' : ''
                      }`}
                    />
                  </button>
                  <div className="emil-accordion" data-open={isOpen}>
                    <div className="emil-accordion-inner">
                      <p className="pt-3.5 text-[15px] leading-[1.72] text-[#6e6e73] dark:text-[#b4b4bd]">
                        {item.answer[locale]}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <AppLink
              locale={locale}
              routeId="pricing"
              onNavigate={onNavigate}
              className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
            >
              <span>
                {isFa
                  ? `مشاهده همه ${new Intl.NumberFormat('fa-IR').format(FAQ_ITEMS.length)} سوال متداول و جدول مقایسه نسخه‌ها`
                  : `Read all ${FAQ_ITEMS.length} FAQs & full deployment comparison matrix`}
              </span>
              <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
            </AppLink>
          </div>
        </div>
      </section>

      {/* =====================================================================
          11. FINAL CTA: Quiet Dark Finish (#000000)
         ===================================================================== */}
      <section className="bg-black py-24 text-white dark:border-t dark:border-white/[0.08] dark:bg-[#050507]">
        <div className="mx-auto max-w-[780px] px-5 text-center sm:px-8">
          <h2 className="text-[32px] font-semibold leading-[1.16] tracking-tight sm:text-[44px]">
            {isFa
              ? 'مدیریت یکپارچه کسب‌وکار را همین امروز شروع کنید.'
              : 'Run your entire business on one calm platform.'}
          </h2>
          <p className="mt-4 text-[16.5px] leading-relaxed text-[#a1a1a6]">
            {isFa
              ? 'با نسخه رایگان تک‌کاربره آفلاین شروع کنید، یا برای تیم خود روی پرو آفلاین (۱۰ تا ۲۵ کاربر) و کلود (۱۰ تا ۵۰۰ کاربر) مقیاس‌پذیر شوید.'
              : 'Start forever free on single-PC Offline Desktop (1 seat), activate Pro (Offline) for 10–25 office teammates, or scale on Cloud up to 500 seats.'}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={CLOUD_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="emil-press inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#0071e3] px-7 text-[15px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
            >
              {isFa ? 'شروع ۳۰ روز تست رایگان ابری' : 'Start 30-Day Free Cloud Trial'}
            </a>
            <AppLink
              locale={locale}
              routeId="download"
              onNavigate={onNavigate}
              className="emil-press inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#272729] px-7 text-[15px] font-medium text-white hover:bg-[#333336] dark:bg-white/[0.08] dark:ring-1 dark:ring-white/[0.12] dark:hover:bg-white/[0.14]"
            >
              {isFa ? `دانلود رایگان دسکتاپ (${release.version})` : `Download Desktop v${release.version}`}
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
