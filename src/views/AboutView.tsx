import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { ARCHITECTURE_STATS, CLOUD_APP_URL, FAQ_ITEMS } from '../data/content';
import type { RouteId, SupportedLocale } from '../i18n/config';

interface AboutViewProps {
  locale: SupportedLocale;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

export function AboutView({ locale, onNavigate }: AboutViewProps) {
  const isFa = locale === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);

  const principles = isFa
    ? [
        {
          num: '۰۱.',
          title: 'یکپارچگی واقعی از فروش تا حسابداری',
          body: 'به‌جای اینکه برای CRM، انبار، حسابداری، پروژه و فروشگاه اینترنتی پنج نرم‌افزار جدا و چند فایل اکسل داشته باشید، در برندیار همه چیز به هم وصل است و با ثبت هر سفارش، تمام بخش‌ها خودکار به‌روز می‌شوند.',
        },
        {
          num: '۰۲.',
          title: 'ساخته‌شده برای نیاز واقعی کسب‌وکارهای ایرانی',
          body: 'محیط راست‌به‌چپ تمیز، تقویم شمسی کامل، حسابداری دقیق تومانی و ریالی، دفتر چک صیادی با ۶ وضعیت، درگاه پرداخت آنلاین زیبال و شناسه ۲۲ کاراکتری سامانه مؤدیان از ابتدا بخشی از خود نرم‌افزار بوده‌اند.',
        },
        {
          num: '۰۳.',
          title: 'مالکیت کامل اطلاعات و آزادی انتخاب',
          body: 'اطلاعات شرکت شما نباید در یک سرویس ابری قفل شود. می‌توانید رایگان و آفلاین روی کامپیوتر یا شبکه داخلی دفتر کار کنید، با نسخه ابری از همه‌جا متصل شوید یا روی سرور اختصاصی خودتان نصب کنید، و هر وقت خواستید اطلاعات را بین این دو منتقل نمایید.',
        },
        {
          num: '۰۴.',
          title: 'محیط ساده و آرام، کنار امنیت جدی',
          body: 'ظاهر خلوت و راحت برندیار باعث می‌شود تیم فروش، انبار و مالی سریع با آن کار کنند؛ در حالی که پشت صحنه، حسابداری دوبل دقیق، تفکیک مشتریان هر کارشناس و گزارش کامل تاریخچه تغییرات از کسب‌وکار شما محافظت می‌کند.',
        },
      ]
    : [
        {
          num: '01.',
          title: 'One Unified Core (14 Connected Features)',
          body: 'Instead of gluing CRM, inventory, accounting, projects, payroll, and online stores together with fragile spreadsheets, Brandyar runs one unified platform updating every department together in real time.',
        },
        {
          num: '02.',
          title: 'Built for Multi-Currency & Regional Tax Compliance',
          body: 'Exact-cent multi-currency accounting with automatic realized FX gain/loss journals, EU PEPPOL BIS 3.0 UBL 2.1 XML, EU Reverse Charge, UAE TRN, KSA ZATCA TLV QR, and native Stripe & PayPal rails.',
        },
        {
          num: '03.',
          title: 'True Data Ownership & Zero Cloud Lock-In',
          body: 'Your business records should never be held hostage. Run free and offline on Desktop, collaborate over Office LAN, launch on Pro Cloud, or self-host via Docker, moving full workspace backups freely.',
        },
        {
          num: '04.',
          title: 'Server-Authoritative Privacy & Editorial Calm',
          body: 'Quiet, uncluttered usability paired with strict Debit === Credit double-entry accounting, server-enforced sales rep privacy across UI and AI Copilot, and immutable audit trails.',
        },
      ];

  const transparencyPoints = isFa
    ? [
        '۱۴ بخش امکانات قابل انتخاب با ۵ الگوی آماده شروع کار (خدماتی، فروشگاهی، اجرایی، کامل و دلخواه).',
        'نسخه وب واکنش‌گرا در مرورگر موبایل و تبلت + نرم‌افزار رسمی دسکتاپ برای ویندوز، مک و لینوکس.',
        'پشتیبانی کامل از سامانه مؤدیان، دفتر چک صیادی، خزانه‌داری و خروجی اکسل و بکاپ کامل در هر لحظه.',
        'دستیار هوشمند با ۱۸ ابزار در نسخه ابری + سرور MCP با ۶ ابزار و ۵ رویداد وب‌هوک برای اتصال به ابزارهای بیرونی.',
      ]
    : [
        '14 toggleable workspace features backed by 5 built-in onboarding templates (Service, Commerce, Operations, Full, Custom).',
        'Responsive web experience for mobile & tablet browsers plus official signed Desktop apps for Windows, macOS, and Linux.',
        'Server-side e-invoicing generators (PEPPOL BIS 3.0 UBL XML, ZATCA TLV Base64 QR, EU Reverse Charge) plus full CSV and backup exports.',
        '18 audited AI Copilot tools on Cloud + 6 live JSON-RPC MCP tools and 5 outbound webhook triggers for n8n, Zapier, and custom apps.',
      ];

