import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { ProductFrame } from '../components/ProductFrame';
import { AUDIENCE_TABS, ONBOARDING_TEMPLATES } from '../data/content';
import type { RouteId, SupportedLocale } from '../i18n/config';

type SolutionsRouteId = 'solutions-business-type' | 'solutions-business-need';

interface SolutionsViewProps {
  locale: SupportedLocale;
  routeId: SolutionsRouteId;
  activeHash?: string;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

export function SolutionsView({
  locale,
  routeId,
  activeHash,
  onNavigate,
}: SolutionsViewProps) {
  const isFa = locale === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;

  const resolveInitialType = () => {
    const clean = (activeHash || '').replace(/^#/, '');
    if (AUDIENCE_TABS.some((t) => t.id === clean)) {
      return clean;
    }
    return AUDIENCE_TABS[0].id;
  };

  const [selectedTypeId, setSelectedTypeId] = useState(resolveInitialType);

  useEffect(() => {
    const clean = (activeHash || '').replace(/^#/, '');
    if (routeId === 'solutions-business-type' && AUDIENCE_TABS.some((t) => t.id === clean)) {
      setSelectedTypeId(clean);
    }
  }, [activeHash, routeId]);

  const activeAudience =
    AUDIENCE_TABS.find((t) => t.id === selectedTypeId) || AUDIENCE_TABS[0];

  const businessNeeds = isFa
    ? [
        {
          id: 'sales-privacy',
          index: '۰۱.',
          kicker: 'مدیریت تیم فروش، دپارتمان‌ها و پورسانت',
          title: 'محدوده مشاهده داده در ۳ سطح (فرد، دپارتمان، کل سازمان)',
          summary:
            'دسترسی کاربران فقط محدود به ماژول‌ها نیست. برای هر نقش یا عضو تعیین کنید که «فقط اطلاعات خودش»، «اطلاعات دپارتمان خودش» (متصل به چارت منابع انسانی) یا «کل سازمان» را ببیند. این محدودیت در سمت سرور روی لیست‌ها، وظایف، جستجو، خروجی اکسل و حتی دستیار هوش مصنوعی اعمال می‌شود.',
          points: [
            'اعمال ۳ سطح دسترسی (فقط خودش، دپارتمان خودش، کل سازمان) روی سرور با حذف امن وظایف',
            'فیلتر همه گزارش‌ها بر اساس کارشناس یا دپارتمان، پیش‌بینی فروش ماهانه و کارتابل پیگیری‌ها',
            'اتصال مستقیم فروش‌های تأییدشده هر کارشناس به محاسبه خودکار پورسانت پلکانی در فیش حقوقی',
          ],
          ctaRoute: 'module-crm' as RouteId,
          ctaLabel: 'مشاهده امکانات CRM و منابع انسانی',
        },
        {
          id: 'offline-lan',
          index: '۰۲.',
          kicker: 'ادامه کار بدون نیاز به اینترنت',
          title: 'کار صددرصد آفلاین و همگام‌سازی لحظه‌ای شبکه داخلی دفتر',
          summary:
            'قطع اینترنت نباید فروش، صدور فاکتور، انبار و حسابداری شرکت را متوقف کند. نسخه دسکتاپ برندیار بدون نیاز به اینترنت و بدون نصب هیچ سرور جداگانه‌ای کار می‌کند و روی شبکه داخلی دفتر (LAN) تغییرات همکاران به‌صورت زنده و بدون نیاز به رفرش صفحه نمایش داده می‌شود.',
          points: [
            'همگام‌سازی لحظه‌ای چندکاربره: تغییرات همکاران روی شبکه داخلی دفتر (پرو آفلاین) و کلود بدون رفرش صفحه نمایش داده می‌شود',
            'شروع تک‌کاربره رایگان (Free) یا لایسنس آفلاین امضاشده پرو (۱۰ تا ۲۵ کاربر، ماهانه یا سالانه با ۱۴ روز دوره تنفس)',
            'انتقال کامل و دوطرفه اطلاعات هر زمان قصد مهاجرت به نسخه ابری (یا برگشت به آفلاین) را داشتید',
          ],
          ctaRoute: 'download' as RouteId,
          ctaLabel: 'دانلود رایگان نسخه دسکتاپ',
        },
        {
          id: 'double-entry',
          index: '۰۳.',
          kicker: 'شفافیت مالی، فاکتور دستی مستقیم و مالیات',
          title: 'جایگزینی اکسل با ۱۲ بخش حسابداری دوبل واقعی، فاکتور مستقیم و سامانه مؤدیان',
          summary:
            'برندیار ۱۲ بخش کامل مالی از فاکتور تومانی (شامل صدور فاکتور مستقیم و دستی بدون نیاز به تعریف کالا در انبار)، خزانه‌داری و ۶ وضعیت چک صیادی تا کدینگ حساب‌ها، دفتر کل تراز (بدهکار = بستانکار)، سود و زیان، ترازنامه و شناسه ۲۲ کاراکتری سامانه مؤدیان را یکجا در اختیار شما می‌گذارد.',
          points: [
            'صدور فاکتور مستقیم و دستی بدون نیاز به تعریف قبلی کالا در انبار + امکان ویرایش ارزش مشتری (مناسب کسب‌وکارهای خدماتی)',
            'ثبت خودکار اسناد حسابداری دوبل به‌محض تأیید سفارش، دریافت پول، مرجوعی یا ثبت هزینه',
            'پیگیری ۶ وضعیت چک‌های صیادی + تقویم کامل شمسی و درگاه پرداخت آنلاین زیبال',
          ],
          ctaRoute: 'product-modules' as RouteId,
          ctaLabel: 'بررسی ۱۲ بخش مالی',
        },
        {
          id: 'hybrid-ops',
          index: '۰۴.',
          kicker: 'فروش هم‌زمان کالا و خدمات',
          title: 'اتصال مستقیم فروش کالا، کسر انبار، اجرای پروژه و پورسانت',
          summary:
            'کسب‌وکارهایی که هم کالا یا تجهیزات می‌فروشند و هم نصب، اجرا یا خدمات پشتیبانی دارند دیگر نیازی به دو نرم‌افزار جدا ندارند. با تأیید یک سفارش، موجودی از انبار انتخابی کم می‌شود، پروژه اجرا خودکار ساخته می‌شود و آخر ماه پورسانت فروشنده محاسبه می‌گردد.',
          points: [
            'تعریف کالا با تنوع (سایز و رنگ)، چند انبار، انتقال بین انبارها و سفارش خرید از تأمین‌کننده',
            'ثبت زمان کارکرد تیم، قراردادهای مرحله‌ای با صدور یک‌کلیک فاکتور هر قسط و فاکتورهای دوره‌ای',
            '۳ مدل حقوقی و محاسبه خودکار پورسانت ثابت یا پلکانی با کسر خودکار مساعده‌ها در فیش حقوقی',
          ],
          ctaRoute: 'product-overview' as RouteId,
          ctaLabel: 'مشاهده چرخه ۵ مرحله‌ای فروش تا حسابداری',
        },
        {
          id: 'storefront-portal',
          index: '۰۵.',
          kicker: 'فروشگاه اینترنتی ۵ قالبه و پنل مشتری (نسخه ابری)',
          title: 'فروشگاه آنلاین متصل به انبار بدون وردپرس + پنل پرداخت مشتریان',
          summary:
            'به‌جای دردسرهای همگام‌سازی افزونه‌های فروشگاهی، کاتالوگ برندیار را مستقیم با ۵ قالب آماده (مینیمال، مجله‌ای، عمده‌فروشی B2B، آتلیه تیره و ارگانیک) روی دامنه اختصاصی خودتان منتشر کنید و به مشتریان پنل اختصاصی تأیید پیش‌فاکتور و پرداخت آنلاین بدهید.',
          points: [
            'به‌روزرسانی لحظه‌ای موجودی انبار و قیمت در فروشگاه اینترنتی و ثبت مستقیم سفارش در حسابداری',
            'صفحه‌ساز بلوکی، وبلاگ داخلی، نظرات تأییدشده خریداران و تنظیمات سئوی فنی',
            'پنل اختصاصی مشتری برای پیگیری سفارش یا پروژه و پرداخت آنلاین مستقیم با درگاه زیبال',
          ],
          ctaRoute: 'pricing' as RouteId,
          ctaLabel: 'مقایسه نسخه ابری و ۳۰ روز تست رایگان',
        },
      ]
    : [
        {
          id: 'sales-privacy',
          index: '01.',
          kicker: '3-Level Data Scope & Commission Payroll',
          title: '3-Level Row-Level Data Scope (Own, Department, Organization)',
          summary:
            'Go beyond module permissions. Scope any role or teammate to "Own Records", "Own HR Department", or "All Organization", enforced server-side across lists, tasks, search, CSV exports, and AI Copilot, with creator-safe task deletion.',
          points: [
            'Server-enforced Own, HR Department, or All Organization visibility that cannot be bypassed via browser or AI prompts',
            'Department managers see their team records cleanly while executives keep full organization-wide visibility',
            'Confirmed rep orders feed directly into flat, marginal, or non-marginal payroll commission tiers',
          ],
          ctaRoute: 'product-modules' as RouteId,
          ctaLabel: 'Explore CRM & HR Payroll',
        },
        {
          id: 'offline-lan',
          index: '02.',
          kicker: 'Zero-Internet Business Continuity',
          title: '100% Offline Execution & Real-Time Multi-User Office LAN Sync',
          summary:
            'Internet downtime should never halt invoicing, inventory, or accounting. Brandyar’s Desktop app runs 100% offline with zero manual server setup and activates Host Mode over office Wi-Fi/Ethernet so teammate changes appear live with zero manual page refreshes.',
          points: [
            'Real-Time Multi-User Sync: Changes made by teammates appear live across Office LAN (Pro Offline) and Cloud with zero manual page refreshes',
            'Forever free solo offline (Free) or signed monthly/annual Pro (Offline) license for 10 to 25 office teammates (14-day grace)',
            'Confirmed bidirectional Cloud ↔ Offline transfer whenever your team expands remotely',
          ],
          ctaRoute: 'download' as RouteId,
          ctaLabel: 'Download Free Desktop',
        },
        {
          id: 'double-entry',
          index: '03.',
          kicker: 'Financial Rigor, Direct Invoicing & Regional Tax',
          title: 'Replace Fragile Spreadsheets with 12-Part Double-Entry Finance',
          summary:
            'Brandyar delivers 12 complete Finance tools, including direct manual/ad-hoc invoicing without pre-entering inventory products, Bank/Cash/POS Treasury, 6-state Checks, Chart of Accounts, immutable General Ledger (Debit === Credit), live P&L, Balance Sheet, and multi-currency FX.',
          points: [
            'Issue direct manual/ad-hoc invoices without pre-entering inventory products, plus editable customer value (LTV), ideal for service teams',
            'Automatic balanced journal postings on order confirmation, settlements, returns, and vendor bills',
            'Server-side PEPPOL BIS 3.0 UBL 2.1 XML, EU Reverse Charge, UAE TRN & KSA ZATCA TLV QR',
          ],
          ctaRoute: 'product-modules' as RouteId,
          ctaLabel: 'Inspect 12 Finance tools',
        },
        {
          id: 'hybrid-ops',
          index: '04.',
          kicker: 'Hybrid Product + Service Operations',
          title: 'Unite Multi-Warehouse Stock, Delivery Projects & Rep Commissions',
          summary:
            'Businesses selling both physical products and installation or retainer services no longer need disconnected tools. Confirming one hybrid order deducts warehouse Kardex stock, spawns a linked delivery project, posts balanced accounting, and accrues sales commission.',
          points: [
            'Unified SKU/variant catalog, inter-warehouse transfers, low-stock alerts & supplier POs',
            'Kanban/List/Timeline projects, live billable timers & 6-state Contracts with Milestone billing',
            '3 HR compensation models and 3 commission engines printing itemized monthly payslips',
          ],
          ctaRoute: 'product-overview' as RouteId,
          ctaLabel: 'See the 5-step connected flow',
        },
        {
          id: 'storefront-portal',
          index: '05.',
          kicker: '5-Theme Storefront & Client Portal (Pro Cloud)',
          title: 'Zero-Plugin Inventory-Synced Storefront & Self-Service Portal',
          summary:
            'Stop fighting fragile e-commerce sync plugins. Publish Brandyar’s catalog directly on your custom domain using 5 built-in editorial themes (Minimal Studio, Editorial Retail, B2B Supply Catalog, Luxury Atelier Dark, Artisan & Organic) alongside a self-service Customer Portal.',
          points: [
            'Live warehouse stock and catalog pricing synced natively to Sales & Double-Entry Finance',
            'Modular Page Builder, built-in Blog, verified Customer Reviews & server-injected SEO',
            'Customer Portal for quote approval, project/order tracking, and Stripe/PayPal online pay',
          ],
          ctaRoute: 'pricing' as RouteId,
          ctaLabel: 'Compare Pro Cloud & 30-day trial',
        },
      ];

  return (
    <div className="bg-white dark:bg-[#09090b]">
      {/* Quiet Apple Sub-Navigation Bar */}
      <div className="border-b border-black/[0.06] bg-[#f5f5f7]/75 dark:border-white/[0.08] dark:bg-[#0f0f11]/85">
        <div className="mx-auto flex max-w-[1120px] items-center gap-6 overflow-x-auto px-5 py-3 sm:px-8">
          <span className="shrink-0 text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
            {isFa ? 'راهکارها' : 'Solutions'}
          </span>
          <span className="h-3.5 w-px shrink-0 bg-black/15 dark:bg-white/15" aria-hidden="true" />
          <nav aria-label="Solutions sections" className="flex items-center gap-6">
            <AppLink
              locale={locale}
              routeId="solutions-business-type"
              onNavigate={onNavigate}
              className={`shrink-0 whitespace-nowrap text-[13px] transition-colors ${
                routeId === 'solutions-business-type'
                  ? 'font-semibold text-[#0071e3] dark:text-[#2997ff]'
                  : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
              }`}
            >
              {isFa ? 'بر اساس نوع کسب‌وکار' : 'By Business Type'}
            </AppLink>
            <AppLink
              locale={locale}
              routeId="solutions-business-need"
              onNavigate={onNavigate}
              className={`shrink-0 whitespace-nowrap text-[13px] transition-colors ${
                routeId === 'solutions-business-need'
                  ? 'font-semibold text-[#0071e3] dark:text-[#2997ff]'
                  : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
              }`}
            >
              {isFa ? 'بر اساس نیاز کسب‌وکار' : 'By Business Need'}
            </AppLink>
          </nav>
        </div>
      </div>

      {/* =====================================================================
          1. BY BUSINESS TYPE
         ===================================================================== */}
      {routeId === 'solutions-business-type' && (
        <>
          <section className="py-20 sm:py-28">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                  {isFa ? 'راهکارها · بر اساس نوع کسب‌وکار' : 'Solutions · By Business Type'}
                </p>
                <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
                  {isFa
                    ? 'ساخته‌شده بر اساس روش واقعی کار کسب‌وکار شما.'
                    : 'Shaped around how your industry actually runs.'}
                </h1>
              </div>

              {/* Brandyar signature single-row Apple pill segmented control */}
              <div className="mt-9 flex justify-center">
                <div
                  role="tablist"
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
                        onClick={() => {
                          setSelectedTypeId(tab.id);
                          onNavigate('solutions-business-type', tab.id);
                        }}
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
                  <h2 className="mt-2.5 text-[28px] font-semibold leading-snug tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                    {activeAudience.headline[locale]}
                  </h2>

                  <div className="mt-5 rounded-[18px] bg-[#f5f5f7] p-5 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                    <p className="text-[12px] font-semibold text-[#6e6e73] dark:text-[#b4b4bd]">
                      {isFa ? 'دغدغه رایج این کسب‌وکارها' : 'The Operational Bottleneck'}
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.68] text-[#1d1d1f] dark:text-[#e4e4e7]">
                      {activeAudience.painPoint[locale]}
                    </p>
                  </div>

                  <p className="mt-5 text-[15.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {activeAudience.description[locale]}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-black/[0.08] pt-7 text-[14.5px] leading-relaxed text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#e4e4e7]">
                    {activeAudience.capabilities[locale].map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 border-t border-black/[0.08] pt-5 dark:border-white/[0.08]">
                    <p className="text-[12px] font-medium text-[#86868b] dark:text-[#8e8e98]">
                      {isFa ? 'امکانات متصل در این راهکار' : 'Connected Features in This Playbook'}
                    </p>
                    <p className="mt-1 text-[13.5px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                      {activeAudience.modulesUsed[locale].join(' · ')}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <AppLink
                      locale={locale}
                      routeId={
                        activeAudience.id === 'sales-teams'
                          ? 'solution-sales-teams'
                          : activeAudience.id === 'commerce-retail'
                            ? 'solution-retail'
                            : activeAudience.id === 'agencies-services'
                              ? 'solution-agencies'
                              : 'solution-wholesale'
                      }
                      onNavigate={onNavigate}
                      className="emil-press inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#0071e3] px-5 text-[14px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                    >
                      {isFa ? 'مشاهده صفحه تخصصی این صنف' : 'Explore dedicated industry page'}
                    </AppLink>
                    <AppLink
                      locale={locale}
                      routeId="demo"
                      onNavigate={onNavigate}
                      className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                    >
                      <span>{isFa ? 'درخواست جلسه معرفی' : 'Book a walkthrough'}</span>
                      <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                    </AppLink>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <ProductFrame screenshotKey={activeAudience.screenshot} locale={locale} />
                </div>
              </div>
            </div>
          </section>

          {/* 5 Onboarding Workspace Templates */}
          <section className="bg-[#f5f5f7] py-20 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-24">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                  {isFa ? 'شروع سریع متناسب با کسب‌وکار شما' : 'Onboarding Workspace Templates'}
                </p>
                <h2 className="mt-2.5 text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[36px]">
                  {isFa
                    ? '۵ الگوی آماده برای شروع بدون پیچیدگی.'
                    : '5 built-in presets tailored to your business model.'}
                </h2>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {ONBOARDING_TEMPLATES.map((tpl) => (
                  <div key={tpl.id} className="rounded-[16px] bg-white p-6 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.08]">
                    <h3 className="text-[15.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                      {tpl.name[locale]}
                    </h3>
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
          </section>
        </>
      )}

      {/* =====================================================================
          2. BY BUSINESS NEED
         ===================================================================== */}
      {routeId === 'solutions-business-need' && (
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {isFa ? 'راهکارها · بر اساس نیاز کسب‌وکار' : 'Solutions · By Business Need'}
              </p>
              <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
                {isFa
                  ? 'راه‌حل عملی برای پنج دغدغه اصلی مدیریت، فروش و مالی.'
                  : 'Practical answers to five critical operational needs.'}
              </h1>
            </div>

            <div className="mt-16 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
              {businessNeeds.map((need) => (
                <div
                  key={need.id}
                  id={need.id}
                  className="grid scroll-mt-24 gap-8 py-12 lg:grid-cols-12"
                >
                  <div className="lg:col-span-4">
                    <p className="text-[12.5px] font-semibold text-[#0071e3] tabular-nums dark:text-[#2997ff]">
                      {need.index} {need.kicker}
                    </p>
                    <h2 className="mt-2.5 text-[24px] font-semibold leading-snug tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                      {need.title}
                    </h2>
                  </div>

                  <div className="lg:col-span-8">
                    <p className="text-[16px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">{need.summary}</p>
                    <ul className="mt-5 space-y-2.5 text-[14.5px] text-[#1d1d1f] dark:text-[#e4e4e7]">
                      {need.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <AppLink
                      locale={locale}
                      routeId={need.ctaRoute}
                      onNavigate={onNavigate}
                      className="group mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                    >
                      <span>{need.ctaLabel}</span>
                      <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                    </AppLink>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
