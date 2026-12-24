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
          kicker: 'جدید در نسخه ۱.۰.۹ · کارتابل روزانه',
          title: 'وظایف، پیگیری‌ها و تقویم یکپارچه',
          body: 'همه کارهای روزمره، پیگیری مشتریان، معاملات، قراردادها و کارهای پروژه در یک لیست، کانبان و تقویم رنگی جمع می‌شوند. کارهای واگذارشده را در تب «سپرده‌شده توسط من» دنبال کنید و بعد از هر تماس، پیگیری بعدی را همان لحظه زمان‌بندی کنید.',
          specs: [
            'نمای لیست، کانبان و تقویم رنگی شمسی و میلادی',
            'ثبت پیگیری مستقیم از پرونده مشتری، معامله، قرارداد و فاکتور',
            'همگام‌سازی لحظه‌ای چندکاربره روی کلود و شبکه دفتر بدون رفرش',
          ],
          routeId: 'product-modules',
          linkLabel: 'مشاهده وظایف و تقویم',
        },
        {
          kicker: 'CRM و فروش',
          title: 'پرونده کامل مشتری با دسترسی ۳ سطحی',
          body: 'سرنخ‌ها، مشتریان و تأمین‌کنندگان در یک دفترچه واحد با ارزش قابل ویرایش مشتری نگهداری می‌شوند. دسترسی هر کارشناس در ۳ سطح فرد، دپارتمان یا کل سازمان کنترل می‌شود.',
          specs: [
            'برد کانبان و تبدیل معامله برنده به پیش‌فاکتور یا سفارش',
            'تفکیک دسترسی فرد، دپارتمان و سازمان در کل سیستم و هوش مصنوعی',
            'محاسبه خودکار یا ویرایش دستی ارزش مشتری',
          ],
          routeId: 'product-modules',
          linkLabel: 'بررسی CRM و فروش',
        },
        {
          kicker: 'مالی و حسابداری',
          title: 'حسابداری دوبل، فاکتور دستی و سامانه مؤدیان',
          body: 'هم فاکتور مستقیم و دستی بدون نیاز به تعریف کالا صادر کنید، هم حسابداری دوبل کامل داشته باشید؛ از دفتر کل و خزانه‌داری تا چک صیادی و سامانه مؤدیان.',
          specs: [
            'صدور فاکتور مستقیم بدون نیاز به کاتالوگ انبار',
            'سود و زیان و ترازنامه زنده + ۶ وضعیت چک صیادی',
            'لینک پرداخت آنلاین زیبال روی هر فاکتور',
          ],
          routeId: 'product-modules',
          linkLabel: 'مشاهده ۱۲ ابزار مالی',
        },
        {
          kicker: 'انبار و خرید',
          title: 'چند انبار، کاردکس دقیق و سفارش خرید',
          body: 'کالاها را با تنوع سایز و رنگ تعریف کنید، بین انبارها حواله بزنید، هشدار کمبود موجودی بگیرید و سفارش خرید را مستقیم به فاکتور تأمین‌کننده تبدیل کنید.',
          specs: ['کاردکس دقیق ورود و خروج کالا', 'برگشت خودکار موجودی در مرجوعی فروش'],
          routeId: 'module-inventory',
          linkLabel: 'امکانات انبار و خرید',
        },
        {
          kicker: 'پروژه و قرارداد',
          title: 'از امضای قرارداد تا اجرای پروژه و فاکتور هر قسط',
          body: 'سفارش‌های خدماتی خودکار به پروژه تبدیل می‌شوند. تیم روی کانبان و تایم‌لاین کار می‌کند، ساعت کارکردش را ثبت می‌کند و هر قسط قرارداد با یک کلیک فاکتور می‌شود.',
          specs: ['محاسبه ساعات قابل صورتحساب تیم', 'آرشیو فایل‌ها متصل به هر قرارداد'],
          routeId: 'module-projects-contracts',
          linkLabel: 'پروژه‌ها و قراردادها',
        },
        {
          kicker: 'فروشگاه آنلاین و پنل مشتری',
          title: 'فروشگاه متصل به انبار، بدون وردپرس و افزونه',
          body: 'با ۵ قالب آماده و دامنه اختصاصی آنلاین بفروشید. قیمت و موجودی زنده از انبار خوانده می‌شود و مشتری در پنل خودش پیش‌فاکتور را تأیید و پرداخت می‌کند.',
          specs: ['موجودی و قیمت زنده از انبار', 'تأیید پیش‌فاکتور و پرداخت با زیبال'],
          routeId: 'docs-ecosystem',
          linkLabel: 'فروشگاه‌ساز و قالب‌ها',
        },
        {
          kicker: 'منابع انسانی و اتوماسیون',
          title: 'پورسانت پلکانی خودکار و قوانین هوشمند',
          body: 'پورسانت فروش هر کارشناس مستقیم در فیش حقوقی پایان ماه حساب می‌شود. کنار آن می‌توانید برای کارهای تکراری قانون بگذارید یا به ابزارهایی مثل n8n وصل شوید.',
          specs: ['کسر خودکار مساعده‌ها در فیش حقوقی', 'تست قوانین و گزارش کامل اجرا'],
          routeId: 'product-automation',
          linkLabel: 'اتوماسیون و منابع انسانی',
        },
      ]
    : [
        {
          wide: true,
          kicker: 'New in v1.0.9 · Daily Hub',
          title: 'Tasks, Follow-Ups & Smart Calendar',
          body: 'Keep daily to-dos, customer follow-ups, deals, contracts, and project tasks in one place across List, Kanban, and Calendar. Track work you handed off in "Delegated by Me" and schedule the next call right as you finish one.',
          specs: [
            'List, Kanban, and color-coded Calendar views',
            'Add follow-ups directly from any customer, deal, contract, or invoice',
            'Live multi-user sync on Cloud and Office LAN—no refresh needed',
          ],
          routeId: 'product-modules',
          linkLabel: 'Explore Tasks & Calendar',
        },
        {
          kicker: 'CRM & Sales',
          title: 'Customer 360° with editable LTV and 3-level privacy',
          body: 'Keep leads, customers, and vendors in one directory with editable lifetime value. Control who sees what at the individual, department, or company level.',
          specs: [
            'Kanban pipeline that turns won deals into quotes or orders',
            'Own, department, or company-wide visibility across app and AI',
            'Auto-calculated or manually editable customer LTV',
          ],
          routeId: 'product-modules',
          linkLabel: 'Explore CRM & Sales',
        },
        {
          kicker: 'Finance & Accounting',
          title: 'Real double-entry books and direct manual invoicing',
          body: 'Send ad-hoc invoices without setting up a product catalog first, backed by a full general ledger, bank and cash treasury, check tracking, PEPPOL XML, and ZATCA QR.',
          specs: [
            'Direct manual invoicing—no catalog required',
            'Live P&L, Balance Sheet, PEPPOL & ZATCA QR',
            'Built-in Stripe & PayPal payment links',
          ],
          routeId: 'product-modules',
          linkLabel: 'See all 12 finance tools',
        },
        {
          kicker: 'Inventory & Purchasing',
          title: 'Multi-warehouse stock, Kardex & purchase orders',
          body: 'Track variants, transfer stock between warehouses, get low-stock alerts, and turn supplier purchase orders straight into vendor bills.',
          specs: ['Full stock movement ledger', 'Automatic restocking on returns'],
          routeId: 'product-modules',
          linkLabel: 'Inventory & Purchasing',
        },
        {
          kicker: 'Projects & Contracts',
          title: 'Contracts, linked projects & billable time',
          body: 'Service orders automatically create delivery projects with Kanban, timelines, and live timers. Turn contract payment milestones into invoices in one click.',
          specs: ['Billable vs. internal hours', 'Files attached directly to records'],
          routeId: 'product-modules',
          linkLabel: 'Projects & Contracts',
        },
        {
          kicker: 'Online Store & Client Portal',
          title: 'An online store synced straight to your stock',
          body: 'Launch on your own domain with 5 built-in themes—no plugins to maintain. Inventory updates live, and clients get a portal to approve quotes and pay online.',
          specs: ['Live stock & price sync', 'Online quote approval & payments'],
          routeId: 'module-storefront',
          linkLabel: 'Explore Storefront',
        },
        {
          kicker: 'HR Payroll & Automation',
          title: 'Automatic sales commissions, webhooks & AI tools',
          body: 'Calculate flat or tiered rep commissions straight from confirmed orders into monthly payslips, automate routine handoffs with webhooks, and query your data with 18 AI tools.',
          specs: ['Auto salary advance deductions', 'One-click rule testing & run logs'],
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
                ? 'سیستم‌عامل کسب‌وکار · ماژولار و قابل توسعه'
                : 'Business OS · Modular & Built to Grow'}
            </p>

            <h1 className="emil-hero-stagger emil-stagger-2 mt-4 text-[38px] font-semibold leading-[1.1] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[56px]">
              {isFa
                ? 'با همان بخشی شروع کنید که امروز بیشترین درد را دارد.'
                : 'Start with the one bottleneck hurting today. Turn on the rest anytime.'}
            </h1>

            <p className="emil-hero-stagger emil-stagger-3 mx-auto mt-6 max-w-[700px] text-[17.5px] leading-[1.72] text-[#6e6e73] dark:text-[#b4b4bd]">
              {isFa
                ? 'از مدیریت مشتریان و فروش تا موجودی، مالی و عملیات کسب‌وکار؛ همه را در یک سیستم یکپارچه مدیریت کنید. رایگان و آفلاین شروع کنید و هر زمان آماده بودید، به شبکه داخلی یا کلود گسترش دهید.'
                : "From CRM and sales to inventory, finance, and daily operations—run it all in one connected system. Start free offline, and expand to Office LAN or the cloud whenever you're ready."}
            </p>

            {/* Primary PLG CTA stack: Free Desktop Download + 30-Day Cloud Trial below */}
            <div className="emil-hero-stagger emil-stagger-4 mt-9 flex flex-col items-center justify-center gap-3">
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
                className="group inline-flex min-h-[40px] items-center gap-1.5 text-[15px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
              >
                <span className="whitespace-nowrap">
                  {isFa ? 'شروع ۳۰ روز تست رایگان ابری' : 'Start 30-Day Free Cloud Trial'}
                </span>
                <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
              </a>
            </div>

            <p className="emil-hero-stagger emil-stagger-4 mt-3 text-[12.5px] text-[#86868b] tabular-nums dark:text-[#8e8e98]">
              {isFa
                ? `${osMeta.name.fa} · شروع رایگان برای ۱ کاربر · پرو LAN تا ۲۵ کاربر · انتقال آزاد دیتا`
                : `${osMeta.name.en} · Free for 1 user · Pro (LAN) up to 25 seats · Move your data anytime`}
            </p>
          </div>

          {/* Dominant Real Product Showcase */}
          <div className="emil-hero-stagger emil-stagger-5 mt-11">
            <ProductFrame screenshotKey={heroPreview} locale={locale} priority />
          </div>

          {/* Interactive Hero Feature Preview Switcher (below image) */}
          <div className="emil-hero-stagger emil-stagger-5 mt-6 flex justify-center">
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

          {/* Three Rare Brandyar Differentiators */}
          <div className="mt-14 grid gap-6 border-t border-black/[0.07] pt-10 dark:border-white/[0.08] md:grid-cols-3">
            <div className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
              <p className="text-[12px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                {isFa ? '۰۱. آزادی انتخاب' : '01. Run It Your Way'}
              </p>
              <h2 className="mt-2 text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa
                  ? 'محلی، شبکه دفتر یا کلود'
                  : 'Local, Office LAN, or Cloud'}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa
                  ? 'رایگان روی سیستم خودتان شروع کنید؛ هر وقت تیم بزرگ‌تر شد روی شبکه داخلی دفتر یا کلود ادامه دهید.'
                  : 'Start free on your own computer. Add up to 25 people over office Wi-Fi or move to the cloud whenever you need.'}
              </p>
            </div>

            <div className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
              <p className="text-[12px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                {isFa ? '۰۲. بدون دوباره‌کاری' : '02. Enter Once'}
              </p>
              <h2 className="mt-2 text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'یک ثبت، پنج نتیجه خودکار' : 'One order updates everything'}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa
                  ? 'با تأیید یک سفارش، موجودی انبار کم می‌شود، پروژه ساخته می‌شود، فاکتور و سند حسابداری می‌خورد و پورسانت حساب می‌شود.'
                  : 'Confirm an order once—stock deducts, the project opens, the invoice and ledger post, and sales commission calculates automatically.'}
              </p>
            </div>

            <div className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
              <p className="text-[12px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                {isFa ? '۰۳. دقیق و بومی' : '03. Built for Real Business'}
              </p>
              <h2 className="mt-2 text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa
                  ? 'ساخته‌شده برای بازار ایران'
                  : 'Desktop speed, global tax built in'}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa
                  ? 'تقویم شمسی، تومان بدون خطای گرد کردن، چک صیادی، سامانه مؤدیان و زیبال در یک رابط سریع روی ویندوز، مک و لینوکس.'
                  : 'Multi-currency FX, PEPPOL XML, UAE TRN, ZATCA QR, and Stripe or PayPal links—inside a fast native app.'}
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
              {isFa ? 'یک سیستم به‌جای ابزارهای پراکنده' : 'Less Tool Sprawl'}
            </p>
            <h2 className="mt-3 text-[32px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[44px]">
              {isFa
                ? 'جایگزین ۶ ابزار جدا که هیچ‌وقت آمارشان با هم نمی‌خواند.'
                : 'Six disconnected tools, replaced by one.'}
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
              {isFa
                ? 'دیگر نیازی نیست فاکتورها را از CRM دوباره توی حسابداری وارد کنید، انبار را دستی کم کنید یا آخر ماه برای پورسانت اکسل بنویسید.'
                : 'No more copying orders from CRM into accounting, fixing stock sheets by hand, or calculating rep commissions in spreadsheets.'}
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
                    {isFa ? 'قبل از برندیار' : 'Before'}
                  </p>
                  <p className="mt-1 text-[14.5px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {row.fragmentedBefore[locale]}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <p className="text-[12px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                    {isFa ? 'در برندیار' : 'With Brandyar'}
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
              {isFa ? 'یک ثبت، پنج خروجی خودکار' : 'Connected Flow'}
            </p>
            <h2 className="mt-3 text-[34px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[46px]">
              {isFa
                ? 'سفارش را تأیید کنید؛ انبار، پروژه، فاکتور، حسابداری و پورسانت خودکار به‌روز می‌شوند.'
                : 'Confirm one order. Stock, projects, invoices, books, and payroll update together.'}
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
                {isFa ? 'ماژولار و قابل تنظیم' : 'Modular by Design'}
              </p>
              <h2 className="mt-3 text-[34px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[46px]">
                {isFa
                  ? 'فقط بخش‌های لازم امروز را روشن کنید؛ بقیه هر وقت خواستید آماده‌اند.'
                  : 'Use only what you need today. Turn on more anytime.'}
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
              {isFa ? 'دیتای شما، زیرساخت شما' : 'Your Data, Your Choice'}
            </p>
            <h2 className="mt-3 text-[34px] font-semibold leading-[1.12] tracking-tight text-white sm:text-[48px]">
              {isFa
                ? 'رایگان روی سیستم خودتان شروع کنید؛ هر وقت تیم بزرگ‌تر شد ارتقا دهید.'
                : 'Start free on your computer. Move to Office LAN or Cloud anytime.'}
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.7] text-[#a1a1a6]">
              {isFa
                ? 'اطلاعات شما هیچ‌وقت در یک سرویس قفل نمی‌شود. تک‌کاربره روی دسکتاپ کار کنید، با پرو LAN تا ۲۵ نفر در دفتر همگام شوید، با کلود تا ۵۰۰ کاربر رشد کنید یا استقرار اختصاصی بگیرید.'
                : 'Never get locked into one host. Run Start locally for 1 user, connect 10–25 teammates over Office LAN, scale up to 500 on Cloud, or ask for a self-hosted setup.'}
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
              {isFa ? 'هماهنگ با نوع کسب‌وکار شما' : 'Built for Your Workflow'}
            </p>
            <h2 className="mt-3 text-[34px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[46px]">
              {isFa
                ? 'یک نرم‌افزار؛ چیدمان متناسب با کار شما.'
                : 'One tool that fits how your team works.'}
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
                {isFa ? 'امنیت و قوانین مالی' : 'Security & Compliance'}
              </p>
              <h2 className="mt-3 text-[32px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[42px]">
                {isFa
                  ? 'کنترل دقیق دسترسی‌ها و آمادگی کامل برای قوانین مالی.'
                  : 'Tight access control and built-in tax compliance.'}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa
                  ? 'دیتای هر شرکت جداست، دسترسی کاربران در ۳ سطح روی سرور اعمال می‌شود و تمام تغییرات حساس در تاریخچه ثبت می‌ماند.'
                  : 'Each workspace is isolated, 3-level data visibility is enforced on the server, and every sensitive change is logged.'}
              </p>
              <div className="mt-7 flex flex-wrap gap-5">
                <AppLink
                  locale={locale}
                  routeId="solutions-business-need"
                  hash="sales-privacy"
                  onNavigate={onNavigate}
                  className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                >
                  <span>{isFa ? 'بیشتر درباره امنیت' : 'Learn about security'}</span>
                  <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                </AppLink>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {(isFa
                ? [
                    {
                      icon: Lock,
                      title: 'دسترسی ۳ سطحی به داده‌ها',
                      body: 'برای هر نقش یا کارشناس مشخص کنید فقط اطلاعات خودش، دپارتمان خودش یا کل سازمان را ببیند—هم در لیست‌ها و وظایف، هم در جستجو، خروجی اکسل و هوش مصنوعی.',
                    },
                    {
                      icon: ShieldCheck,
                      title: 'نقش‌های سفارشی و تاریخچه تغییرات',
                      body: 'برای هر سمت دسترسی دقیق بسازید و تمام تغییرات مهم از اسناد مالی و چک‌ها تا ویرایش دسترسی‌ها را در گزارش تاریخچه ببینید.',
                    },
                    {
                      icon: Check,
                      title: 'سامانه مؤدیان، چک صیادی و تقویم شمسی',
                      body: 'شناسه ۲۲ کاراکتری سامانه مؤدیان، پیگیری ۶ وضعیت چک صیادی، ارزش‌افزوده، تقویم شمسی و حسابداری دقیق تومانی و ریالی.',
                    },
                    {
                      icon: Check,
                      title: 'درگاه پرداخت زیبال و ثبت خودکار',
                      body: 'لینک پرداخت زیبال را همراه فاکتور بفرستید؛ به‌محض پرداخت مشتری، سند دریافت خودکار در خزانه‌داری و حسابداری ثبت می‌شود.',
                    },
                  ]
                : [
                    {
                      icon: Lock,
                      title: '3-Level Data Privacy',
                      body: 'Scope any role or teammate to their own records, their department, or the whole company—enforced across lists, tasks, search, exports, and AI.',
                    },
                    {
                      icon: ShieldCheck,
                      title: 'Custom Roles & Audit Log',
                      body: 'Define custom roles with clear permissions and keep a permanent log of ledger postings, check updates, role edits, and AI actions.',
                    },
                    {
                      icon: Check,
                      title: 'PEPPOL, ZATCA QR & Multi-Currency',
                      body: 'Built-in PEPPOL UBL XML, EU Reverse Charge, UAE TRN, KSA ZATCA QR, and exact-cent FX accounting with automatic gain/loss entries.',
                    },
                    {
                      icon: Check,
                      title: 'Stripe & PayPal Payment Links',
                      body: 'Send invoice pay links or let clients pay in the Customer Portal. Every payment posts straight to your books automatically.',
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
                {isFa ? 'دستیار هوشمند و اتصال به ابزارها' : 'AI Copilot & Open MCP'}
              </p>
              <h2 className="mt-3 text-[32px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[42px]">
                {isFa
                  ? '۱۸ ابزار دستیار هوشمند، سرور MCP و وب‌هوک‌های آماده.'
                  : '18 AI tools, an MCP server, and ready-to-use webhooks.'}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa
                  ? 'در نسخه کلود از دستیار هوشمند به فارسی گزارش فروش، چک‌ها و بدهکاران را بخواهید یا مستقیم پیش‌فاکتور و کار ثبت کنید—دقیقاً در محدوده دسترسی خودتان. همچنین می‌توانید ابزارهایی مثل Claude، Cursor و n8n را وصل کنید.'
                  : 'Ask the Cloud AI Copilot for overdue invoices, cash flow, or to draft quotes and tasks—always within your own permissions. Connect Claude, Cursor, or n8n through MCP and webhooks.'}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                  <p className="text-[26px] font-semibold text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                    {isFa ? '۱۰ + ۸' : '10 + 8'}
                  </p>
                  <p className="mt-1 text-[13.5px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                    {isFa ? 'ابزار گزارش و اقدام' : 'Read & Action Tools'}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                    {isFa
                      ? 'تابع دقیق دسترسی هر کاربر همراه با ثبت کامل در تاریخچه.'
                      : 'Respects every user permission with full audit logs.'}
                  </p>
                </div>
                <div className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                  <p className="text-[26px] font-semibold text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                    {isFa ? '۶ ابزار + ۵ رویداد' : '6 MCP + 5 Events'}
                  </p>
                  <p className="mt-1 text-[13.5px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                    {isFa ? 'سرور MCP و وب‌هوک‌ها' : 'MCP & Webhooks'}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                    {isFa
                      ? 'کلیدهای API و اتصال به n8n یا پنل پیامکی با تست یک‌کلیک.'
                      : 'Scoped API keys and n8n/Zapier webhooks with 1-click testing.'}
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
            {isFa ? 'تعرفه‌های شفاف · ۲ ماه رایگان در پرداخت سالانه' : 'Simple Pricing · 2 Months Free Annually'}
          </p>
          <h2 className="mt-3 text-[34px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[46px]">
            {isFa
              ? 'رایگان شروع کنید؛ هر وقت تیم بزرگ‌تر شد ارتقا دهید.'
              : 'Start free. Upgrade only when your team grows.'}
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
              {isFa ? 'سوالات پرتکرار' : 'FAQ'}
            </p>
            <h2 className="mt-2.5 text-[30px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[40px]">
              {isFa ? 'پاسخ کوتاه به سوال‌های رایج' : 'Common Questions'}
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
              ? 'همین امروز با برندیار شروع کنید.'
              : 'Try Brandyar with your own workflow today.'}
          </h2>
          <p className="mt-4 text-[16.5px] leading-relaxed text-[#a1a1a6]">
            {isFa
              ? 'برای ۱ کاربر روی سیستم خودتان رایگان شروع کنید، یا با پرو LAN و کلود کل تیم را همگام کنید.'
              : 'Start free on one computer, connect your office over LAN, or launch on Cloud in under a minute.'}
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
