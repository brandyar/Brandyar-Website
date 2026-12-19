import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Download, Minus } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { ProductFrame } from '../components/ProductFrame';
import { CLOUD_APP_URL } from '../data/content';
import { getSeoPageContent, SEO_LANDING_PAGES } from '../data/seoPages';
import type { RouteId, SeoLandingRouteId, SupportedLocale } from '../i18n/config';

interface SeoLandingViewProps {
  locale: SupportedLocale;
  routeId: SeoLandingRouteId;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

interface SubnavItem {
  id: SeoLandingRouteId;
  label: string;
}

function getSubnavConfig(
  kind: 'free' | 'module' | 'solution' | 'compare' | 'deploy',
  locale: SupportedLocale,
): { groupLabel: string; items: SubnavItem[] } {
  const isFa = locale === 'fa';

  if (kind === 'free') {
    return {
      groupLabel: isFa ? 'نسخه رایگان' : 'Free Forever',
      items: isFa
        ? [
            { id: 'free', label: 'نمای کلی رایگان' },
            { id: 'free-crm', label: 'CRM رایگان' },
            { id: 'free-accounting', label: 'حسابداری رایگان' },
            { id: 'free-inventory', label: 'انبارداری رایگان' },
          ]
        : [
            { id: 'free', label: 'Free Suite' },
            { id: 'free-crm', label: 'Free CRM' },
            { id: 'free-accounting', label: 'Free Accounting' },
            { id: 'free-inventory', label: 'Free Inventory' },
          ],
    };
  }

  if (kind === 'deploy') {
    return {
      groupLabel: isFa ? 'استقرار و امنیت' : 'Deployment & Security',
      items: isFa
        ? [
            { id: 'module-offline-lan', label: 'آفلاین و شبکه LAN' },
            { id: 'deploy-self-hosted', label: 'سرور اختصاصی' },
            { id: 'security', label: 'امنیت و تفکیک داده' },
            { id: 'compare-offline-vs-cloud', label: 'مقایسه آفلاین و ابری' },
          ]
        : [
            { id: 'module-offline-lan', label: 'Offline & LAN' },
            { id: 'deploy-self-hosted', label: 'Self-Hosted' },
            { id: 'security', label: 'Security & Privacy' },
            { id: 'compare-offline-vs-cloud', label: 'Offline vs Cloud' },
          ],
    };
  }

  if (kind === 'solution') {
    return {
      groupLabel: isFa ? 'راهکارهای اصناف' : 'Industry Solutions',
      items: isFa
        ? [
            { id: 'solution-sales-teams', label: 'تیم‌های فروش' },
            { id: 'solution-wholesale', label: 'پخش و عمده‌فروشی' },
            { id: 'solution-agencies', label: 'آژانس و خدماتی' },
            { id: 'solution-retail', label: 'فروشگاه و آنلاین‌شاپ' },
          ]
        : [
            { id: 'solution-sales-teams', label: 'Sales Teams' },
            { id: 'solution-wholesale', label: 'Wholesale & B2B' },
            { id: 'solution-agencies', label: 'Agencies & Services' },
            { id: 'solution-retail', label: 'Retail & Online Stores' },
            { id: 'solution-international', label: 'International & Export' },
          ],
    };
  }

  if (kind === 'compare') {
    return {
      groupLabel: isFa ? 'مقایسه‌ها' : 'Compare',
      items: isFa
        ? [
            { id: 'compare-spreadsheets', label: 'جایگزین اکسل' },
            { id: 'compare-offline-vs-cloud', label: 'آفلاین در برابر ابری' },
            { id: 'compare-wordpress-store', label: 'در برابر وردپرس و ووکامرس' },
            { id: 'compare-all-in-one', label: 'یکپارچه در برابر جداگانه' },
          ]
        : [
            { id: 'compare-spreadsheets', label: 'vs Spreadsheets' },
            { id: 'compare-offline-vs-cloud', label: 'Offline vs Cloud' },
            { id: 'compare-odoo', label: 'vs Odoo' },
            { id: 'compare-zoho', label: 'vs Zoho' },
          ],
    };
  }

  return {
    groupLabel: isFa ? 'امکانات اصلی' : 'Core Features',
    items: isFa
      ? [
          { id: 'module-crm', label: 'CRM فارسی' },
          { id: 'module-sales-invoicing', label: 'فروش و فاکتور' },
          { id: 'module-accounting', label: 'حسابداری دوبل' },
          { id: 'module-checks-moadian', label: 'چک صیادی و مؤدیان' },
          { id: 'module-inventory', label: 'انبارداری' },
          { id: 'module-projects-contracts', label: 'پروژه و قرارداد' },
          { id: 'module-hr-payroll', label: 'پورسانت و حقوق' },
          { id: 'module-storefront', label: 'فروشگاه‌ساز' },
          { id: 'module-offline-lan', label: 'آفلاین و LAN' },
        ]
      : [
          { id: 'module-crm', label: 'CRM' },
          { id: 'module-sales-invoicing', label: 'Sales & Invoicing' },
          { id: 'module-accounting', label: 'Accounting' },
          { id: 'module-global-invoicing', label: 'PEPPOL & ZATCA' },
          { id: 'module-inventory', label: 'Inventory' },
          { id: 'module-projects-contracts', label: 'Projects & Contracts' },
          { id: 'module-hr-payroll', label: 'HR & Commissions' },
          { id: 'module-storefront', label: 'Storefront' },
          { id: 'module-offline-lan', label: 'Offline & LAN' },
        ],
  };
}

export function SeoLandingView({ locale, routeId, onNavigate }: SeoLandingViewProps) {
  const isFa = locale === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;
  const spec = SEO_LANDING_PAGES[routeId];
  const content = getSeoPageContent(routeId, locale);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const isFreePage = spec.kind === 'free';
  const isComparePage = spec.kind === 'compare';
  const subnav = getSubnavConfig(spec.kind, locale);

  const colAHeader =
    content.comparisonColA ||
    (isFa ? 'برندیار رایگان (دسکتاپ و شبکه دفتر)' : 'Brandyar Forever-Free');
  const colBHeader =
    content.comparisonColB ||
    (isFa ? 'نرم‌افزارهای به‌ظاهر رایگان' : 'Typical "Free" Trials');

  return (
    <div className="bg-white dark:bg-[#09090b]">
      {/* Quiet Sub-Navigation Strip for Crawlability & Fast Exploration */}
      <div className="border-b border-black/[0.06] bg-[#f5f5f7]/75 dark:border-white/[0.08] dark:bg-[#0f0f11]/85">
        <div className="mx-auto flex max-w-[1120px] items-center gap-6 overflow-x-auto px-5 py-3 sm:px-8">
          <span className="shrink-0 text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
            {subnav.groupLabel}
          </span>
          <span className="h-3.5 w-px shrink-0 bg-black/15 dark:bg-white/15" aria-hidden="true" />
          <nav aria-label={subnav.groupLabel} className="flex items-center gap-6">
            {subnav.items.map((tab) => (
              <AppLink
                key={tab.id}
                locale={locale}
                routeId={tab.id}
                onNavigate={onNavigate}
                className={`shrink-0 whitespace-nowrap text-[13px] transition-colors ${
                  routeId === tab.id
                    ? 'font-semibold text-[#0071e3] dark:text-[#2997ff]'
                    : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#a1a1aa] dark:hover:text-[#fafafa]'
                }`}
              >
                {tab.label}
              </AppLink>
            ))}
          </nav>
        </div>
      </div>

      {/* =====================================================================
          HERO SECTION
         ===================================================================== */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">{content.eyebrow}</p>
            <h1 className="mt-3 text-[34px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[50px]">
              {content.h1}
            </h1>
            <p className="mt-5 text-[17px] leading-[1.72] text-[#6e6e73] dark:text-[#a1a1aa] sm:text-[18px]">
              {content.lead}
            </p>

            {/* Primary & Secondary CTAs tailored to Free/Offline vs Commercial intent */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {isFreePage || routeId === 'module-offline-lan' || routeId === 'compare-spreadsheets' ? (
                <>
                  <AppLink
                    locale={locale}
                    routeId="download"
                    onNavigate={onNavigate}
                    className="emil-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0071e3] px-6 text-[14.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                  >
                    <Download className="h-4 w-4" />
                    <span>{isFa ? 'دانلود رایگان نسخه دسکتاپ' : 'Download Free Desktop'}</span>
                  </AppLink>
                  <a
                    href={CLOUD_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="emil-press inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#f5f5f7] px-6 text-[14.5px] font-medium text-[#1d1d1f] hover:bg-[#e8e8ed] dark:bg-white/[0.08] dark:text-[#fafafa] dark:ring-1 dark:ring-white/[0.1] dark:hover:bg-white/[0.14]"
                  >
                    {isFa ? 'تست رایگان ۳۰ روزه ابری' : 'Try Pro Cloud Free (30 Days)'}
                  </a>
                </>
              ) : (
                <>
                  <a
                    href={CLOUD_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="emil-press inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#0071e3] px-6 text-[14.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                  >
                    {isFa ? 'شروع ۳۰ روز تست رایگان ابری' : 'Start 30-Day Free Cloud Trial'}
                  </a>
                  <AppLink
                    locale={locale}
                    routeId="download"
                    onNavigate={onNavigate}
                    className="emil-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#f5f5f7] px-6 text-[14.5px] font-medium text-[#1d1d1f] hover:bg-[#e8e8ed] dark:bg-white/[0.08] dark:text-[#fafafa] dark:ring-1 dark:ring-white/[0.1] dark:hover:bg-white/[0.14]"
                  >
                    <Download className="h-4 w-4" />
                    <span>{isFa ? 'دانلود نسخه رایگان آفلاین' : 'Download Free Offline App'}</span>
                  </AppLink>
                </>
              )}
            </div>
          </div>

          {/* 3 Clean Key Proof Stats */}
          <div className="mt-12 grid gap-6 border-y border-black/[0.08] py-8 dark:border-white/[0.08] sm:grid-cols-3">
            {content.highlights.map((stat) => (
              <div key={stat.value}>
                <p className="text-[22px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[25px]">
                  {stat.value}
                </p>
                <p className="mt-1 text-[14px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1aa]">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Authentic Product Screenshot */}
          <div className="mt-12">
            <ProductFrame screenshotKey={spec.screenshotKey} locale={locale} />
          </div>
        </div>
      </section>

      {/* =====================================================================
          SIDE-BY-SIDE COMPARISON TABLE (FREE & COMPARE PAGES)
         ===================================================================== */}
      {content.freeComparisonRows && content.freeComparisonRows.length > 0 && (
        <section className="border-t border-black/[0.06] bg-white py-16 dark:border-white/[0.08] dark:bg-[#09090b] sm:py-24">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {isComparePage
                  ? isFa
                    ? 'مقایسه شفاف و منصفانه'
                    : 'Transparent Side-by-Side'
                  : isFa
                    ? 'شفافیت کامل در نسخه رایگان'
                    : 'Zero Hidden Limits'}
              </p>
              <h2 className="mt-2 text-[28px] font-semibold leading-tight tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[38px]">
                {content.freeComparisonHeading}
              </h2>
              {content.freeComparisonSubheading && (
                <p className="mt-3 text-[16px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1aa]">
                  {content.freeComparisonSubheading}
                </p>
              )}
            </div>

            <div className="mt-10 overflow-hidden rounded-[24px] border border-black/[0.08] bg-white dark:border-white/[0.08] dark:bg-[#111114]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-start">
                  <thead>
                    <tr className="border-b border-black/[0.08] bg-[#f5f5f7] text-[13px] font-semibold text-[#1d1d1f] dark:border-white/[0.08] dark:bg-[#18181c] dark:text-[#fafafa]">
                      <th className="px-6 py-4 text-start">{isFa ? 'معیار مقایسه' : 'What Matters'}</th>
                      <th className="px-6 py-4 text-start text-[#0071e3] dark:text-[#2997ff]">{colAHeader}</th>
                      <th className="px-6 py-4 text-start text-[#6e6e73] dark:text-[#a1a1aa]">{colBHeader}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/[0.06] text-[14.5px] dark:divide-white/[0.08]">
                    {content.freeComparisonRows.map((row) => (
                      <tr key={row.criterion}>
                        <td className="px-6 py-4 font-semibold text-[#1d1d1f] dark:text-[#fafafa]">{row.criterion}</td>
                        <td className="px-6 py-4 text-[#1d1d1f] dark:text-[#e4e4e7]">
                          <span className="flex items-start gap-2">
                            <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                            <span>{row.brandyarFree}</span>
                          </span>
                        </td>
                        <td className="px-6 py-4 text-[#6e6e73] dark:text-[#a1a1aa]">
                          <span className="flex items-start gap-2">
                            <Minus className="mt-1 h-4 w-4 shrink-0 text-[#86868b] dark:text-[#71717a]" />
                            <span>{row.typicalCompetitor}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          BEFORE vs AFTER PROBLEM SOLVING
         ===================================================================== */}
      <section className="bg-[#f5f5f7] py-16 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <h2 className="max-w-2xl text-[28px] font-semibold leading-tight tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[38px]">
            {content.problemsHeading}
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {content.problems.map((item) => (
              <div key={item.title} className="flex flex-col justify-between rounded-[24px] bg-white p-7 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.08]">
                <div>
                  <h3 className="text-[19px] font-semibold leading-snug text-[#1d1d1f] dark:text-[#fafafa]">
                    {item.title}
                  </h3>
                  <div className="mt-5 border-t border-black/[0.06] pt-4 dark:border-white/[0.08]">
                    <p className="text-[12px] font-semibold text-[#86868b] dark:text-[#71717a]">
                      {isFa ? 'چالش رایج' : 'Before'}
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.68] text-[#6e6e73] dark:text-[#a1a1aa]">
                      {item.before}
                    </p>
                  </div>
                </div>
                <div className="mt-5 border-t border-black/[0.06] pt-4 dark:border-white/[0.08]">
                  <p className="text-[12px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                    {isFa ? 'با برندیار' : 'With Brandyar'}
                  </p>
                  <p className="mt-1.5 text-[14.5px] leading-[1.68] text-[#1d1d1f] dark:text-[#e4e4e7]">{item.after}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6 CORE CAPABILITIES GRID
         ===================================================================== */}
      <section className="bg-white py-16 dark:bg-[#09090b] sm:py-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-[28px] font-semibold leading-tight tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[38px]">
              {content.featuresHeading}
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1aa]">
              {content.featuresSubheading}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {content.features.map((feat) => (
              <div key={feat.title} className="rounded-[22px] bg-[#f5f5f7] p-7 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0071e3]/10 text-[#0071e3] dark:bg-[#2997ff]/15 dark:text-[#2997ff]">
                  <Check className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-[18px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">{feat.title}</h3>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-[#6e6e73] dark:text-[#a1a1aa]">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          HUB & SPOKE INTERNAL LINKS
         ===================================================================== */}
      <section className="bg-[#f5f5f7] py-16 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <h2 className="text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[34px]">
            {content.relatedHeading}
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {content.relatedLinks.map((link) => (
              <AppLink
                key={link.routeId}
                locale={locale}
                routeId={link.routeId}
                onNavigate={onNavigate}
                className="group flex items-start justify-between gap-4 rounded-[22px] bg-white p-7 transition-colors hover:bg-white/80 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.08] dark:hover:bg-[#1a1a1f]"
              >
                <div>
                  <h3 className="text-[17.5px] font-semibold text-[#1d1d1f] group-hover:text-[#0071e3] dark:text-[#fafafa] dark:group-hover:text-[#2997ff]">
                    {link.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1aa]">
                    {link.description}
                  </p>
                </div>
                <ArrowIcon className="emil-arrow emil-arrow-end mt-1 h-5 w-5 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          PAGE-SPECIFIC FAQs (SYNCED TO FAQPage JSON-LD)
         ===================================================================== */}
      <section className="bg-white py-16 dark:bg-[#09090b] sm:py-24">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
            {isFa ? 'پرسش‌های متداول' : 'Frequently Asked Questions'}
          </p>
          <h2 className="mt-2 text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[36px]">
            {isFa ? 'پاسخ شفاف به سوالات رایج شما' : 'Clear answers before you start'}
          </h2>

          <div className="mt-8 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
            {content.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-start"
                  >
                    <span className="text-[16px] font-semibold leading-snug text-[#1d1d1f] dark:text-[#fafafa]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#6e6e73] transition-transform duration-[200ms] ease-[var(--ease-out)] dark:text-[#a1a1aa] ${
                        isOpen ? 'rotate-180 text-[#0071e3] dark:text-[#2997ff]' : ''
                      }`}
                    />
                  </button>
                  <div className="emil-accordion" data-open={isOpen ? 'true' : 'false'}>
                    <div>
                      <p className="pt-3 text-[15px] leading-[1.75] text-[#6e6e73] dark:text-[#a1a1aa]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CALM CLOSING CTA BANNER
         ===================================================================== */}
      <section className="bg-white pb-20 dark:bg-[#09090b] sm:pb-28">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="rounded-[28px] bg-black px-8 py-14 text-white dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.1] sm:px-14 sm:py-16">
            <div className="max-w-2xl">
              <h2 className="text-[28px] font-semibold leading-tight tracking-tight sm:text-[40px]">
                {content.closingHeading}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#a1a1a6]">{content.closingBody}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <AppLink
                  locale={locale}
                  routeId="download"
                  onNavigate={onNavigate}
                  className="emil-press inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#0071e3] px-6 text-[14.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                >
                  {isFa ? 'دانلود دسکتاپ رایگان (تا ۳ کاربر)' : 'Download Free Desktop (Up to 3 Seats)'}
                </AppLink>
                <a
                  href={CLOUD_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="emil-press inline-flex min-h-[46px] items-center justify-center rounded-full bg-white/12 px-6 text-[14.5px] font-medium text-white hover:bg-white/20"
                >
                  {isFa ? 'شروع ۳۰ روز تست رایگان ابری' : 'Start 30-Day Free Cloud Trial'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
