import { ArrowLeft, ArrowRight, FileCode2 } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { AUDIENCE_TABS, BUSINESS_NEEDS_MENU, CLOUD_APP_URL } from '../data/content';
import {
  buildLocalePath,
  ENABLED_LOCALES,
  pickLocale,
  type LocalizedRecord,
  type RouteId,
  type SupportedLocale,
} from '../i18n/config';
import { getRouteSeo } from '../seo/routeMeta';

interface SitemapViewProps {
  locale: SupportedLocale;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

export function SitemapView({ locale, onNavigate }: SitemapViewProps) {
  const isFa = locale === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);

  const coreModuleRoutes: RouteId[] = [
    'module-crm',
    'module-sales-invoicing',
    'module-accounting',
    isFa ? 'module-checks-moadian' : 'module-global-invoicing',
    'module-inventory',
    'module-projects-contracts',
    'module-hr-payroll',
    'module-storefront',
    'module-offline-lan',
    'deploy-self-hosted',
    'security',
  ];

  const freeEditionRoutes: RouteId[] = [
    'free',
    'free-crm',
    'free-accounting',
    'free-inventory',
    'tools',
    'tool-commission',
    'tool-invoice-vat',
    'tool-stack-savings',
  ];

  const industrySolutionRoutes: RouteId[] = [
    'solution-sales-teams',
    'solution-wholesale',
    'solution-agencies',
    'solution-retail',
    ...(!isFa ? (['solution-international'] as RouteId[]) : []),
  ];

  const comparisonRoutes: RouteId[] = [
    'compare-spreadsheets',
    'compare-offline-vs-cloud',
    ...(isFa
      ? (['compare-wordpress-store', 'compare-all-in-one'] as RouteId[])
      : (['compare-odoo', 'compare-zoho'] as RouteId[])),
  ];

  const productRoutes: RouteId[] = [
    'home',
    'product-overview',
    'product-modules',
    'product-automation',
    'product-ai',
    'product-integrations',
  ];

  const docsAndCompanyRoutes: RouteId[] = [
    'docs-documentation',
    'docs-api',
    'docs-ecosystem',
    'pricing',
    'download',
    'demo',
    'changelog',
    'about',
  ];

