import { ArrowLeft, ArrowRight, Check, Download } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { CLOUD_APP_URL } from '../data/content';
import {
  LOCALE_REGISTRY,
  pickLocale,
  type LocalizedRecord,
  type RouteId,
  type SupportedLocale,
} from '../i18n/config';
import type { ReleaseManifest } from '../types/brandyar';

interface ChangelogViewProps {
  locale: SupportedLocale;
  release: ReleaseManifest;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

interface ReleaseEntry {
  version: string;
  date: LocalizedRecord<string>;
  tag: LocalizedRecord<string>;
  title: LocalizedRecord<string>;
  summary: LocalizedRecord<string>;
  highlights: LocalizedRecord<string[]>;
}

const RELEASE_HISTORY: ReleaseEntry[] = [
  {
    version: '1.0.9',
    date: {
      en: 'April 2026',
      fa: 'فروردین ۱۴۰۵',
      de: 'April 2026',
      it: 'Aprile 2026',
      es: 'Abril de 2026',
    },
    tag: {
      en: 'Tasks, Calendar, 3-Level Scope & Live Sync',
      fa: 'کارتابل وظایف، دسترسی ۳ سطحی و همگام‌سازی زنده',
      de: 'Aufgaben, Kalender, 3-Stufen-Datenschutz & Live-Sync',
      it: 'Attività, Calendario, 3 livelli e Sync live',
      es: 'Tareas, Calendario, 3 niveles y Sync en vivo',
    },
    title: {
      en: 'Central Tasks & Smart Calendar, 3-Level Row-Level Data Scope, Real-Time Sync & Direct Manual Invoicing',
      fa: 'کارتابل مرکزی وظایف و تقویم رنگی، محدوده مشاهده داده ۳ سطحی، همگام‌سازی زنده و فاکتور دستی مستقیم',
      de: 'Zentrale Aufgaben & Kalender, 3-Stufen-Datenschutz, Echtzeit-Sync & Direktrechnung',
      it: 'Attività centrali e Calendario, visibilità a 3 livelli, Sync live e Fatturazione diretta',
      es: 'Tareas centrales y Calendario, privacidad en 3 niveles, Sync en vivo y Factura directa',
    },
    summary: {
      en: 'Brandyar v1.0.9 unifies daily work and customer follow-ups in a dedicated Tasks & Calendar hub, upgrades Row-Level Data Scope to 3 server-enforced levels (own, department, or all), introduces real-time multi-user sync with zero page refresh, and adds direct manual invoicing plus editable Customer Value (LTV).',
      fa: 'نسخه ۱.۰.۹ کارتابل مرکزی وظایف و تقویم رنگی را معرفی می‌کند، دسترسی داده‌ها را به ۳ سطح (فرد، دپارتمان، کل شرکت) ارتقا می‌دهد و همگام‌سازی زنده چندکاربره، صدور فاکتور مستقیم بدون انبار و ویرایش ارزش مشتری را اضافه می‌کند.',
      de: 'Brandyar v1.0.9 bündelt Aufgaben und Kunden-Follow-ups im Aufgaben- & Kalender-Hub, erweitert den Datenschutz auf 3 serverseitige Stufen (Eigene, Abteilung, Gesamt), bringt Echtzeit-Sync ohne Neuladen sowie Direktrechnungen und editierbaren Kundenwert (LTV).',
      it: 'Brandyar v1.0.9 riunisce attività e follow-up clienti in un hub Attività e Calendario, porta la visibilità dati a 3 livelli lato server, introduce la sincronizzazione multi-utente in tempo reale e aggiunge fatturazione diretta manuale e Valore Cliente (LTV) modificabile.',
      es: 'Brandyar v1.0.9 unifica el trabajo diario y seguimientos en Tareas y Calendario, amplía la privacidad a 3 niveles en servidor, añade sincronización multiusuario en tiempo real e incorpora facturación directa manual y Valor del Cliente (LTV) editable.',
    },
    highlights: {
      en: [
        'Central Tasks, Follow-ups & Smart Calendar: List, Kanban, and color-coded Jalali/Gregorian Calendar with Task Inspector, quick follow-ups, "Delegated by Me", and "Complete & Schedule Next"',
        '3-Level Data Scope (Own, HR Department, All Organization) enforced server-side across lists, tasks, global search, CSV exports, and AI Copilot, with creator-safe task deletion',
        'Real-Time Multi-User Sync: Team changes appear live across Cloud and Office LAN without refreshing the page',
        'Direct Manual Invoicing (no inventory catalog required), Editable Customer Value (LTV), and 1-click Won Deal to Quote / Order conversion',
      ],
      fa: [
        'کارتابل مرکزی وظایف، پیگیری‌ها و تقویم رنگی در سه نمای لیست، کانبان و تقویم با تب «سپرده‌شده توسط من»، ثبت سریع پیگیری و زنجیره «تکمیل و پیگیری بعدی»',
        'دسترسی ۳ سطحی داده‌ها (فقط خودش، دپارتمان خودش، کل شرکت) با اعمال روی سرور در لیست‌ها، وظایف، جستجو، اکسل و دستیار هوشمند',
        'همگام‌سازی زنده چندکاربره: تغییرات همکاران هم در کلود و هم روی شبکه داخلی دفتر بدون رفرش صفحه نمایش داده می‌شود',
        'صدور فاکتور مستقیم و دستی بدون نیاز به تعریف قبلی کالا در انبار + امکان ویرایش ارزش مشتری و تبدیل معامله برنده به پیش‌فاکتور یا سفارش',
      ],
      de: [
        'Zentrale Aufgaben, Follow-ups & Kalender in Listen-, Kanban- und farbcodierter Kalenderansicht inkl. „Von mir delegiert“ und „Erledigen & nächsten Schritt planen“',
        '3-Stufen-Datenschutz (Eigene, Abteilung, Gesamt) serverseitig in Listen, Aufgaben, Suche, CSV-Export und KI-Copilot',
        'Echtzeit-Synchronisierung für Teams in der Cloud und im Büronetzwerk (LAN) ohne manuelles Neuladen',
        'Direktrechnung ohne vorherige Artikelanlage, bearbeitbarer Kundenwert (LTV) und 1-Klick-Umwandlung gewonnener Deals',
      ],
      it: [
        'Attività centrali, follow-up e Calendario a colori in vista Lista, Kanban e Calendario con «Delegati da me» e «Completa e pianifica successivo»',
        'Visibilità dati a 3 livelli (Propri, Reparto, Azienda) applicata lato server su elenchi, attività, ricerca, CSV e Copilot IA',
        'Sincronizzazione multi-utente live su Cloud e Rete d’ufficio (LAN) senza ricaricare la pagina',
        'Fatturazione diretta manuale senza articoli a magazzino, Valore Cliente (LTV) modificabile e conversione in 1 clic delle trattative vinte',
      ],
      es: [
        'Tareas centrales, seguimientos y Calendario en vista Lista, Kanban y Calendario con «Delegadas por mí» y «Completar y programar siguiente»',
        'Privacidad de datos en 3 niveles (Propios, Departamento, Empresa) en servidor sobre listados, tareas, búsqueda, CSV y Copiloto IA',
        'Sincronización multiusuario en vivo en Cloud y Red de oficina (LAN) sin recargar la página',
        'Factura directa manual sin catálogo de almacén, Valor del Cliente (LTV) editable y conversión en 1 clic de oportunidades ganadas',
      ],
    },
  },
  {
    version: '1.0.7',
    date: {
      en: 'December 2026',
      fa: 'آذر ۱۴۰۵',
      de: 'Dezember 2026',
      it: 'Dicembre 2026',
      es: 'Diciembre de 2026',
    },
    tag: {
      en: 'Desktop, LAN & Sync',
      fa: 'دسکتاپ، شبکه دفتر و انتقال',
      de: 'Desktop, LAN & Transfer',
      it: 'Desktop, LAN e Sync',
      es: 'Desktop, LAN y Sync',
    },
    title: {
      en: 'Faster Office LAN synchronization & reliable Cloud ↔ Offline transfers',
      fa: 'بهبود سرعت شبکه داخلی دفتر و پایداری انتقال بین کلود و دسکتاپ',
      de: 'Schnellere LAN-Synchronisierung & stabilere Cloud-↔-Desktop-Transfers',
      it: 'Sincronizzazione LAN più rapida e trasferimenti Cloud ↔ Desktop ancora più affidabili',
      es: 'Sincronización LAN más rápida y transferencias Cloud ↔ Desktop más fiables',
    },
    summary: {
      en: 'Focused on rock-solid local performance for Windows, macOS, and Linux offices over Wi-Fi LAN (legacy v1.0.9 and earlier 2–3 seat setups retain their access), plus smoother workspace transfers to and from Cloud.',
      fa: 'تمرکز این نسخه روی پایداری بیشتر در دفاتر استفاده‌کننده از شبکه داخلی دفتر (نصب‌های قدیمی‌تر نسخه ۱.۰.۹ و قبل‌تر با ۲ یا ۳ کاربر دسترسی خود را حفظ می‌کنند) و انتقال مطمئن‌تر اطلاعات بین دسکتاپ و کلود بوده است.',
      de: 'Fokus auf maximale Stabilität im lokalen Büronetzwerk (LAN) unter Windows, macOS und Linux sowie noch reibungslosere Komplett-Transfers zwischen Desktop und Cloud.',
      it: 'Ottimizzazione delle prestazioni locali in Rete d’ufficio (LAN) su Windows, macOS e Linux, insieme a trasferimenti ancora più fluidi tra Desktop e Cloud.',
      es: 'Enfocado en máxima estabilidad local en Red de oficina (LAN) en Windows, macOS y Linux, además de transferencias más fluidas entre Desktop y Cloud.',
    },
    highlights: {
      en: [
        'One-click Office LAN Host/Client reconnection when office Wi-Fi refreshes',
        'Stricter server-side enforcement of row-level data privacy across search and AI tools',
        'Improved Cloud ↔ Offline workspace snapshot transfers with clear progress feedback',
        'Updated signed desktop installers for Windows, macOS (Apple Silicon & Intel), and Linux',
      ],
      fa: [
        'اتصال مجدد سریع‌تر سیستم‌های همکار به کامپیوتر میزبان در شبکه داخلی دفتر',
        'تقویت اعمال تفکیک دسترسی کارشناسان فروش در جستجوها، گزارش‌ها و دستیار هوشمند',
        'بهبود انتقال دوطرفه اطلاعات میان نسخه دسکتاپ و کلود',
        'به‌روزرسانی نصاب‌های رسمی و امضاشده برای ویندوز، مک (Apple Silicon و Intel) و لینوکس',
      ],
      de: [
        '1-Klick-Wiederverbindung im Büronetzwerk (LAN) nach WLAN-Unterbrechungen',
        'Noch striktere serverseitige Durchsetzung der Zugriffsrechte in Suche und KI-Werkzeugen',
        'Verbesserte Cloud-↔-Desktop-Übertragungen mit klarer Fortschrittsanzeige',
        'Aktualisierte signierte Installer für Windows, macOS (Apple Silicon & Intel) und Linux',
      ],
      it: [
        'Riconnessione in un clic in Rete d’ufficio (LAN) dopo il riavvio del Wi-Fi',
        'Controllo lato server ancora più rigoroso sulla privacy dati in ricerca e strumenti IA',
        'Trasferimenti completi Cloud ↔ Desktop migliorati con avanzamento chiaro',
        'Installer ufficiali firmati aggiornati per Windows, macOS (Apple Silicon e Intel) e Linux',
      ],
      es: [
        'Reconexión en un clic en Red de oficina (LAN) tras cortes de Wi-Fi',
        'Mayor rigor en el servidor para el aislamiento de datos en búsqueda y herramientas IA',
        'Transferencias completas Cloud ↔ Desktop mejoradas con indicador de progreso claro',
        'Instaladores firmados actualizados para Windows, macOS (Apple Silicon e Intel) y Linux',
      ],
    },
  },
  {
    version: '1.0.6',
    date: {
      en: 'November 2026',
      fa: 'آبان ۱۴۰۵',
      de: 'November 2026',
      it: 'Novembre 2026',
      es: 'Noviembre de 2026',
    },
    tag: {
      en: 'AI Copilot, MCP & Automation',
      fa: 'دستیار هوشمند، MCP و اتوماسیون',
      de: 'KI-Copilot, MCP & Automatisierung',
      it: 'Copilot IA, MCP e Automazione',
      es: 'Copiloto IA, MCP y Automatización',
    },
    title: {
      en: '18 permission-aware AI Copilot tools, 6-tool MCP Server & 1-click Test Run',
      fa: '۱۸ ابزار عملیاتی دستیار هوشمند، سرور بومی MCP و تست یک‌کلیک اتوماسیون',
      de: '18 rechtebewusste KI-Copilot-Tools, MCP-Server mit 6 Tools & 1-Klick-Testlauf',
      it: '18 strumenti Copilot IA con permessi, Server MCP a 6 strumenti e test in 1 clic',
      es: '18 herramientas de Copiloto IA con permisos, Servidor MCP y prueba en 1 clic',
    },
    summary: {
      en: 'Expanded operational automation and introduced audited AI workflows that strictly obey every user role and sales rep privacy rule.',
      fa: 'گسترش موتور اتوماسیون با گزارش اجرای کامل و معرفی دستیار هوشمند عملیاتی که تمام مجوزها و سطح دسترسی کارمندان را رعایت می‌کند.',
      de: 'Ausbau der Workflow-Automatisierung und Einführung protokollierter KI-Abläufe, die jede Rollen- und Vertriebsbeschränkung strikt einhalten.',
      it: 'Potenziata l’automazione operativa e introdotti flussi IA tracciati che rispettano ogni regola di ruolo e privacy commerciale.',
      es: 'Ampliación de la automatización operativa e introducción de flujos IA auditados que respetan cada rol y regla de privacidad.',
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
      de: [
        '10 Live-Lese-Tools und 8 protokollierte Aktions-Tools im Pro Cloud KI-Copilot',
        'Nativer JSON-RPC-MCP-Server mit 6 Tools für Claude Desktop, Cursor und Agenten',
        '5 echte Ereignis-Auslöser (order.confirmed, deal.won, invoice.paid, stock.low, lead.captured) mit 1-Klick-Testlauf',
        'Berechtigte API-Schlüssel mit Sofort-Widerruf für Enterprise-Arbeitsbereiche',
      ],
      it: [
        '10 strumenti di lettura live e 8 strumenti di azione tracciati nel Copilot IA di Pro Cloud',
        'Server MCP JSON-RPC nativo con 6 strumenti per Claude Desktop, Cursor e agenti aziendali',
        '5 trigger reali (order.confirmed, deal.won, invoice.paid, stock.low, lead.captured) con test in 1 clic',
        'Chiavi API mirate con revoca istantanea in un clic per i workspace Enterprise',
      ],
      es: [
        '10 herramientas de consulta y 8 herramientas de acción auditadas en el Copiloto IA de Pro Cloud',
        'Servidor MCP JSON-RPC nativo con 6 herramientas para Claude Desktop, Cursor y agentes',
        '5 disparadores reales (order.confirmed, deal.won, invoice.paid, stock.low, lead.captured) con prueba en 1 clic',
        'Claves API acotadas con revocación instantánea en un clic para Enterprise',
      ],
    },
  },
  {
    version: '1.0.5',
    date: {
      en: 'October 2026',
      fa: 'مهر ۱۴۰۵',
      de: 'Oktober 2026',
      it: 'Ottobre 2026',
      es: 'Octubre de 2026',
    },
    tag: {
      en: 'Finance, Tax & Storefront',
      fa: 'مالی، مالیات و فروشگاه‌ساز',
      de: 'Finanzen, Steuern & Online-Shop',
      it: 'Finanza, Fiscale e Negozio',
      es: 'Finanzas, Impuestos y Tienda',
    },
    title: {
      en: '5-Theme Storefront Builder, Customer Portal & Complete Regional Tax Compliance',
      fa: 'فروشگاه‌ساز ۵ قالبه متصل به انبار، پنل مشتریان و تکمیل امکانات مالیاتی ایران',
      de: 'Online-Shop mit 5 Designs, Kundenportal & E-Rechnungs-Konformität',
      it: 'Negozio online a 5 temi, Portale Clienti e conformità fiscale completa',
      es: 'Tienda online de 5 temas, Portal de Clientes y cumplimiento fiscal regional',
    },
    summary: {
      en: 'Connected multi-warehouse inventory directly to 5 built-in editorial and B2B online storefront themes, alongside complete regional tax and payment settlement.',
      fa: 'اتصال مستقیم انبارداری چندانباره به ۵ قالب آماده فروشگاه آنلاین و عمده‌فروشی همراه با درگاه پرداخت آنلاین، چک صیادی و آماده‌سازی سامانه مؤدیان.',
      de: 'Direkte Verbindung der Mehrlager-Bestandsführung mit 5 fertigen Shop-Designs inklusive B2B-Katalog sowie regionaler Steuer- und Zahlungsabwicklung.',
      it: 'Magazzino multi-sede collegato direttamente a 5 temi e-commerce e B2B pronti, con conformità fiscale e incassi online integrati.',
      es: 'Conexión directa del inventario multialmacén con 5 temas de tienda y catálogo B2B, junto con facturación electrónica y cobros online.',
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
      de: [
        '5 integrierte Shop-Designs (inkl. B2B-Großhandelskatalog) mit eigener Domain',
        'Self-Service-Kundenportal für Auftragsstatus, PDF-Rechnungen und Online-Zahlung',
        'PEPPOL BIS 3.0 UBL 2.1 XML-Export, EU-Reverse-Charge sowie internationale Steuerprofile',
        'Native Stripe- und PayPal-Zahlungslinks mit Cent-genauen Mehrwährungsbuchungen',
      ],
      it: [
        '5 temi integrati per il negozio (incluso Catalogo B2B) con supporto dominio personalizzato',
        'Portale Clienti self-service per stato ordini, fatture PDF e pagamenti online',
        'Esportazione PEPPOL BIS 3.0 UBL 2.1 XML, Reverse Charge UE, UAE TRN e ZATCA QR',
        'Link di pagamento nativi Stripe e PayPal con scritture multivaluta precise al centesimo',
      ],
      es: [
        '5 temas integrados de tienda online (incluido Catálogo B2B) con dominio propio',
        'Portal de Clientes para estado de pedidos, facturas PDF y pago online',
        'Exportación PEPPOL BIS 3.0 UBL 2.1 XML, inversión del sujeto pasivo UE y ZATCA QR',
        'Enlaces de pago nativos Stripe y PayPal con asientos multidivisa al céntimo',
      ],
    },
  },
  {
    version: '1.0.0',
    date: {
      en: 'September 2026',
      fa: 'شهریور ۱۴۰۵',
      de: 'September 2026',
      it: 'Settembre 2026',
      es: 'Septiembre de 2026',
    },
    tag: {
      en: 'Unified Launch',
      fa: 'انتشار پایه یکپارچه',
      de: 'Gesamt-Release',
      it: 'Lancio unificato',
      es: 'Lanzamiento unificado',
    },
    title: {
      en: 'All 14 toggleable features, 5 starter templates & tiered commission payroll',
      fa: 'انتشار ۱۴ بخش امکانات یکپارچه، ۵ قالب آماده شروع کار و پورسانت پلکانی فروش',
      de: 'Alle 14 aktivierbaren Bereiche, 5 Startvorlagen & gestaffelte Provisionen',
      it: 'Tutti i 14 moduli attivabili, 5 modelli di avvio e provvigioni a scaglioni',
      es: 'Las 14 áreas activables, 5 plantillas de inicio y nómina con comisiones',
    },
    summary: {
      en: 'Launched the complete unified workspace uniting CRM, combined product + service sales, multi-warehouse inventory, projects, contracts, 12-part double-entry finance, and HR commissions.',
      fa: 'انتشار هسته یکپارچه برندیار برای اتصال هم‌زمان CRM، فروش کالا و خدمات، انبار چندانباره، پروژه، قرارداد، ۱۲ بخش حسابداری دوبل و محاسبه پورسانت فروش.',
      de: 'Start des einheitlichen Arbeitsbereichs aus CRM, Waren- & Dienstleistungsverkauf, Mehrlager, Projekten, Verträgen, 12-teiliger doppelter Buchführung und Provisionen.',
      it: 'Lancio della piattaforma unificata che integra CRM, vendite prodotti e servizi, magazzino multi-sede, progetti, contratti, finanza in partita doppia e provvigioni.',
      es: 'Lanzamiento del espacio unificado que integra CRM, venta de productos y servicios, inventario multialmacén, proyectos, contratos, finanzas de partida doble y comisiones.',
    },
    highlights: {
      en: [
        '14 toggleable workspace features with 5 ready-to-use onboarding templates',
        'Combined product + service orders updating warehouse stock, projects, and accounting together',
        '12 double-entry finance tools keeping every journal entry balanced',
        'HR Payroll supporting Fixed Salary, Pure Commission, and Base + Tiered Commission',
      ],
      fa: [
        '۱۴ بخش امکانات قابل فعال و غیرفعال‌سازی همراه با ۵ قالب آماده شروع کار بدون شلوغی منوها',
        'ثبت هم‌زمان کالا و خدمات در یک سفارش با به‌روزرسانی خودکار انبار، پروژه و حسابداری',
        '۱۲ بخش حسابداری دوبل با تراز قطعی بدهکار و بستانکار و گزارش سود و زیان لحظه‌ای',
        'محاسبه خودکار ۳ مدل حقوقی و پورسانت ساده، پلکانی تصاعدی و کل فروش با فیش حقوقی چاپی',
      ],
      de: [
        '14 aktivierbare Bereiche mit 5 sofort nutzbaren Startvorlagen',
        'Kombinierte Waren- und Dienstleistungsaufträge aktualisieren Lager, Projekte und Buchhaltung gleichzeitig',
        '12 Finanz- & Buchhaltungsmodule mit stets ausgeglichenen Buchungssätzen',
        'Lohn- & Provisionsabrechnung für Fixgehalt, reine Provision und Fixum + Staffelprovision',
      ],
      it: [
        '14 moduli attivabili con 5 modelli di configurazione pronti all’uso',
        'Ordini combinati di prodotti e servizi che aggiornano insieme magazzino, progetti e contabilità',
        '12 strumenti di finanza in partita doppia con scritture sempre bilanciate',
        'Paghe e provvigioni con supporto per fisso, provvigione pura e fisso + scaglioni',
      ],
      es: [
        '14 áreas activables con 5 plantillas de inicio listas para usar',
        'Pedidos combinados de productos y servicios que actualizan stock, proyectos y contabilidad a la vez',
        '12 herramientas de finanzas en partida doble con asientos siempre cuadrados',
        'Nómina y RR. HH. con salario fijo, comisión pura y base más comisiones escalonadas',
      ],
    },
  },
];

export function ChangelogView({ locale, release, onNavigate }: ChangelogViewProps) {
  const isFa = locale === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);

