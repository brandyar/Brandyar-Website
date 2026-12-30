import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { ProductFrame } from '../components/ProductFrame';
import { AUDIENCE_TABS, ONBOARDING_TEMPLATES } from '../data/content';
import { pickLocale, type LocalizedRecord, type RouteId, type SupportedLocale } from '../i18n/config';

type SolutionsRouteId = 'solutions-business-type' | 'solutions-business-need';

interface SolutionsViewProps {
  locale: SupportedLocale;
  routeId: SolutionsRouteId;
  activeHash?: string;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

interface BusinessNeedItem {
  id: string;
  index: string;
  kicker: string;
  title: string;
  summary: string;
  points: string[];
  ctaRoute: RouteId;
  ctaLabel: string;
}

const BUSINESS_NEEDS_BY_LOCALE: Record<SupportedLocale, BusinessNeedItem[]> = {
  fa: [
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
      ctaRoute: 'module-crm',
      ctaLabel: 'مشاهده امکانات CRM و منابع انسانی',
    },
    {
      id: 'offline-lan',
      index: '۰۲.',
      kicker: 'ادامه کار بدون نیاز به اینترنت',
      title: 'کار صددرصد آفلاین و همگام‌سازی لحظه‌ای شبکه داخلی دفتر',
      summary:
        'قطع اینترنت نباید فروش، صدور فاکتور، انبار و حسابداری شرکت را متوقف کند. نسخه دسکتاپ برندیار بدون نیاز به اینترنت و سرور جداگانه کار می‌کند و روی شبکه داخلی دفتر تغییرات همکاران به‌صورت زنده و بدون رفرش نمایش داده می‌شود.',
      points: [
        'همگام‌سازی زنده چندکاربره: تغییرات همکاران روی شبکه دفتر و کلود بدون رفرش صفحه دیده می‌شود',
        'شروع تک‌کاربره رایگان یا لایسنس دائمی پرو LAN (۱۰ تا ۲۵ کاربر، یک‌بار پرداخت، ۱ سال آپدیت رایگان، تمدید اختیاری ۲۵٪)',
        'انتقال کامل و دوطرفه اطلاعات هر زمان قصد مهاجرت به کلود یا برگشت به دسکتاپ را داشتید',
      ],
      ctaRoute: 'download',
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
      ctaRoute: 'product-modules',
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
      ctaRoute: 'product-overview',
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
      ctaRoute: 'pricing',
      ctaLabel: 'مقایسه نسخه ابری و ۳۰ روز تست رایگان',
    },
  ],
  en: [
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
      ctaRoute: 'module-crm',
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
        'Real-Time Multi-User Sync: Changes made by teammates appear live across Office LAN (Pro LAN) and Cloud with zero manual page refreshes',
        'Forever-free solo desktop (Start) or one-time perpetual Pro (LAN) license for 10–25 office seats (1 yr free updates, optional 25% renewal)',
        'Confirmed bidirectional Cloud ↔ Offline transfer whenever your team expands remotely',
      ],
      ctaRoute: 'download',
      ctaLabel: 'Download Free Desktop',
    },
    {
      id: 'double-entry',
      index: '03.',
      kicker: 'Financial Rigor, Direct Invoicing & Regional Tax',
      title: 'Replace Fragile Spreadsheets with 12-Part Double-Entry Finance',
      summary:
        'Brandyar includes 12 financial tools: direct manual invoicing without pre-entering inventory items, bank/cash/POS treasury, 6-state checks, Chart of Accounts, balanced General Ledger, live P&L, Balance Sheet, and multi-currency FX.',
      points: [
        'Issue direct manual invoices without pre-entering inventory products, plus editable customer value (LTV) for service teams',
        'Automatic balanced journal entries when orders confirm, invoices settle, or bills are recorded',
        'Built-in PEPPOL BIS 3.0 UBL 2.1 XML, EU Reverse Charge, UAE TRN, and KSA ZATCA QR',
      ],
      ctaRoute: 'product-modules',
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
      ctaRoute: 'product-overview',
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
      ctaRoute: 'pricing',
      ctaLabel: 'Compare Pro Cloud & 30-day trial',
    },
  ],
  de: [
    {
      id: 'sales-privacy',
      index: '01.',
      kicker: '3-Stufen-Datenschutz & Provisionsabrechnung',
      title: 'Datenzugriff auf 3 Ebenen (Eigene, Abteilung, Gesamt)',
      summary:
        'Gehen Sie über einfache Modulrechte hinaus: Legen Sie pro Rolle oder Mitglied fest, ob „Eigene Einträge“, „Eigene Abteilung“ oder das „Gesamte Unternehmen“ sichtbar sind — serverseitig durchgesetzt in Listen, Aufgaben, Suche, Exporten und KI-Copilot.',
      points: [
        'Serverseitige Trennung nach Person, Abteilung oder Gesamtunternehmen — weder im Browser noch über KI umgehbar',
        'Abteilungsleitungen sehen ihr Team klar getrennt, die Geschäftsführung behält den Gesamtüberblick',
        'Bestätigte Aufträge fließen direkt in feste, progressive oder gestaffelte Provisionsabrechnungen ein',
      ],
      ctaRoute: 'module-crm',
      ctaLabel: 'CRM & Provisionen ansehen',
    },
    {
      id: 'offline-lan',
      index: '02.',
      kicker: 'Weiterarbeiten ohne Internet',
      title: '100 % Offline-Desktop & Live-Sync im Büronetzwerk (LAN)',
      summary:
        'Ein Internetausfall darf Faktura, Lager oder Buchhaltung nicht stoppen. Die Desktop-App läuft ohne eigenen Server komplett lokal und synchronisiert im Büronetzwerk (LAN) alle Änderungen im Team in Echtzeit ohne Neuladen.',
      points: [
        'Echtzeit-Synchronisierung: Änderungen von Kolleginnen und Kollegen erscheinen live im LAN und in der Cloud',
        'Kostenlos für 1 Nutzer lokal (Start) oder dauerhafte Pro (LAN)-Lizenz für 10–25 Plätze (1 Jahr Updates inkl., optional 25 %)',
        'Vollständige Übertragung in beide Richtungen zwischen Cloud und Desktop, wann immer Sie wechseln möchten',
      ],
      ctaRoute: 'download',
      ctaLabel: 'Kostenlose Desktop-App laden',
    },
    {
      id: 'double-entry',
      index: '03.',
      kicker: 'Doppelte Buchführung, Direktrechnung & Steuern',
      title: 'Excel durch 12 echte Finanz- & Buchhaltungsbereiche ersetzen',
      summary:
        'Brandyar bündelt 12 Finanzmodule: Direktrechnungen ohne vorherige Artikelanlage, Bank-/Kassenbuch, Kontenplan, ausgeglichenes Hauptbuch, GuV, Bilanz, Mehrwährungen und PEPPOL-E-Rechnungen.',
      points: [
        'Direktrechnungen ohne Lagerartikel plus bearbeitbarer Kundenwert (LTV) — ideal für Dienstleister',
        'Automatisch ausgeglichene Buchungssätze bei Auftragsbestätigung, Zahlungseingang und Eingangsrechnungen',
        'Integrierter PEPPOL BIS 3.0 UBL 2.1 XML-Export, EU-Reverse-Charge sowie internationale Steuerprofile',
      ],
      ctaRoute: 'product-modules',
      ctaLabel: 'Alle 12 Finanzbereiche prüfen',
    },
    {
      id: 'hybrid-ops',
      index: '04.',
      kicker: 'Waren & Dienstleistungen gemeinsam',
      title: 'Mehrlager, Lieferprojekte und Vertriebsprovisionen vereinen',
      summary:
        'Unternehmen, die Produkte verkaufen und zugleich Montage, Beratung oder Wartung leisten, brauchen keine zwei Systeme mehr. Ein bestätigter Auftrag bucht Lagerbestände ab, startet das Projekt, verbucht die Finanzen und berechnet die Provision.',
      points: [
        'Artikel mit Varianten, mehrere Lagerorte, Umlagerungen, Mindestbestandswarnungen und Bestellungen',
        'Projekte in Kanban, Liste und Zeitachse, Zeiterfassung und Verträge mit Meilenstein-Abrechnung',
        '3 Vergütungsmodelle und 3 Provisionsarten mit druckfertiger Monatsabrechnung',
      ],
      ctaRoute: 'product-overview',
      ctaLabel: 'Den 5-Schritte-Ablauf ansehen',
    },
    {
      id: 'storefront-portal',
      index: '05.',
      kicker: 'Online-Shop mit 5 Designs & Kundenportal (Pro Cloud)',
      title: 'Shop direkt mit dem Lager verbunden + Self-Service-Kundenportal',
      summary:
        'Schluss mit störanfälligen Shop-Plugins: Veröffentlichen Sie Ihren Katalog auf eigener Domain mit 5 fertigen Designs inklusive B2B-Großhandelskatalog sowie einem Kundenportal für Freigaben und Online-Zahlung.',
      points: [
        'Lagerbestand und Preise werden live mit Verkauf und doppelter Buchführung abgeglichen',
        'Modularer Seitenbaukasten, integrierter Blog, verifizierte Bewertungen und technisches SEO',
        'Kundenportal zur Angebotsfreigabe, Auftragsverfolgung und direkten Zahlung per Stripe oder PayPal',
      ],
      ctaRoute: 'pricing',
      ctaLabel: 'Pro Cloud & 30-Tage-Test vergleichen',
    },
  ],
  it: [
    {
      id: 'sales-privacy',
      index: '01.',
      kicker: 'Visibilità a 3 livelli e provvigioni',
      title: 'Visibilità dei dati a 3 livelli (Propri, Reparto, Azienda)',
      summary:
        'Oltre ai permessi per modulo: imposta per ogni ruolo o persona se vedere solo i «Propri dati», quelli del «Proprio reparto» o di «Tutta l’azienda», applicato lato server su elenchi, attività, ricerca, export CSV e Copilot IA.',
      points: [
        'Controllo lato server su Propri dati, Reparto o Tutta l’azienda, non aggirabile da browser o prompt IA',
        'I responsabili di reparto vedono il proprio team, mentre la direzione mantiene la visione completa',
        'Gli ordini confermati confluiscono automaticamente nei piani provvigionali fissi o a scaglioni',
      ],
      ctaRoute: 'module-crm',
      ctaLabel: 'Scopri CRM e provvigioni',
    },
    {
      id: 'offline-lan',
      index: '02.',
      kicker: 'Continuità operativa senza internet',
      title: '100% Offline su Desktop e sincronizzazione live in rete d’ufficio (LAN)',
      summary:
        'Un guasto alla connessione non deve bloccare vendite, magazzino o contabilità. L’app Desktop funziona offline senza configurare server e in modalità Rete d’ufficio (LAN) sincronizza i colleghi in tempo reale senza ricaricare la pagina.',
      points: [
        'Sincronizzazione multi-utente live: le modifiche del team appaiono subito in LAN e in Cloud',
        'Start gratuito per 1 utente locale oppure licenza perpetua Pro (LAN) per 10–25 colleghi (1 anno aggiornamenti incl., opzionale 25%)',
        'Trasferimento completo e bidirezionale Cloud ↔ Desktop ogni volta che cambia il modo di lavorare',
      ],
      ctaRoute: 'download',
      ctaLabel: 'Scarica l’app Desktop gratuita',
    },
    {
      id: 'double-entry',
      index: '03.',
      kicker: 'Partita doppia, fatturazione diretta e fiscale',
      title: 'Sostituisci i fogli Excel con 12 strumenti di finanza in partita doppia',
      summary:
        'Brandyar riunisce 12 aree finanziarie: fatturazione diretta manuale senza creare articoli in magazzino, tesoreria banca/cassa/POS, Piano dei Conti, Libro Mastro bilanciato, Conto Economico, Stato Patrimoniale e multivaluta.',
      points: [
        'Emetti fatture dirette senza articoli a magazzino e aggiorna il valore cliente (LTV) per i servizi',
        'Scritture automatiche bilanciate alla conferma dell’ordine, all’incasso o alla registrazione costi',
        'PEPPOL BIS 3.0 UBL 2.1 XML integrato, Reverse Charge UE e profili fiscali internazionali',
      ],
      ctaRoute: 'product-modules',
      ctaLabel: 'Esplora i 12 strumenti finanziari',
    },
    {
      id: 'hybrid-ops',
      index: '04.',
      kicker: 'Vendita ibrida di prodotti e servizi',
      title: 'Unisci magazzino multi-sede, progetti e provvigioni commerciali',
      summary:
        'Chi vende sia prodotti fisici sia installazione o consulenza non ha più bisogno di software separati. Confermando un ordine, il magazzino si scarica, nasce il progetto operativo, si registra la contabilità e matura la provvigione.',
      points: [
        'Catalogo SKU e varianti, trasferimenti tra magazzini, soglie di riordino e ordini fornitori',
        'Progetti Kanban/Lista/Timeline, timer ore fatturabili e contratti con fatturazione a stati avanzamento',
        '3 modelli retributivi e 3 logiche provvigionali con cedolino mensile stampabile',
      ],
      ctaRoute: 'product-overview',
      ctaLabel: 'Guarda il flusso connesso in 5 fasi',
    },
    {
      id: 'storefront-portal',
      index: '05.',
      kicker: 'Negozio online a 5 temi e Portale Clienti (Pro Cloud)',
      title: 'E-commerce collegato al magazzino senza plugin + Portale Clienti',
      summary:
        'Basta sincronizzazioni fragili tra sito e gestionale: pubblica il catalogo Brandyar sul tuo dominio con 5 temi pronti (incluso Catalogo B2B) e offri un Portale Clienti per approvare preventivi e pagare online.',
      points: [
        'Giacenze e listini sincronizzati in tempo reale con vendite e partita doppia',
        'Page Builder a blocchi, blog integrato, recensioni verificate e SEO tecnica automatica',
        'Portale Clienti per confermare offerte, seguire ordini/progetti e pagare con Stripe o PayPal',
      ],
      ctaRoute: 'pricing',
      ctaLabel: 'Confronta Pro Cloud e 30 giorni gratis',
    },
  ],
  es: [
    {
      id: 'sales-privacy',
      index: '01.',
      kicker: 'Privacidad en 3 niveles y comisiones',
      title: 'Control de visibilidad en 3 niveles (Propios, Departamento, Empresa)',
      summary:
        'Más allá de los permisos por módulo: decide para cada rol o persona si ve solo «Sus registros», «Su departamento» o «Toda la organización», aplicado en servidor sobre listados, tareas, búsqueda, CSV y Copiloto IA.',
      points: [
        'Aislamiento en servidor por usuario, departamento o empresa imposible de eludir desde navegador o IA',
        'Cada responsable de área ve solo a su equipo mientras dirección conserva visión completa',
        'Los pedidos confirmados alimentan directamente el cálculo de comisiones fijas o escalonadas',
      ],
      ctaRoute: 'module-crm',
      ctaLabel: 'Ver CRM y nómina de comisiones',
    },
    {
      id: 'offline-lan',
      index: '02.',
      kicker: 'Continuidad sin depender de internet',
      title: '100 % Offline en escritorio y sincronización en vivo en red de oficina (LAN)',
      summary:
        'Una caída de internet nunca debe frenar tus facturas, inventario o contabilidad. La app de escritorio funciona localmente sin configurar servidores y en Red de oficina (LAN) sincroniza al equipo en tiempo real sin recargar.',
      points: [
        'Sincronización multiusuario en vivo: los cambios de tus compañeros aparecen al instante en LAN y Cloud',
        'Start gratis para 1 usuario local o licencia perpetua Pro (LAN) para 10–25 usuarios (1 año actualizaciones incl., opcional 25 %)',
        'Transferencia completa bidireccional Cloud ↔ Desktop cuando decidas cambiar de modalidad',
      ],
      ctaRoute: 'download',
      ctaLabel: 'Descargar app de escritorio gratis',
    },
    {
      id: 'double-entry',
      index: '03.',
      kicker: 'Partida doble, factura directa e impuestos',
      title: 'Sustituye hojas de cálculo por 12 herramientas de finanzas en partida doble',
      summary:
        'Brandyar integra 12 módulos financieros: facturación directa manual sin dar de alta productos en almacén, tesorería banco/caja/TPV, Plan de Cuentas, Libro Mayor cuadrado, Pérdidas y Ganancias, Balance y multidivisa.',
      points: [
        'Emite facturas directas sin catálogo de almacén y edita el valor del cliente (LTV) en servicios',
        'Asientos cuadrados automáticos al confirmar pedidos, registrar cobros o cargar gastos',
        'PEPPOL BIS 3.0 UBL 2.1 XML integrado, inversión del sujeto pasivo UE y perfiles fiscales',
      ],
      ctaRoute: 'product-modules',
      ctaLabel: 'Explorar las 12 herramientas financieras',
    },
    {
      id: 'hybrid-ops',
      index: '04.',
      kicker: 'Operaciones híbridas de producto y servicio',
      title: 'Une inventario multialmacén, proyectos de entrega y comisiones',
      summary:
        'Las empresas que venden productos físicos junto a instalación o mantenimiento ya no necesitan herramientas separadas. Confirmar un pedido descuenta stock, abre el proyecto, registra el asiento contable y suma la comisión.',
      points: [
        'Catálogo con variantes, traspasos entre almacenes, alertas de stock mínimo y pedidos a proveedor',
        'Proyectos Kanban/Lista/Cronograma, control de horas facturables y contratos por hitos',
        '3 modelos retributivos y 3 motores de comisión con recibo mensual listo para imprimir',
      ],
      ctaRoute: 'product-overview',
      ctaLabel: 'Ver el flujo conectado en 5 pasos',
    },
    {
      id: 'storefront-portal',
      index: '05.',
      kicker: 'Tienda online con 5 temas y Portal de Clientes (Pro Cloud)',
      title: 'Tienda sincronizada con tu almacén sin plugins + Portal de Clientes',
      summary:
        'Olvídate de plugins que rompen la sincronización. Publica el catálogo de Brandyar en tu dominio propio con 5 temas integrados (incluido catálogo B2B) y ofrece un Portal de Clientes para aprobar presupuestos y pagar online.',
      points: [
        'Stock y precios sincronizados en vivo con Ventas y Contabilidad de partida doble',
        'Constructor por bloques, blog integrado, reseñas verificadas y SEO técnico automático',
        'Portal de Clientes para aprobar presupuestos, seguir pedidos/proyectos y pagar con Stripe o PayPal',
      ],
      ctaRoute: 'pricing',
      ctaLabel: 'Comparar Pro Cloud y prueba de 30 días',
    },
  ],
};

