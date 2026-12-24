import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { BUSINESS_NEEDS_MENU, CLOUD_APP_URL } from '../data/content';
import type { ThemeMode } from '../hooks/useTheme';
import {
  ENABLED_LOCALES,
  LOCALE_REGISTRY,
  pickLocale,
  resolveRouteForLocale,
  type LocalizedRecord,
  type RouteId,
  type SupportedLocale,
} from '../i18n/config';
import { AppLink } from './AppLink';

interface NavbarProps {
  locale: SupportedLocale;
  activeRoute: RouteId;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

interface NavChild {
  routeId: RouteId;
  label: LocalizedRecord<string>;
  desc: LocalizedRecord<string>;
}

const PRODUCT_CHILDREN: NavChild[] = [
  {
    routeId: 'product-overview',
    label: { fa: 'نمای کلی', en: 'Overview', de: 'Überblick', it: 'Panoramica', es: 'Resumen' },
    desc: {
      fa: 'چرخه متصل سرنخ تا حسابداری',
      en: 'Connected flow, local or cloud',
      de: 'Vernetzter Ablauf, lokal & Cloud',
      it: 'Flusso connesso, locale o cloud',
      es: 'Flujo conectado, local o cloud',
    },
  },
  {
    routeId: 'product-modules',
    label: { fa: 'امکانات', en: 'Features', de: 'Funktionen', it: 'Funzionalità', es: 'Funciones' },
    desc: {
      fa: '۱۴ بخش یکپارچه در یک سیستم',
      en: '14 unified business modules',
      de: '14 integrierte Geschäftsmodule',
      it: '14 moduli aziendali integrati',
      es: '14 módulos empresariales unidos',
    },
  },
  {
    routeId: 'product-automation',
    label: { fa: 'اتوماسیون', en: 'Automation', de: 'Automatisierung', it: 'Automazioni', es: 'Automatización' },
    desc: {
      fa: 'قوانین خودکار و وب‌هوک‌ها',
      en: 'Smart rules, triggers & webhooks',
      de: 'Regeln, Auslöser & Webhooks',
      it: 'Regole, trigger e webhook',
      es: 'Reglas, disparadores y webhooks',
    },
  },
  {
    routeId: 'product-ai',
    label: { fa: 'هوش مصنوعی', en: 'AI & Copilot', de: 'KI & Copilot', it: 'AI e Copilot', es: 'IA y Copilot' },
    desc: {
      fa: 'دستیار هوشمند و سرور MCP',
      en: '18 AI tools & MCP server',
      de: '18 KI-Tools & MCP-Server',
      it: '18 strumenti AI e server MCP',
      es: '18 herramientas IA y servidor MCP',
    },
  },
  {
    routeId: 'product-integrations',
    label: { fa: 'یکپارچه‌سازی‌ها', en: 'Integrations', de: 'Integrationen', it: 'Integrazioni', es: 'Integraciones' },
    desc: {
      fa: 'زیبال، مؤدیان و کلیدهای API',
      en: 'Stripe, PayPal, API & e-invoicing',
      de: 'Stripe, PayPal, API & E-Rechnung',
      it: 'Stripe, PayPal, API ed e-fattura',
      es: 'Stripe, PayPal, API y factura-e',
    },
  },
  {
    routeId: 'security',
    label: { fa: 'امنیت و دسترسی', en: 'Security & Privacy', de: 'Sicherheit & Datenschutz', it: 'Sicurezza e Privacy', es: 'Seguridad y Privacidad' },
    desc: {
      fa: 'تفکیک سطوح و گزارش تغییرات',
      en: 'Row-level scope & audit logs',
      de: '3-Stufen-Zugriff & Audit-Logs',
      it: 'Permessi a 3 livelli e log audit',
      es: 'Privacidad 3 niveles y auditoría',
    },
  },
  {
    routeId: 'deploy-self-hosted',
    label: { fa: 'استقرار اختصاصی', en: 'Self-Hosted', de: 'Self-Hosted', it: 'Self-Hosted', es: 'Self-Hosted' },
    desc: {
      fa: 'نصب روی سرور سازمان شما',
      en: 'Private enterprise deployment',
      de: 'Betrieb auf eigener Infrastruktur',
      it: 'Installazione su server dedicato',
      es: 'Despliegue en tu infraestructura',
    },
  },
];

function getCoreModuleChildren(locale: SupportedLocale): { routeId: RouteId; label: string; desc: string }[] {
  if (locale === 'fa') {
    return [
      { routeId: 'module-crm', label: 'CRM و فروش', desc: 'قیف فروش و پرونده مشتری' },
      { routeId: 'module-sales-invoicing', label: 'فروش و فاکتور', desc: 'ثبت سفارش و فاکتور خودکار' },
      { routeId: 'module-accounting', label: 'حسابداری دوبل', desc: 'دفتر کل، خزانه‌داری و زیبال' },
      { routeId: 'module-checks-moadian', label: 'چک صیادی و مؤدیان', desc: 'پیگیری چک و ارسال فاکتور' },
      { routeId: 'module-inventory', label: 'انبارداری', desc: 'کاردکس چندانباره و حواله' },
      { routeId: 'module-projects-contracts', label: 'پروژه و قرارداد', desc: 'کانبان، زمان‌سنج و قسط‌بندی' },
      { routeId: 'module-hr-payroll', label: 'حقوق و پورسانت', desc: 'پورسانت پلکانی و فیش حقوقی' },
      { routeId: 'module-storefront', label: 'فروشگاه آنلاین', desc: '۵ قالب متصل به انبار' },
      { routeId: 'module-offline-lan', label: 'محلی و شبکه دفتر', desc: 'شروع ۱ نفره و پرو LAN' },
    ];
  }
  if (locale === 'de') {
    return [
      { routeId: 'module-crm', label: 'CRM & Pipeline', desc: 'Kundenakte 360° & Kanban' },
      { routeId: 'module-sales-invoicing', label: 'Vertrieb & Rechnungen', desc: 'Angebote, Aufträge & Belege' },
      { routeId: 'module-accounting', label: 'Buchhaltung', desc: 'Doppelte Buchführung & Kasse' },
      { routeId: 'module-global-invoicing', label: 'E-Rechnung & Steuern', desc: 'PEPPOL UBL, EU-USt & ZATCA' },
      { routeId: 'module-inventory', label: 'Lagerverwaltung', desc: 'Mehrlager-Bestand & Kardex' },
      { routeId: 'module-projects-contracts', label: 'Projekte & Verträge', desc: 'Kanban, Zeiten & Meilensteine' },
      { routeId: 'module-hr-payroll', label: 'HR & Provisionen', desc: 'Staffelprovision & Abrechnung' },
      { routeId: 'module-storefront', label: 'Onlineshop', desc: '5 Themes live am Lager' },
      { routeId: 'module-offline-lan', label: 'Lokal & Büronetz (LAN)', desc: 'Start (1 Platz) & Pro (LAN)' },
    ];
  }
  if (locale === 'it') {
    return [
      { routeId: 'module-crm', label: 'CRM e Pipeline', desc: 'Cliente 360° e bacheca Kanban' },
      { routeId: 'module-sales-invoicing', label: 'Vendite e Fatture', desc: 'Preventivi, ordini e fatturazione' },
      { routeId: 'module-accounting', label: 'Contabilità', desc: 'Partita doppia e tesoreria' },
      { routeId: 'module-global-invoicing', label: 'Fattura Elettronica', desc: 'PEPPOL UBL, IVA UE e ZATCA' },
      { routeId: 'module-inventory', label: 'Magazzino', desc: 'Multi-deposito e movimenti' },
      { routeId: 'module-projects-contracts', label: 'Progetti e Contratti', desc: 'Kanban, ore e traguardi' },
      { routeId: 'module-hr-payroll', label: 'HR e Provvigioni', desc: 'Scaglioni vendite e cedolini' },
      { routeId: 'module-storefront', label: 'Store Online', desc: '5 temi sincronizzati live' },
      { routeId: 'module-offline-lan', label: 'Locale e Rete LAN', desc: 'Start (1 utente) e Pro (LAN)' },
    ];
  }
  if (locale === 'es') {
    return [
      { routeId: 'module-crm', label: 'CRM y Embudo', desc: 'Cliente 360° y ventas Kanban' },
      { routeId: 'module-sales-invoicing', label: 'Ventas y Facturación', desc: 'Presupuestos, pedidos y facturas' },
      { routeId: 'module-accounting', label: 'Contabilidad', desc: 'Partida doble y tesorería' },
      { routeId: 'module-global-invoicing', label: 'Factura Electrónica', desc: 'PEPPOL UBL, IVA UE y ZATCA' },
      { routeId: 'module-inventory', label: 'Inventario', desc: 'Stock multialmacén y kárdex' },
      { routeId: 'module-projects-contracts', label: 'Proyectos y Contratos', desc: 'Kanban, tiempos e hitos' },
      { routeId: 'module-hr-payroll', label: 'RR. HH. y Comisiones', desc: 'Comisiones escalonadas y nómina' },
      { routeId: 'module-storefront', label: 'Tienda Online', desc: '5 temas conectados al stock' },
      { routeId: 'module-offline-lan', label: 'Local y Red LAN', desc: 'Start (1 usuario) y Pro (LAN)' },
    ];
  }
  return [
    { routeId: 'module-crm', label: 'CRM & Pipeline', desc: 'Customer 360° & Kanban deals' },
    { routeId: 'module-sales-invoicing', label: 'Sales & Invoicing', desc: 'Orders, quotes & auto-invoicing' },
    { routeId: 'module-accounting', label: 'Accounting', desc: 'Double-entry ledger & treasury' },
    { routeId: 'module-global-invoicing', label: 'Global E-Invoicing', desc: 'PEPPOL UBL, EU VAT & ZATCA' },
    { routeId: 'module-inventory', label: 'Inventory', desc: 'Multi-warehouse stock & Kardex' },
    { routeId: 'module-projects-contracts', label: 'Projects & Contracts', desc: 'Kanban, timers & milestones' },
    { routeId: 'module-hr-payroll', label: 'HR & Commissions', desc: 'Tiered sales payouts & payroll' },
    { routeId: 'module-storefront', label: 'Online Storefront', desc: '5 inventory-synced themes' },
    { routeId: 'module-offline-lan', label: 'Local & Office LAN', desc: 'Start (1 seat) & Pro (LAN)' },
  ];
}

const DOCS_CHILDREN: NavChild[] = [
  {
    routeId: 'docs-api',
    label: { fa: 'مرجع API', en: 'API Reference', de: 'API-Referenz', it: 'Riferimento API', es: 'Referencia API' },
    desc: {
      fa: 'کلیدهای API و سرور MCP',
      en: 'Scoped keys, endpoints & MCP',
      de: 'API-Schlüssel, Endpunkte & MCP',
      it: 'Chiavi API, endpoint e MCP',
      es: 'Claves API, endpoints y MCP',
    },
  },
  {
    routeId: 'docs-documentation',
    label: { fa: 'راهنمای فنی', en: 'Documentation', de: 'Dokumentation', it: 'Documentazione', es: 'Documentación' },
    desc: {
      fa: 'نصب دسکتاپ، LAN و انتقال',
      en: 'Setup, LAN sync & migration',
      de: 'Einrichtung, LAN & Transfer',
      it: 'Configurazione, LAN e migrazione',
      es: 'Instalación, LAN y migración',
    },
  },
  {
    routeId: 'docs-ecosystem',
    label: { fa: 'اکوسیستم', en: 'Ecosystem', de: 'Ökosystem', it: 'Ecosistema', es: 'Ecosistema' },
    desc: {
      fa: 'دسکتاپ، فروشگاه و پنل مشتری',
      en: 'Desktop, storefront & portal',
      de: 'Desktop, Shop & Kundenportal',
      it: 'Desktop, store e portale clienti',
      es: 'Escritorio, tienda y portal',
    },
  },
  {
    routeId: 'tools',
    label: { fa: 'ابزارهای رایگان', en: 'Free Calculators', de: 'Kostenlose Rechner', it: 'Calcolatori Gratis', es: 'Calculadoras Gratis' },
    desc: {
      fa: 'محاسبه‌گر پورسانت و مالیات',
      en: 'Commission, VAT & cost tools',
      de: 'Provision, USt & Kostenrechner',
      it: 'Provvigioni, IVA e risparmio',
      es: 'Comisiones, IVA y ahorro',
    },
  },
  {
    routeId: 'changelog',
    label: { fa: 'تاریخچه نسخه‌ها', en: 'Changelog', de: 'Änderungsprotokoll', it: 'Novità', es: 'Novedades' },
    desc: {
      fa: 'آخرین آپدیت‌های برندیار',
      en: 'Latest releases & updates',
      de: 'Aktuelle Releases & Updates',
      it: 'Ultimi rilasci e aggiornamenti',
      es: 'Últimas versiones y mejoras',
    },
  },
];

function getIndustrySolutionChildren(locale: SupportedLocale): { routeId: RouteId; label: string; desc: string }[] {
  if (locale === 'fa') {
    return [
      { routeId: 'solution-sales-teams', label: 'تیم‌های فروش', desc: 'تفکیک فروشندگان و پورسانت' },
      { routeId: 'solution-wholesale', label: 'پخش و بازرگانی', desc: 'چندانباره، چک و فروش B2B' },
      { routeId: 'solution-agencies', label: 'آژانس‌ها و خدمات', desc: 'قرارداد مرحله‌ای و پنل مشتری' },
      { routeId: 'solution-retail', label: 'فروشگاه‌ها', desc: 'فروش آنلاین متصل به انبار' },
    ];
  }
  if (locale === 'de') {
    return [
      { routeId: 'solution-sales-teams', label: 'Vertriebsteams', desc: 'Datenschutz & Staffelprovision' },
      { routeId: 'solution-wholesale', label: 'Großhandel & B2B', desc: 'Mehrlager-Bestand & Einkauf' },
      { routeId: 'solution-agencies', label: 'Agenturen & Services', desc: 'Meilensteine, Zeiten & Portal' },
      { routeId: 'solution-retail', label: 'Handel & Shops', desc: 'Onlineshop live am Lager' },
      { routeId: 'solution-international', label: 'International & Export', desc: 'Mehrwährung FX & E-Rechnung' },
    ];
  }
  if (locale === 'it') {
    return [
      { routeId: 'solution-sales-teams', label: 'Team Vendite', desc: 'Privacy agenti e provvigioni' },
      { routeId: 'solution-wholesale', label: 'Ingrosso e B2B', desc: 'Magazzino multi-sede e ordini' },
      { routeId: 'solution-agencies', label: 'Agenzie e Servizi', desc: 'Traguardi, ore e portale clienti' },
      { routeId: 'solution-retail', label: 'Negozi e Retail', desc: 'Store sincronizzato alle scorte' },
      { routeId: 'solution-international', label: 'Internazionale ed Export', desc: 'Multi-valuta FX ed e-fattura' },
    ];
  }
  if (locale === 'es') {
    return [
      { routeId: 'solution-sales-teams', label: 'Equipos de Ventas', desc: 'Privacidad y comisiones' },
      { routeId: 'solution-wholesale', label: 'Mayoristas y B2B', desc: 'Stock multialmacén y compras' },
      { routeId: 'solution-agencies', label: 'Agencias y Servicios', desc: 'Hitos, tiempos y portal cliente' },
      { routeId: 'solution-retail', label: 'Comercio y Tiendas', desc: 'Tienda conectada al inventario' },
      { routeId: 'solution-international', label: 'Internacional y Export', desc: 'Multidivisa FX y factura-e' },
    ];
  }
  return [
    { routeId: 'solution-sales-teams', label: 'Sales Teams', desc: 'Rep privacy & tiered commissions' },
    { routeId: 'solution-wholesale', label: 'Wholesale & B2B', desc: 'Multi-warehouse stock & POs' },
    { routeId: 'solution-agencies', label: 'Agencies & Services', desc: 'Milestones, timers & client portal' },
    { routeId: 'solution-retail', label: 'Retail & Stores', desc: 'Storefront synced to inventory' },
    { routeId: 'solution-international', label: 'Global & Export', desc: 'Multi-currency FX & e-invoicing' },
  ];
}

function getComparisonChildren(locale: SupportedLocale): { routeId: RouteId; label: string }[] {
  if (locale === 'fa') {
    return [
      { routeId: 'compare-spreadsheets', label: 'جایگزین اکسل' },
      { routeId: 'compare-offline-vs-cloud', label: 'محلی یا ابری' },
      { routeId: 'compare-wordpress-store', label: 'در برابر وردپرس' },
      { routeId: 'compare-all-in-one', label: 'یکپارچه یا جداگانه' },
    ];
  }
  if (locale === 'de') {
    return [
      { routeId: 'compare-spreadsheets', label: 'vs. Tabellen' },
      { routeId: 'compare-offline-vs-cloud', label: 'Lokal vs. Cloud' },
      { routeId: 'compare-odoo', label: 'vs. Odoo' },
      { routeId: 'compare-zoho', label: 'vs. Zoho' },
    ];
  }
  if (locale === 'it') {
    return [
      { routeId: 'compare-spreadsheets', label: 'vs Fogli di calcolo' },
      { routeId: 'compare-offline-vs-cloud', label: 'Locale vs Cloud' },
      { routeId: 'compare-odoo', label: 'vs Odoo' },
      { routeId: 'compare-zoho', label: 'vs Zoho' },
    ];
  }
  if (locale === 'es') {
    return [
      { routeId: 'compare-spreadsheets', label: 'vs Hojas de cálculo' },
      { routeId: 'compare-offline-vs-cloud', label: 'Local vs Cloud' },
      { routeId: 'compare-odoo', label: 'vs Odoo' },
      { routeId: 'compare-zoho', label: 'vs Zoho' },
    ];
  }
  return [
    { routeId: 'compare-spreadsheets', label: 'vs Spreadsheets' },
    { routeId: 'compare-offline-vs-cloud', label: 'Local vs Cloud' },
    { routeId: 'compare-odoo', label: 'vs Odoo' },
    { routeId: 'compare-zoho', label: 'vs Zoho' },
  ];
}

const UI = {
  homeAria: {
    fa: 'برندیار | صفحه اصلی',
    en: 'Brandyar | Home',
    de: 'Brandyar | Startseite',
    it: 'Brandyar | Home',
    es: 'Brandyar | Inicio',
  },
  navAria: {
    fa: 'ناوبری اصلی',
    en: 'Primary navigation',
    de: 'Hauptnavigation',
    it: 'Navigazione principale',
    es: 'Navegación principal',
  },
  product: { fa: 'محصول', en: 'Product', de: 'Produkt', it: 'Prodotto', es: 'Producto' },
  platformCap: {
    fa: 'پلتفرم و امکانات',
    en: 'Platform & Capabilities',
    de: 'Plattform & Funktionen',
    it: 'Piattaforma e Funzioni',
    es: 'Plataforma y Capacidades',
  },
  corePages: {
    fa: 'صفحات تخصصی امکانات',
    en: 'Core Feature Pages',
    de: 'Kernmodule im Detail',
    it: 'Moduli principali',
    es: 'Módulos principales',
  },
  solutions: { fa: 'راهکارها', en: 'Solutions', de: 'Lösungen', it: 'Soluzioni', es: 'Soluciones' },
  byType: {
    fa: 'بر اساس نوع کسب‌وکار',
    en: 'By Business Type',
    de: 'Nach Geschäftsmodell',
    it: 'Per tipo di azienda',
    es: 'Por tipo de negocio',
  },
  byNeed: {
    fa: 'بر اساس نیاز کسب‌وکار',
    en: 'By Business Need',
    de: 'Nach Anforderung',
    it: 'Per esigenza aziendale',
    es: 'Por necesidad',
  },
  compare: { fa: 'مقایسه‌ها:', en: 'Compare:', de: 'Vergleich:', it: 'Confronta:', es: 'Comparar:' },
  docs: { fa: 'مستندات', en: 'Docs', de: 'Doku', it: 'Documenti', es: 'Docs' },
  start: { fa: 'شروع', en: 'Start', de: 'Start', it: 'Start', es: 'Start' },
  pricing: { fa: 'قیمت‌گذاری', en: 'Pricing', de: 'Preise', it: 'Prezzi', es: 'Precios' },
  toLightAria: {
    fa: 'تغییر به حالت روشن',
    en: 'Switch to light mode',
    de: 'Zum hellen Modus wechseln',
    it: 'Passa al tema chiaro',
    es: 'Cambiar a modo claro',
  },
  toDarkAria: {
    fa: 'تغییر به حالت تیره',
    en: 'Switch to dark mode',
    de: 'Zum dunklen Modus wechseln',
    it: 'Passa al tema scuro',
    es: 'Cambiar a modo oscuro',
  },
  lightMode: { fa: 'حالت روشن', en: 'Light mode', de: 'Heller Modus', it: 'Tema chiaro', es: 'Modo claro' },
  darkMode: { fa: 'حالت تیره', en: 'Dark mode', de: 'Dunkler Modus', it: 'Tema scuro', es: 'Modo oscuro' },
  selectLang: {
    fa: 'انتخاب زبان',
    en: 'Select language',
    de: 'Sprache wählen',
    it: 'Seleziona lingua',
    es: 'Seleccionar idioma',
  },
  tryCloud: {
    fa: 'تست رایگان ابری',
    en: 'Try Cloud Free',
    de: 'Cloud testen',
    it: 'Prova Cloud',
    es: 'Probar Cloud',
  },
  menu: { fa: 'منو', en: 'Menu', de: 'Menü', it: 'Menu', es: 'Menú' },
  solByTypeMob: {
    fa: 'راهکارها · بر اساس نوع کسب‌وکار',
    en: 'Solutions · By Business Type',
    de: 'Lösungen · Nach Geschäftsmodell',
    it: 'Soluzioni · Per tipo di azienda',
    es: 'Soluciones · Por tipo de negocio',
  },
  compareBrandyar: {
    fa: 'مقایسه برندیار',
    en: 'Compare Brandyar',
    de: 'Brandyar vergleichen',
    it: 'Confronta Brandyar',
    es: 'Comparar Brandyar',
  },
  solByNeedMob: {
    fa: 'راهکارها · بر اساس نیاز کسب‌وکار',
    en: 'Solutions · By Business Need',
    de: 'Lösungen · Nach Anforderung',
    it: 'Soluzioni · Per esigenza',
    es: 'Soluciones · Por necesidad',
  },
  coreFeaturesMob: {
    fa: 'امکانات اصلی',
    en: 'Core Features',
    de: 'Kernmodule',
    it: 'Moduli principali',
    es: 'Módulos principales',
  },
  downloadDesktop: {
    fa: 'دانلود نسخه دسکتاپ',
    en: 'Download Desktop',
    de: 'Desktop herunterladen',
    it: 'Scarica Desktop',
    es: 'Descargar Escritorio',
  },
  startTrialMob: {
    fa: 'شروع ۳۰ روز تست رایگان ابری',
    en: 'Start 30-Day Free Cloud Trial',
    de: '30 Tage kostenlos in der Cloud testen',
    it: 'Inizia la prova Cloud gratis di 30 giorni',
    es: 'Empezar prueba Cloud gratis de 30 días',
  },
};

export function Navbar({ locale, activeRoute, theme, onToggleTheme, onNavigate }: NavbarProps) {
  const isFa = locale === 'fa';
  const isDark = theme === 'dark';
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);
  const [openMenu, setOpenMenu] = useState<'product' | 'solutions' | 'docs' | 'lang' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const navigateAndClose = (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigate(routeId, hash, targetLocale);
  };