  return (
    <div className="bg-white dark:bg-[#09090b]">
      {/* Opening Statement */}
      <section className="py-20 sm:py-28 dark:bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(255,255,255,0.045),transparent_70%)]">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {isFa ? 'درباره برندیار' : 'About Brandyar'}
            </p>
            <h1 className="mt-3 text-[36px] font-semibold leading-[1.1] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[54px]">
              {isFa
                ? 'ساخته‌شده برای نظم روزمره کسب‌وکار و مالکیت واقعی اطلاعات.'
                : 'Built for operational calm and true data ownership.'}
            </h1>
            <p className="mt-6 text-[18px] leading-[1.68] text-[#6e6e73] dark:text-[#a1a1aa]">
              {isFa
                ? 'برندیار یک نرم‌افزار یکپارچه مدیریت کسب‌وکار است که فاصله بین CRM، انبارداری، مدیریت پروژه، حقوق و پورسانت، فروشگاه اینترنتی و حسابداری دوبل را از بین می‌برد و به شما آزادی می‌دهد بین نسخه ابری، آفلاین و شبکه داخلی دفتر انتخاب کنید.'
                : 'Brandyar is a unified modular Business Operating System built to replace disconnected CRMs, stock spreadsheets, task boards, commission sheets, online stores, and legacy accounting, giving teams full freedom across Cloud, Offline Desktop, Office LAN, and Self-Hosted Docker.'}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-black/[0.08] pt-10 dark:border-white/[0.08] lg:grid-cols-4">
            {ARCHITECTURE_STATS.map((stat) => (
              <div key={stat.value.en}>
                <p className="text-[24px] font-semibold text-[#1d1d1f] tabular-nums dark:text-[#fafafa] sm:text-[28px]">
                  {stat.value[locale]}
                </p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1aa]">
                  {stat.label[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Four Principles */}
      <section className="bg-[#f5f5f7] py-20 sm:py-28 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11]">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <h2 className="text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[38px]">
            {isFa ? 'چهار اصل طراحی در برندیار' : 'Our Core Product Principles'}
          </h2>

          <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.num} className="border-t border-black/[0.08] pt-6 dark:border-white/[0.08]">
                <span className="text-[12.5px] font-semibold text-[#0071e3] tabular-nums dark:text-[#2997ff]">
                  {p.num}
                </span>
                <h3 className="mt-2 text-[22px] font-semibold leading-snug text-[#1d1d1f] dark:text-[#fafafa]">
                  {p.title}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.68] text-[#6e6e73] dark:text-[#a1a1aa]">
                  {p.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-[24px] bg-white p-8 sm:p-10 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.08]">
            <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
              {isFa ? 'شفافیت کامل' : 'Product Transparency'}
            </p>
            <h3 className="mt-2 text-[22px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
              {isFa ? 'امکاناتی که همین امروز آماده استفاده هستند' : 'What ships in production today'}
            </h3>
            <ul className="mt-5 grid gap-3.5 text-[14.5px] leading-[1.68] text-[#1d1d1f] dark:text-[#e4e4e7] md:grid-cols-2">
              {transparencyPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Authentic FAQs */}
      <section className="bg-white py-20 sm:py-28 dark:bg-[#09090b]">
        <div className="mx-auto max-w-[840px] px-5 sm:px-8">
          <h2 className="text-center text-[30px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[38px]">
            {isFa ? 'سوالات پرتکرار درباره برندیار' : 'Key Questions About Brandyar'}
          </h2>

          <div className="mt-12 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
            {FAQ_ITEMS.map((item) => {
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
                      className={`h-5 w-5 shrink-0 text-[#6e6e73] transition-transform duration-[200ms] ease-[var(--ease-out)] dark:text-[#a1a1aa] ${
                        isOpen ? 'rotate-180 text-[#0071e3] dark:text-[#2997ff]' : ''
                      }`}
                    />
                  </button>
                  <div className="emil-accordion" data-open={isOpen}>
                    <div className="emil-accordion-inner">
                      <p className="pt-3.5 text-[15px] leading-[1.72] text-[#6e6e73] dark:text-[#a1a1aa]">
                        {item.answer[locale]}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Contact & Next Step Band */}
      <section className="bg-black py-20 text-white dark:border-t dark:border-white/[0.08] dark:bg-[#050507]">
        <div className="mx-auto flex max-w-[1120px] flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-[28px] font-semibold tracking-tight sm:text-[36px]">
              {isFa ? 'آماده آشنایی نزدیک‌تر با برندیار هستید؟' : 'Ready to experience Brandyar firsthand?'}
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#a1a1a6]">
              {isFa
                ? 'نسخه ابری را ۳۰ روز رایگان تست کنید، دسکتاپ آفلاین را دریافت نمایید یا جلسه معرفی رزرو کنید.'
                : 'Try Pro Cloud free for 30 days, download Offline Desktop, or schedule a tailored demo.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <AppLink
              locale={locale}
              routeId="demo"
              onNavigate={onNavigate}
              className="emil-press inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#0071e3] px-6 text-[14.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
            >
              {isFa ? 'درخواست دمو' : 'Request Demo'}
            </AppLink>
            <a
              href={CLOUD_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#2997ff] hover:underline"
            >
              <span>{isFa ? 'شروع ۳۰ روز تست رایگان ابری' : 'Start 30-Day Free Trial'}</span>
              <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
