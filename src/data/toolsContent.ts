import type { RouteId, SupportedLocale } from '../i18n/config';

export type ToolRouteId =
  | 'tools'
  | 'tool-commission'
  | 'tool-invoice-vat'
  | 'tool-stack-savings';

export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface ToolCardSummary {
  routeId: Exclude<ToolRouteId, 'tools'>;
  kicker: string;
  title: string;
  description: string;
  highlights: string[];
  cta: string;
}

export interface ToolPageCopy {
  kicker: string;
  h1: string;
  lead: string;
  relatedModuleRoute: RouteId;
  relatedModuleLabel: string;
  relatedFreeRoute: RouteId;
  relatedFreeLabel: string;
  ctaHeading: string;
  ctaBody: string;
  faqs: ToolFaqItem[];
}

export function getToolsHubCards(locale: SupportedLocale): ToolCardSummary[] {
  if (locale === 'fa') {
    return [
      {
        routeId: 'tool-commission',
        kicker: 'تیم فروش و منابع انسانی',
        title: 'محاسبه‌گر آنلاین پورسانت پلکانی فروش',
        description:
          'پورسانت کارشناسان فروش را با سه روش نرخ ثابت، پلکانی تصاعدی و کل فروش به همراه حقوق پایه و مساعده دقیق محاسبه کنید.',
        highlights: [
          'پشتیبانی از ۳ مدل پورسانت واقعی در شرکت‌های فروش',
          'امکان ویرایش پله‌ها، درصدها و کسر مساعده',
          'نمایش جزئیات هر پله و پیش‌نمایش فیش حقوقی',
        ],
        cta: 'شروع محاسبه پورسانت',
      },
      {
        routeId: 'tool-invoice-vat',
        kicker: 'حسابداری و فاکتور رسمی',
        title: 'محاسبه‌گر مالیات ارزش‌افزوده، فاکتور و حاشیه سود',
        description:
          'ارزش‌افزوده ۱۰ درصد، تخفیف ردیفی، محاسبه معکوس از مبلغ نهایی و حاشیه سود واقعی هر فاکتور چندقلمی را فوری به دست بیاورید.',
        highlights: [
          'حالت مستقیم (افزودن ارزش‌افزوده) و معکوس (استخراج از جمع کل)',
          'محاسبه هم‌زمان چند قلم کالا با بهای تمام‌شده و سود ناخالص',
          'آماده کپی سریع برای ارسال پیش‌فاکتور یا چاپ تمیز',
        ],
        cta: 'باز کردن ماشین‌حساب فاکتور',
      },
      {
        routeId: 'tool-stack-savings',
        kicker: 'مدیریت هزینه و تصمیم‌گیری',
        title: 'محاسبه‌گر صرفه‌جویی جایگزینی نرم‌افزارهای پراکنده',
        description:
          'ببینید پرداخت اشتراک‌های جداگانه برای CRM، حسابداری، انبارداری و سایت فروشگاهی چقدر در سال هزینه و وقت از تیمتان می‌گیرد.',
        highlights: [
          'مقایسه زنده با تعرفه شفاف برندیار بر اساس تعداد کاربران',
          'پیشنهاد خودکار رایگان (۱ کاربر) یا پرو (LAN) و کلود',
          'محاسبه ساعات دوباره‌کاری صرفه‌جویی‌شده در طول سال',
        ],
        cta: 'محاسبه صرفه‌جویی سالانه',
      },
    ];
  }

  if (locale === 'de') {
    return [
      {
        routeId: 'tool-commission',
        kicker: 'Vertrieb & Lohnabrechnung',
        title: 'Kostenloser Provisionsrechner für Vertriebsteams',
        description:
          'Berechnen Sie feste, progressive (gestaffelte) und Gesamtumsatz-Provisionen inklusive Fixgehalt und Vorschüssen mit direkter Abrechnungsvorschau.',
        highlights: [
          'Vergleich von Festrate, progressiver Staffel und Stufen-Gesamtprovision',
          'Frei anpassbare Umsatzstufen, Prozentsätze, Fixgehalt und Abzüge',
          'Effektiver Provisionssatz und übersichtliche Stufenaufschlüsselung',
        ],
        cta: 'Provisionsrechner öffnen',
      },
      {
        routeId: 'tool-invoice-vat',
        kicker: 'Buchhaltung & Faktura',
        title: 'MwSt-, Rechnungs- & Margenrechner',
        description:
          'Berechnen Sie Vorwärts- und Rückwärts-MwSt (19 % DE, 20 % AT/EU, Reverse Charge 0 %), Rabatte sowie Rohgewinn und Marge mehrerer Positionen.',
        highlights: [
          'Wechsel zwischen EUR, USD, GBP, AED und SAR inkl. Steuer-Vorlagen',
          'MwSt aufschlagen (Netto → Brutto) oder herausrechnen (Brutto → Netto)',
          'Mehrzeiliger Rechnungsaufbau mit Einkaufspreis, Marge und Kopierfunktion',
        ],
        cta: 'Rechnungsrechner öffnen',
      },
      {
        routeId: 'tool-stack-savings',
        kicker: 'Kostenplanung & Konsolidierung',
        title: 'SaaS-Einsparungsrechner',
        description:
          'Ermitteln Sie, wie viel Ihr Unternehmen jährlich für getrennte CRM-, Buchhaltungs-, Lager-, Shop- und Projekt-Abos im Vergleich zu Brandyar zahlt.',
        highlights: [
          'Wählen Sie Ihre aktuellen Einzel-Abos aus und passen Sie die Beträge an',
          'Live-Vergleich mit Start, Pro (LAN, 10–25 Nutzer) und Cloud (10–500 Nutzer)',
          'Berechnet jährliche Kostenersparnis und gesparte Abstimmungsstunden',
        ],
        cta: 'Ersparnis berechnen',
      },
    ];
  }

  if (locale === 'it') {
    return [
      {
        routeId: 'tool-commission',
        kicker: 'Vendite e Risorse Umane',
        title: 'Calcolatore gratuito di provvigioni vendite a scaglioni',
        description:
          'Simula provvigioni fisse, progressive o a scatto sul totale insieme a stipendio fisso e anticipi, con anteprima chiara del cedolino.',
        highlights: [
          'Confronta subito modello fisso, marginale progressivo e a scatto',
          'Modifica soglie di vendita, percentuali, base fissa e trattenute',
          'Aliquota effettiva e dettaglio scaglione per scaglione in tempo reale',
        ],
        cta: 'Apri calcolatore provvigioni',
      },
      {
        routeId: 'tool-invoice-vat',
        kicker: 'Contabilità e Fatturazione',
        title: 'Calcolatore IVA, Fattura e Margine di profitto',
        description:
          'Calcola IVA diretta o scorporo IVA (22 % IT, Reverse Charge 0 %, UE), sconti e margine lordo reale su fatture multiriga in pochi secondi.',
        highlights: [
          'Supporto per EUR, USD, GBP, AED e SAR con aliquote preimpostate',
          'Calcolo diretto (da imponibile a lordo) o scorporo IVA dal totale',
          'Costi unitari, margine lordo, ricarico e copia rapida del riepilogo',
        ],
        cta: 'Apri calcolatore fattura e IVA',
      },
      {
        routeId: 'tool-stack-savings',
        kicker: 'Controllo costi e software',
        title: 'Calcolatore di risparmio su abbonamenti SaaS',
        description:
          'Scopri quanto spende ogni anno il tuo team in abbonamenti separati per CRM, contabilità, magazzino, e-commerce e progetti rispetto a Brandyar.',
        highlights: [
          'Seleziona gli strumenti che paghi oggi e inserisci il costo reale',
          'Confronto live con Start, Pro (LAN, 10–25) e Cloud (10–500)',
          'Stima il risparmio annuo e le ore di lavoro manuale recuperate',
        ],
        cta: 'Calcola il risparmio annuo',
      },
    ];
  }

  if (locale === 'es') {
    return [
      {
        routeId: 'tool-commission',
        kicker: 'Ventas y RR. HH.',
        title: 'Calculadora gratuita de comisiones de ventas escalonadas',
        description:
          'Modela comisiones fijas, progresivas por tramos y totales por escalón junto con salario base y anticipos, con vista previa de nómina.',
        highlights: [
          'Compara al instante tarifa fija, progresiva y escalón sobre el total',
          'Edita tramos de ventas, porcentajes, base fija y deducciones',
          'Tasa efectiva y desglose claro tramo por tramo',
        ],
        cta: 'Abrir calculadora de comisiones',
      },
      {
        routeId: 'tool-invoice-vat',
        kicker: 'Contabilidad y Facturación',
        title: 'Calculadora de IVA, Facturas y Margen de beneficio',
        description:
          'Calcula IVA directo o desglose de IVA incluido (21 % ES, inversión del sujeto pasivo 0 %, UE), descuentos y margen bruto en segundos.',
        highlights: [
          'Cambia entre EUR, USD, GBP, AED y SAR con tipos impositivos rápidos',
          'Cálculo directo (añadir IVA) o inverso (extraer IVA del total)',
          'Factura multilínea con coste unitario, margen, recargo y copia rápida',
        ],
        cta: 'Abrir calculadora de facturas',
      },
      {
        routeId: 'tool-stack-savings',
        kicker: 'Planificación y ahorro',
        title: 'Calculadora de ahorro al consolidar herramientas SaaS',
        description:
          'Calcula cuánto gasta tu empresa al año en suscripciones separadas de CRM, contabilidad, inventario, tienda y proyectos frente a Brandyar.',
        highlights: [
          'Marca las suscripciones que pagas hoy y ajusta su coste mensual',
          'Comparativa live con Start, Pro (LAN, 10–25) y Cloud (10–500)',
          'Estima ahorro anual en efectivo y horas ahorradas sin duplicar tareas',
        ],
        cta: 'Calcular ahorro anual',
      },
    ];
  }

  return [
    {
      routeId: 'tool-commission',
      kicker: 'Sales Teams & HR Payroll',
      title: 'Free Tiered Sales Commission Calculator',
      description:
        'Model Flat, Marginal (progressive), and Non-Marginal (cliff) commission tiers alongside base salary and salary advances with a live payslip breakdown.',
      highlights: [
        'Compare Flat, Marginal, and Non-Marginal commission models side by side',
        'Customize sales brackets, percentages, base salary, and deductions',
        'Instant effective commission rate and itemized payslip preview',
      ],
      cta: 'Open Commission Calculator',
    },
    {
      routeId: 'tool-invoice-vat',
      kicker: 'Accounting & Multi-Currency Billing',
      title: 'Free VAT, Margin & Multi-Currency Invoice Calculator',
      description:
        'Calculate forward or reverse VAT (EU, UK, KSA 15%, UAE 5%, Reverse Charge 0%), line-item discounts, and true gross profit margin in seconds.',
      highlights: [
        'Switch between USD, EUR, GBP, AED, and SAR with regional VAT presets',
        'Forward tax addition or reverse VAT extraction from gross totals',
        'Multi-line invoice builder with unit cost, gross margin, and quick copy',
      ],
      cta: 'Open Invoice & VAT Calculator',
    },
    {
      routeId: 'tool-stack-savings',
      kicker: 'Operations & Cost Planning',
      title: 'SaaS Stack Consolidation & Savings Calculator',
      description:
        'Calculate how much your team spends every year across separate CRM, accounting, inventory, storefront, and project subscriptions compared to Brandyar.',
      highlights: [
        'Toggle the disconnected subscriptions your team currently pays for',
        'Live comparison with Brandyar Start, Pro (LAN, 10–25), and Cloud (10–500)',
        'Estimates annual cash savings plus manual reconciliation hours saved',
      ],
      cta: 'Calculate Annual Savings',
    },
  ];
}