  const coreModuleChildren = getCoreModuleChildren(locale);
  const industryChildren = getIndustrySolutionChildren(locale);
  const comparisonChildren = getComparisonChildren(locale);
  const isProductActive =
    PRODUCT_CHILDREN.some((c) => c.routeId === activeRoute) ||
    coreModuleChildren.some((c) => c.routeId === activeRoute);
  const isSolutionsActive =
    activeRoute === 'solutions-business-type' ||
    activeRoute === 'solutions-business-need' ||
    industryChildren.some((c) => c.routeId === activeRoute) ||
    comparisonChildren.some((c) => c.routeId === activeRoute);
  const isDocsActive = DOCS_CHILDREN.some((c) => c.routeId === activeRoute);
  const isFreeActive =
    activeRoute === 'free' ||
    activeRoute === 'free-crm' ||
    activeRoute === 'free-accounting' ||
    activeRoute === 'free-inventory';

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-black/[0.06] bg-white/85 backdrop-blur-2xl dark:border-white/[0.08] dark:bg-[#09090b]/85"
    >
      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Minimalist standalone Brandyar logo mark */}
        <AppLink
          locale={locale}
          routeId="home"
          onNavigate={navigateAndClose}
          aria-current={activeRoute === 'home' ? 'page' : undefined}
          aria-label={t(UI.homeAria)}
          className="emil-press-sm inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full hover:opacity-75"
        >
          <img
            src="/assets/aistudio/brandyar-icon-black_9e0c191b.png"
            alt={isFa ? 'برندیار' : 'Brandyar'}
            className="h-[26px] w-[26px] shrink-0 object-contain dark:invert"
          />
        </AppLink>

