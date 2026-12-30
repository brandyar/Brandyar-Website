import { Moon, Sun } from 'lucide-react';
import { CLOUD_APP_URL } from '../data/content';
import type { ThemeMode } from '../hooks/useTheme';
import {
  ENABLED_LOCALES,
  pickLocale,
  resolveRouteForLocale,
  type LocalizedRecord,
  type RouteId,
  type SupportedLocale,
} from '../i18n/config';
import type { ReleaseManifest } from '../types/brandyar';
import { AppLink } from './AppLink';

interface FooterProps {
  locale: SupportedLocale;
  activeRoute: RouteId;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
  release: ReleaseManifest;
}

const F = {
  logoAlt: { fa: 'لوگوی برندیار', en: 'Brandyar logo', de: 'Brandyar-Logo', it: 'Logo Brandyar', es: 'Logo de Brandyar' },
  tagline: {
    fa: 'فروش، مشتریان، انبار، پروژه و حسابداری دوبل در یک نرم‌افزار؛ روی کامپیوتر، شبکه دفتر یا ابری.',
    en: 'CRM, sales, inventory, projects, and accounting in one app—on desktop, office LAN, or cloud.',
    de: 'CRM, Vertrieb, Lager, Projekte und Buchhaltung in einer App – lokal, im Büronetzwerk oder in der Cloud.',
    it: 'CRM, vendite, magazzino, progetti e contabilità in un’unica app: desktop, rete LAN o cloud.',
    es: 'CRM, ventas, inventario, proyectos y contabilidad en una sola app: escritorio, red LAN o nube.',
  },
  desktopLabel: { fa: 'دسکتاپ', en: 'Desktop', de: 'Desktop', it: 'Desktop', es: 'Escritorio' },
  colCore: { fa: 'امکانات اصلی', en: 'Core Features', de: 'Kernmodule', it: 'Moduli principali', es: 'Módulos principales' },
  crm: { fa: 'نرم‌افزار CRM فارسی', en: 'CRM & Sales Pipeline', de: 'CRM & Vertriebspipeline', it: 'CRM e Pipeline Vendite', es: 'CRM y Embudo de Ventas' },
  salesInv: { fa: 'فروش و صدور فاکتور', en: 'Sales & Invoicing', de: 'Vertrieb & Rechnungen', it: 'Vendite e Fatturazione', es: 'Ventas y Facturación' },
  accounting: { fa: 'حسابداری دوبل', en: 'Double-Entry Accounting', de: 'Doppelte Buchführung', it: 'Contabilità Partita Doppia', es: 'Contabilidad Partida Doble' },
  globalTax: { fa: 'چک صیادی و مؤدیان', en: 'PEPPOL & ZATCA Invoicing', de: 'PEPPOL & E-Rechnung', it: 'Fattura PEPPOL e IVA', es: 'Facturación PEPPOL e IVA' },
  inventory: { fa: 'انبارداری چندانباره', en: 'Multi-Warehouse Stock', de: 'Mehrlager-Bestand', it: 'Magazzino Multi-Sede', es: 'Stock Multialmacén' },
  projects: { fa: 'پروژه و قرارداد ۶ مرحله‌ای', en: 'Projects & Contracts', de: 'Projekte & Verträge', it: 'Progetti e Contratti', es: 'Proyectos y Contratos' },
  hr: { fa: 'حقوق و پورسانت فروش', en: 'HR & Sales Commissions', de: 'HR & Provisionen', it: 'HR e Provvigioni', es: 'RR. HH. y Comisiones' },
  storefront: { fa: 'فروشگاه‌ساز آنلاین', en: 'Online Storefront', de: 'Onlineshop', it: 'Storefront Online', es: 'Tienda Online' },
  lan: { fa: 'محلی و شبکه دفتر', en: 'Desktop & Office LAN', de: 'Desktop & Büronetz (LAN)', it: 'Desktop e Rete LAN', es: 'Escritorio y Red LAN' },

  colSolutions: { fa: 'شروع رایگان و راهکارها', en: 'Free, Industries & Compare', de: 'Start, Branchen & Vergleich', it: 'Gratis, Settori e Confronti', es: 'Gratis, Sectores y Comparativas' },
  freeMain: { fa: 'پلن انفرادی رایگان', en: 'Free Business Software', de: 'Kostenlose Business-Software', it: 'Gestionale Gratis', es: 'Software Empresarial Gratis' },
  freeCrm: { fa: 'CRM رایگان', en: 'Free Offline CRM', de: 'Kostenloses Offline-CRM', it: 'CRM Offline Gratis', es: 'CRM Offline Gratis' },
  freeAcc: { fa: 'حسابداری رایگان', en: 'Free Accounting', de: 'Kostenlose Buchhaltung', it: 'Contabilità Gratis', es: 'Contabilidad Gratis' },
  freeInv: { fa: 'انبارداری رایگان', en: 'Free Inventory', de: 'Kostenlose Lagerverwaltung', it: 'Magazzino Gratis', es: 'Inventario Gratis' },
  solSales: { fa: 'تیم‌های فروش و پورسانت', en: 'For Sales Teams', de: 'Für Vertriebsteams', it: 'Per Team Vendite', es: 'Para Equipos de Ventas' },
  solWholesale: { fa: 'شرکت‌های پخش و بازرگانی', en: 'For Wholesale & B2B', de: 'Für Großhandel & B2B', it: 'Per Ingrosso e B2B', es: 'Para Mayoristas y B2B' },
  solAgencies: { fa: 'آژانس‌ها و شرکت‌های خدماتی', en: 'For Agencies', de: 'Für Agenturen & Services', it: 'Per Agenzie e Servizi', es: 'Para Agencias y Servicios' },
  solRetail: { fa: 'فروشگاه‌ها و خرده‌فروشی', en: 'For Retail Stores', de: 'Für Handel & Shops', it: 'Per Negozi e Retail', es: 'Para Comercio y Tiendas' },
  solIntl: { fa: 'بین‌المللی و صادرات', en: 'International & Export', de: 'International & Export', it: 'Internazionale ed Export', es: 'Internacional y Exportación' },

  colDocs: { fa: 'پلتفرم و مستندات', en: 'Platform & Docs', de: 'Plattform & Doku', it: 'Piattaforma e Docs', es: 'Plataforma y Docs' },
  overview: { fa: 'نمای کلی محصول', en: 'Product Overview', de: 'Produktüberblick', it: 'Panoramica prodotto', es: 'Resumen del producto' },
  allFeatures: { fa: 'فهرست تمام امکانات', en: 'All Features', de: 'Alle Funktionen', it: 'Tutte le funzioni', es: 'Todas las funciones' },
  automation: { fa: 'اتوماسیون و وب‌هوک', en: 'Automation', de: 'Automatisierung', it: 'Automazioni', es: 'Automatización' },
  aiMcp: { fa: 'هوش مصنوعی و MCP', en: 'AI & MCP', de: 'KI & MCP', it: 'AI e MCP', es: 'IA y MCP' },
  security: { fa: 'امنیت و مالکیت داده', en: 'Security & Privacy', de: 'Sicherheit & Datenschutz', it: 'Sicurezza e Privacy', es: 'Seguridad y Privacidad' },
  selfHosted: { fa: 'استقرار اختصاصی', en: 'Self-Hosted Enterprise', de: 'Self-Hosted Enterprise', it: 'Self-Hosted Enterprise', es: 'Self-Hosted Enterprise' },
  setupGuides: { fa: 'راهنمای راه‌اندازی', en: 'Setup Guides', de: 'Einrichtungshilfen', it: 'Guide di avvio', es: 'Guías de instalación' },
  apiRef: { fa: 'مرجع API و MCP', en: 'API & MCP Reference', de: 'API- & MCP-Referenz', it: 'Riferimento API e MCP', es: 'Referencia API y MCP' },
  calculators: { fa: 'ابزارهای آنلاین رایگان', en: 'Free Calculators', de: 'Kostenlose Rechner', it: 'Calcolatori gratis', es: 'Calculadoras gratis' },

  colCompany: { fa: 'شرکت و شروع کار', en: 'Company', de: 'Unternehmen', it: 'Azienda', es: 'Empresa' },
  pricing: { fa: 'قیمت‌گذاری', en: 'Pricing', de: 'Preise', it: 'Prezzi', es: 'Precios' },
  download: { fa: 'دانلود دسکتاپ', en: 'Download Desktop', de: 'Desktop herunterladen', it: 'Scarica Desktop', es: 'Descargar Escritorio' },
  cmpSheets: { fa: 'جایگزین اکسل', en: 'Replace Spreadsheets', de: 'Tabellen ersetzen', it: 'Sostituisci Excel', es: 'Reemplaza hojas de cálculo' },
  cmpOffline: { fa: 'آفلاین در برابر ابری', en: 'Offline vs Cloud', de: 'Offline vs. Cloud', it: 'Offline vs Cloud', es: 'Offline vs Cloud' },
  cmpOdoo: { fa: 'در برابر وردپرس و ووکامرس', en: 'Brandyar vs Odoo', de: 'Brandyar vs. Odoo', it: 'Brandyar vs Odoo', es: 'Brandyar vs Odoo' },
  cmpZoho: { fa: 'یکپارچه در برابر نرم‌افزارهای جدا', en: 'Brandyar vs Zoho', de: 'Brandyar vs. Zoho', it: 'Brandyar vs Zoho', es: 'Brandyar vs Zoho' },
  changelog: { fa: 'تاریخچه نسخه‌ها', en: 'Changelog', de: 'Änderungsprotokoll', it: 'Novità', es: 'Novedades' },
  about: { fa: 'درباره ما', en: 'About Brandyar', de: 'Über Brandyar', it: 'Chi siamo', es: 'Sobre Brandyar' },
  sitemap: { fa: 'نقشه سایت', en: 'Sitemap', de: 'Sitemap', it: 'Mappa del sito', es: 'Mapa del sitio' },
  cloudTrial: {
    fa: 'تست رایگان ابری (۳۰ روز)',
    en: 'Cloud Free Trial (30 Days)',
    de: 'Cloud kostenlos testen (30 Tage)',
    it: 'Prova Cloud Gratis (30 giorni)',
    es: 'Prueba Cloud Gratis (30 días)',
  },
  copyright: {
    fa: '© برندیار. تمامی حقوق محفوظ است.',
    en: '© Brandyar. All rights reserved.',
    de: '© Brandyar. Alle Rechte vorbehalten.',
    it: '© Brandyar. Tutti i diritti riservati.',
    es: '© Brandyar. Todos los derechos reservados.',
  },
  light: { fa: 'حالت روشن', en: 'Light', de: 'Hell', it: 'Chiaro', es: 'Claro' },
  dark: { fa: 'حالت تیره', en: 'Dark', de: 'Dunkel', it: 'Scuro', es: 'Oscuro' },
};

