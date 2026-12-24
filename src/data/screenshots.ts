import type { BilingualText, ScreenshotKey } from '../types/brandyar';

export interface ScreenshotAsset {
  key: ScreenshotKey;
  src: string;
  pathLabel: string;
  title: BilingualText;
  alt: BilingualText;
}

export const BRANDYAR_SCREENSHOTS: Record<ScreenshotKey, ScreenshotAsset> = {
  overview: {
    key: 'overview',
    src: '/assets/aistudio/Screenshot_2026-12-17_at_10.46.57_AM_57a58e48.png',
    pathLabel: 'my.brandyar.com / Overview',
    title: {
      fa: 'داشبورد مدیریتی و نمای کلی',
      en: 'Overview & Hybrid Golden Flow',
      de: 'Dashboard & Geschäftsübersicht',
      it: 'Dashboard e panoramica operativa',
      es: 'Panel general y visión del negocio',
    },
    alt: {
      fa: 'نمای داشبورد مرکزی برندیار شامل درآمد تسویه‌شده، مطالبات، پروژه‌های فعال و کارهای مهم امروز',
      en: 'Brandyar workspace overview dashboard displaying Hybrid Golden Flow, settled revenue, accounts receivable, active projects, and daily priorities',
      de: 'Brandyar-Dashboard mit Live-Umsatz, offenen Forderungen, aktiven Projekten, Kassenbestand und Tagesaufgaben',
      it: 'Dashboard principale di Brandyar con ricavi incassati, crediti aperti, progetti attivi, liquidità e priorità del giorno',
      es: 'Panel general de Brandyar con ingresos cobrados, cuentas por cobrar, proyectos activos, tesorería y tareas del día',
    },
  },
  pipeline: {
    key: 'pipeline',
    src: '/src/assets/images/crm_pipeline_en_1797493589794.jpg',
    pathLabel: 'my.brandyar.com / CRM / Pipeline',
    title: {
      fa: 'برد فروش (CRM) و پیگیری معاملات',
      en: 'CRM Pipeline & Forecast',
      de: 'CRM-Vertriebspipeline & Prognose',
      it: 'Pipeline CRM e previsioni vendite',
      es: 'Embudo CRM y previsión de ventas',
    },
    alt: {
      fa: 'نمای برد کانبان پیگیری فروش برندیار با پیش‌بینی درآمد، نرخ تبدیل و کارت‌های فرصت فروش',
      en: 'Brandyar CRM Pipeline Kanban board displaying open pipeline, probability-weighted forecast, win rate, and deal cards',
      de: 'Brandyar CRM-Kanban-Board mit offenen Verkaufschancen, gewichteter Umsatzprognose und Abschlussquote',
      it: 'Bacheca Kanban CRM di Brandyar con trattative aperte, previsione ponderata dei ricavi e tasso di conversione',
      es: 'Tablero Kanban CRM de Brandyar con oportunidades abiertas, previsión ponderada de ingresos y tasa de cierre',
    },
  },
  inventory: {
    key: 'inventory',
    src: '/assets/aistudio/Screenshot_2026-12-17_at_11.13.17_AM_f24237c0.png',
    pathLabel: 'my.brandyar.com / Inventory / Catalog',
    title: {
      fa: 'کاتالوگ کالا، خدمات و انبارها',
      en: 'Inventory & Service Catalog',
      de: 'Lagerbestand, Artikel- & Leistungskatalog',
      it: 'Catalogo articoli, servizi e magazzini',
      es: 'Catálogo de productos, servicios e inventario',
    },
    alt: {
      fa: 'نمای کاتالوگ یکپارچه کالاها و خدمات در برندیار به همراه موجودی انبار و اتصال مستقیم به فروشگاه اینترنتی',
      en: 'Brandyar unified inventory catalog showing physical SKUs, service items, available stock across warehouses, and storefront publishing controls',
      de: 'Einheitlicher Brandyar-Katalog für physische Artikel, Varianten, Dienstleistungen, Mehrlager-Bestände und Online-Shop-Synchronisation',
      it: 'Catalogo unificato Brandyar con articoli fisici, varianti, servizi, giacenze multi-magazzino e sincronizzazione e-commerce',
      es: 'Catálogo unificado de Brandyar con artículos físicos, variantes, servicios, stock multialmacén y publicación en tienda online',
    },
  },
  projects: {
    key: 'projects',
    src: '/assets/aistudio/Screenshot_2026-12-17_at_10.50.02_AM_39163193.png',
    pathLabel: 'my.brandyar.com / Projects / Board',
    title: {
      fa: 'برد پروژه و تایمر ثبت زمان',
      en: 'Projects Board & Live Timer',
      de: 'Projektboard & Live-Zeiterfassung',
      it: 'Bacheca progetti e timer in tempo reale',
      es: 'Tablero de proyectos y temporizador en vivo',
    },
    alt: {
      fa: 'نمای برد کانبان پروژه‌های برندیار همراه با زیرکارها، تایمر زنده ثبت زمان و ارزش کارکرد فاکتورنشده',
      en: 'Brandyar Projects Kanban board with task columns, live time tracking timer, unbilled value, and list/timeline/time views',
      de: 'Brandyar Projekt-Kanban-Board mit Aufgaben, Live-Timer für abrechenbare Stunden sowie Listen- und Zeitachsenansicht',
      it: 'Bacheca Kanban progetti di Brandyar con attività, timer live per ore fatturabili e viste lista e timeline',
      es: 'Tablero Kanban de proyectos de Brandyar con tareas, cronómetro en vivo para horas facturables y vistas de lista y cronograma',
    },
  },
  finance: {
    key: 'finance',
    src: '/assets/aistudio/Screenshot_2026-12-17_at_11.13.02_AM_6b2e0ae6.png',
    pathLabel: 'my.brandyar.com / Finance / Invoices',
    title: {
      fa: 'مالی، فاکتورها و حسابداری دوبل',
      en: 'Finance, Invoices & Double-Entry',
      de: 'Finanzen, Rechnungen & doppelte Buchführung',
      it: 'Finanza, fatture e partita doppia',
      es: 'Finanzas, facturas y partida doble',
    },
    alt: {
      fa: 'نمای بخش مالی برندیار با ۱۲ بخش شامل فاکتورها، خزانه‌داری، چک صیادی، مالیات، پیش‌فاکتور و دفتر کل',
      en: 'Brandyar Finance Invoices view displaying recognized revenue, net profit, operating cash, payment links, credit notes, and 12 accounting tools',
      de: 'Brandyar Finanz- und Rechnungsansicht mit Umsatz, Gewinn, Liquidität, Zahlungslinks, Gutschriften und 12 Modulen für doppelte Buchführung',
      it: 'Vista Finanza e Fatture di Brandyar con ricavi, utile netto, cassa operativa, link di pagamento, note di credito e 12 strumenti contabili',
      es: 'Vista de Finanzas y Facturas de Brandyar con ingresos, beneficio neto, tesorería, enlaces de pago, abonos y 12 herramientas contables',
    },
  },
};