        {/* Zone 2: Exact 5-item IA navigation */}
        <nav
          aria-label={t(UI.navAria)}
          className="hidden items-center gap-7 lg:flex"
        >
          {/* Product Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === 'product'}
              onClick={() => setOpenMenu(openMenu === 'product' ? null : 'product')}
              className={`emil-press-sm inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-2 text-[13.5px] font-medium hover:text-[#1d1d1f] dark:hover:text-[#fafafa] ${
                isProductActive || openMenu === 'product'
                  ? 'text-[#1d1d1f] dark:text-[#fafafa]'
                  : 'text-[#6e6e73] dark:text-[#b4b4bd]'
              }`}
            >
              <span>{t(UI.product)}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-[180ms] ease-[var(--ease-out)] ${
                  openMenu === 'product' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openMenu === 'product' && (
              <div className="emil-popover-start absolute start-0 top-full mt-2 w-[640px] rounded-[14px] border border-black/[0.08] bg-white/98 p-3 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_12px_28px_rgba(0,0,0,0.1)] backdrop-blur-2xl dark:border-white/[0.1] dark:bg-[#111114]/98 dark:shadow-[0_1px_2px_rgba(0,0,0,0.45),0_14px_32px_rgba(0,0,0,0.55)]">
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <p className="px-3 pb-2 text-[12px] font-semibold text-[#86868b] dark:text-[#8e8e98]">
                      {t(UI.platformCap)}
                    </p>
                    <div className="flex flex-col gap-0.5">
                      {PRODUCT_CHILDREN.map((child) => (
                        <AppLink
                          key={child.routeId}
                          locale={locale}
                          routeId={child.routeId}
                          onNavigate={navigateAndClose}
                          className={`block rounded-[8px] px-3 py-2 transition-colors ${
                            activeRoute === child.routeId
                              ? 'bg-[#f5f5f7] dark:bg-white/[0.07]'
                              : 'hover:bg-[#f5f5f7] dark:hover:bg-white/[0.06]'
                          }`}
                        >
                          <span className="block text-[13.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                            {t(child.label)}
                          </span>
                          <span className="mt-0.5 line-clamp-1 block text-[12px] text-[#6e6e73] dark:text-[#b4b4bd]">
                            {t(child.desc)}
                          </span>
                        </AppLink>
                      ))}
                    </div>
                  </div>

                  <div className="border-s border-black/[0.06] ps-4 dark:border-white/[0.08]">
                    <p className="px-3 pb-2 text-[12px] font-semibold text-[#86868b] dark:text-[#8e8e98]">
                      {t(UI.corePages)}
                    </p>
                    <div className="flex flex-col gap-0.5">
                      {coreModuleChildren.map((mod) => (
                        <AppLink
                          key={mod.routeId}
                          locale={locale}
                          routeId={mod.routeId}
                          onNavigate={navigateAndClose}
                          className={`block rounded-[8px] px-3 py-2 transition-colors ${
                            activeRoute === mod.routeId
                              ? 'bg-[#f5f5f7] dark:bg-white/[0.07]'
                              : 'hover:bg-[#f5f5f7] dark:hover:bg-white/[0.06]'
                          }`}
                        >
                          <span className="block text-[13.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                            {mod.label}
                          </span>
                          <span className="mt-0.5 line-clamp-1 block text-[12px] text-[#6e6e73] dark:text-[#b4b4bd]">
                            {mod.desc}
                          </span>
                        </AppLink>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Solutions 2-Column Mega-Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === 'solutions'}
              onClick={() => setOpenMenu(openMenu === 'solutions' ? null : 'solutions')}
              className={`emil-press-sm inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-2 text-[13.5px] font-medium hover:text-[#1d1d1f] dark:hover:text-[#fafafa] ${
                isSolutionsActive || openMenu === 'solutions'
                  ? 'text-[#1d1d1f] dark:text-[#fafafa]'
                  : 'text-[#6e6e73] dark:text-[#b4b4bd]'
              }`}
            >
              <span>{t(UI.solutions)}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-[180ms] ease-[var(--ease-out)] ${
                  openMenu === 'solutions' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openMenu === 'solutions' && (
              <div className="emil-popover-start absolute start-0 top-full mt-2 w-[640px] rounded-[14px] border border-black/[0.08] bg-white/98 p-3 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_12px_28px_rgba(0,0,0,0.1)] backdrop-blur-2xl dark:border-white/[0.1] dark:bg-[#111114]/98 dark:shadow-[0_1px_2px_rgba(0,0,0,0.45),0_14px_32px_rgba(0,0,0,0.55)]">
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <AppLink
                      locale={locale}
                      routeId="solutions-business-type"
                      onNavigate={navigateAndClose}
                      className="block px-3 pb-2 text-[12px] font-semibold text-[#86868b] transition-colors hover:text-[#0071e3] dark:text-[#8e8e98] dark:hover:text-[#2997ff]"
                    >
                      {t(UI.byType)}
                    </AppLink>
                    <div className="flex flex-col gap-0.5">
                      {industryChildren.map((ind) => (
                        <AppLink
                          key={ind.routeId}
                          locale={locale}
                          routeId={ind.routeId}
                          onNavigate={navigateAndClose}
                          className={`block rounded-[8px] px-3 py-2 transition-colors ${
                            activeRoute === ind.routeId
                              ? 'bg-[#f5f5f7] dark:bg-white/[0.07]'
                              : 'hover:bg-[#f5f5f7] dark:hover:bg-white/[0.06]'
                          }`}
                        >
                          <span className="block text-[13.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                            {ind.label}
                          </span>
                          <span className="mt-0.5 line-clamp-1 block text-[12px] text-[#6e6e73] dark:text-[#b4b4bd]">
                            {ind.desc}
                          </span>
                        </AppLink>
                      ))}
                    </div>
                  </div>

                  <div className="border-s border-black/[0.06] ps-4 dark:border-white/[0.08]">
                    <AppLink
                      locale={locale}
                      routeId="solutions-business-need"
                      onNavigate={navigateAndClose}
                      className="block px-3 pb-2 text-[12px] font-semibold text-[#86868b] transition-colors hover:text-[#0071e3] dark:text-[#8e8e98] dark:hover:text-[#2997ff]"
                    >
                      {t(UI.byNeed)}
                    </AppLink>
                    <div className="flex flex-col gap-0.5">
                      {BUSINESS_NEEDS_MENU.map((needItem) => (
                        <AppLink
                          key={needItem.id}
                          locale={locale}
                          routeId="solutions-business-need"
                          hash={needItem.id}
                          onNavigate={navigateAndClose}
                          className="block rounded-[8px] px-3 py-2 transition-colors hover:bg-[#f5f5f7] dark:hover:bg-white/[0.06]"
                        >
                          <span className="block text-[13.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                            {t(needItem.label)}
                          </span>
                          <span className="mt-0.5 line-clamp-1 block text-[12px] text-[#6e6e73] dark:text-[#b4b4bd]">
                            {t(needItem.shortDesc)}
                          </span>
                        </AppLink>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Compact Comparison Strip */}
                <div className="mt-3.5 border-t border-black/[0.06] px-3 pt-3 dark:border-white/[0.08]">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <span className="text-[11.5px] font-semibold text-[#86868b] dark:text-[#8e8e98]">
                      {t(UI.compare)}
                    </span>
                    {comparisonChildren.map((cmp) => (
                      <AppLink
                        key={cmp.routeId}
                        locale={locale}
                        routeId={cmp.routeId}
                        onNavigate={navigateAndClose}
                        className={`text-[12.5px] font-medium transition-colors ${
                          activeRoute === cmp.routeId
                            ? 'text-[#0071e3] dark:text-[#2997ff]'
                            : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                        }`}
                      >
                        {cmp.label}
                      </AppLink>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Docs Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === 'docs'}
              onClick={() => setOpenMenu(openMenu === 'docs' ? null : 'docs')}
              className={`emil-press-sm inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-2 text-[13.5px] font-medium hover:text-[#1d1d1f] dark:hover:text-[#fafafa] ${
                isDocsActive || openMenu === 'docs'
                  ? 'text-[#1d1d1f] dark:text-[#fafafa]'
                  : 'text-[#6e6e73] dark:text-[#b4b4bd]'
              }`}
            >
              <span>{t(UI.docs)}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-[180ms] ease-[var(--ease-out)] ${
                  openMenu === 'docs' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openMenu === 'docs' && (
              <div className="emil-popover-start absolute start-0 top-full mt-2 w-[300px] rounded-[14px] border border-black/[0.08] bg-white/98 p-2 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_12px_28px_rgba(0,0,0,0.1)] backdrop-blur-2xl dark:border-white/[0.1] dark:bg-[#111114]/98 dark:shadow-[0_1px_2px_rgba(0,0,0,0.45),0_14px_32px_rgba(0,0,0,0.55)]">
                <div className="flex flex-col gap-0.5">
                  {DOCS_CHILDREN.map((child) => (
                    <AppLink
                      key={child.routeId}
                      locale={locale}
                      routeId={child.routeId}
                      onNavigate={navigateAndClose}
                      className={`block rounded-[8px] px-3 py-2 transition-colors ${
                        activeRoute === child.routeId
                          ? 'bg-[#f5f5f7] dark:bg-white/[0.07]'
                          : 'hover:bg-[#f5f5f7] dark:hover:bg-white/[0.06]'
                      }`}
                    >
                      <span className="block text-[13.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                        {t(child.label)}
                      </span>
                      <span className="mt-0.5 line-clamp-1 block text-[12px] text-[#6e6e73] dark:text-[#b4b4bd]">
                        {t(child.desc)}
                      </span>
                    </AppLink>
                  ))}
                </div>
              </div>
            )}
          </div>

          <AppLink
            locale={locale}
            routeId="free"
            onNavigate={navigateAndClose}
            aria-current={isFreeActive ? 'page' : undefined}
            className={`shrink-0 whitespace-nowrap py-2 text-[13.5px] font-medium transition-colors hover:text-[#1d1d1f] dark:hover:text-[#fafafa] ${
              isFreeActive
                ? 'text-[#1d1d1f] dark:text-[#fafafa]'
                : 'text-[#6e6e73] dark:text-[#b4b4bd]'
            }`}
          >
            {t(UI.start)}
          </AppLink>

          <AppLink
            locale={locale}
            routeId="pricing"
            onNavigate={navigateAndClose}
            aria-current={activeRoute === 'pricing' ? 'page' : undefined}
            className={`shrink-0 whitespace-nowrap py-2 text-[13.5px] font-medium transition-colors hover:text-[#1d1d1f] dark:hover:text-[#fafafa] ${
              activeRoute === 'pricing'
                ? 'text-[#1d1d1f] dark:text-[#fafafa]'
                : 'text-[#6e6e73] dark:text-[#b4b4bd]'
            }`}
          >
            {t(UI.pricing)}
          </AppLink>
        </nav>

        {/* Zone 3: Theme Toggle + Locale Selector + Primary CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? t(UI.toLightAria) : t(UI.toDarkAria)}
            title={isDark ? t(UI.lightMode) : t(UI.darkMode)}
            className="emil-press-sm inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#6e6e73] hover:bg-[#f5f5f7] hover:text-[#1d1d1f] sm:h-9 sm:w-9 dark:text-[#b4b4bd] dark:hover:bg-white/[0.08] dark:hover:text-[#fafafa]"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === 'lang'}
              aria-label={t(UI.selectLang)}
              onClick={() => setOpenMenu(openMenu === 'lang' ? null : 'lang')}
              className="emil-press-sm inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium text-[#6e6e73] hover:bg-[#f5f5f7] hover:text-[#1d1d1f] sm:min-h-[36px] dark:text-[#b4b4bd] dark:hover:bg-white/[0.08] dark:hover:text-[#fafafa]"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{LOCALE_REGISTRY[locale].shortLabel}</span>
            </button>

            {openMenu === 'lang' && (
              <div className="emil-popover-end absolute end-0 top-full mt-2 w-44 rounded-[12px] border border-black/[0.08] bg-white p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_10px_24px_rgba(0,0,0,0.1)] dark:border-white/[0.1] dark:bg-[#111114] dark:shadow-[0_1px_2px_rgba(0,0,0,0.45),0_12px_28px_rgba(0,0,0,0.55)]">
                {ENABLED_LOCALES.map((loc) => (
                  <AppLink
                    key={loc.code}
                    locale={loc.code}
                    routeId={resolveRouteForLocale(activeRoute, loc.code)}
                    onNavigate={navigateAndClose}
                    aria-current={loc.code === locale ? 'true' : undefined}
                    className={`flex items-center justify-between rounded-[7px] px-3 py-2 text-[13.5px] transition-colors ${
                      loc.code === locale
                        ? 'bg-[#f5f5f7] font-semibold text-[#1d1d1f] dark:bg-white/[0.08] dark:text-[#fafafa]'
                        : 'text-[#6e6e73] hover:bg-[#f5f5f7] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:bg-white/[0.06] dark:hover:text-[#fafafa]'
                    }`}
                  >
                    <span>{loc.nativeLabel}</span>
                    <span className="font-mono-code text-[11px] text-[#86868b] dark:text-[#8e8e98]">
                      {loc.pathPrefix || '/'}
                    </span>
                  </AppLink>
                ))}
              </div>
            )}
          </div>

          <a
            href={CLOUD_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="emil-press ms-1 hidden shrink-0 whitespace-nowrap rounded-full bg-[#0071e3] px-4 py-1.5 text-[13px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7] sm:inline-flex"
          >
            {t(UI.tryCloud)}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={t(UI.menu)}
            className="emil-press-sm inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1d1d1f] hover:bg-[#f5f5f7] dark:text-[#fafafa] dark:hover:bg-white/[0.08] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Clean Mobile Drawer */}
      {mobileOpen && (
        <div className="emil-drawer max-h-[calc(100vh-56px)] overflow-y-auto overscroll-contain border-t border-black/[0.06] bg-white px-5 pb-8 pt-4 dark:border-white/[0.08] dark:bg-[#09090b] lg:hidden">
          <div className="space-y-6">
            <div>
              <p className="px-2 text-[12px] font-semibold text-[#86868b] dark:text-[#8e8e98]">
                {t(UI.product)}
              </p>
              <div className="mt-1.5 flex flex-col">
                {PRODUCT_CHILDREN.map((child) => (
                  <AppLink
                    key={child.routeId}
                    locale={locale}
                    routeId={child.routeId}
                    onNavigate={navigateAndClose}
                    className="flex min-h-[44px] items-center rounded-xl px-2 text-[15px] font-medium text-[#1d1d1f] hover:bg-[#f5f5f7] dark:text-[#fafafa] dark:hover:bg-white/[0.06]"
                  >
                    {t(child.label)}
                  </AppLink>
                ))}
              </div>
            </div>

            <div>
              <p className="px-2 text-[12px] font-semibold text-[#86868b] dark:text-[#8e8e98]">
                {t(UI.solByTypeMob)}
              </p>
              <div className="mt-1.5 flex flex-col">
                {industryChildren.map((ind) => (
                  <AppLink
                    key={ind.routeId}
                    locale={locale}
                    routeId={ind.routeId}
                    onNavigate={navigateAndClose}
                    className="flex min-h-[44px] items-center rounded-xl px-2 text-[15px] font-medium text-[#1d1d1f] hover:bg-[#f5f5f7] dark:text-[#fafafa] dark:hover:bg-white/[0.06]"
                  >
                    {ind.label}
                  </AppLink>
                ))}
              </div>
            </div>

            <div>
              <p className="px-2 text-[12px] font-semibold text-[#86868b] dark:text-[#8e8e98]">
                {t(UI.compareBrandyar)}
              </p>
              <div className="mt-1.5 flex flex-col">
                {comparisonChildren.map((cmp) => (
                  <AppLink
                    key={cmp.routeId}
                    locale={locale}
                    routeId={cmp.routeId}
                    onNavigate={navigateAndClose}
                    className="flex min-h-[44px] items-center rounded-xl px-2 text-[15px] font-medium text-[#1d1d1f] hover:bg-[#f5f5f7] dark:text-[#fafafa] dark:hover:bg-white/[0.06]"
                  >
                    {cmp.label}
                  </AppLink>
                ))}
              </div>
            </div>

            <div>
              <p className="px-2 text-[12px] font-semibold text-[#86868b] dark:text-[#8e8e98]">
                {t(UI.solByNeedMob)}
              </p>
              <div className="mt-1.5 flex flex-col">
                {BUSINESS_NEEDS_MENU.map((n) => (
                  <AppLink
                    key={n.id}
                    locale={locale}
                    routeId="solutions-business-need"
                    hash={n.id}
                    onNavigate={navigateAndClose}
                    className="flex min-h-[44px] items-center rounded-xl px-2 text-[15px] font-medium text-[#1d1d1f] hover:bg-[#f5f5f7] dark:text-[#fafafa] dark:hover:bg-white/[0.06]"
                  >
                    {t(n.label)}
                  </AppLink>
                ))}
              </div>
            </div>

            <div>
              <p className="px-2 text-[12px] font-semibold text-[#86868b] dark:text-[#8e8e98]">
                {t(UI.docs)}
              </p>
              <div className="mt-1.5 flex flex-col">
                {DOCS_CHILDREN.map((child) => (
                  <AppLink
                    key={child.routeId}
                    locale={locale}
                    routeId={child.routeId}
                    onNavigate={navigateAndClose}
                    className="flex min-h-[44px] items-center rounded-xl px-2 text-[15px] font-medium text-[#1d1d1f] hover:bg-[#f5f5f7] dark:text-[#fafafa] dark:hover:bg-white/[0.06]"
                  >
                    {t(child.label)}
                  </AppLink>
                ))}
              </div>
            </div>

            <div>
              <p className="px-2 text-[12px] font-semibold text-[#86868b] dark:text-[#8e8e98]">
                {t(UI.coreFeaturesMob)}
              </p>
              <div className="mt-1.5 flex flex-col">
                {coreModuleChildren.map((mod) => (
                  <AppLink
                    key={mod.routeId}
                    locale={locale}
                    routeId={mod.routeId}
                    onNavigate={navigateAndClose}
                    className="flex min-h-[44px] items-center rounded-xl px-2 text-[15px] font-medium text-[#1d1d1f] hover:bg-[#f5f5f7] dark:text-[#fafafa] dark:hover:bg-white/[0.06]"
                  >
                    {mod.label}
                  </AppLink>
                ))}
              </div>
            </div>

            <div className="border-t border-[#e8e8ed] pt-3 dark:border-white/[0.08]">
              <AppLink
                locale={locale}
                routeId="free"
                onNavigate={navigateAndClose}
                className="flex min-h-[44px] items-center rounded-xl px-2 text-[15px] font-medium text-[#1d1d1f] hover:bg-[#f5f5f7] dark:text-[#fafafa] dark:hover:bg-white/[0.06]"
              >
                {t(UI.start)}
              </AppLink>
              <AppLink
                locale={locale}
                routeId="pricing"
                onNavigate={navigateAndClose}
                className="flex min-h-[44px] items-center rounded-xl px-2 text-[15px] font-medium text-[#1d1d1f] hover:bg-[#f5f5f7] dark:text-[#fafafa] dark:hover:bg-white/[0.06]"
              >
                {t(UI.pricing)}
              </AppLink>
              <AppLink
                locale={locale}
                routeId="download"
                onNavigate={navigateAndClose}
                className="flex min-h-[44px] items-center rounded-xl px-2 text-[15px] font-medium text-[#1d1d1f] hover:bg-[#f5f5f7] dark:text-[#fafafa] dark:hover:bg-white/[0.06]"
              >
                {t(UI.downloadDesktop)}
              </AppLink>
            </div>

            <div className="pt-2">
              <a
                href={CLOUD_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#0071e3] px-5 text-[14.5px] font-medium text-white dark:bg-white dark:text-[#09090b]"
              >
                {t(UI.startTrialMob)}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
