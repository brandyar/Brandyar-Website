import { ArrowLeft, ArrowRight, Check, Download } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { CLOUD_APP_URL } from '../data/content';
import type { RouteId, SupportedLocale } from '../i18n/config';
import type { ReleaseManifest } from '../types/brandyar';

interface ChangelogViewProps {
  locale: SupportedLocale;
  release: ReleaseManifest;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

interface ReleaseEntry {
  version: string;
  date: { en: string; fa: string };
  tag: { en: string; fa: string };
  title: { en: string; fa: string };
  summary: { en: string; fa: string };
  highlights: { en: string[]; fa: string[] };
}

const RELEASE_HISTORY: ReleaseEntry[] = [
  {
    version: '1.0.9',
    date: { en: 'April 2026', fa: 'فروردین ۱۴۰۵' },
    tag: { en: 'Tasks, Calendar, 3-Level Scope & Live Sync', fa: 'کارتابل وظایف، دسترسی ۳ سطحی و همگام‌سازی زنده' },
    title: {
      en: 'Central Tasks & Smart Calendar, 3-Level Row-Level Data Scope, Real-Time Sync & Direct Manual Invoicing',
      fa: 'کارتابل مرکزی وظایف و تقویم رنگی، محدوده مشاهده داده ۳ سطحی، همگام‌سازی زنده و فاکتور دستی مستقیم',
    },
    summary: {
      en: 'Brandyar v1.0.9 unifies daily work and customer follow-ups in a dedicated Tasks & Calendar hub, upgrades Row-Level Data Scope to 3 server-enforced levels (own, department, or all), introduces real-time multi-user sync with zero page refresh, and adds direct manual invoicing plus editable Customer Value (LTV).',
      fa: 'نسخه ۱.۰.۹ برندیار کارتابل مرکزی وظایف و تقویم رنگی (شمسی و میلادی) را معرفی می‌کند، محدوده مشاهده داده را به ۳ سطح (فرد، دپارتمان، کل سازمان) ارتقا می‌دهد و همگام‌سازی لحظه‌ای چندکاربره، صدور فاکتور مستقیم بدون انبار و ویرایش ارزش مشتری (LTV) را در اختیار تیم‌ها قرار می‌دهد.',
    },
    highlights: {
      en: [
        'Central Tasks, Follow-ups & Smart Calendar: List, Kanban, and color-coded Jalali/Gregorian Calendar with Task Inspector, contextual quick follow-ups, "Delegated by Me", and one-step "Complete & Schedule Next Follow-up"',
        '3-Level Row-Level Data Scope (Own, HR Department, All Organization) enforced server-side across lists, tasks, global search, CSV exports, and AI Copilot, with creator-safe task deletion',
        'Real-Time Multi-User Sync: Changes made by teammates appear live across Pro Cloud and Office LAN with zero manual page refreshes',
        'Direct Manual / Ad-Hoc Invoicing (no Inventory catalog required), Editable Customer Value (LTV), and direct Won Deal to Quote / Sales Order conversion',
      ],
      fa: [
        'کارتابل مرکزی وظایف، پیگیری‌ها و تقویم رنگی (شمسی/میلادی) در سه نمای لیست، کانبان و تقویم با تب «سپرده‌شده توسط من»، ثبت سریع پیگیری و زنجیره «تکمیل و پیگیری بعدی»',
        'محدوده مشاهده داده در ۳ سطح (فقط خودش، دپارتمان خودش متصل به منابع انسانی، کل سازمان) با اعمال روی سرور در لیست‌ها، وظایف، جستجو، اکسل و دستیار هوش مصنوعی',
        'همگام‌سازی لحظه‌ای چندکاربره: تغییرات همکاران هم در نسخه ابری و هم روی شبکه داخلی دفتر (LAN) به‌صورت زنده و بدون نیاز به رفرش صفحه نمایش داده می‌شود',
        'صدور فاکتور مستقیم و دستی بدون نیاز به تعریف قبلی کالا در انبار + امکان ویرایش ارزش مشتری (LTV) و تبدیل مستقیم معامله برنده به پیش‌فاکتور یا سفارش',
      ],
    },
  },
  {
    version: '1.0.7',
    date: { en: 'December 2026', fa: 'آذر ۱۴۰۵' },
    tag: { en: 'Desktop, LAN & Sync', fa: 'دسکتاپ، شبکه دفتر و انتقال' },
    title: {
      en: 'Faster Office LAN synchronization & reliable Cloud ↔ Offline transfers',
      fa: 'بهبود سرعت شبکه داخلی دفتر (LAN) و پایداری انتقال دوطرفه ابری و آفلاین',
    },
    summary: {
      en: 'Focused on rock-solid local performance for Windows, macOS, and Linux offices over Wi-Fi LAN (legacy v1.0.9 and earlier 2–3 seat setups retain their access), plus smoother workspace transfers to and from Pro Cloud.',
      fa: 'تمرکز این نسخه روی پایداری بیشتر در دفاتر استفاده‌کننده از شبکه داخلی دفتر (نصب‌های قدیمی‌تر نسخه ۱.۰.۹ و قبل‌تر با ۲ یا ۳ کاربر دسترسی خود را حفظ می‌کنند) و انتقال مطمئن‌تر اطلاعات بین نسخه دسکتاپ و نسخه ابری بوده است.',
    },
    highlights: {
      en: [
        'One-click Office LAN Host/Client reconnection when office Wi-Fi refreshes',
        'Stricter server-side enforcement of row-level data privacy across search and AI tools',
        'Improved Cloud ↔ Offline workspace snapshot transfers with clear progress feedback',
        'Updated signed desktop installers for Windows, macOS (Apple Silicon & Intel), and Linux',
      ],
      fa: [
        'اتصال مجدد سریع‌تر سیستم‌های همکار به کامپیوتر میزبان در شبکه داخلی دفتر (LAN)',
        'تقویت اعمال تفکیک دسترسی کارشناسان فروش در جستجوها، گزارش‌ها و دستیار هوشمند',
        'بهبود فرآیند انتقال دوطرفه اطلاعات میان نسخه آفلاین دسکتاپ و نسخه ابری Pro',
        'به‌روزرسانی نصاب‌های رسمی و امضاشده برای ویندوز، مک (Apple Silicon و Intel) و لینوکس',
      ],
    },
  },
  {
    version: '1.0.6',
    date: { en: 'November 2026', fa: 'آبان ۱۴۰۵' },
    tag: { en: 'AI Copilot, MCP & Automation', fa: 'دستیار هوشمند، MCP و اتوماسیون' },
    title: {
      en: '18 permission-aware AI Copilot tools, 6-tool MCP Server & 1-click Test Run',
      fa: '۱۸ ابزار عملیاتی دستیار هوشمند، سرور بومی MCP و تست یک‌کلیک اتوماسیون',
    },
    summary: {
      en: 'Expanded operational automation and introduced audited AI workflows that strictly obey every user role and sales rep privacy rule.',
      fa: 'گسترش موتور اتوماسیون با گزارش اجرای کامل و معرفی دستیار هوشمند عملیاتی که تمام مجوزها و سطح دسترسی کارمندان را رعایت می‌کند.',
    },
    highlights: {
      en: [
        '10 live read tools and 8 audited action tools inside Pro Cloud AI Copilot',
        'Native 6-tool JSON-RPC MCP Server for Claude Desktop, Cursor, and enterprise AI agents',
        '5 real event triggers (order.confirmed, deal.won, invoice.paid, stock.low, lead.captured) with 1-click Test Run',
        'Scoped API Keys with instant one-click revocation for Enterprise workspaces',
      ],
      fa: [
        '۱۰ ابزار گزارش‌گیری زنده و ۸ ابزار ثبت و اقدام در دستیار هوشمند نسخه ابری',
        'سرور بومی MCP با ۶ ابزار استاندارد برای اتصال به Claude Desktop و Cursor در نسخه سازمانی',
        '۵ رویداد واقعی اتوماسیون همراه با ارسال وب‌هوک به n8n، تست یک‌کلیک و گزارش کامل اجرا',
        'کلیدهای API محدودشده با قابلیت غیرفعال‌سازی فوری در نسخه سازمانی',
      ],
    },
  },
  {
    version: '1.0.5',
    date: { en: 'October 2026', fa: 'مهر ۱۴۰۵' },
    tag: { en: 'Finance, Tax & Storefront', fa: 'مالی، مالیات و فروشگاه‌ساز' },
    title: {
      en: '5-Theme Storefront Builder, Customer Portal & Complete Regional Tax Compliance',
      fa: 'فروشگاه‌ساز ۵ قالبه متصل به انبار، پنل مشتریان و تکمیل امکانات مالیاتی ایران',
    },
    summary: {
      en: 'Connected multi-warehouse inventory directly to 5 built-in editorial and B2B online storefront themes, alongside complete regional tax and payment settlement.',
      fa: 'اتصال مستقیم انبارداری چندانباره به ۵ قالب آماده فروشگاه آنلاین و عمده‌فروشی همراه با درگاه پرداخت آنلاین، چک صیادی و آماده‌سازی سامانه مؤدیان.',
    },
    highlights: {
      en: [
        '5 built-in Storefront themes (including B2B Supply Catalog) with custom domain support',
        'Customer Self-Service Portal for order status, PDF invoice downloads, and online payment',
        'PEPPOL BIS 3.0 UBL 2.1 XML export, EU VAT Reverse Charge, UAE TRN, and Saudi ZATCA TLV QR',
        'Native Stripe & PayPal payment links with exact-cent multi-currency FX gain/loss journals',
      ],
      fa: [
        '۵ قالب آماده فروشگاهی (شامل قالب کاتالوگ عمده‌فروشی B2B) با قابلیت اتصال دامنه اختصاصی',
        'پنل اختصاصی مشتریان برای پیگیری سفارش، دریافت فاکتور چاپی و تسویه آنلاین',
        'دفتر چک صیادی ۶ مرحله‌ای، تقویم کامل شمسی و تولید شناسه ۲۲ کاراکتری استاندارد سامانه مؤدیان',
        'اتصال مستقیم درگاه پرداخت آنلاین زیبال (شتاب) روی فاکتورها و فروشگاه آنلاین',
      ],
    },
  },
  {
    version: '1.0.0',
    date: { en: 'September 2026', fa: 'شهریور ۱۴۰۵' },
    tag: { en: 'Unified Launch', fa: 'انتشار پایه یکپارچه' },
    title: {
      en: 'All 14 toggleable features, 5 starter templates & tiered commission payroll',
      fa: 'انتشار ۱۴ بخش امکانات یکپارچه، ۵ قالب آماده شروع کار و پورسانت پلکانی فروش',
    },
    summary: {
      en: 'Launched the complete unified workspace uniting CRM, combined product + service sales, multi-warehouse inventory, projects, contracts, 12-part double-entry finance, and HR commissions.',
      fa: 'انتشار هسته یکپارچه برندیار برای اتصال هم‌زمان CRM، فروش کالا و خدمات، انبار چندانباره، پروژه، قرارداد، ۱۲ بخش حسابداری دوبل و محاسبه پورسانت فروش.',
    },
    highlights: {
      en: [
        '14 toggleable workspace features with 5 ready-to-use onboarding templates',
        'Combined product + service orders updating warehouse stock, projects, and accounting together',
        '12 double-entry finance tools enforcing strict Debit === Credit balance',
        'HR Payroll supporting Fixed Salary, Pure Commission, and Base + Tiered Commission',
      ],
      fa: [
        '۱۴ بخش امکانات قابل فعال و غیرفعال‌سازی همراه با ۵ قالب آماده شروع کار بدون شلوغی منوها',
        'ثبت هم‌زمان کالا و خدمات در یک سفارش با به‌روزرسانی خودکار انبار، پروژه و حسابداری',
        '۱۲ بخش حسابداری دوبل با تراز قطعی بدهکار و بستانکار و گزارش سود و زیان لحظه‌ای',
        'محاسبه خودکار ۳ مدل حقوقی و پورسانت ساده، پلکانی تصاعدی و کل فروش با فیش حقوقی چاپی',
      ],
    },
  },
];

export function ChangelogView({ locale, release, onNavigate }: ChangelogViewProps) {
  const isFa = locale === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;

  const formattedPubDate = (() => {
    const parsed = Date.parse(release.pub_date);
    if (Number.isNaN(parsed)) return '';
    return new Intl.DateTimeFormat(isFa ? 'fa-IR' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(parsed));
  })();

  return (
    <div className="bg-white dark:bg-[#09090b]">
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {isFa ? 'تغییرات و انتشار نسخه‌ها' : 'Product Changelog & Releases'}
            </p>
            <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
              {isFa ? 'تازه‌های برندیار در هر نسخه.' : 'What is new in Brandyar.'}
            </h1>
            <p className="mt-4 text-[17px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
              {isFa
                ? 'فهرست شفاف به‌روزرسانی‌های نسخه دسکتاپ آفلاین، شبکه دفتر و نسخه ابری برندیار. آخرین نسخه رسمی به‌صورت زنده از سرور انتشار دریافت می‌شود.'
                : 'A transparent log of improvements across Brandyar Offline Desktop, Office LAN, Pro Cloud, and Enterprise. Latest desktop release details sync live from dl.brandyar.com.'}
            </p>
          </div>

          {/* Live Latest Release Spotlight */}
          <div className="mt-12 rounded-[16px] bg-[#f5f5f7] p-8 sm:p-10 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#0071e3]/10 px-3 py-1 text-[12px] font-semibold text-[#0071e3] dark:bg-[#2997ff]/15 dark:text-[#4aa8ff]">
                  {isFa ? 'آخرین نسخه منتشرشده' : 'Latest Live Release'}
                </span>
                <h2 className="mt-3 text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[32px]">
                  {isFa ? 'برندیار دسکتاپ' : 'Brandyar Desktop'}{' '}
                  <span dir="ltr" className="font-mono-code">
                    v{release.version}
                  </span>
                </h2>
                {formattedPubDate && (
                  <p className="mt-1 text-[13.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {isFa ? `تاریخ انتشار: ${formattedPubDate}` : `Published ${formattedPubDate}`}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <AppLink
                  locale={locale}
                  routeId="download"
                  onNavigate={onNavigate}
                  className="emil-press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0071e3] px-5 text-[14px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                >
                  <Download className="h-4 w-4" />
                  <span>{isFa ? 'دانلود این نسخه' : 'Download Installer'}</span>
                </AppLink>
                <a
                  href={CLOUD_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="emil-press inline-flex min-h-[44px] items-center rounded-full bg-white px-5 text-[14px] font-medium text-[#1d1d1f] ring-1 ring-black/10 hover:bg-[#f5f5f7] dark:bg-white/[0.08] dark:text-[#fafafa] dark:ring-white/[0.12] dark:hover:bg-white/[0.14]"
                >
                  {isFa ? 'تست رایگان ابری' : 'Try Cloud Free'}
                </a>
              </div>
            </div>

            {release.notes && (
              <p className="mt-6 border-t border-black/[0.07] pt-5 text-[15px] leading-[1.7] text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#e4e4e7]">
                {release.notes}
              </p>
            )}
          </div>

          {/* Chronological Release Timeline */}
          <div className="mt-16 divide-y divide-black/[0.08] border-t border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
            {RELEASE_HISTORY.map((entry) => (
              <article key={entry.version} className="grid gap-6 py-12 md:grid-cols-12">
                <div className="md:col-span-3">
                  <span
                    dir="ltr"
                    className="font-mono-code inline-block text-[18px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]"
                  >
                    v{entry.version}
                  </span>
                  <p className="mt-1 text-[13.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {entry.date[locale]}
                  </p>
                  <p className="mt-2 text-[12px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                    {entry.tag[locale]}
                  </p>
                </div>

                <div className="md:col-span-9">
                  <h2 className="text-[22px] font-semibold leading-snug tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                    {entry.title[locale]}
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-[1.72] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {entry.summary[locale]}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-[14.5px] leading-[1.68] text-[#1d1d1f] dark:text-[#e4e4e7]">
                    {entry.highlights[locale].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Related Next Steps */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] pt-8 dark:border-white/[0.08]">
            <AppLink
              locale={locale}
              routeId="download"
              onNavigate={onNavigate}
              className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
            >
              <span>{isFa ? 'مشاهده همه نصاب‌های دسکتاپ' : 'View all desktop installers'}</span>
              <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
            </AppLink>
            <AppLink
              locale={locale}
              routeId="docs-api"
              onNavigate={onNavigate}
              className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
            >
              <span>{isFa ? 'فید JSON انتشار نسخه‌ها (API)' : 'Desktop Release JSON API'}</span>
              <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