export function SolutionsView({
  locale,
  routeId,
  activeHash,
  onNavigate,
}: SolutionsViewProps) {
  const isFa = locale === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);

  const resolveInitialType = () => {
    const clean = (activeHash || '').replace(/^#/, '');
    if (AUDIENCE_TABS.some((tab) => tab.id === clean)) {
      return clean;
    }
    return AUDIENCE_TABS[0].id;
  };

  const [selectedTypeId, setSelectedTypeId] = useState(resolveInitialType);

  useEffect(() => {
    const clean = (activeHash || '').replace(/^#/, '');
    if (routeId === 'solutions-business-type' && AUDIENCE_TABS.some((tab) => tab.id === clean)) {
      setSelectedTypeId(clean);
    }
  }, [activeHash, routeId]);

  const activeAudience =
    AUDIENCE_TABS.find((tab) => tab.id === selectedTypeId) || AUDIENCE_TABS[0];

  const businessNeeds = BUSINESS_NEEDS_BY_LOCALE[locale];

  return (
    <div className="bg-white dark:bg-[#09090b]">
      {/* Quiet Apple Sub-Navigation Bar */}
      <div className="border-b border-black/[0.06] bg-[#f5f5f7]/75 dark:border-white/[0.08] dark:bg-[#0f0f11]/85">
        <div className="mx-auto flex max-w-[1120px] items-center gap-6 overflow-x-auto px-5 py-3 sm:px-8">
          <span className="shrink-0 text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
            {t({ fa: 'راهکارها', en: 'Solutions', de: 'Lösungen', it: 'Soluzioni', es: 'Soluciones' })}
          </span>
          <span className="h-3.5 w-px shrink-0 bg-black/15 dark:bg-white/15" aria-hidden="true" />
          <nav
            aria-label={t({
              fa: 'بخش‌های راهکارها',
              en: 'Solutions sections',
              de: 'Lösungsbereiche',
              it: 'Sezioni soluzioni',
              es: 'Secciones de soluciones',
            })}
            className="flex items-center gap-6"
          >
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
              {t({
                fa: 'بر اساس نوع کسب‌وکار',
                en: 'By Business Type',
                de: 'Nach Branche',
                it: 'Per settore',
                es: 'Por tipo de negocio',
              })}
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
              {t({
                fa: 'بر اساس نیاز کسب‌وکار',
                en: 'By Business Need',
                de: 'Nach Bedarf',
                it: 'Per esigenza',
                es: 'Por necesidad',
              })}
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
                  {t({
                    fa: 'راهکارها · بر اساس نوع کسب‌وکار',
                    en: 'Solutions · By Business Type',
                    de: 'Lösungen · Nach Branche',
                    it: 'Soluzioni · Per settore',
                    es: 'Soluciones · Por tipo de negocio',
                  })}
                </p>
                <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
                  {t({
                    fa: 'ساخته‌شده بر اساس روش واقعی کار کسب‌وکار شما.',
                    en: 'Shaped around how your industry actually runs.',
                    de: 'Aufgebaut entlang der realen Abläufe Ihrer Branche.',
                    it: 'Progettato intorno al modo reale in cui lavora il tuo settore.',
                    es: 'Diseñado alrededor de cómo opera realmente tu sector.',
                  })}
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
                        {pickLocale(tab.label, locale)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
                <div key={activeAudience.id} className="emil-swap lg:col-span-5">
                  <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                    {pickLocale(activeAudience.label, locale)}
                  </p>
                  <h2 className="mt-2.5 text-[28px] font-semibold leading-snug tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                    {pickLocale(activeAudience.headline, locale)}
                  </h2>

                  <div className="mt-5 rounded-[18px] bg-[#f5f5f7] p-5 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                    <p className="text-[12px] font-semibold text-[#6e6e73] dark:text-[#b4b4bd]">
                      {t({
                        fa: 'دغدغه رایج این کسب‌وکارها',
                        en: 'The Operational Bottleneck',
                        de: 'Der typische Engpass im Alltag',
                        it: 'Il collo di bottiglia operativo',
                        es: 'El cuello de botella habitual',
                      })}
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.68] text-[#1d1d1f] dark:text-[#e4e4e7]">
                      {pickLocale(activeAudience.painPoint, locale)}
                    </p>
                  </div>

                  <p className="mt-5 text-[15.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {pickLocale(activeAudience.description, locale)}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-black/[0.08] pt-7 text-[14.5px] leading-relaxed text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#e4e4e7]">
                    {pickLocale(activeAudience.capabilities, locale).map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 border-t border-black/[0.08] pt-5 dark:border-white/[0.08]">
                    <p className="text-[12px] font-medium text-[#86868b] dark:text-[#8e8e98]">
                      {t({
                        fa: 'امکانات متصل در این راهکار',
                        en: 'Connected Features in This Playbook',
                        de: 'Vernetzte Bereiche in dieser Lösung',
                        it: 'Moduli collegati in questa soluzione',
                        es: 'Áreas conectadas en esta solución',
                      })}
                    </p>
                    <p className="mt-1 text-[13.5px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                      {pickLocale(activeAudience.modulesUsed, locale).join(' · ')}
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
                      {t({
                        fa: 'مشاهده صفحه تخصصی این صنف',
                        en: 'Explore dedicated industry page',
                        de: 'Branchenseite öffnen',
                        it: 'Scopri la pagina del settore',
                        es: 'Ver página dedicada del sector',
                      })}
                    </AppLink>
                    <AppLink
                      locale={locale}
                      routeId="demo"
                      onNavigate={onNavigate}
                      className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                    >
                      <span>
                        {t({
                          fa: 'درخواست جلسه معرفی',
                          en: 'Book a walkthrough',
                          de: 'Live-Demo anfragen',
                          it: 'Prenota una demo',
                          es: 'Solicitar una demo',
                        })}
                      </span>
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
                  {t({
                    fa: 'شروع سریع متناسب با کسب‌وکار شما',
                    en: 'Onboarding Workspace Templates',
                    de: 'Startvorlagen für Ihren Arbeitsbereich',
                    it: 'Modelli pronti per il workspace',
                    es: 'Plantillas de espacio de trabajo',
                  })}
                </p>
                <h2 className="mt-2.5 text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[36px]">
                  {t({
                    fa: '۵ الگوی آماده برای شروع بدون پیچیدگی.',
                    en: '5 built-in presets tailored to your business model.',
                    de: '5 fertige Voreinstellungen passend zu Ihrem Geschäftsmodell.',
                    it: '5 configurazioni pronte su misura per il tuo modello di business.',
                    es: '5 configuraciones listas adaptadas a tu modelo de negocio.',
                  })}
                </h2>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {ONBOARDING_TEMPLATES.map((tpl) => (
                  <div key={tpl.id} className="rounded-[16px] bg-white p-6 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.08]">
                    <h3 className="text-[15.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                      {pickLocale(tpl.name, locale)}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                      {pickLocale(tpl.audience, locale)}
                    </p>
                    <p className="mt-3 border-t border-black/[0.06] pt-3 text-[12px] leading-relaxed text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#d4d4d8]">
                      {pickLocale(tpl.includedModules, locale)}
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
                {t({
                  fa: 'راهکارها · بر اساس نیاز کسب‌وکار',
                  en: 'Solutions · By Business Need',
                  de: 'Lösungen · Nach Bedarf',
                  it: 'Soluzioni · Per esigenza',
                  es: 'Soluciones · Por necesidad',
                })}
              </p>
              <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
                {t({
                  fa: 'راه‌حل عملی برای پنج دغدغه اصلی مدیریت، فروش و مالی.',
                  en: 'Practical answers to five critical operational needs.',
                  de: 'Praktische Antworten auf fünf zentrale Herausforderungen im Betrieb.',
                  it: 'Risposte concrete a cinque esigenze operative chiave.',
                  es: 'Respuestas prácticas a cinco necesidades clave del negocio.',
                })}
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