  const formattedPubDate = (() => {
    const parsed = Date.parse(release.pub_date);
    if (Number.isNaN(parsed)) return '';
    return new Intl.DateTimeFormat(LOCALE_REGISTRY[locale].bcp47, {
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
              {t({
                fa: 'تغییرات و انتشار نسخه‌ها',
                en: 'Product Changelog & Releases',
                de: 'Changelog & Releases',
                it: 'Novità e rilasci',
                es: 'Registro de cambios y versiones',
              })}
            </p>
            <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
              {t({
                fa: 'تازه‌های برندیار در هر نسخه.',
                en: 'What is new in Brandyar.',
                de: 'Was ist neu in Brandyar.',
                it: 'Le novità di Brandyar.',
                es: 'Novedades en Brandyar.',
              })}
            </h1>
            <p className="mt-4 text-[17px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
              {t({
                fa: 'فهرست شفاف به‌روزرسانی‌های نسخه دسکتاپ آفلاین، شبکه دفتر و نسخه ابری برندیار. آخرین نسخه رسمی به‌صورت زنده از سرور انتشار دریافت می‌شود.',
                en: 'A transparent log of improvements across Brandyar Offline Desktop, Office LAN, Pro Cloud, and Enterprise. Latest desktop release details sync live from dl.brandyar.com.',
                de: 'Ein transparentes Protokoll aller Verbesserungen für Offline-Desktop, Büronetzwerk (LAN), Pro Cloud und Enterprise. Die aktuelle Desktop-Version wird live von dl.brandyar.com geladen.',
                it: 'Un registro trasparente dei miglioramenti su Desktop offline, Rete d’ufficio (LAN), Pro Cloud ed Enterprise. L’ultima versione Desktop si aggiorna live da dl.brandyar.com.',
                es: 'Un historial transparente de mejoras en Desktop offline, Red de oficina (LAN), Pro Cloud y Enterprise. La última versión de escritorio se sincroniza en vivo desde dl.brandyar.com.',
              })}
            </p>
          </div>

          {/* Live Latest Release Spotlight */}
          <div className="mt-12 rounded-[16px] bg-[#f5f5f7] p-8 sm:p-10 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#0071e3]/10 px-3 py-1 text-[12px] font-semibold text-[#0071e3] dark:bg-[#2997ff]/15 dark:text-[#4aa8ff]">
                  {t({
                    fa: 'آخرین نسخه منتشرشده',
                    en: 'Latest Live Release',
                    de: 'Aktuelles Release',
                    it: 'Ultima versione rilasciata',
                    es: 'Última versión publicada',
                  })}
                </span>
                <h2 className="mt-3 text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[32px]">
                  {t({
                    fa: 'برندیار دسکتاپ',
                    en: 'Brandyar Desktop',
                    de: 'Brandyar Desktop',
                    it: 'Brandyar Desktop',
                    es: 'Brandyar Desktop',
                  })}{' '}
                  <span dir="ltr" className="font-mono-code">
                    v{release.version}
                  </span>
                </h2>
                {formattedPubDate && (
                  <p className="mt-1 text-[13.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {t({
                      fa: `تاریخ انتشار: ${formattedPubDate}`,
                      en: `Published ${formattedPubDate}`,
                      de: `Veröffentlicht am ${formattedPubDate}`,
                      it: `Pubblicata il ${formattedPubDate}`,
                      es: `Publicada el ${formattedPubDate}`,
                    })}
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
                  <span>
                    {t({
                      fa: 'دانلود این نسخه',
                      en: 'Download Installer',
                      de: 'Installer laden',
                      it: 'Scarica installer',
                      es: 'Descargar instalador',
                    })}
                  </span>
                </AppLink>
                <a
                  href={CLOUD_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="emil-press inline-flex min-h-[44px] items-center rounded-full bg-white px-5 text-[14px] font-medium text-[#1d1d1f] ring-1 ring-black/10 hover:bg-[#f5f5f7] dark:bg-white/[0.08] dark:text-[#fafafa] dark:ring-white/[0.12] dark:hover:bg-white/[0.14]"
                >
                  {t({
                    fa: 'تست رایگان ابری',
                    en: 'Try Cloud Free',
                    de: 'Cloud kostenlos testen',
                    it: 'Prova Cloud gratis',
                    es: 'Probar Cloud gratis',
                  })}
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
                    {pickLocale(entry.date, locale)}
                  </p>
                  <p className="mt-2 text-[12px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                    {pickLocale(entry.tag, locale)}
                  </p>
                </div>

                <div className="md:col-span-9">
                  <h2 className="text-[22px] font-semibold leading-snug tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                    {pickLocale(entry.title, locale)}
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-[1.72] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {pickLocale(entry.summary, locale)}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-[14.5px] leading-[1.68] text-[#1d1d1f] dark:text-[#e4e4e7]">
                    {pickLocale(entry.highlights, locale).map((item) => (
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
              <span>
                {t({
                  fa: 'مشاهده همه نصاب‌های دسکتاپ',
                  en: 'View all desktop installers',
                  de: 'Alle Desktop-Installer ansehen',
                  it: 'Vedi tutti gli installer Desktop',
                  es: 'Ver todos los instaladores Desktop',
                })}
              </span>
              <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
            </AppLink>
            <AppLink
              locale={locale}
              routeId="docs-api"
              onNavigate={onNavigate}
              className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
            >
              <span>
                {t({
                  fa: 'فید JSON انتشار نسخه‌ها (API)',
                  en: 'Desktop Release JSON API',
                  de: 'Desktop-Release JSON-API',
                  it: 'API JSON delle release Desktop',
                  es: 'API JSON de versiones Desktop',
                })}
              </span>
              <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
