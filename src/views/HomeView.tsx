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
import { formatLocalizedNumber } from '../hooks/useBrandyarData';
import {
  pickLocale,
  type LocalizedRecord,
  type RouteId,
  type SupportedLocale,
} from '../i18n/config';
import {
  HOME_BENTO_PILLARS,
  HOME_COPY,
  HOME_PREVIEW_LABELS,
  HOME_SECURITY_CARDS,
} from '../i18n/homeCopy';
import type { PlatformKey, PublicPlan, ReleaseManifest, ScreenshotKey } from '../types/brandyar';

interface HomeViewProps {
  locale: SupportedLocale;
  release: ReleaseManifest;
  detectedOS: PlatformKey;
  plans: PublicPlan[];
  plansLoading: boolean;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

const HERO_PREVIEW_KEYS: ScreenshotKey[] = ['overview', 'pipeline', 'inventory', 'projects', 'finance'];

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
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);

  const [heroPreview, setHeroPreview] = useState<ScreenshotKey>('overview');
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [activeAudienceId, setActiveAudienceId] = useState(AUDIENCE_TABS[0].id);
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);

  const activeStep = CONNECTED_FLOW_STEPS[activeStepIdx];
  const activeAudience =
    AUDIENCE_TABS.find((tab) => tab.id === activeAudienceId) || AUDIENCE_TABS[0];
  const osMeta = PLATFORM_META[detectedOS];
  const osName = t(osMeta.name);

  const bentoPillars = HOME_BENTO_PILLARS[locale];
  const securityCards = HOME_SECURITY_CARDS[locale];
  const homeFaqs = FAQ_ITEMS.slice(0, 6);

  const downloadCtaHero =
    locale === 'fa'
      ? `دانلود رایگان دسکتاپ (${release.version})`
      : locale === 'de'
        ? `Desktop v${release.version} kostenlos laden`
        : locale === 'it'
          ? `Scarica Desktop v${release.version} (Gratis)`
          : locale === 'es'
            ? `Descargar Escritorio v${release.version} (Gratis)`
            : `Download Desktop v${release.version} (Free)`;

  const downloadCtaFinal =
    locale === 'fa'
      ? `دانلود رایگان دسکتاپ (${release.version})`
      : locale === 'de'
        ? `Desktop v${release.version} laden`
        : locale === 'it'
          ? `Scarica Desktop v${release.version}`
          : locale === 'es'
            ? `Descargar Escritorio v${release.version}`
            : `Download Desktop v${release.version}`;

  const heroMicroStrip =
    locale === 'fa'
      ? `${osName} · شروع رایگان برای ۱ کاربر · پرو LAN تا ۲۵ کاربر · انتقال آزاد دیتا`
      : locale === 'de'
        ? `${osName} · Kostenlos für 1 Nutzer · Pro (LAN) bis 25 Plätze · Jederzeit Daten mitnehmen`
        : locale === 'it'
          ? `${osName} · Gratis per 1 utente · Pro (LAN) fino a 25 posti · Sposta i dati quando vuoi`
          : locale === 'es'
            ? `${osName} · Gratis para 1 usuario · Pro (LAN) hasta 25 plazas · Mueve tus datos cuando quieras`
            : `${osName} · Free for 1 user · Pro (LAN) up to 25 seats · Move your data anytime`;

  const aiFooterNote =
    locale === 'fa'
      ? `به‌علاوه ${formatLocalizedNumber(AI_COPILOT_TOOLS.length, locale)} ابزار داخلی دستیار هوشمند مستقیم در پنل ابری برندیار.`
      : locale === 'de'
        ? `Plus ${AI_COPILOT_TOOLS.length} native KI-Copilot-Werkzeuge direkt in der Cloud-Seitenleiste.`
        : locale === 'it'
          ? `In più ${AI_COPILOT_TOOLS.length} strumenti AI Copilot nativi direttamente nella barra Cloud.`
          : locale === 'es'
            ? `Además de ${AI_COPILOT_TOOLS.length} herramientas nativas de AI Copilot dentro del panel Cloud.`
            : `Plus ${AI_COPILOT_TOOLS.length} native AI Copilot tools directly inside the Pro Cloud workspace sidebar.`;

  const allFaqsLinkLabel =
    locale === 'fa'
      ? `مشاهده همه ${formatLocalizedNumber(FAQ_ITEMS.length, locale)} سوال متداول و جدول مقایسه نسخه‌ها`
      : locale === 'de'
        ? `Alle ${FAQ_ITEMS.length} FAQs & vollständige Vergleichstabelle ansehen`
        : locale === 'it'
          ? `Leggi tutte le ${FAQ_ITEMS.length} FAQ e la tabella di confronto completa`
          : locale === 'es'
            ? `Ver las ${FAQ_ITEMS.length} preguntas frecuentes y la tabla comparativa`
            : `Read all ${FAQ_ITEMS.length} FAQs & full deployment comparison matrix`;

  return (
    <div>
      {/* 1. HERO */}
      <section className="bg-white pb-20 pt-16 dark:bg-[#09090b] sm:pb-28 sm:pt-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <p className="emil-hero-stagger emil-stagger-1 text-[13.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
              {t(HOME_COPY.eyebrow)}
            </p>

            <h1 className="emil-hero-stagger emil-stagger-2 mt-4 text-[38px] font-semibold leading-[1.1] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[56px]">
              {t(HOME_COPY.h1)}
            </h1>

            <p className="emil-hero-stagger emil-stagger-3 mx-auto mt-6 max-w-[700px] text-[17.5px] leading-[1.72] text-[#6e6e73] dark:text-[#b4b4bd]">
              {t(HOME_COPY.heroSub)}
            </p>

            <div className="emil-hero-stagger emil-stagger-4 mt-9 flex flex-col items-center justify-center gap-3">
              <AppLink
                locale={locale}
                routeId="download"
                onNavigate={onNavigate}
                className="emil-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0071e3] px-7 py-3 text-[15px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span className="whitespace-nowrap tabular-nums">{downloadCtaHero}</span>
              </AppLink>

              <a
                href={CLOUD_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[40px] items-center gap-1.5 text-[15px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
              >
                <span className="whitespace-nowrap">{t(HOME_COPY.cloudTrialCta)}</span>
                <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
              </a>
            </div>

            <p className="emil-hero-stagger emil-stagger-4 mt-3 text-[12.5px] text-[#86868b] tabular-nums dark:text-[#8e8e98]">
              {heroMicroStrip}
            </p>
          </div>

          <div className="emil-hero-stagger emil-stagger-5 mt-11">
            <ProductFrame screenshotKey={heroPreview} locale={locale} priority />
          </div>

          <div className="emil-hero-stagger emil-stagger-5 mt-6 flex justify-center">
            <div
              role="tablist"
              aria-label={t(HOME_COPY.previewAria)}
              className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-[#e8e8ed]/85 p-1 dark:bg-white/[0.07] dark:ring-1 dark:ring-white/[0.08]"
            >
              {HERO_PREVIEW_KEYS.map((key) => {
                const active = heroPreview === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setHeroPreview(key)}
                    className={`emil-segment shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] ${
                      active
                        ? 'bg-white font-semibold text-[#1d1d1f] shadow-[0_1px_3px_rgba(0,0,0,0.08)] dark:bg-white/[0.15] dark:text-[#fafafa] dark:shadow-[0_1px_3px_rgba(0,0,0,0.45)]'
                        : 'font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                    }`}
                  >
                    {t(HOME_PREVIEW_LABELS[key])}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Three Differentiators */}
          <div className="mt-14 grid gap-6 border-t border-black/[0.07] pt-10 dark:border-white/[0.08] md:grid-cols-3">
            <div className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
              <p className="text-[12px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                {t(HOME_COPY.diff1Kicker)}
              </p>
              <h2 className="mt-2 text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {t(HOME_COPY.diff1Title)}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                {t(HOME_COPY.diff1Body)}
              </p>
            </div>

            <div className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
              <p className="text-[12px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                {t(HOME_COPY.diff2Kicker)}
              </p>
              <h2 className="mt-2 text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {t(HOME_COPY.diff2Title)}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                {t(HOME_COPY.diff2Body)}
              </p>
            </div>

            <div className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
              <p className="text-[12px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                {t(HOME_COPY.diff3Kicker)}
              </p>
              <h2 className="mt-2 text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {t(HOME_COPY.diff3Title)}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                {t(HOME_COPY.diff3Body)}
              </p>
            </div>
          </div>

          {/* Architecture Stats */}
          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-black/[0.07] pt-8 dark:border-white/[0.08] lg:grid-cols-4">
            {ARCHITECTURE_STATS.map((stat) => (
              <div key={stat.value.en}>
                <p className="text-[22px] font-semibold tracking-tight text-[#1d1d1f] tabular-nums dark:text-[#fafafa] sm:text-[26px]">
                  {t(stat.value)}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                  {t(stat.label)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. WHAT BRANDYAR REPLACES */}
      <section className="bg-[#f5f5f7] py-24 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-32">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {t(HOME_COPY.replacesEyebrow)}
            </p>
            <h2 className="mt-3 text-[32px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[44px]">
              {t(HOME_COPY.replacesH2)}
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
              {t(HOME_COPY.replacesSub)}
            </p>
          </div>

          <div className="mt-12 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
            {REPLACED_TOOLS.map((row) => (
              <div key={row.id} className="grid gap-5 py-6 md:grid-cols-12 md:items-start">
                <div className="md:col-span-3">
                  <h3 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {t(row.category)}
                  </h3>
                </div>
                <div className="md:col-span-4">
                  <p className="text-[12px] font-medium text-[#86868b] dark:text-[#8e8e98]">
                    {t(HOME_COPY.beforeLabel)}
                  </p>
                  <p className="mt-1 text-[14.5px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {t(row.fragmentedBefore)}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <p className="text-[12px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                    {t(HOME_COPY.afterLabel)}
                  </p>
                  <p className="mt-1 text-[14.5px] leading-[1.68] text-[#1d1d1f] dark:text-[#e4e4e7]">
                    {t(row.unifiedAfter)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CONNECTED FLOW */}
      <section className="bg-white py-24 dark:bg-[#09090b] sm:py-32">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {t(HOME_COPY.flowEyebrow)}
            </p>
            <h2 className="mt-3 text-[34px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[46px]">
              {t(HOME_COPY.flowH2)}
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
                        {t(step.shortLabel)}
                      </span>
                    </button>

                    <div className="emil-accordion" data-open={isActive}>
                      <div className="emil-accordion-inner">
                        <div className="ps-8 pt-3">
                          <p className="text-[15px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                            {t(step.summary)}
                          </p>
                          <ul className="mt-3 space-y-1.5 text-[13.5px] leading-relaxed text-[#1d1d1f] dark:text-[#e4e4e7]">
                            {pickLocale(step.highlights, locale)
                              .slice(0, 2)
                              .map((h) => (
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
                  <span>{t(HOME_COPY.flowLink)}</span>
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

      {/* 4. 14 MODULES BENTO GRID */}
      <section className="bg-[#f5f5f7] py-24 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-32">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {t(HOME_COPY.modEyebrow)}
              </p>
              <h2 className="mt-3 text-[34px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[46px]">
                {t(HOME_COPY.modH2)}
              </h2>
            </div>

            <AppLink
              locale={locale}
              routeId="product-modules"
              onNavigate={onNavigate}
              className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
            >
              <span>{t(HOME_COPY.modLink)}</span>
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

      {/* 5. DARK CHAPTER: 4-Edition Deployment Freedom */}
      <section className="bg-black py-24 text-white dark:border-y dark:border-white/[0.08] dark:bg-[#050507] sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium tracking-wide text-[#2997ff]">
              {t(HOME_COPY.deployEyebrow)}
            </p>
            <h2 className="mt-3 text-[34px] font-semibold leading-[1.12] tracking-tight text-white sm:text-[48px]">
              {t(HOME_COPY.deployH2)}
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.7] text-[#a1a1a6]">
              {t(HOME_COPY.deploySub)}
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
                    {t(mode.eyebrow)}
                  </p>
                  <h3 className="mt-3 text-[23px] font-semibold leading-snug tracking-tight text-white">
                    {t(mode.title)}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[#86868b]">{t(mode.subtitle)}</p>
                  <p className="mt-4 text-[14.5px] leading-[1.7] text-[#a1a1a6]">
                    {t(mode.description)}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-[13.5px] leading-relaxed text-[#d2d2d7]">
                    {pickLocale(mode.points, locale).map((pt) => (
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
                      <span>{t(mode.ctaLabel)}</span>
                      <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                    </a>
                  ) : (
                    <AppLink
                      locale={locale}
                      routeId={mode.ctaAction === 'download' ? 'download' : 'demo'}
                      onNavigate={onNavigate}
                      className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#2997ff] hover:underline"
                    >
                      <span>{t(mode.ctaLabel)}</span>
                      <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                    </AppLink>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BUILT FOR YOUR TEAM */}
      <section className="bg-white py-24 dark:bg-[#09090b] sm:py-32">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {t(HOME_COPY.workflowEyebrow)}
            </p>
            <h2 className="mt-3 text-[34px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[46px]">
              {t(HOME_COPY.workflowH2)}
            </h2>
          </div>

          <div className="mt-9 flex justify-center">
            <div
              role="tablist"
              aria-label={t(HOME_COPY.workflowTabAria)}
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
                    {t(tab.label)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
            <div key={activeAudience.id} className="emil-swap lg:col-span-5">
              <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                {t(activeAudience.label)}
              </p>
              <h3 className="mt-2.5 text-[26px] font-semibold leading-snug tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {t(activeAudience.headline)}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.72] text-[#6e6e73] dark:text-[#b4b4bd]">
                {t(activeAudience.description)}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-black/[0.08] pt-6 text-[14px] leading-relaxed text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#e4e4e7]">
                {pickLocale(activeAudience.capabilities, locale).map((cap) => (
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
                  <span>{t(HOME_COPY.workflowPlaybookLink)}</span>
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
                {t(HOME_COPY.tplEyebrow)}
              </p>
              <h3 className="mt-2 text-[24px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {t(HOME_COPY.tplH3)}
              </h3>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {ONBOARDING_TEMPLATES.map((tpl) => (
                <div key={tpl.id} className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                  <h4 className="text-[15.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {t(tpl.name)}
                  </h4>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                    {t(tpl.audience)}
                  </p>
                  <p className="mt-3 border-t border-black/[0.06] pt-3 text-[12px] leading-relaxed text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#d4d4d8]">
                    {t(tpl.includedModules)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. SECURITY & COMPLIANCE */}
      <section className="bg-[#f5f5f7] py-24 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-32">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {t(HOME_COPY.secEyebrow)}
              </p>
              <h2 className="mt-3 text-[32px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[42px]">
                {t(HOME_COPY.secH2)}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                {t(HOME_COPY.secSub)}
              </p>
              <div className="mt-7 flex flex-wrap gap-5">
                <AppLink
                  locale={locale}
                  routeId="solutions-business-need"
                  hash="sales-privacy"
                  onNavigate={onNavigate}
                  className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                >
                  <span>{t(HOME_COPY.secLink)}</span>
                  <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                </AppLink>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {securityCards.map((item) => {
                const Icon =
                  item.iconKey === 'lock'
                    ? Lock
                    : item.iconKey === 'shield'
                      ? ShieldCheck
                      : Check;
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

      {/* 8. AI COPILOT & MCP */}
      <section className="bg-white py-24 dark:bg-[#09090b] sm:py-32">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {t(HOME_COPY.aiEyebrow)}
              </p>
              <h2 className="mt-3 text-[32px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[42px]">
                {t(HOME_COPY.aiH2)}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                {t(HOME_COPY.aiSub)}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                  <p className="text-[26px] font-semibold text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                    {isFa ? '۱۰ + ۸' : '10 + 8'}
                  </p>
                  <p className="mt-1 text-[13.5px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                    {t(HOME_COPY.aiCard1Title)}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                    {t(HOME_COPY.aiCard1Body)}
                  </p>
                </div>
                <div className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                  <p className="text-[26px] font-semibold text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                    {t(HOME_COPY.aiCard2Val)}
                  </p>
                  <p className="mt-1 text-[13.5px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                    {t(HOME_COPY.aiCard2Title)}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                    {t(HOME_COPY.aiCard2Body)}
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
                  <span>{t(HOME_COPY.aiLink1)}</span>
                  <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                </AppLink>
                <AppLink
                  locale={locale}
                  routeId="docs-api"
                  onNavigate={onNavigate}
                  className="text-[14.5px] font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]"
                >
                  {t(HOME_COPY.aiLink2)}
                </AppLink>
              </div>
            </div>

            {/* Clean Real Tool Manifest Card */}
            <div className="rounded-[16px] bg-[#161617] p-7 text-white dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.1] sm:p-8 lg:col-span-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <Terminal className="h-4 w-4 text-[#2997ff]" aria-hidden="true" />
                  <span className="text-[13.5px] font-medium text-white">
                    {t(HOME_COPY.mcpCardHeader)}
                  </span>
                </div>
                <span dir="ltr" className="font-mono-code text-[11.5px] text-[#9a9aa4]">
                  JSON-RPC · API
                </span>
              </div>

              <div className="mt-5">
                <p className="text-[12px] font-semibold text-[#9a9aa4]">
                  {t(HOME_COPY.mcpToolsLabel)}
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
                      <span className="text-[12.5px] text-[#b4b4bd]">{t(tool.purpose)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-[12px] font-semibold text-[#9a9aa4]">
                  {t(HOME_COPY.webhooksLabel)}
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
                <p className="mt-4 text-[12px] text-[#9a9aa4]">{aiFooterNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. PRICING */}
      <section className="bg-[#f5f5f7] py-24 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-32">
        <div className="mx-auto mb-12 max-w-[760px] px-5 text-center sm:px-8">
          <p className="text-[13px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
            {t(HOME_COPY.pricingEyebrow)}
          </p>
          <h2 className="mt-3 text-[34px] font-semibold leading-[1.14] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[46px]">
            {t(HOME_COPY.pricingH2)}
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

      {/* 10. AUTHENTIC BUYER FAQS */}
      <section className="bg-white py-24 dark:bg-[#09090b] sm:py-28">
        <div className="mx-auto max-w-[840px] px-5 sm:px-8">
          <div className="text-center">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {t(HOME_COPY.faqEyebrow)}
            </p>
            <h2 className="mt-2.5 text-[30px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[40px]">
              {t(HOME_COPY.faqH2)}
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
                      {t(item.question)}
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
                        {t(item.answer)}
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
              <span>{allFaqsLinkLabel}</span>
              <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
            </AppLink>
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="bg-black py-24 text-white dark:border-t dark:border-white/[0.08] dark:bg-[#050507]">
        <div className="mx-auto max-w-[780px] px-5 text-center sm:px-8">
          <h2 className="text-[32px] font-semibold leading-[1.16] tracking-tight sm:text-[44px]">
            {t(HOME_COPY.finalH2)}
          </h2>
          <p className="mt-4 text-[16.5px] leading-relaxed text-[#a1a1a6]">
            {t(HOME_COPY.finalSub)}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={CLOUD_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="emil-press inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#0071e3] px-7 text-[15px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
            >
              {t(HOME_COPY.cloudTrialCta)}
            </a>
            <AppLink
              locale={locale}
              routeId="download"
              onNavigate={onNavigate}
              className="emil-press inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#272729] px-7 text-[15px] font-medium text-white hover:bg-[#333336] dark:bg-white/[0.08] dark:ring-1 dark:ring-white/[0.12] dark:hover:bg-white/[0.14]"
            >
              {downloadCtaFinal}
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