export function Footer({
  locale,
  activeRoute,
  theme,
  onToggleTheme,
  onNavigate,
  release,
}: FooterProps) {
  const isFa = locale === 'fa';
  const isDark = theme === 'dark';
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);
  const linkClass = 'transition-colors hover:text-[#1d1d1f] dark:hover:text-[#fafafa]';

  return (
    <footer className="border-t border-black/[0.06] bg-[#f5f5f7] text-[#6e6e73] dark:border-white/[0.08] dark:bg-[#09090b] dark:text-[#b4b4bd]">
      <div className="mx-auto max-w-[1160px] px-5 py-16 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <AppLink
              locale={locale}
              routeId="home"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2.5 text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]"
            >
              <img
                src="/assets/aistudio/brandyar-icon-black_9e0c191b.png"
                alt={t(F.logoAlt)}
                className="h-[22px] w-[22px] shrink-0 object-contain dark:invert"
              />
              <span>{isFa ? 'برندیار' : 'Brandyar'}</span>
            </AppLink>
            <p className="mt-3 max-w-xs text-[13.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
              {t(F.tagline)}
            </p>
            <p className="mt-4 text-[12px] text-[#86868b] tabular-nums dark:text-[#8e8e98]">
              {t(F.desktopLabel)}{' '}
              <span dir="ltr" className="font-mono-code text-[#1d1d1f] dark:text-[#fafafa]">
                v{release.version}
              </span>
            </p>
          </div>

          {/* Core Features */}
          <div>
            <h4 className="text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
              {t(F.colCore)}
            </h4>
            <ul className="mt-3.5 space-y-2.5 text-[13px]">
              <li>
                <AppLink locale={locale} routeId="module-crm" onNavigate={onNavigate} className={linkClass}>
                  {t(F.crm)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="module-sales-invoicing" onNavigate={onNavigate} className={linkClass}>
                  {t(F.salesInv)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="module-accounting" onNavigate={onNavigate} className={linkClass}>
                  {t(F.accounting)}
                </AppLink>
              </li>
              <li>
                <AppLink
                  locale={locale}
                  routeId={isFa ? 'module-checks-moadian' : 'module-global-invoicing'}
                  onNavigate={onNavigate}
                  className={linkClass}
                >
                  {t(F.globalTax)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="module-inventory" onNavigate={onNavigate} className={linkClass}>
                  {t(F.inventory)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="module-projects-contracts" onNavigate={onNavigate} className={linkClass}>
                  {t(F.projects)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="module-hr-payroll" onNavigate={onNavigate} className={linkClass}>
                  {t(F.hr)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="module-storefront" onNavigate={onNavigate} className={linkClass}>
                  {t(F.storefront)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="module-offline-lan" onNavigate={onNavigate} className={linkClass}>
                  {t(F.lan)}
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Free Edition, Industries & Comparisons */}
          <div>
            <h4 className="text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
              {t(F.colSolutions)}
            </h4>
            <ul className="mt-3.5 space-y-2.5 text-[13px]">
              <li>
                <AppLink locale={locale} routeId="free" onNavigate={onNavigate} className={linkClass}>
                  {t(F.freeMain)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="free-crm" onNavigate={onNavigate} className={linkClass}>
                  {t(F.freeCrm)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="free-accounting" onNavigate={onNavigate} className={linkClass}>
                  {t(F.freeAcc)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="free-inventory" onNavigate={onNavigate} className={linkClass}>
                  {t(F.freeInv)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="solution-sales-teams" onNavigate={onNavigate} className={linkClass}>
                  {t(F.solSales)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="solution-wholesale" onNavigate={onNavigate} className={linkClass}>
                  {t(F.solWholesale)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="solution-agencies" onNavigate={onNavigate} className={linkClass}>
                  {t(F.solAgencies)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="solution-retail" onNavigate={onNavigate} className={linkClass}>
                  {t(F.solRetail)}
                </AppLink>
              </li>
              {!isFa && (
                <li>
                  <AppLink locale={locale} routeId="solution-international" onNavigate={onNavigate} className={linkClass}>
                    {t(F.solIntl)}
                  </AppLink>
                </li>
              )}
            </ul>
          </div>

          {/* Platform & Docs */}
          <div>
            <h4 className="text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
              {t(F.colDocs)}
            </h4>
            <ul className="mt-3.5 space-y-2.5 text-[13px]">
              <li>
                <AppLink locale={locale} routeId="product-overview" onNavigate={onNavigate} className={linkClass}>
                  {t(F.overview)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="product-modules" onNavigate={onNavigate} className={linkClass}>
                  {t(F.allFeatures)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="product-automation" onNavigate={onNavigate} className={linkClass}>
                  {t(F.automation)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="product-ai" onNavigate={onNavigate} className={linkClass}>
                  {t(F.aiMcp)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="security" onNavigate={onNavigate} className={linkClass}>
                  {t(F.security)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="deploy-self-hosted" onNavigate={onNavigate} className={linkClass}>
                  {t(F.selfHosted)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="docs-documentation" onNavigate={onNavigate} className={linkClass}>
                  {t(F.setupGuides)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="docs-api" onNavigate={onNavigate} className={linkClass}>
                  {t(F.apiRef)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="tools" onNavigate={onNavigate} className={linkClass}>
                  {t(F.calculators)}
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Company & Actions */}
          <div>
            <h4 className="text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
              {t(F.colCompany)}
            </h4>
            <ul className="mt-3.5 space-y-2.5 text-[13px]">
              <li>
                <AppLink locale={locale} routeId="pricing" onNavigate={onNavigate} className={linkClass}>
                  {t(F.pricing)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="download" onNavigate={onNavigate} className={linkClass}>
                  {t(F.download)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="compare-spreadsheets" onNavigate={onNavigate} className={linkClass}>
                  {t(F.cmpSheets)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="compare-offline-vs-cloud" onNavigate={onNavigate} className={linkClass}>
                  {t(F.cmpOffline)}
                </AppLink>
              </li>
              <li>
                <AppLink
                  locale={locale}
                  routeId={isFa ? 'compare-wordpress-store' : 'compare-odoo'}
                  onNavigate={onNavigate}
                  className={linkClass}
                >
                  {t(F.cmpOdoo)}
                </AppLink>
              </li>
              <li>
                <AppLink
                  locale={locale}
                  routeId={isFa ? 'compare-all-in-one' : 'compare-zoho'}
                  onNavigate={onNavigate}
                  className={linkClass}
                >
                  {t(F.cmpZoho)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="changelog" onNavigate={onNavigate} className={linkClass}>
                  {t(F.changelog)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="about" onNavigate={onNavigate} className={linkClass}>
                  {t(F.about)}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="sitemap" onNavigate={onNavigate} className={linkClass}>
                  {t(F.sitemap)}
                </AppLink>
              </li>
              <li>
                <a
                  href={CLOUD_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {t(F.cloudTrial)}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Quiet Meta, Theme & URL Locale Switcher */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-black/[0.06] pt-6 text-[12px] dark:border-white/[0.08] sm:flex-row sm:items-center">
          <p>{t(F.copyright)}</p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 text-[#6e6e73] transition-colors hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{isDark ? t(F.light) : t(F.dark)}</span>
            </button>
            <span className="h-3 w-px bg-black/15 dark:bg-white/15" aria-hidden="true" />
            {ENABLED_LOCALES.map((loc) => (
              <AppLink
                key={loc.code}
                locale={loc.code}
                routeId={resolveRouteForLocale(activeRoute, loc.code)}
                onNavigate={onNavigate}
                className={
                  loc.code === locale
                    ? 'font-semibold text-[#1d1d1f] dark:text-[#fafafa]'
                    : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                }
              >
                {loc.nativeLabel}
              </AppLink>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