  const renderRouteList = (routes: RouteId[]) => (
    <ul className="mt-5 space-y-4">
      {routes.map((routeId) => {
        const meta = getRouteSeo(routeId, locale);
        return (
          <li key={routeId}>
            <AppLink
              locale={locale}
              routeId={routeId}
              onNavigate={onNavigate}
              className="group block"
            >
              <span className="text-[15.5px] font-medium text-[#0066cc] group-hover:underline dark:text-[#4aa8ff]">
                {meta.breadcrumb}
              </span>
              <span className="mt-0.5 block text-[13px] text-[#6e6e73] dark:text-[#b4b4bd]">
                {meta.summary}
              </span>
              <span
                dir="ltr"
                className="font-mono-code mt-0.5 block text-[11.5px] text-[#86868b] dark:text-[#8e8e98]"
              >
                {buildLocalePath(locale, routeId)}
              </span>
            </AppLink>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="bg-white dark:bg-[#09090b]">
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {t({
                fa: 'فهرست کامل صفحات',
                en: 'Complete Site Directory',
                de: 'Vollständiges Seitenverzeichnis',
                it: 'Indice completo del sito',
                es: 'Directorio completo del sitio',
              })}
            </p>
            <h1 className="mt-3 text-[36px] font-semibold leading-[1.1] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
              {t({
                fa: 'نقشه سایت برندیار',
                en: 'Brandyar Sitemap',
                de: 'Brandyar Sitemap',
                it: 'Mappa del sito Brandyar',
                es: 'Mapa del sitio Brandyar',
              })}
            </h1>
            <p className="mt-4 text-[17px] leading-[1.65] text-[#6e6e73] dark:text-[#b4b4bd]">
              {t({
                fa: 'دسترسی سریع به صفحات تخصصی امکانات، نسخه‌های رایگان، راهکارهای کسب‌وکار، راهنمای فنی، تعرفه‌ها و فایل XML برای موتورهای جستجو.',
                en: 'Direct access to every Brandyar Core Feature landing page, Free edition, industry solution, guide, pricing plan, and search engine XML sitemap.',
                de: 'Direkter Zugriff auf alle Funktionsseiten, kostenlosen Editionen, Branchenlösungen, Handbücher, Preise und die XML-Sitemap für Suchmaschinen.',
                it: 'Accesso diretto a tutte le pagine delle funzionalità, edizioni gratuite, soluzioni di settore, guide, prezzi e sitemap XML.',
                es: 'Acceso directo a todas las páginas de funciones, ediciones gratuitas, soluciones por sector, guías, precios y sitemap XML.',
              })}
            </p>
          </div>

          {/* Primary SEO Landing Pages Directory (Core Features + Free Editions) */}
          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            <div className="border-t border-black/[0.08] pt-7 dark:border-white/[0.08]">
              <h2 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {t({
                  fa: 'صفحات تخصصی امکانات اصلی',
                  en: 'Core Feature Landing Pages',
                  de: 'Kernfunktionen im Detail',
                  it: 'Pagine delle funzionalità principali',
                  es: 'Páginas de funciones principales',
                })}
              </h2>
              {renderRouteList(coreModuleRoutes)}
            </div>

            <div className="border-t border-black/[0.08] pt-7 dark:border-white/[0.08]">
              <h2 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {t({
                  fa: 'صفحات نسخه رایگان همیشگی و ابزارها',
                  en: 'Forever-Free Edition & Tool Pages',
                  de: 'Kostenlose Edition & Rechner',
                  it: 'Edizione gratuita e calcolatori',
                  es: 'Edición gratuita y calculadoras',
                })}
              </h2>
              {renderRouteList(freeEditionRoutes)}
            </div>
          </div>

          {/* Industry Solutions + Comparisons */}
          <div className="mt-14 grid gap-12 lg:grid-cols-2">
            <div className="border-t border-black/[0.08] pt-7 dark:border-white/[0.08]">
              <h2 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {t({
                  fa: 'صفحات تخصصی صنف‌ها و صنایع',
                  en: 'Dedicated Industry Solution Pages',
                  de: 'Branchenlösungen',
                  it: 'Soluzioni dedicate per settore',
                  es: 'Soluciones dedicadas por sector',
                })}
              </h2>
              {renderRouteList(industrySolutionRoutes)}
            </div>

            <div className="border-t border-black/[0.08] pt-7 dark:border-white/[0.08]">
              <h2 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {t({
                  fa: 'صفحات مقایسه و تصمیم‌گیری',
                  en: 'Comparison & Evaluation Pages',
                  de: 'Vergleiche & Entscheidungshilfen',
                  it: 'Pagine di confronto e valutazione',
                  es: 'Páginas de comparación y evaluación',
                })}
              </h2>
              {renderRouteList(comparisonRoutes)}
            </div>
          </div>

          {/* 3-Column Platform, Solutions & Company Directory */}
          <div className="mt-14 grid gap-12 lg:grid-cols-3">
            {/* Column 1: Product */}
            <div className="border-t border-black/[0.08] pt-7 dark:border-white/[0.08]">
              <h2 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {t({
                  fa: 'محصول و معماری',
                  en: 'Product & Platform',
                  de: 'Produkt & Plattform',
                  it: 'Prodotto e piattaforma',
                  es: 'Producto y plataforma',
                })}
              </h2>
              {renderRouteList(productRoutes)}
            </div>

            {/* Column 2: Solutions (Real Types & Needs) */}
            <div className="border-t border-black/[0.08] pt-7 dark:border-white/[0.08]">
              <h2 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {t({
                  fa: 'راهکارها بر اساس نوع کسب‌وکار',
                  en: 'Solutions · By Business Type',
                  de: 'Lösungen · Nach Branche',
                  it: 'Soluzioni · Per settore',
                  es: 'Soluciones · Por tipo de negocio',
                })}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {AUDIENCE_TABS.map((tab) => (
                  <li key={tab.id}>
                    <AppLink
                      locale={locale}
                      routeId="solutions-business-type"
                      hash={tab.id}
                      onNavigate={onNavigate}
                      className="group block"
                    >
                      <span className="text-[15px] font-medium text-[#0066cc] group-hover:underline dark:text-[#4aa8ff]">
                        {pickLocale(tab.label, locale)}
                      </span>
                      <span className="mt-0.5 block text-[12.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                        {pickLocale(tab.modulesUsed, locale).slice(0, 3).join(' · ')}
                      </span>
                    </AppLink>
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 border-t border-black/[0.06] pt-6 text-[14px] font-semibold text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#fafafa]">
                {t({
                  fa: 'راهکارها بر اساس نیاز کسب‌وکار',
                  en: 'Solutions · By Business Need',
                  de: 'Lösungen · Nach Bedarf',
                  it: 'Soluzioni · Per esigenza',
                  es: 'Soluciones · Por necesidad',
                })}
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
                        {pickLocale(n.label, locale)}
                      </span>
                      <span className="mt-0.5 block text-[12.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                        {pickLocale(n.shortDesc, locale)}
                      </span>
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Docs, Pricing & Company */}
            <div className="border-t border-black/[0.08] pt-7 dark:border-white/[0.08]">
              <h2 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {t({
                  fa: 'مستندات، قیمت‌گذاری و شرکت',
                  en: 'Docs, Pricing & Company',
                  de: 'Doku, Preise & Unternehmen',
                  it: 'Docs, Prezzi e Azienda',
                  es: 'Docs, Precios y Empresa',
                })}
              </h2>
              {renderRouteList(docsAndCompanyRoutes)}
            </div>
          </div>

          {/* Search Engine XML Sitemap & Language Roots */}
          <div className="mt-16 grid gap-6 rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08] md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                <FileCode2 className="h-4 w-4" />
                <span>
                  {t({
                    fa: 'نقشه XML و زبان‌های پشتیبانی‌شده',
                    en: 'XML Sitemap & Language Roots',
                    de: 'XML-Sitemap & Sprachversionen',
                    it: 'Sitemap XML e lingue disponibili',
                    es: 'Sitemap XML e idiomas disponibles',
                  })}
                </span>
              </div>
              <h2 className="mt-2.5 text-[22px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {t({
                  fa: 'آماده ایندکس موتورهای جستجو با hreflang خودکار',
                  en: 'Search-engine ready XML sitemap with hreflang alternates',
                  de: 'Suchmaschinenfertige XML-Sitemap mit automatischen hreflang-Alternativen',
                  it: 'Sitemap XML pronta per i motori di ricerca con attributi hreflang automatici',
                  es: 'Sitemap XML listo para buscadores con enlaces hreflang automáticos',
                })}
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                {t({
                  fa: 'نسخه XML نقشه سایت به همراه robots.txt به‌صورت پویا تمامی مسیرهای انگلیسی، فارسی، آلمانی، ایتالیایی و اسپانیایی را در اختیار گوگل قرار می‌دهد.',
                  en: 'Our dynamically generated XML sitemap and robots.txt publish every localized URL across English, German, Italian, Spanish, and Persian with xhtml:link alternates automatically.',
                  de: 'Unsere dynamisch generierte XML-Sitemap und robots.txt veröffentlichen alle lokalisierten URLs auf Deutsch, Englisch, Italienisch, Spanisch und Persisch mit xhtml:link-Alternativen.',
                  it: 'La sitemap XML generata dinamicamente e robots.txt pubblicano automaticamente tutti gli URL localizzati in italiano, inglese, tedesco, spagnolo e persiano con tag xhtml:link.',
                  es: 'Nuestro sitemap XML generado dinámicamente y robots.txt publican todas las URLs en español, inglés, alemán, italiano y persa con etiquetas xhtml:link.',
                })}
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
                {t({
                  fa: '۳۰ روز تست رایگان ابری',
                  en: '30-Day Free Cloud Trial',
                  de: '30 Tage Cloud gratis',
                  it: '30 giorni Cloud gratis',
                  es: '30 días Cloud gratis',
                })}
              </a>
            </div>
          </div>

          {/* Language Roots */}
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-black/[0.06] pt-6 text-[13.5px] text-[#6e6e73] dark:border-white/[0.08] dark:text-[#b4b4bd]">
            <span>
              {t({
                fa: 'مسیرهای زبان:',
                en: 'Localized URL roots:',
                de: 'Sprach-URLs:',
                it: 'URL per lingua:',
                es: 'Rutas por idioma:',
              })}
            </span>
            {ENABLED_LOCALES.map((loc) => (
              <AppLink
                key={loc.code}
                locale={loc.code}
                routeId="sitemap"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 font-medium text-[#1d1d1f] hover:text-[#0071e3] dark:text-[#fafafa] dark:hover:text-[#2997ff]"
              >
                <span>{loc.nativeLabel}</span>
                <span dir="ltr" className="font-mono-code text-[12px] text-[#86868b] dark:text-[#8e8e98]">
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
