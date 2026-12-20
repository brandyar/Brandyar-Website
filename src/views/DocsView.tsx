import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import {
  AUTOMATION_TRIGGERS,
  CLOUD_APP_URL,
  DEPLOYMENT_MATRIX,
  MCP_TOOLS,
  STOREFRONT_THEMES,
} from '../data/content';
import type { RouteId, SupportedLocale } from '../i18n/config';
import type { ReleaseManifest } from '../types/brandyar';

type DocsRouteId = 'docs-api' | 'docs-documentation' | 'docs-ecosystem';

interface DocsViewProps {
  locale: SupportedLocale;
  routeId: DocsRouteId;
  release: ReleaseManifest;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

const DOCS_TABS: { id: DocsRouteId; label: { fa: string; en: string } }[] = [
  { id: 'docs-api', label: { fa: 'مرجع API و MCP', en: 'API & MCP' } },
  { id: 'docs-documentation', label: { fa: 'راهنمای فنی و نصب', en: 'Documentation' } },
  { id: 'docs-ecosystem', label: { fa: 'اکوسیستم و قالب‌ها', en: 'Ecosystem' } },
];

export function DocsView({ locale, routeId, release, onNavigate }: DocsViewProps) {
  const isFa = locale === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-white dark:bg-[#09090b]">
      {/* Quiet Sub-Nav */}
      <div className="border-b border-black/[0.06] bg-[#f5f5f7]/75 dark:border-white/[0.08] dark:bg-[#0f0f11]/85">
        <div className="mx-auto flex max-w-[1120px] items-center gap-6 overflow-x-auto px-5 py-3 sm:px-8">
          <span className="shrink-0 text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
            {isFa ? 'مستندات' : 'Docs'}
          </span>
          <span className="h-3.5 w-px shrink-0 bg-black/15 dark:bg-white/15" aria-hidden="true" />
          <nav aria-label="Docs sections" className="flex items-center gap-6">
            {DOCS_TABS.map((tab) => (
              <AppLink
                key={tab.id}
                locale={locale}
                routeId={tab.id}
                onNavigate={onNavigate}
                className={`shrink-0 whitespace-nowrap text-[13px] transition-colors ${
                  routeId === tab.id
                    ? 'font-semibold text-[#0071e3] dark:text-[#2997ff]'
                    : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                }`}
              >
                {tab.label[locale]}
              </AppLink>
            ))}
          </nav>
        </div>
      </div>

      {/* =====================================================================
          1. DOCS -> API & MCP
         ===================================================================== */}
      {routeId === 'docs-api' && (
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {isFa ? 'مستندات · مرجع API، وب‌هوک و MCP' : 'Docs · API, Webhooks & MCP Reference'}
              </p>
              <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[50px]">
                {isFa
                  ? 'آدرس‌های عمومی API، کلیدهای دسترسی، وب‌هوک‌ها و سرور MCP.'
                  : 'Live public APIs, Scoped API Keys, Webhooks & JSON-RPC MCP.'}
              </h1>
              <p className="mt-5 text-[17px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa
                  ? 'مرجع فنی برای دریافت آخرین نسخه دسکتاپ، لیست پلن‌ها، ثبت مستقیم فرم‌های سایت در CRM، ۵ رویداد وب‌هوک اتوماسیون و ۶ ابزار سرور MCP.'
                  : 'Official contracts for Desktop releases, live billing plans, CRM lead capture, 5 outbound automation webhooks, Scoped API Keys, and 6 JSON-RPC MCP Server tools.'}
              </p>
            </div>

            <div className="mt-14 space-y-8">
              {/* Endpoint 1: Releases */}
              <div className="rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-[20px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {isFa ? '۱. اطلاعات آخرین نسخه دسکتاپ' : '1. Live Desktop Releases Manifest'}
                  </h2>
                  <span dir="ltr" className="font-mono-code text-[13px] text-[#0071e3] dark:text-[#2997ff]">
                    GET https://dl.brandyar.com/latest.json
                  </span>
                </div>
                <p className="mt-2.5 text-[14.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {isFa
                    ? `آخرین نسخه منتشرشده: v${release.version}. لینک فایل‌های نصب ویندوز، مک (Apple Silicon و Intel) و لینوکس مستقیم از همین خروجی ساخته می‌شوند.`
                    : `Current live version: v${release.version}. Signed installers for Windows, macOS (Apple Silicon & Intel), and Linux are resolved dynamically from the live version field.`}
                </p>
                <pre
                  dir="ltr"
                  className="font-mono-code mt-5 overflow-x-auto rounded-[16px] bg-[#161617] p-5 text-[12.5px] leading-relaxed text-[#f5f5f7] dark:bg-[#09090b] dark:ring-1 dark:ring-white/[0.08]"
                >
{`{
  "version": "${release.version}",
  "pub_date": "${release.pub_date}",
  "platforms": {
    "windows-x86_64": { "url": "https://dl.brandyar.com/${release.version}/Brandyar_${release.version}_x64-setup.exe" },
    "darwin-aarch64": { "url": "https://dl.brandyar.com/${release.version}/Brandyar_${release.version}_aarch64.dmg" },
    "darwin-x86_64":  { "url": "https://dl.brandyar.com/${release.version}/Brandyar_${release.version}_x64.dmg" },
    "linux-x86_64":   { "url": "https://dl.brandyar.com/${release.version}/Brandyar_${release.version}_amd64.AppImage" }
  }
}`}
                </pre>
              </div>

              {/* Endpoint 2: Billing Plans */}
              <div className="rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-[20px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {isFa ? '۲. لیست پلن‌ها و فرمول محاسبه هزینه کاربران' : '2. Public Billing Plans & Deterministic Seat Formula'}
                  </h2>
                  <span dir="ltr" className="font-mono-code text-[13px] text-[#0071e3] dark:text-[#2997ff]">
                    GET https://my.brandyar.com/api/public/billing/plans
                  </span>
                </div>
                <p className="mt-2.5 text-[14.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {isFa
                    ? 'مبلغ پایه هر پلن و هزینه هر کاربر اضافه به‌صورت تومان (IRT) برای دوره‌های ماهانه و سالانه (۲ ماه رایگان در خرید سالانه) در این آدرس در دسترس است.'
                    : 'USD and EUR base plans and extra-seat unit prices are returned in integer cents (divide by 100) for monthly and annual billing (10x monthly = 2 months free).'}
                </p>
                <pre
                  dir="ltr"
                  className="font-mono-code mt-5 overflow-x-auto rounded-[16px] bg-[#161617] p-5 text-[12.5px] leading-relaxed text-[#f5f5f7] dark:bg-[#09090b] dark:ring-1 dark:ring-white/[0.08]"
                >
{`effectiveSeats = clamp(requestedSeats, plan.includedSeats, plan.maxSeats)
extraSeats     = max(0, effectiveSeats - plan.includedSeats)
totalPrice     = basePrice + extraSeats * extraSeatUnitPrice`}
                </pre>
              </div>

              {/* Endpoint 3: Lead Capture */}
              <div className="rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-[20px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {isFa ? '۳. ثبت مستقیم فرم سایت در CRM' : '3. Public CRM Lead Capture (Fires lead.captured)'}
                  </h2>
                  <span dir="ltr" className="font-mono-code text-[13px] text-[#0071e3] dark:text-[#2997ff]">
                    POST https://my.brandyar.com/api/public/lead-forms/:slug
                  </span>
                </div>
                <p className="mt-2.5 text-[14.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {isFa
                    ? 'هر درخواست معتبر بلافاصله یک سرنخ جدید در CRM می‌سازد، قوانین اتوماسیون lead.captured را اجرا می‌کند و پاسخ HTTP 201 برمی‌گرداند.'
                    : 'Creates a CRM contact inside your workspace immediately, triggers any lead.captured automation rule, and responds with HTTP 201 Created.'}
                </p>
                <pre
                  dir="ltr"
                  className="font-mono-code mt-5 overflow-x-auto rounded-[16px] bg-[#161617] p-5 text-[12.5px] leading-relaxed text-[#f5f5f7] dark:bg-[#09090b] dark:ring-1 dark:ring-white/[0.08]"
                >
{`{
  "name": "string (required, min 2)",
  "company": "string (optional)",
  "email": "string (required, valid email)",
  "phone": "string (optional)",
  "city": "string (optional)",
  "notes": "string (optional)"
}`}
                </pre>
              </div>