export function getToolPageCopy(
  routeId: ToolRouteId,
  locale: SupportedLocale,
): ToolPageCopy {
  if (routeId === 'tools') {
    if (locale === 'fa') {
      return {
        kicker: 'ابزارهای رایگان و بدون نیاز به ثبت‌نام',
        h1: 'ابزارهای آنلاین رایگان برای مدیریت فروش، فاکتور و هزینه نرم‌افزار.',
        lead: 'بدون ساخت حساب کاربری و بدون تبلیغات مزاحم، پورسانت پلکانی تیم فروش، مالیات ارزش‌افزوده و حاشیه سود فاکتور و صرفه‌جویی جایگزینی نرم‌افزارهای پراکنده را دقیق محاسبه کنید.',
        relatedModuleRoute: 'product-modules',
        relatedModuleLabel: 'مشاهده فهرست تمام امکانات برندیار',
        relatedFreeRoute: 'free',
        relatedFreeLabel: 'نسخه رایگان همیشگی (۱ کاربر آفلاین)',
        ctaHeading: 'همین محاسبات را به‌صورت خودکار در کسب‌وکارتان اجرا کنید.',
        ctaBody:
          'در برندیار پورسانت فروشندگان، مالیات ارزش‌افزوده، کسر انبار و اسناد حسابداری دوبل خودکار با هر فاکتور ثبت می‌شوند. رایگان و آفلاین شروع کنید و با رشد تیم به پرو (LAN) یا کلود ارتقا دهید.',
        faqs: [
          {
            question: 'آیا استفاده از این ابزارهای آنلاین واقعاً رایگان و بدون ثبت‌نام است؟',
            answer:
              'بله. تمام ماشین‌حساب‌های آنلاین برندیار مستقیماً در مرورگر شما اجرا می‌شوند، هیچ اطلاعاتی ذخیره یا ارسال نمی‌کنند و بدون نیاز به وارد کردن شماره یا ایمیل قابل استفاده هستند.',
          },
          {
            question: 'آیا همین منطق محاسبه پورسانت و مالیات داخل خود نرم‌افزار برندیار هم وجود دارد؟',
            answer:
              'بله. محاسبه پورسانت ساده، پلکانی تصاعدی و کل فروش و همچنین محاسبه دقیق ارزش‌افزوده، تخفیف و سود ناخالص دقیقاً مطابق منطق واقعی بخش‌های منابع انسانی، فروش و مالی برندیار ساخته شده‌اند.',
          },
          {
            question: 'تفاوت این ابزارها با نسخه رایگان دسکتاپ برندیار چیست؟',
            answer:
              'این ابزارهای تحت وب برای محاسبه سریع و لحظه‌ای هستند. اگر می‌خواهید فاکتورها، مشتریان، انبار و فیش حقوقی تیم را به‌صورت دائمی و آفلاین ثبت و نگهداری کنید، می‌توانید نسخه رایگان (۱ کاربر آفلاین) را دانلود کنید یا برای تیم‌های ۱۰ تا ۲۵ نفره لایسنس دائمی یک‌بار پرداخت پرو (LAN) بخرید.',
          },
        ],
      };
    }

    if (locale === 'de') {
      return {
        kicker: 'Kostenlose Online-Rechner ohne Anmeldung',
        h1: 'Kostenlose Rechner für Provisionen, MwSt-Rechnungen und SaaS-Ersparnis.',
        lead: 'Berechnen Sie direkt im Browser ohne Registrierung gestaffelte Vertriebsprovisionen, Mehrwertsteuer und Margen sowie Ihre jährliche Einsparung durch Software-Konsolidierung.',
        relatedModuleRoute: 'product-modules',
        relatedModuleLabel: 'Alle 14 vernetzten Bereiche von Brandyar ansehen',
        relatedFreeRoute: 'free',
        relatedFreeLabel: 'Dauerhaft kostenlos starten (1 lokaler Platz auf dem Desktop)',
        ctaHeading: 'Lassen Sie diese Berechnungen im Alltag automatisch laufen.',
        ctaBody:
          'Brandyar berechnet gestaffelte Provisionen, MwSt-Rechnungen, Lagerabbuchungen und doppelte Buchungen automatisch bei jedem Auftrag — kostenlos auf dem Desktop, im LAN oder in der Cloud.',
        faqs: [
          {
            question: 'Sind diese Online-Rechner wirklich kostenlos und ohne Anmeldung nutzbar?',
            answer:
              'Ja. Alle Rechner laufen lokal in Ihrem Browser ohne Login, ohne Speicherung Ihrer Zahlen und ohne Begrenzung.',
          },
          {
            question: 'Entsprechen die Rechner der Logik in Brandyar?',
            answer:
              'Ja. Die Provisionsmodelle (Fest, Progressiv, Gesamtstufe), Steuerregeln und die Preisformel spiegeln exakt die Berechnungen in Brandyar wider.',
          },
          {
            question: 'Kann ich Rechnungen und Provisionen dauerhaft kostenlos speichern?',
            answer:
              'Ja. Mit Brandyar Start für Windows, macOS und Linux verwalten Sie unbegrenzte Kunden, Rechnungen und Lagerbewegungen für 1 Nutzer dauerhaft kostenlos offline. Teams erweitern nahtlos auf Pro (LAN) oder Cloud.',
          },
        ],
      };
    }

    if (locale === 'it') {
      return {
        kicker: 'Strumenti aziendali gratuiti senza registrazione',
        h1: 'Calcolatori online gratuiti per provvigioni, fatture con IVA e risparmio SaaS.',
        lead: 'Esegui calcoli immediati direttamente nel browser senza creare un account: simula provvigioni a scaglioni, verifica IVA e margine lordo e stima il risparmio sostituendo i software separati.',
        relatedModuleRoute: 'product-modules',
        relatedModuleLabel: 'Esplora tutte le 14 aree integrate di Brandyar',
        relatedFreeRoute: 'free',
        relatedFreeLabel: 'Inizia gratis per sempre (1 utente Desktop locale)',
        ctaHeading: 'Automatizza questi calcoli direttamente nel tuo gestionale.',
        ctaBody:
          'In Brandyar provvigioni, IVA, scarico magazzino e scritture in partita doppia si aggiornano automaticamente a ogni ordine. Inizia gratis offline o cresci con Pro (LAN) e Cloud.',
        faqs: [
          {
            question: 'Questi calcolatori sono davvero gratuiti e senza registrazione?',
            answer:
              'Sì. Tutti gli strumenti vengono eseguiti localmente nel browser senza login, senza inviare i tuoi dati economici a nessun server e senza limiti.',
          },
          {
            question: 'Le formule rispecchiano la logica interna di Brandyar?',
            answer:
              'Sì. I modelli provvigionali, lo scorporo IVA e il calcolo prezzi per utente corrispondono esattamente alla logica reale del software.',
          },
          {
            question: 'Posso salvare fatture e provvigioni in modo permanente gratuitamente?',
            answer:
              'Sì. Scarica Brandyar Start per Windows, macOS o Linux per gestire clienti, fatture, magazzino e cedolini offline per sempre con 1 utente. Per team più grandi ci sono Pro (LAN) e Cloud.',
          },
        ],
      };
    }

    if (locale === 'es') {
      return {
        kicker: 'Herramientas empresariales gratis y sin registro',
        h1: 'Calculadoras online gratuitas de comisiones, IVA en facturas y ahorro SaaS.',
        lead: 'Calcula al instante en tu navegador sin crear cuenta: modela comisiones escalonadas, comprueba IVA y margen bruto en varias divisas y estima tu ahorro al unificar herramientas.',
        relatedModuleRoute: 'product-modules',
        relatedModuleLabel: 'Explorar las 14 áreas conectadas de Brandyar',
        relatedFreeRoute: 'free',
        relatedFreeLabel: 'Empieza gratis para siempre (1 usuario en Desktop)',
        ctaHeading: 'Automatiza estos cálculos dentro de tu espacio de trabajo.',
        ctaBody:
          'Brandyar calcula comisiones escalonadas, IVA multidivisa, salidas de almacén y partida doble automáticamente en cada pedido. Empieza gratis offline o pasa a Pro (LAN) y Cloud.',
        faqs: [
          {
            question: '¿Son realmente gratuitas y sin registro estas calculadoras?',
            answer:
              'Sí. Todas las calculadoras se ejecutan localmente en tu navegador sin inicio de sesión, sin enviar tus cifras a ningún servidor y sin límites.',
          },
          {
            question: '¿Coinciden estas fórmulas con la lógica real de Brandyar?',
            answer:
              'Sí. Los modelos de comisión (fija, progresiva y escalón total), las reglas de IVA y la fórmula de precios reflejan exactamente lo que ejecuta Brandyar.',
          },
          {
            question: '¿Puedo guardar mis facturas y liquidaciones gratis para siempre?',
            answer:
              'Sí. Descarga Brandyar Start para Windows, macOS o Linux para llevar clientes, facturas, almacén y nóminas offline gratis con 1 usuario. Los equipos escalan a Pro (LAN) o Cloud.',
          },
        ],
      };
    }

    return {
      kicker: 'Free Business Utilities, Zero Signup Required',
      h1: 'Free online calculators for commissions, VAT invoices, and SaaS savings.',
      lead: 'Run instant calculations straight in your browser with no account wall: model tiered sales commissions, check VAT and gross margin across currencies, and estimate your SaaS stack savings.',
      relatedModuleRoute: 'product-modules',
      relatedModuleLabel: 'Explore all 14 connected Brandyar features',
      relatedFreeRoute: 'free',
      relatedFreeLabel: 'Start free forever (1 seat on Desktop)',
      ctaHeading: 'Automate these calculations inside your live workspace.',
      ctaBody:
        'Brandyar runs tiered commission payroll, multi-currency VAT invoicing, stock deduction, and balanced double-entry accounting automatically on every order. Start offline for free today, or scale to Pro (LAN) and Cloud.',
      faqs: [
        {
          question: 'Are these online calculators completely free with no signup?',
          answer:
            'Yes. Every Brandyar utility runs locally in your browser with zero login wall, zero tracking of your financial figures, and unlimited calculations.',
        },
        {
          question: 'Do these calculators match Brandyar’s built-in software logic?',
          answer:
            'Yes. The Flat, Marginal, and Non-Marginal commission engines, regional VAT rules, and seat pricing formula mirror the exact calculations built into Brandyar.',
        },
        {
          question: 'Can I save my invoices and commission runs permanently for free?',
          answer:
            'Yes. Download Brandyar Start for Windows, macOS, or Linux to store unlimited customers, invoices, inventory movements, and payroll runs 100% offline forever for 1 user. Teams can buy a one-time perpetual Pro (LAN, 10–25 seats) license or subscribe to Cloud (10–500 seats).',
        },
      ],
    };
  }

  if (routeId === 'tool-commission') {
    if (locale === 'fa') {
      return {
        kicker: 'ابزار رایگان فروش و منابع انسانی',
        h1: 'محاسبه‌گر آنلاین پورسانت پلکانی فروش و حقوق کارشناسان.',
        lead: 'فروش ماهانه، حقوق پایه، مساعده و پله‌های پورسانت را وارد کنید تا مبلغ دقیق پورسانت به هر سه روش «نرخ ثابت»، «پلکانی تصاعدی» و «کل فروش» به همراه جدول تفکیک پله‌ها محاسبه شود.',
        relatedModuleRoute: 'module-hr-payroll',
        relatedModuleLabel: 'آشنایی با امکانات حقوق و پورسانت خودکار برندیار',
        relatedFreeRoute: 'free-crm',
        relatedFreeLabel: 'شروع با CRM رایگان و آفلاین برندیار',
        ctaHeading: 'دیگر پایان هر ماه پورسانت فروشندگان را در اکسل حساب نکنید.',
        ctaBody:
          'در برندیار، سفارش‌های تأییدشده هر کارشناس فروش مستقیم به بخش منابع انسانی وصل می‌شوند و فیش حقوقی چاپی با تفکیک پله‌های پورسانت و کسر مساعده خودکار ساخته می‌شود.',
        faqs: [
          {
            question: 'تفاوت پورسانت پلکانی تصاعدی (Marginal) با کل فروش (Non-Marginal) چیست؟',
            answer:
              'در روش پلکانی تصاعدی، فقط مازاد فروش در هر پله با درصد بالاتر محاسبه می‌شود (شبیه پلکان مالیاتی). اما در روش کل فروش، به محض اینکه فروشنده به سقف پله بالاتر برسد، کل فروش ماهانه او با درصد پله جدید ضرب می‌شود.',
          },
          {
            question: 'آیا می‌توانم هم حقوق پایه و هم پورسانت پلکانی را با هم محاسبه کنم؟',
            answer:
              'بله. می‌توانید حالت «حقوق ثابت + پورسانت» یا «فقط پورسانت» را انتخاب کنید و حتی مبلغ مساعده یا کسورات ماهانه را وارد نمایید تا خالص پرداختی دقیق نمایش داده شود.',
          },
          {
            question: 'آیا در نرم‌افزار برندیار این محاسبه به شکل خودکار انجام می‌شود؟',
            answer:
              'بله. در برندیار با محدوده مشاهده داده ۳ سطحی (فقط خودش، دپارتمان خودش، کل سازمان) دسترسی کارشناسان و مدیران تفکیک می‌شود و در پایان ماه، سیستم به‌صورت خودکار فروش‌های قطعی هر کارشناس را از CRM می‌خواند و فیش حقوقی کامل را صادر می‌کند.',
          },
          {
            question: 'آیا امکان اضافه یا کم کردن پله‌های فروش در این ابزار هست؟',
            answer:
              'بله. می‌توانید سقف فروش و درصد هر پله را دلخواه ویرایش کنید یا پله جدید اضافه و حذف نمایید تا دقیقاً با آیین‌نامه فروش شرکت شما منطبق شود.',
          },
        ],
      };
    }

    if (locale === 'de') {
      return {
        kicker: 'Kostenloser Vertriebs- & Lohnrechner',
        h1: 'Kostenloser Provisionsrechner (Fest, Progressiv & Gesamtstufe).',
        lead: 'Vergleichen Sie feste, progressive (gestaffelte) und Gesamtumsatz-Provisionen mit editierbaren Stufen, Fixgehalt und Vorschüssen — inklusive Stufenaufschlüsselung und Auszahlungsbetrag.',
        relatedModuleRoute: 'module-hr-payroll',
        relatedModuleLabel: 'Automatische Provisionsabrechnung in Brandyar entdecken',
        relatedFreeRoute: 'free-crm',
        relatedFreeLabel: 'Kostenlos mit Brandyar Start CRM beginnen',
        ctaHeading: 'Schluss mit manuellen Provisions-Tabellen am Monatsende.',
        ctaBody:
          'Brandyar übernimmt bestätigte Aufträge direkt aus dem CRM in feste, progressive oder gestaffelte Provisionspläne, zieht Vorschüsse ab und erstellt druckfertige Monatsabrechnungen.',
        faqs: [
          {
            question: 'Was ist der Unterschied zwischen progressiver Staffel und Gesamtstufe?',
            answer:
              'Bei der progressiven Staffel gilt der höhere Prozentsatz nur für den Umsatz innerhalb der jeweiligen Stufe. Bei der Gesamtstufe wird beim Überschreiten einer Schwelle der gesamte Monatsumsatz mit dem höheren Satz vergütet.',
          },
          {
            question: 'Kann ich sowohl Fixgehalt + Provision als auch reine Provision berechnen?',
            answer:
              'Ja. Schalten Sie einfach zwischen „Fixum + Provision“ und „Reine Provision“ um, passen Sie beliebig viele Stufen an und tragen Sie bei Bedarf Vorschüsse ein.',
          },
          {
            question: 'Berechnet Brandyar Provisionen automatisch aus CRM-Aufträgen?',
            answer:
              'Ja. Brandyar verknüpft CRM-Aufträge, Vertriebsverantwortung und Lohnabrechnung nativ — ohne Tabellenexporte oder Abstimmungsfehler.',
          },
        ],
      };
    }

    if (locale === 'it') {
      return {
        kicker: 'Strumento gratuito vendite e paghe',
        h1: 'Calcolatore gratuito di provvigioni vendite (Fisse, Progressive e a Scatto).',
        lead: 'Confronta provvigioni a tariffa fissa, progressive per scaglioni e a scatto sul totale con soglie modificabili, stipendio fisso e anticipi.',
        relatedModuleRoute: 'module-hr-payroll',
        relatedModuleLabel: 'Scopri le provvigioni automatiche in Brandyar',
        relatedFreeRoute: 'free-crm',
        relatedFreeLabel: 'Inizia con Brandyar Start CRM gratuito',
        ctaHeading: 'Smetti di calcolare le provvigioni commerciali a mano su Excel.',
        ctaBody:
          'Brandyar collega gli ordini confermati nel CRM alle regole provvigionali fisse o a scaglioni, sottrae gli anticipi e genera cedolini mensili pronti da stampare.',
        faqs: [
          {
            question: 'Qual è la differenza tra provvigione progressiva e a scatto sul totale?',
            answer:
              'Nel metodo progressivo la percentuale più alta si applica solo alla quota di vendite dentro quello scaglione. Nel metodo a scatto, superata la soglia, l’intero fatturato viene moltiplicato per l’aliquota superiore.',
          },
          {
            question: 'Posso simulare sia fisso + provvigione sia solo provvigione?',
            answer:
              'Sì. Puoi passare tra Fisso + Provvigione e Solo Provvigione, personalizzare gli scaglioni e inserire eventuali anticipi.',
          },
          {
            question: 'Brandyar calcola le provvigioni automaticamente dagli ordini del CRM?',
            answer:
              'Sì. Gli ordini confermati di ogni commerciale confluiscono direttamente in Risorse Umane eliminando fogli esterni e contestazioni a fine mese.',
          },
        ],
      };
    }

    if (locale === 'es') {
      return {
        kicker: 'Herramienta gratuita de ventas y nómina',
        h1: 'Calculadora gratuita de comisiones de ventas (Fija, Progresiva y Total).',
        lead: 'Compara comisiones a tarifa fija, progresivas por tramos y de escalón sobre el total con tramos editables, salario base y anticipos.',
        relatedModuleRoute: 'module-hr-payroll',
        relatedModuleLabel: 'Descubrir la nómina de comisiones automática de Brandyar',
        relatedFreeRoute: 'free-crm',
        relatedFreeLabel: 'Empezar con Brandyar Start CRM gratis',
        ctaHeading: 'Deja de cuadrar comisiones de ventas a mano en hojas de cálculo.',
        ctaBody:
          'Brandyar toma los pedidos confirmados del CRM, aplica reglas fijas o escalonadas, descuenta anticipos y genera recibos mensuales detallados automáticamente.',
        faqs: [
          {
            question: '¿Qué diferencia hay entre comisión progresiva y de escalón sobre el total?',
            answer:
              'En la progresiva cada porcentaje se aplica solo al volumen dentro de ese tramo. En la de escalón total, al superar un umbral, toda la venta del mes se calcula con el porcentaje superior.',
          },
          {
            question: '¿Puedo calcular tanto salario base + comisión como solo comisión?',
            answer:
              'Sí. Cambia entre Base + Comisión o Solo Comisión, edita los tramos que necesites y añade anticipos para ver el neto exacto.',
          },
          {
            question: '¿Automatiza Brandyar estas comisiones desde el CRM?',
            answer:
              'Sí. Brandyar enlaza pedidos del CRM, cartera por comercial y nómina de forma nativa sin exportar hojas ni perder horas cada mes.',
          },
        ],
      };
    }

    return {
      kicker: 'Free Sales & Payroll Utility',
      h1: 'Free Tiered Sales Commission Calculator (Flat, Marginal & Non-Marginal).',
      lead: 'Compare Flat Rate, Marginal (progressive), and Non-Marginal (cliff) commission structures with editable brackets, base salary, and salary advances. See the exact tier breakdown and net payslip instantly.',
      relatedModuleRoute: 'module-hr-payroll',
      relatedModuleLabel: 'Explore Brandyar Automated Commission Payroll',
      relatedFreeRoute: 'free-crm',
      relatedFreeLabel: 'Start with Brandyar Start Offline CRM',
      ctaHeading: 'Stop reconciling rep commissions manually in spreadsheets.',
      ctaBody:
        'Brandyar pulls confirmed sales directly from your CRM into Flat, Marginal, or Non-Marginal payroll rules, deducts salary advances, and prints itemized monthly payslips automatically.',
      faqs: [
        {
          question: 'What is the difference between Marginal and Non-Marginal tiered commission?',
          answer:
            'With Marginal (progressive) tiers, only the revenue inside each bracket earns that bracket’s higher rate. With Non-Marginal (cliff) tiers, once a rep crosses a threshold, their entire sales total is multiplied by the higher tier rate.',
        },
        {
          question: 'Can I model both Pure Commission and Base Salary + Commission?',
          answer:
            'Yes. Toggle between Base + Commission and Pure Commission, customize as many tiers as needed, and include optional salary advances to preview exact net payout.',
        },
        {
          question: 'Does Brandyar automate tiered commissions directly from CRM orders?',
          answer:
            'Yes. Brandyar connects CRM orders, sales rep ownership, and HR Payroll natively, eliminating spreadsheet exports and calculation disputes at month-end.',
        },
        {
          question: 'Is my compensation data sent to any server when using this tool?',
          answer:
            'No. Everything computes locally inside your browser and nothing is stored or transmitted.',
        },
      ],
    };
  }

  if (routeId === 'tool-invoice-vat') {
    if (locale === 'fa') {
      return {
        kicker: 'ابزار رایگان حسابداری و فروش',
        h1: 'محاسبه‌گر آنلاین مالیات ارزش‌افزوده، فاکتور رسمی و حاشیه سود.',
        lead: 'ارزش‌افزوده ۱۰ درصد (یا هر نرخ دلخواه)، تخفیف، استخراج معکوس مالیات از مبلغ نهایی و سود ناخالص فاکتورهای چندقلمی را بدون خطای گرد کردن محاسبه کنید.',
        relatedModuleRoute: 'module-checks-moadian',
        relatedModuleLabel: 'آشنایی با صدور فاکتور، چک صیادی و سامانه مؤدیان برندیار',
        relatedFreeRoute: 'free-accounting',
        relatedFreeLabel: 'دانلود نرم‌افزار حسابداری دوبل رایگان برندیار',
        ctaHeading: 'فاکتور رسمی، کسر انبار و سند حسابداری دوبل را با یک کلیک ثبت کنید.',
        ctaBody:
          'در برندیار هر فاکتور به‌صورت خودکار ارزش‌افزوده را محاسبه می‌کند، موجودی انبار را کم می‌کند، شناسه ۲۲ کاراکتری سامانه مؤدیان را آماده می‌سازد و سند تراز دوبل می‌زند.',
        faqs: [
          {
            question: 'محاسبه معکوس ارزش‌افزوده (استخراج مالیات از مبلغ کل) چطور کار می‌کند؟',
            answer:
              'وقتی قیمت نهایی به مشتری را شامل مالیات توافق کرده‌اید (مثلاً ۱۱ میلیون تومان با ۱۰ درصد ارزش‌افزوده)، حالت معکوس مبلغ کل را بر ۱.۱۰ تقسیم می‌کند تا مبلغ پایه خالص (۱۰ میلیون) و سهم دقیق ارزش‌افزوده (۱ میلیون) جدا شود.',
          },
          {
            question: 'نرخ مالیات بر ارزش‌افزوده در این ابزار قابل تغییر است؟',
            answer:
              'بله. پیش‌فرض ابزار روی نرخ رسمی ۱۰ درصد تنظیم شده است، اما می‌توانید با یک کلیک نرخ ۰ درصد (کالاهای معاف)، ۹ درصد یا هر درصد دلخواه را وارد کنید.',
          },
          {
            question: 'تفاوت حاشیه سود (Margin) و درصد افزایش قیمت (Markup) چیست؟',
            answer:
              'حاشیه سود نسبت سود خالص به قیمت فروش است، اما درصد افزایش قیمت نسبت سود به بهای تمام‌شده خرید است. این ماشین‌حساب هر دو عدد را برای کل فاکتور به شما نشان می‌دهد.',
          },
          {
            question: 'چطور می‌توانم فاکتورهای رسمی را با تقویم شمسی و نگهداری سوابق صادر کنم؟',
            answer:
              'نسخه رایگان برندیار برای ۱ کاربر آفلاین برای همیشه رایگان است و صدور نامحدود فاکتور با تقویم شمسی، دفتر چک صیادی و ۱۲ بخش حسابداری دوبل را در اختیار شما می‌گذارد. برای کار تیمی روی شبکه دفتر می‌توانید لایسنس دائمی پرو (LAN) تهیه کنید.',
          },
        ],
      };
    }

    if (locale === 'de') {
      return {
        kicker: 'Kostenloser Buchhaltungs- & Faktura-Rechner',
        h1: 'Kostenloser MwSt-, Rechnungs- und Margenrechner.',
        lead: 'Erstellen Sie mehrzeilige Rechnungen in EUR, USD, GBP, AED oder SAR mit 1-Klick-Steuersätzen (19 % DE, 20 % AT/EU, Reverse Charge 0 %), Netto-/Brutto-Umrechnung sowie Rohgewinn und Marge.',
        relatedModuleRoute: 'module-global-invoicing',
        relatedModuleLabel: 'PEPPOL UBL XML & E-Rechnung in Brandyar ansehen',
        relatedFreeRoute: 'free-accounting',
        relatedFreeLabel: 'Kostenlose doppelte Buchführung (Start) laden',
        ctaHeading: 'Jede Rechnung automatisch verbuchen und schneller bezahlt werden.',
        ctaBody:
          'Brandyar erzeugt PEPPOL BIS 3.0 UBL-XML-Rechnungen, PDF-Belege und Stripe-/PayPal-Zahlungslinks und aktualisiert Lager und Hauptbuch gleichzeitig.',
        faqs: [
          {
            question: 'Wie funktioniert die Rückwärtsrechnung der Mehrwertsteuer?',
            answer:
              'Wenn ein Bruttopreis inklusive Steuer vereinbart ist (z. B. 1.190 € inkl. 19 % MwSt), teilt der Rückwärtsmodus durch 1,19 und ermittelt exakt 1.000 € Netto und 190 € MwSt.',
          },
          {
            question: 'Was ist der Unterschied zwischen Marge und Aufschlag (Markup)?',
            answer:
              'Die Marge ist der Anteil des Rohgewinns am Nettoverkaufspreis, während der Aufschlag den Gewinn ins Verhältnis zum Einkaufspreis setzt. Der Rechner zeigt beide Werte sofort an.',
          },
          {
            question: 'Kann Brandyar echte PEPPOL-E-Rechnungen erstellen?',
            answer:
              'Ja. Brandyar exportiert PEPPOL BIS 3.0 UBL 2.1 XML inklusive EU-Reverse-Charge und verbucht jede Rechnung automatisch in der doppelten Buchführung.',
          },
        ],
      };
    }

    if (locale === 'it') {
      return {
        kicker: 'Strumento gratuito contabilità e fatture',
        h1: 'Calcolatore gratuito di IVA, margine e fatture multivaluta.',
        lead: 'Crea fatture multiriga in EUR, USD, GBP, AED o SAR con aliquote rapide (22 % IT, Reverse Charge 0 %, 19 % DE, 21 % ES), calcolo diretto o scorporo IVA e margine lordo in tempo reale.',
        relatedModuleRoute: 'module-global-invoicing',
        relatedModuleLabel: 'Scopri PEPPOL UBL XML e fatturazione internazionale',
        relatedFreeRoute: 'free-accounting',
        relatedFreeLabel: 'Scarica Brandyar Start Contabilità gratuita',
        ctaHeading: 'Trasforma ogni fattura in scritture bilanciate e incassi più rapidi.',
        ctaBody:
          'Brandyar genera fatture PDF, file PEPPOL BIS 3.0 UBL XML e link Stripe/PayPal aggiornando automaticamente magazzino e Libro Mastro.',
        faqs: [
          {
            question: 'Come funziona lo scorporo IVA dal totale lordo?',
            answer:
              'Quando concordi un prezzo IVA inclusa (es. 1.220 € con IVA al 22 %), la modalità Scorporo divide per 1,22 separando esattamente imponibile (1.000 €) e IVA (220 €).',
          },
          {
            question: 'Che differenza c’è tra Margine lordo e Ricarico (Markup)?',
            answer:
              'Il margine è il rapporto tra profitto e prezzo netto di vendita; il ricarico è il rapporto tra profitto e costo di acquisto. Questo calcolatore mostra entrambi.',
          },
          {
            question: 'Brandyar emette fatture elettroniche conformi PEPPOL?',
            answer:
              'Sì. Brandyar esporta PEPPOL BIS 3.0 UBL 2.1 XML con Reverse Charge UE e collega ogni fattura alla contabilità in partita doppia.',
          },
        ],
      };
    }

    if (locale === 'es') {
      return {
        kicker: 'Herramienta gratuita de facturación y contabilidad',
        h1: 'Calculadora gratuita de IVA, margen de beneficio y facturas multidivisa.',
        lead: 'Calcula facturas multilínea en EUR, USD, GBP, AED o SAR con tipos rápidos (21 % ES, inversión del sujeto pasivo 0 %, 19 % DE, 22 % IT), IVA directo o inverso y margen bruto en vivo.',
        relatedModuleRoute: 'module-global-invoicing',
        relatedModuleLabel: 'Ver PEPPOL UBL XML y facturación internacional',
        relatedFreeRoute: 'free-accounting',
        relatedFreeLabel: 'Descargar Brandyar Start Contabilidad gratis',
        ctaHeading: 'Convierte cada factura en contabilidad cuadrada y cobros rápidos.',
        ctaBody:
          'Brandyar genera PDF, XML PEPPOL BIS 3.0 UBL y enlaces de pago Stripe/PayPal mientras actualiza automáticamente almacén y Libro Mayor.',
        faqs: [
          {
            question: '¿Cómo funciona el cálculo inverso de IVA (extraer IVA del total)?',
            answer:
              'Cuando acuerdas un precio final con IVA incluido (por ejemplo 1.210 € con 21 % de IVA), el modo Inverso divide entre 1,21 para separar la base imponible (1.000 €) y el IVA (210 €).',
          },
          {
            question: '¿Qué diferencia hay entre Margen bruto y Recargo (Markup)?',
            answer:
              'El margen divide el beneficio entre el precio neto de venta, mientras que el recargo lo divide entre el coste unitario. La calculadora muestra ambos indicadores al instante.',
          },
          {
            question: '¿Puede Brandyar emitir facturas electrónicas PEPPOL?',
            answer:
              'Sí. Brandyar genera archivos PEPPOL BIS 3.0 UBL 2.1 XML con inversión del sujeto pasivo UE y asientos automáticos en partida doble.',
          },
        ],
      };
    }

    return {
      kicker: 'Free Accounting & Billing Utility',
      h1: 'Free VAT, Profit Margin & Multi-Currency Invoice Calculator.',
      lead: 'Build multi-line invoices in USD, EUR, GBP, AED, or SAR with one-click regional tax presets (EU VAT, Reverse Charge 0%, KSA 15%, UAE 5%), forward or reverse VAT extraction, and live gross profit margin.',
      relatedModuleRoute: 'module-global-invoicing',
      relatedModuleLabel: 'Explore PEPPOL UBL XML, ZATCA QR & Global Invoicing',
      relatedFreeRoute: 'free-accounting',
      relatedFreeLabel: 'Download Brandyar Start Double-Entry Accounting',
      ctaHeading: 'Turn every invoice into balanced books and faster online settlement.',
      ctaBody:
        'Brandyar generates PEPPOL BIS 3.0 UBL XML, ZATCA TLV QR codes, and Stripe/PayPal payment links while automatically updating inventory and your General Ledger.',
      faqs: [
        {
          question: 'How does Reverse VAT calculation work?',
          answer:
            'When you quote a tax-inclusive gross total (for example €1,200 including 20% VAT), Reverse mode divides by 1.20 to extract the exact net revenue (€1,000) and VAT portion (€200) cleanly.',
        },
        {
          question: 'Does this tool calculate both Gross Margin and Markup?',
          answer:
            'Yes. Enter your unit cost alongside each line item’s selling price to see total gross profit, Gross Margin % (profit divided by revenue), and Markup % (profit divided by cost).',
        },
        {
          question: 'Which regional VAT presets are included?',
          answer:
            'You can pick one-click presets for EU Reverse Charge (0%), UAE VAT (5%), US Sales Tax (8.25%), KSA ZATCA VAT (15%), Germany VAT (19%), and UK/EU Standard VAT (20%), or enter any custom rate.',
        },
        {
          question: 'Can Brandyar issue real compliant e-invoices automatically?',
          answer:
            'Yes. Brandyar creates branded PDF invoices, PEPPOL BIS 3.0 UBL 2.1 XML files, Saudi ZATCA TLV QR codes, and online Stripe/PayPal payment links directly linked to double-entry accounting.',
        },
      ],
    };
  }

  // tool-stack-savings
  if (locale === 'fa') {
    return {
      kicker: 'ابزار رایگان مدیریت هزینه کسب‌وکار',
      h1: 'محاسبه‌گر صرفه‌جویی جایگزینی نرم‌افزارهای پراکنده با برندیار.',
      lead: 'نرم‌افزارهایی که الان جداگانه برای آن‌ها اشتراک می‌دهید را تیک بزنید و تعداد اعضای تیم را انتخاب کنید تا هزینه واقعی ماهانه، سالانه و زمان هدررفته برای دوباره‌کاری در برابر برندیار محاسبه شود.',
      relatedModuleRoute: 'compare-all-in-one',
      relatedModuleLabel: 'مقایسه کامل سیستم یکپارچه در برابر نرم‌افزارهای جدا',
      relatedFreeRoute: 'pricing',
      relatedFreeLabel: 'مشاهده تعرفه شفاف و ۳۰ روز تست رایگان ابری',
      ctaHeading: 'یک نرم‌افزار منظم به جای ۵ اشتراک و ۱۰ فایل اکسل.',
      ctaBody:
        'رایگان و آفلاین را همین امروز روی دسکتاپ شروع کنید؛ و با رشد تیم، روی شبکه دفتر (پرو (LAN)، ۱۰ تا ۲۵ کاربر) یا کلود (۱۰ تا ۵۰۰ کاربر با ۳۰ روز تست رایگان) مقیاس‌پذیر شوید.',
      faqs: [
        {
          question: 'چطور هزینه برندیار در این محاسبه‌گر به دست می‌آید؟',
          answer:
            'برای ۱ کاربر آفلاین (رایگان) هزینه دقیقاً صفر تومان است. برای تیم‌های ۱۰ تا ۲۵ نفره روی شبکه داخلی دفتر، لایسنس دائمی و یک‌بار پرداخت پرو (LAN) محاسبه می‌شود (شامل ۱ سال آپدیت رایگان و تمدید اختیاری ۲۵٪ سالانه) و برای کلود (۱۰ تا ۵۰۰ کاربر) اشتراک شفاف «پلن پایه + کاربر اضافه» (همراه با ۲ ماه رایگان در خرید سالانه) نمایش داده می‌شود. برای استقرار اختصاصی (Self-Hosted)، قیمت‌گذاری توافقی است و با تماس با ما پیشنهاد اختصاصی دریافت می‌کنید.',
        },
        {
          question: 'منظور از ساعات دوباره‌کاری صرفه‌جویی‌شده چیست؟',
          answer:
            'وقتی CRM، انبار، حسابداری و سایت فروشگاهی جدا هستند، تیم شما هر هفته ساعت‌ها وقت صرف کپی کردن فاکتورها، چک کردن موجودی، رفع مغایرت اکسل و محاسبه دستی پورسانت می‌کند. در سیستم یکپارچه این مراحل خودکار انجام می‌شوند.',
        },
        {
          question: 'اگر نخواهم همه امکانات هم‌زمان در منو شلوغ باشند چه؟',
          answer:
            'در برندیار هر بخشی را که نیاز ندارید می‌توانید با یک کلیک خاموش کنید تا فقط امکانات ضروری در منوی تیمتان دیده شوند و هر زمان خواستید بدون هزینه اضافه روشنشان کنید.',
        },
      ],
    };
  }

  if (locale === 'de') {
    return {
      kicker: 'Kostenloser Konsolidierungsrechner',
      h1: 'SaaS-Einsparungsrechner: Getrennte Tools vs. Brandyar.',
      lead: 'Wählen Sie die Einzel-Abos aus, die Ihr Unternehmen derzeit bezahlt, und stellen Sie Ihre Teamgröße ein, um jährliche Softwarekosten und eingesparte Arbeitsstunden direkt mit Brandyar zu vergleichen.',
      relatedModuleRoute: 'compare-spreadsheets',
      relatedModuleLabel: 'Wie Brandyar getrennte Tools ersetzt',
      relatedFreeRoute: 'pricing',
      relatedFreeLabel: 'Transparente Preise von Brandyar ansehen',
      ctaHeading: 'Ersetzen Sie fünf getrennte Abos durch eine ruhige Plattform.',
      ctaBody:
        'Starten Sie heute kostenlos für 0 € auf dem Desktop (Start) und erweitern Sie nahtlos auf Pro (LAN, 10–25 Nutzer) oder Cloud (10–500 Nutzer, 30 Tage gratis).',
      faqs: [
        {
          question: 'Wie werden die Kosten von Brandyar hier berechnet?',
          answer:
            'Für 1 lokalen Nutzer auf dem Desktop (Start) kostet Brandyar dauerhaft 0 €. Für 10–25 Nutzer im Büronetzwerk wird Pro (LAN) und für die Cloud (10–500 Nutzer) die transparente Formel „Grundpaket + Zusatzplätze“ (inkl. 2 Gratismonaten bei Jahreszahlung) angewendet.',
        },
        {
          question: 'Warum zeigt der Rechner eingesparte Arbeitsstunden?',
          answer:
            'Getrennte Tools verursachen nicht nur Lizenzkosten: Teams verlieren jede Woche Stunden durch doppelte Erfassung zwischen CRM, Lager, Shop, Buchhaltung und Provisionslisten.',
        },
        {
          question: 'Müssen wir alle 14 Bereiche sofort aktivieren?',
          answer:
            'Nein. Sie blenden nicht benötigte Bereiche einfach aus und schalten sie später ohne Aufpreis wieder ein.',
        },
      ],
    };
  }

  if (locale === 'it') {
    return {
      kicker: 'Strumento gratuito di ottimizzazione costi',
      h1: 'Calcolatore di risparmio SaaS: strumenti separati vs Brandyar.',
      lead: 'Seleziona gli abbonamenti che la tua azienda paga oggi e imposta la dimensione del team per confrontare la spesa annua e le ore di lavoro manuale rispetto a Brandyar.',
      relatedModuleRoute: 'compare-spreadsheets',
      relatedModuleLabel: 'Scopri come Brandyar sostituisce strumenti scollegati',
      relatedFreeRoute: 'pricing',
      relatedFreeLabel: 'Esplora i prezzi trasparenti di Brandyar',
      ctaHeading: 'Sostituisci cinque abbonamenti separati con un’unica piattaforma.',
      ctaBody:
        'Inizia gratis a 0 € su Desktop (Start) e scala in Rete d’ufficio Pro (LAN, 10–25 utenti) o Cloud (10–500 utenti, 30 giorni di prova gratuita).',
      faqs: [
        {
          question: 'Come viene calcolato il costo di Brandyar in questo confronto?',
          answer:
            'Per 1 utente locale (Start) Brandyar costa 0 € per sempre. Per 10–25 utenti in LAN viene applicato il listino Pro (LAN), mentre per Cloud (10–500 utenti) si usa la formula trasparente Base + utenti extra con 2 mesi gratis sul piano annuale.',
        },
        {
          question: 'Perché il calcolatore include le ore di lavoro recuperate?',
          answer:
            'Il costo degli strumenti separati non è solo l’abbonamento: ogni settimana il team perde ore a copiare fatture, correggere giacenze e riconciliare provvigioni su Excel.',
        },
        {
          question: 'Dobbiamo attivare subito tutti i 14 moduli?',
          answer:
            'No. Puoi attivare solo ciò che ti serve oggi e abilitare nuovi moduli in qualsiasi momento senza costi aggiuntivi.',
        },
      ],
    };
  }

  if (locale === 'es') {
    return {
      kicker: 'Herramienta gratuita de ahorro SaaS',
      h1: 'Calculadora de ahorro: herramientas dispersas vs. Brandyar.',
      lead: 'Marca las suscripciones que tu empresa paga actualmente y ajusta el tamaño de tu equipo para comparar el gasto anual y las horas de trabajo duplicado frente a Brandyar.',
      relatedModuleRoute: 'compare-spreadsheets',
      relatedModuleLabel: 'Ver cómo Brandyar sustituye herramientas desconectadas',
      relatedFreeRoute: 'pricing',
      relatedFreeLabel: 'Ver precios transparentes de Brandyar',
      ctaHeading: 'Sustituye cinco suscripciones distintas por una plataforma clara.',
      ctaBody:
        'Empieza gratis por 0 € en Desktop (Start) y escala a Red de oficina Pro (LAN, 10–25 usuarios) o Cloud (10–500 usuarios, 30 días de prueba gratis).',
      faqs: [
        {
          question: '¿Cómo se calcula el coste de Brandyar en esta comparativa?',
          answer:
            'Con 1 usuario local (Start) Brandyar cuesta 0 € para siempre. Para 10–25 usuarios en LAN se aplica Pro (LAN) y para Cloud (10–500 usuarios) la fórmula clara de plan base más usuarios extra con 2 meses gratis en pago anual.',
        },
        {
          question: '¿Por qué se incluyen las horas ahorradas al año?',
          answer:
            'Las licencias son solo una parte del coste: cuando CRM, almacén, tienda y contabilidad están separados, el equipo pierde horas cada semana copiando datos y cuadrando hojas de cálculo.',
        },
        {
          question: '¿Tenemos que activar las 14 áreas desde el primer día?',
          answer:
            'No. Puedes dejar visibles solo los módulos que necesitas hoy y activar los demás cuando quieras sin cargos extra.',
        },
      ],
    };
  }

  return {
    kicker: 'Free SaaS Consolidation Utility',
    h1: 'SaaS Stack Consolidation & Annual Savings Calculator.',
    lead: 'Select the disconnected apps your business currently pays for and set your team size to compare total annual subscription spend and manual reconciliation hours against Brandyar.',
    relatedModuleRoute: 'compare-spreadsheets',
    relatedModuleLabel: 'See how Brandyar replaces disconnected tools',
    relatedFreeRoute: 'pricing',
    relatedFreeLabel: 'Inspect Brandyar transparent seat pricing',
    ctaHeading: 'Replace five disconnected subscriptions with one calm platform.',
    ctaBody:
      'Start offline for free today at $0 on Start, buy a perpetual Pro (LAN, 10–25 seats) license for your office, or subscribe to Cloud (10–500 seats, 30-day free trial).',
    faqs: [
      {
        question: 'How is Brandyar’s cost calculated in this comparison?',
        answer:
          'When you work solo offline (1 seat on Start), Brandyar costs $0 forever. For 10–25 seat Office LAN teams, one-time perpetual Pro (LAN) pricing is shown (with 1 year free updates and optional 25%/yr renewal). For Cloud (10–500 seats), this calculator applies Brandyar’s Base + Extra Seat formula including 2 months free on annual billing. For Self-Hosted Enterprise deployments, pricing is custom—contact us for a tailored proposal.',
      },
      {
        question: 'Why does the calculator include manual reconciliation hours?',
        answer:
          'Paying separate bills is only half the cost of fragmented tools. Teams also lose hours every week re-entering CRM deals into accounting, fixing broken store inventory sync, and manually calculating sales commissions.',
      },
      {
        question: 'Do we have to turn on all 14 features right away?',
        answer:
          'No. Brandyar lets you toggle any feature section on or off anytime without extra per-app fees, so your workspace stays clean as your company grows.',
      },
    ],
  };
}