              {/* Section 4: 6 Live MCP Tools */}
              <div className="rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-[20px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {isFa ? '۴. ابزارهای سرور JSON-RPC MCP (نسخه سازمانی)' : '4. Native JSON-RPC MCP Server Tools (Enterprise)'}
                  </h2>
                  <span dir="ltr" className="font-mono-code text-[13px] text-[#0071e3] dark:text-[#2997ff]">
                    Scoped API Key Auth · Audit Logged
                  </span>
                </div>
                <p className="mt-2.5 text-[14.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {isFa
                    ? 'ابزارهایی مثل Claude Desktop، Cursor یا عامل‌های هوشمند شرکت با کلید API دارای مجوز محدود به ۶ ابزار زیر وصل می‌شوند:'
                    : 'Connect Claude Desktop, Cursor, or internal AI agents using Scoped API Keys across 6 live workspace tools:'}
                </p>

                <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {MCP_TOOLS.map((tool) => (
                    <div key={tool.name} className="rounded-[16px] bg-white p-5 dark:bg-[#18181c] dark:ring-1 dark:ring-white/[0.08]">
                      <code dir="ltr" className="font-mono-code text-[13px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                        {tool.name}
                      </code>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                        {tool.purpose[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 5: 5 Automation Webhook Events */}
              <div className="rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                <h2 className="text-[20px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                  {isFa ? '۵. رویدادهای وب‌هوک خروجی (n8n و سرویس‌های بیرونی)' : '5. Outbound Automation Webhook Events (n8n / Zapier)'}
                </h2>
                <div className="mt-5 divide-y divide-black/[0.07] border-y border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08]">
                  {AUTOMATION_TRIGGERS.map((tr) => (
                    <div key={tr.event} className="grid gap-2 py-3.5 md:grid-cols-12 md:items-center">
                      <code dir="ltr" className="font-mono-code text-[13px] font-semibold text-[#0071e3] dark:text-[#2997ff] md:col-span-3">
                        {tr.event}
                      </code>
                      <span className="text-[14px] font-medium text-[#1d1d1f] dark:text-[#fafafa] md:col-span-3">
                        {tr.title[locale]}
                      </span>
                      <span className="text-[13.5px] text-[#6e6e73] dark:text-[#b4b4bd] md:col-span-6">
                        {tr.description[locale]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          2. DOCS -> DOCUMENTATION & DEPLOYMENT GUIDES
         ===================================================================== */}
      {routeId === 'docs-documentation' && (
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {isFa ? 'مستندات · راهنمای نصب و راه‌اندازی' : 'Docs · Setup & Deployment Guides'}
              </p>
              <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[50px]">
                {isFa
                  ? 'راهنمای نسخه آفلاین، شبکه داخلی دفتر، انتقال به ابر و استقرار سازمانی.'
                  : 'Guides for Offline Desktop, Office LAN, Cloud Transfer & Enterprise.'}
              </h1>
            </div>

            <div className="mt-14 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
              {(isFa
                ? [
                    {
                      num: '۰۱.',
                      title: 'نصب و شروع کار با نسخه رایگان دسکتاپ (Free)',
                      body: 'فایل نصب متناسب با سیستم‌عامل خود (ویندوز، مک Apple Silicon یا Intel، یا لینوکس) را از صفحه دانلود دریافت و نصب کنید. برنامه بدون نیاز به اینترنت و بدون نصب هیچ سرور جداگانه‌ای روی کامپیوتر شما اجرا می‌شود.',
                      points: [
                        'رایگان همیشگی برای ۱ کاربر آفلاین روی یک سیستم (بدون شبکه داخلی LAN)',
                        'امکان گرفتن بکاپ و بازیابی یک‌کلیک JSON در هر لحظه روی کامپیوتر خودتان',
                        'پشتیبانی کامل از تقویم شمسی، تومان و ریال، دفتر چک صیادی و سامانه مؤدیان',
                      ],
                    },
                    {
                      num: '۰۲.',
                      title: 'اشتراک‌گذاری روی شبکه داخلی دفتر — پرو (آفلاین)',
                      body: 'با فعال کردن لایسنس آفلاین امضاشده (ماهانه یا سالانه، Ed25519 / BYL1) و روشن کردن حالت میزبان شبکه (Host) روی یکی از کامپیوترهای دفتر، ۱۰ تا ۲۵ همکار روی وای‌فای یا شبکه داخلی دفتر به‌صورت زنده و بدون اینترنت متصل می‌شوند.',
                      points: [
                        'هیچ بخشی از اطلاعات مالی و مشتریان از شبکه داخلی دفتر خارج نمی‌شود',
                        '۱۴ روز دوره تنفس پس از سررسید؛ بدون قفل یا حذف شدن دیتا پس از انقضا',
                      ],
                    },
                    {
                      num: '۰۳.',
                      title: 'انتقال دوطرفه اطلاعات بین نسخه آفلاین و ابری',
                      body: 'در بخش تنظیمات برندیار، ابزار انتقال کامل فضای کاری وجود دارد که تمام مشتریان، سفارش‌ها، کاردکس انبار، قراردادها، فایل‌ها و اسناد حسابداری دوبل را بین نسخه دسکتاپ و نسخه ابری (my.brandyar.com) منتقل می‌کند.',
                      points: [
                        'می‌توانید رایگان و آفلاین شروع کنید و هنگام رشد تیم بدون دوباره‌کاری به نسخه ابری بروید',
                        'هر زمان خواستید نسخه کامل اطلاعات ابری خود را برای نگهداری محلی به دسکتاپ برگردانید',
                      ],
                    },
                    {
                      num: '۰۴.',
                      title: 'تنظیم محدوده مشاهده داده ۳ سطحی و پورسانت فروش',
                      body: 'در بخش منابع انسانی (نقش‌ها و دسترسی‌ها) می‌توانید نقش‌های دلخواه بسازید و محدوده مشاهده داده هر نقش یا عضو را در ۳ سطح «فقط خودش»، «دپارتمان خودش» (متصل به چارت منابع انسانی) یا «کل سازمان» تنظیم کنید. در همین بخش مدل حقوقی و پله‌های پورسانت فروش را هم تعریف نمایید.',
                      points: [
                        'اعمال قطعی ۳ سطح دسترسی روی سرور در لیست‌ها، وظایف، پرونده مشتری، جستجو، خروجی اکسل و دستیار هوشمند',
                        'مدیران دپارتمان‌ها نمای کامل تیم خود را دارند و مدیرعامل دید کامل کل سازمان و امکان انتقال مشتری دارد',
                      ],
                    },
                    {
                      num: '۰۵.',
                      title: 'استقرار سازمانی و اختصاصی (Enterprise)',
                      body: 'در نسخه سازمانی می‌توانید برندیار را به‌صورت اختصاصی (Self-Hosted) روی زیرساخت خودتان یا در هر مدل استقرار متناسب با نیاز سازمان راه‌اندازی کنید و از همراهی تیم ما برای استقرار بهره ببرید.',
                      points: [
                        'جداسازی کامل اطلاعات هر شرکت و شعبه همراه با گزارش کامل تاریخچه تغییرات',
                        'یکپارچه‌سازی سفارشی با سایر سامانه‌ها، استودیو ترجمه و شرایط توافقی',
                      ],
                    },
                  ]
                : [
                    {
                      num: '01.',
                      title: 'Install & Run Free Offline Desktop',
                      body: 'Download the signed installer for Windows, macOS (Apple Silicon or Intel), or Linux from the Download Center. Brandyar runs locally with embedded PGlite storage and requires zero manual server setup or internet connection.',
                      points: [
                        'Forever free for 1 active offline user on a single PC (no LAN sharing)',
                        'One-click local JSON backup and restore right from Settings',
                        'Full native support for multi-currency FX accounting, PEPPOL UBL XML & ZATCA QR',
                      ],
                    },
                    {
                      num: '02.',
                      title: 'Activate Offline Office LAN — Pro (Offline)',
                      body: 'Activate a signed monthly or annual Ed25519 offline license key (BYL1...) and enable Host Mode on one workstation. Between 10 and 25 teammates connect over office Wi-Fi or Ethernet with real-time multi-user sync and zero internet.',
                      points: [
                        'Zero operational data ever leaves your physical building',
                        '14-day grace period on expiry; data is never locked or deleted',
                      ],
                    },
                    {
                      num: '03.',
                      title: 'Bidirectional Cloud ↔ Offline Workspace Transfer',
                      body: 'Brandyar’s built-in transfer tool moves complete workspace backups, customers, deals, stock Kardex, contracts, files, and balanced double-entry journals, between Offline Desktop and Pro Cloud (my.brandyar.com) in both directions.',
                      points: [
                        'Start free offline and scale cleanly to Pro Cloud with zero manual re-entry',
                        'Pull complete local copies back to Desktop anytime for full data sovereignty',
                      ],
                    },
                    {
                      num: '04.',
                      title: 'Configure 3-Level Data Scope & Commission Payroll',
                      body: 'Under HR → Roles & Permissions, create custom workspace roles and assign 3-level Row-Level Data Scope (Own Records, Own HR Department, or All Organization) per role or team member, while pairing reps with flat, marginal, or non-marginal sales commission plans.',
                      points: [
                        'Server-side isolation across lists, 360° profiles, tasks, search, CSV exports & AI Copilot',
                        'Department managers see their team records cleanly while executives retain organization-wide visibility',
                      ],
                    },
                    {
                      num: '05.',
                      title: 'Enterprise & Custom Deployment',
                      body: 'Deploy Brandyar self-hosted on your own infrastructure or in any setup tailored to your organization, with dedicated onboarding and flexible capacity from 10 to 500+ seats.',
                      points: [
                        'Strict multi-workspace isolation, encrypted auth & extended audit logs',
                        'Custom integrations with your existing systems & tailored agreements',
                      ],
                    },
                  ]
              ).map((guide) => (
                <div key={guide.num} className="grid gap-8 py-10 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <span className="text-[12.5px] font-semibold text-[#0071e3] tabular-nums dark:text-[#2997ff]">
                      {guide.num}
                    </span>
                    <h2 className="mt-1.5 text-[21px] font-semibold leading-snug text-[#1d1d1f] dark:text-[#fafafa]">
                      {guide.title}
                    </h2>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-[15.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">{guide.body}</p>
                    <ul className="mt-4 space-y-2 text-[14px] text-[#1d1d1f] dark:text-[#e4e4e7]">
                      {guide.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Deployment Comparison Matrix */}
            <div className="mt-16">
              <h2 className="text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'مقایسه کامل روش‌های استفاده از برندیار' : 'Complete Deployment Comparison Matrix'}
              </h2>
              <div className="mt-6 overflow-x-auto rounded-[16px] bg-[#f5f5f7] p-2 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08] sm:p-4">
                <table className="w-full min-w-[840px] text-start text-[13.5px]">
                  <thead>
                    <tr className="border-b border-black/[0.08] text-[#6e6e73] dark:border-white/[0.08] dark:text-[#b4b4bd]">
                      <th className="px-4 py-3.5 text-start font-medium">{isFa ? 'ویژگی' : 'Specification'}</th>
                      <th className="px-4 py-3.5 text-start font-semibold text-[#1d1d1f] dark:text-[#fafafa]">{isFa ? 'رایگان (Free)' : 'Free'}</th>
                      <th className="px-4 py-3.5 text-start font-semibold text-[#1d1d1f] dark:text-[#fafafa]">{isFa ? 'پرو (آفلاین)' : 'Pro (Offline)'}</th>
                      <th className="px-4 py-3.5 text-start font-semibold text-[#0071e3] dark:text-[#2997ff]">{isFa ? 'کلود (Cloud)' : 'Cloud'}</th>
                      <th className="px-4 py-3.5 text-start font-semibold text-[#1d1d1f] dark:text-[#fafafa]">{isFa ? 'استقرار اختصاصی (Self-Hosted)' : 'Self-Hosted'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/[0.06] bg-white dark:divide-white/[0.08] dark:bg-[#141417]">
                    {DEPLOYMENT_MATRIX.map((row) => (
                      <tr key={row.id}>
                        <td className="px-4 py-3.5 font-medium text-[#1d1d1f] dark:text-[#fafafa]">{row.attribute[locale]}</td>
                        <td className="px-4 py-3.5 text-[#6e6e73] dark:text-[#b4b4bd]">{row.free[locale]}</td>
                        <td className="px-4 py-3.5 text-[#6e6e73] dark:text-[#b4b4bd]">{row.proLan[locale]}</td>
                        <td className="px-4 py-3.5 font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">{row.cloud[locale]}</td>
                        <td className="px-4 py-3.5 text-[#6e6e73] dark:text-[#b4b4bd]">{row.enterprise[locale]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <AppLink
                locale={locale}
                routeId="download"
                onNavigate={onNavigate}
                className="emil-press inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0071e3] px-6 text-[14.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
              >
                {isFa ? 'رفتن به صفحه دانلود دسکتاپ' : 'Open Download Center'}
              </AppLink>
              <AppLink
                locale={locale}
                routeId="docs-api"
                onNavigate={onNavigate}
                className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
              >
                <span>{isFa ? 'مشاهده مرجع API و MCP' : 'Read API & MCP Reference'}</span>
                <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
              </AppLink>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          3. DOCS -> ECOSYSTEM & 5 STOREFRONT THEMES
         ===================================================================== */}
      {routeId === 'docs-ecosystem' && (
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {isFa ? 'مستندات · اکوسیستم برندیار' : 'Docs · Brandyar Ecosystem'}
              </p>
              <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[50px]">
                {isFa
                  ? 'اکوسیستم یکپارچه از دسکتاپ آفلاین تا فروشگاه ۵ قالبه و استودیو ترجمه.'
                  : 'One cohesive ecosystem across Desktop, Cloud, 5-Theme Storefront & Studio.'}
              </h1>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {(isFa
                ? [
                    {
                      title: 'نرم‌افزار دسکتاپ آفلاین و شبکه دفتر',
                      body: 'اجرای سبک و سریع روی ویندوز، مک (Apple Silicon و Intel) و لینوکس بدون نیاز به اینترنت، همراه با آپدیت خودکار و اشتراک‌گذاری روی شبکه داخلی دفتر.',
                    },
                    {
                      title: 'نسخه ابری حرفه‌ای (my.brandyar.com)',
                      body: 'دسترسی از هر جا و روی هر دستگاه، ۳۰ روز تست رایگان کامل، دستیار هوشمند با ۱۸ ابزار، لینک پرداخت آنلاین زیبال و انتقال دوطرفه با دسکتاپ.',
                    },
                    {
                      title: 'فروشگاه اینترنتی ۵ قالبه و پنل مشتری',
                      body: '۵ قالب آماده، صفحه‌ساز بلوکی، وبلاگ، نظرات تأییدشده، سئوی فنی، دامنه اختصاصی و پنل مشتری برای تأیید پیش‌فاکتور، پیگیری پروژه و پرداخت آنلاین.',
                    },
                    {
                      title: 'استودیو ترجمه زنده (Translation Studio)',
                      body: 'ابزار داخلی برای شخصی‌سازی اصطلاحات نرم‌افزار مطابق ادبیات شرکت شما یا اضافه کردن زبان‌های جدید کنار پشتیبانی کامل فارسی و تقویم شمسی.',
                    },
                    {
                      title: 'آرشیو مرکزی فایل‌ها (محلی و S3)',
                      body: 'پوشه‌بندی و نگهداری فایل‌ها متصل به مشتریان، قراردادها، پروژه‌ها و کالاها روی دیسک محلی یا فضای ابری S3 با رعایت کامل سطح دسترسی.',
                    },
                    {
                      title: 'API، وب‌هوک‌ها و یکپارچه‌سازی سازمانی',
                      body: 'کلیدهای API با مجوز محدود، ۵ رویداد وب‌هوک برای اتوماسیون، فرم‌های جذب سرنخ، استقرار اختصاصی متناسب با نیاز سازمان و اتصال به ابزارهای هوشمند.',
                    },
                  ]
                : [
                    {
                      title: 'Offline Desktop App & Office LAN',
                      body: 'Fast native binaries for Windows, macOS (Apple Silicon & Intel), and Linux with zero-setup local storage, signed updates via dl.brandyar.com, and Office LAN sharing.',
                    },
                    {
                      title: 'Pro Cloud Workspace (my.brandyar.com)',
                      body: 'Managed Cloud infrastructure, anywhere access, 30-day free trial, 18-tool AI Copilot, Stripe/PayPal payment links, and bidirectional Desktop transfers.',
                    },
                    {
                      title: '5-Theme Storefront & Customer Portal',
                      body: '5 editorial themes, modular section builder, built-in blog, verified reviews, server-injected SEO, custom domains, and a self-service Client Portal.',
                    },
                    {
                      title: 'Live Translation Studio',
                      body: 'Built-in studio for customizing business terminology or introducing additional languages dynamically on top of native LTR/RTL support.',
                    },
                    {
                      title: 'Central File Vault (Local & S3)',
                      body: 'Folder-structured versioned storage linked to customers, contracts, projects, and SKUs, supporting local disk or S3-compatible object storage with strict permissions.',
                    },
                    {
                      title: 'API Keys, Webhooks & Custom Deployment',
                      body: 'Scoped API Keys, 5 outbound webhook triggers for automation tools, public CRM lead forms, custom enterprise deployment, and AI agent integrations.',
                    },
                  ]
              ).map((item) => (
                <div key={item.title} className="rounded-[16px] bg-[#f5f5f7] p-7 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                  <h2 className="text-[19px] font-semibold leading-snug text-[#1d1d1f] dark:text-[#fafafa]">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-[14.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">{item.body}</p>
                </div>
              ))}
            </div>

            {/* 5 Built-in Storefront Themes Showcase */}
            <div className="mt-16 border-t border-black/[0.08] pt-14 dark:border-white/[0.08]">
              <h2 className="text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? '۵ قالب آماده فروشگاه‌ساز برندیار' : '5 Built-In Storefront Themes'}
              </h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {STOREFRONT_THEMES.map((theme) => (
                  <div key={theme.id} className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                    <h3 className="text-[15.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                      {theme.name[locale]}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                      {theme.style[locale]}
                    </p>
                    <p className="mt-3 border-t border-black/[0.06] pt-3 text-[12px] leading-relaxed text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#d4d4d8]">
                      {theme.bestFor[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <a
                href={CLOUD_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="emil-press inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0071e3] px-6 text-[14.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
              >
                {isFa ? 'شروع ۳۰ روز تست رایگان در my.brandyar.com' : 'Start 30-Day Trial on my.brandyar.com'}
              </a>
              <AppLink
                locale={locale}
                routeId="download"
                onNavigate={onNavigate}
                className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
              >
                <span>{isFa ? 'دانلود رایگان نسخه دسکتاپ' : 'Download Desktop Free'}</span>
                <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
              </AppLink>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
