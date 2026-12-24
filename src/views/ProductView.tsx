import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, Terminal } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { ProductFrame } from '../components/ProductFrame';
import {
  AI_COPILOT_TOOLS,
  ARCHITECTURE_STATS,
  AUTOMATION_ACTIONS,
  AUTOMATION_TRIGGERS,
  CLOUD_APP_URL,
  CONNECTED_FLOW_STEPS,
  MCP_TOOLS,
  MODULES_INVENTORY,
  ONBOARDING_TEMPLATES,
  STOREFRONT_THEMES,
} from '../data/content';
import { pickLocale, type LocalizedRecord, type RouteId, type SupportedLocale } from '../i18n/config';

type ProductRouteId =
  | 'product-overview'
  | 'product-modules'
  | 'product-automation'
  | 'product-ai'
  | 'product-integrations';

interface ProductViewProps {
  locale: SupportedLocale;
  routeId: ProductRouteId;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

const PRODUCT_TABS: { id: ProductRouteId; label: LocalizedRecord<string> }[] = [
  {
    id: 'product-overview',
    label: { fa: 'نمای کلی', en: 'Overview', de: 'Überblick', it: 'Panoramica', es: 'Resumen' },
  },
  {
    id: 'product-modules',
    label: { fa: 'امکانات', en: 'Features', de: 'Funktionen', it: 'Funzionalità', es: 'Funciones' },
  },
  {
    id: 'product-automation',
    label: { fa: 'اتوماسیون', en: 'Automation', de: 'Automatisierung', it: 'Automazione', es: 'Automatización' },
  },
  {
    id: 'product-ai',
    label: { fa: 'هوش مصنوعی و MCP', en: 'AI & MCP', de: 'KI & MCP', it: 'IA & MCP', es: 'IA y MCP' },
  },
  {
    id: 'product-integrations',
    label: { fa: 'یکپارچه‌سازی‌ها', en: 'Integrations', de: 'Integrationen', it: 'Integrazioni', es: 'Integraciones' },
  },
];

interface AiHighlightCard {
  icon: typeof Lock;
  label: string;
  title: string;
  body: string;
}

interface IntegrationGroup {
  kicker: string;
  title: string;
  items: string[];
}

const AI_CARDS_BY_LOCALE: Record<SupportedLocale, AiHighlightCard[]> = {
  fa: [
    {
      icon: Lock,
      label: 'حفظ حریم اطلاعات',
      title: 'رعایت کامل محدوده مشاهده داده ۳ سطحی',
      body: 'اگر نقش یا کاربری روی «فقط خودش» یا «دپارتمان خودش» تنظیم شده باشد، از طریق دستیار هوشمند هم دقیقاً همان محدودیت ۳ سطحی روی سرور اعمال می‌شود و به اطلاعات سایر دپارتمان‌ها دسترسی نخواهد داشت.',
    },
    {
      icon: Terminal,
      label: 'نسخه سازمانی',
      title: 'سرور بومی JSON-RPC MCP',
      body: 'اتصال استاندارد Claude Desktop، Cursor و ابزارهای هوشمند شرکت به ۶ ابزار زنده فضای کاری با کلیدهای API دارای مجوز محدود.',
    },
    {
      icon: Check,
      label: 'نسخه دسکتاپ آفلاین',
      title: 'کاملاً آفلاین و محلی',
      body: 'در نسخه دسکتاپ آفلاین و شبکه داخلی دفتر هیچ اطلاعاتی به سرورهای هوش مصنوعی ارسال نمی‌شود تا حریم شرکت صددرصد محفوظ بماند.',
    },
  ],
  en: [
    {
      icon: Lock,
      label: 'Zero Permission Bypass',
      title: '3-Level Data Scope Enforcement',
      body: 'Whether a user is scoped to "Own Records", "Own HR Department", or "All Organization", every conversational AI Copilot query is strictly server-filtered and logged in the Audit Trail.',
    },
    {
      icon: Terminal,
      label: 'Enterprise Edition',
      title: 'Native JSON-RPC MCP Server',
      body: 'Connect Claude Desktop, Cursor, or custom enterprise agents to 6 live workspace tools authenticated via Scoped API Keys.',
    },
    {
      icon: Check,
      label: 'Offline Desktop Privacy',
      title: 'Cleanly Gated in Local Editions',
      body: 'In Offline Desktop and Office LAN modes, zero business records ever leave your local machine for external AI inference.',
    },
  ],
  de: [
    {
      icon: Lock,
      label: 'Kein Umgehen von Rechten',
      title: '3-Stufen-Datenschutz auf dem Server',
      body: 'Ob ein Benutzer auf „Eigene Einträge“, „Eigene Abteilung“ oder „Gesamtes Unternehmen“ beschränkt ist: jede Anfrage an den KI-Copilot wird serverseitig gefiltert und im Audit-Log protokolliert.',
    },
    {
      icon: Terminal,
      label: 'Enterprise-Edition',
      title: 'Nativer JSON-RPC-MCP-Server',
      body: 'Verbinden Sie Claude Desktop, Cursor oder eigene Unternehmens-Agenten über berechtigte API-Schlüssel mit 6 Live-Werkzeugen Ihres Arbeitsbereichs.',
    },
    {
      icon: Check,
      label: 'Lokaler Datenschutz',
      title: 'In lokalen Editionen strikt getrennt',
      body: 'Auf dem Offline-Desktop und im Büronetzwerk (LAN) verlassen keinerlei Geschäftsdaten Ihren Computer für externe KI-Anfragen.',
    },
  ],
  it: [
    {
      icon: Lock,
      label: 'Nessun aggiramento dei permessi',
      title: 'Visibilità dati a 3 livelli lato server',
      body: 'Che un utente sia limitato a «Propri dati», «Proprio reparto» o «Tutta l’azienda», ogni richiesta al Copilot IA è filtrata sul server e registrata nel registro di controllo.',
    },
    {
      icon: Terminal,
      label: 'Edizione Enterprise',
      title: 'Server MCP JSON-RPC nativo',
      body: 'Collega Claude Desktop, Cursor o agenti aziendali personalizzati a 6 strumenti live del workspace autenticati tramite chiavi API con permessi mirati.',
    },
    {
      icon: Check,
      label: 'Privacy desktop offline',
      title: 'Escluso nelle edizioni locali',
      body: 'Nelle modalità Desktop offline e Rete d’ufficio (LAN), nessun dato aziendale lascia mai il tuo computer verso servizi IA esterni.',
    },
  ],
  es: [
    {
      icon: Lock,
      label: 'Sin saltar permisos',
      title: 'Privacidad de datos en 3 niveles',
      body: 'Tanto si un usuario ve solo «Sus registros», «Su departamento» o «Toda la empresa», cada consulta al Copiloto IA se filtra en el servidor y queda registrada en la auditoría.',
    },
    {
      icon: Terminal,
      label: 'Edición Enterprise',
      title: 'Servidor MCP JSON-RPC nativo',
      body: 'Conecta Claude Desktop, Cursor o agentes internos a 6 herramientas activas de tu espacio de trabajo mediante claves API con permisos acotados.',
    },
    {
      icon: Check,
      label: 'Privacidad local',
      title: 'Aislado en ediciones locales',
      body: 'En Desktop offline y Red de oficina (LAN), ningún dato empresarial sale de tu equipo hacia servicios externos de IA.',
    },
  ],
};

const INTEGRATIONS_BY_LOCALE: Record<SupportedLocale, IntegrationGroup[]> = {
  fa: [
    {
      kicker: 'درگاه پرداخت آنلاین ایران',
      title: 'درگاه پرداخت زیبال (شتاب) و لینک پرداخت فاکتور',
      items: [
        'اتصال مستقیم به درگاه پرداخت آنلاین زیبال با محاسبه دقیق ریالی و تومانی بدون خطای گرد کردن',
        'ساخت لینک پرداخت آنلاین روی هر فاکتور و ثبت خودکار سند دریافت در خزانه‌داری و دفتر کل',
        'پرداخت اینترنتی سفارش‌های فروشگاه آنلاین و تسویه فاکتورها توسط مشتری در پنل مشتریان',
      ],
    },
    {
      kicker: 'مالیات، سامانه مؤدیان و چک صیادی',
      title: 'شناسه ۲۲ کاراکتری مؤدیان، شاپرک و تقویم شمسی',
      items: [
        'ساخت شناسه مالیاتی ۲۲ کاراکتری استاندارد سامانه مؤدیان (الگوریتم Verhoeff) و نگهداری شناسه حافظه مالیاتی',
        'پیگیری مرحله‌به‌مرحله وضعیت فاکتور الکترونیک (پیش‌نویس، آماده، ارسال‌شده، تأییدشده، ردشده) همراه با کد اقتصادی و شناسه ملی',
        'دفتر چک صیادی با ۶ وضعیت کامل (ثبت‌شده، در بانک، پاس‌شده، برگشتی، خرج‌شده، ابطال) و تقویم کامل شمسی',
      ],
    },
    {
      kicker: 'توسعه‌دهندگان، وب‌هوک و MCP',
      title: 'کلیدهای API، وب‌هوک n8n و ۶ ابزار MCP',
      items: [
        'کلیدهای API با سطح دسترسی محدود و قابلیت غیرفعال‌سازی یک‌کلیک در نسخه سازمانی',
        'سرور بومی JSON-RPC MCP با ۶ ابزار زنده برای اتصال Claude Desktop، Cursor و عامل‌های هوشمند شرکت',
        '۵ رویداد وب‌هوک برای اتصال به n8n، سرویس‌های پیامکی و نرم‌افزارهای داخلی + فرم عمومی جذب سرنخ',
      ],
    },
    {
      kicker: 'زیرساخت، فایل‌ها و انتقال اطلاعات',
      title: 'استقرار اختصاصی، دامنه اختصاصی و انتقال کلود و دسکتاپ',
      items: [
        'استقرار اختصاصی روی زیرساخت خودتان یا هر مدل متناسب با نیاز سازمان شما',
        'نگهداری فایل‌ها در فضای اختصاصی شرکت + تنظیم قالب ایمیل‌های اختصاصی',
        'اتصال دامنه اختصاصی برای فروشگاه اینترنتی ۵ قالبه و انتقال دوطرفه اطلاعات بین نسخه ابری و آفلاین',
      ],
    },
  ],
  en: [
    {
      kicker: 'Global Payment Gateways',
      title: 'Stripe & PayPal Settlement + Multi-Currency FX',
      items: [
        'Native Stripe and PayPal gateways supporting USD, EUR, GBP, AED, SAR, TRY, CAD & AUD',
        'Exact-cent storage with configurable FX rates posting realized FX Gain/Loss journals automatically',
        'Public online invoice payment links and Customer Portal checkout posting directly to General Ledger',
      ],
    },
    {
      kicker: 'Regional E-Invoicing & Tax Compliance',
      title: 'PEPPOL BIS 3.0 UBL XML, EU VAT & ZATCA QR',
      items: [
        'Server-side PEPPOL BIS Billing 3.0 (UBL 2.1 XML) export with supplier/buyer VAT IDs and EU Reverse Charge',
        'Saudi ZATCA Phase 1/2 ready TLV Base64 QR code generator (Seller, VAT, Timestamp, Total, VAT Total)',
        'Preconfigured country profiles (DE, GB, FR, NL, US, CA, AU, SG, AE, SA, TR, QA, OM) with TRN & tax rules',
      ],
    },
    {
      kicker: 'Developer, Webhook & Agent Interfaces',
      title: 'Scoped API Keys, n8n/Zapier Webhooks & 6 MCP Tools',
      items: [
        'Scoped API Keys revocable in one click, audited across every programmatic request',
        'Native 6-tool JSON-RPC MCP Server connecting Claude Desktop, Cursor, and enterprise AI workflows',
        '5 automation event triggers firing JSON webhooks to n8n, Zapier, or Slack + Public Lead Form API',
      ],
    },
    {
      kicker: 'Infrastructure, Storage & Sovereignty',
      title: 'Self-Hosted Enterprise, Custom Domains & Transfers',
      items: [
        'Self-hosted or any deployment setup tailored to your organization with full ownership',
        'Dedicated file storage and custom branded notification templates',
        'Custom domain mapping with dynamic server-injected SEO and bidirectional Cloud ↔ Offline transfers',
      ],
    },
  ],
  de: [
    {
      kicker: 'Zahlungsanbieter & Währungen',
      title: 'Stripe & PayPal + Mehrwährungs-Buchhaltung',
      items: [
        'Native Integration von Stripe und PayPal für EUR, USD, GBP, CHF, AED, SAR, CAD & AUD',
        'Cent-genaue Speicherung mit Wechselkursen und automatischen Kursgewinn-/-verlust-Buchungen',
        'Online-Zahlungslinks pro Rechnung und Kundenportal-Checkout mit direkter Hauptbuch-Buchung',
      ],
    },
    {
      kicker: 'E-Rechnung & Steuerkonformität',
      title: 'PEPPOL BIS 3.0 UBL XML, EU-USt & ZATCA QR',
      items: [
        'Serverseitiger Export als PEPPOL BIS Billing 3.0 (UBL 2.1 XML) inkl. USt-IdNr. und EU-Reverse-Charge',
        'ZATCA-Phase-1/2-konformer TLV-Base64-QR-Code für internationale Geschäfte im Nahen Osten',
        'Vorkonfigurierte Länderprofile (DE, AT, CH, FR, NL, GB, US u. a.) mit Steuerregeln',
      ],
    },
    {
      kicker: 'Entwickler, Webhooks & KI-Agenten',
      title: 'API-Schlüssel, n8n/Zapier-Webhooks & 6 MCP-Tools',
      items: [
        'Berechtigte API-Schlüssel mit Widerruf per Klick und lückenlosem Protokoll jeder Anfrage',
        'Nativer JSON-RPC-MCP-Server mit 6 Live-Tools für Claude Desktop, Cursor und eigene Agenten',
        '5 Automations-Auslöser mit JSON-Webhooks an n8n, Zapier oder Slack + öffentliches Lead-Formular',
      ],
    },
    {
      kicker: 'Infrastruktur & Datensouveränität',
      title: 'Self-Hosted, eigene Domains & Datentransfer',
      items: [
        'Self-Hosted oder maßgeschneiderter Betrieb auf Ihrer eigenen Infrastruktur mit voller Kontrolle',
        'Eigener Dateispeicher und individuell gestaltete E-Mail-Vorlagen in Ihrem Branding',
        'Eigene Shop-Domains mit dynamischem SEO und beidseitiger Übertragung zwischen Cloud und Desktop',
      ],
    },
  ],
  it: [
    {
      kicker: 'Pagamenti e multivaluta',
      title: 'Stripe & PayPal + Contabilità multivaluta',
      items: [
        'Gateway nativi Stripe e PayPal per EUR, USD, GBP, AED, SAR, TRY, CAD e AUD',
        'Calcolo preciso al centesimo con tassi di cambio e registrazione automatica di utili/perdite su cambi',
        'Link di pagamento online in fattura e Portale Clienti collegati direttamente al Libro Mastro',
      ],
    },
    {
      kicker: 'Fatturazione elettronica e conformità fiscale',
      title: 'PEPPOL BIS 3.0 UBL XML, IVA UE & ZATCA QR',
      items: [
        'Esportazione lato server PEPPOL BIS Billing 3.0 (UBL 2.1 XML) con Partita IVA e Reverse Charge UE',
        'Generatore QR TLV Base64 compatibile ZATCA Fase 1/2 per clienti ed export nel Golfo',
        'Profili paese preconfigurati (IT, DE, FR, NL, GB, US, AE, SA e altri) con regole fiscali dedicate',
      ],
    },
    {
      kicker: 'Sviluppatori, Webhook e Agenti IA',
      title: 'Chiavi API mirate, Webhook n8n/Zapier e 6 strumenti MCP',
      items: [
        'Chiavi API con permessi granulari revocabili in un clic e tracciate su ogni richiesta',
        'Server MCP JSON-RPC nativo con 6 strumenti live per Claude Desktop, Cursor e agenti aziendali',
        '5 trigger di automazione con webhook JSON verso n8n, Zapier o Slack + API moduli lead pubblici',
      ],
    },
    {
      kicker: 'Infrastruttura e proprietà dei dati',
      title: 'Self-Hosted, domini personalizzati e trasferimenti',
      items: [
        'Installazione Self-Hosted o configurazione su misura sulla tua infrastruttura con pieno controllo',
        'Archivio file dedicato e modelli email personalizzati con il brand della tua azienda',
        'Dominio personalizzato per il negozio con SEO integrata e trasferimento bidirezionale Cloud ↔ Desktop',
      ],
    },
  ],
  es: [
    {
      kicker: 'Pasarelas de pago y multidivisa',
      title: 'Stripe y PayPal + Contabilidad multidivisa',
      items: [
        'Pasarelas nativas Stripe y PayPal compatibles con EUR, USD, GBP, AED, SAR, CAD y AUD',
        'Cálculo exacto al céntimo con tipos de cambio y asientos automáticos de diferencias de cambio',
        'Enlaces de pago online en cada factura y Portal de Clientes conectados al Libro Mayor',
      ],
    },
    {
      kicker: 'Facturación electrónica y fiscalidad',
      title: 'PEPPOL BIS 3.0 UBL XML, IVA UE y ZATCA QR',
      items: [
        'Exportación PEPPOL BIS Billing 3.0 (UBL 2.1 XML) con NIF/VAT intracomunitario e inversión del sujeto pasivo',
        'Generador de código QR TLV Base64 compatible con ZATCA Fase 1/2 para operaciones internacionales',
        'Perfiles fiscales preconfigurados (ES, DE, FR, NL, GB, US, AE, SA y más) con reglas de impuestos',
      ],
    },
    {
      kicker: 'Desarrolladores, Webhooks y Agentes IA',
      title: 'Claves API, Webhooks n8n/Zapier y 6 herramientas MCP',
      items: [
        'Claves API con permisos acotados, revocables en un clic y registradas en auditoría',
        'Servidor MCP JSON-RPC nativo con 6 herramientas activas para Claude Desktop, Cursor y agentes internos',
        '5 disparadores de automatización con webhooks JSON a n8n, Zapier o Slack + API de formularios de leads',
      ],
    },
    {
      kicker: 'Infraestructura y soberanía de datos',
      title: 'Self-Hosted, dominios propios y transferencia',
      items: [
        'Despliegue Self-Hosted o adaptado a la infraestructura de tu organización con propiedad total',
        'Almacenamiento de archivos dedicado y plantillas de notificación con tu propia marca',
        'Dominio propio para tu tienda online con SEO dinámico y transferencia bidireccional Cloud ↔ Desktop',
      ],
    },
  ],
};

export function ProductView({ locale, routeId, onNavigate }: ProductViewProps) {
  const isFa = locale === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;
  const [selectedModuleId, setSelectedModuleId] = useState(MODULES_INVENTORY[1].id);

  const selectedModule =
    MODULES_INVENTORY.find((m) => m.id === selectedModuleId) || MODULES_INVENTORY[0];

  const readTools = AI_COPILOT_TOOLS.filter((t) => t.category === 'read');
  const actionTools = AI_COPILOT_TOOLS.filter((t) => t.category === 'action');

  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);

  return (
    <div className="bg-white dark:bg-[#09090b]">
      {/* Quiet Apple Sub-Navigation Bar */}
      <div className="border-b border-black/[0.06] bg-[#f5f5f7]/75 dark:border-white/[0.08] dark:bg-[#0f0f11]/85">
        <div className="mx-auto flex max-w-[1120px] items-center gap-6 overflow-x-auto px-5 py-3 sm:px-8">
          <span className="shrink-0 text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
            {t({ fa: 'محصول', en: 'Product', de: 'Produkt', it: 'Prodotto', es: 'Producto' })}
          </span>
          <span className="h-3.5 w-px shrink-0 bg-black/15 dark:bg-white/15" aria-hidden="true" />
          <nav
            aria-label={t({
              fa: 'بخش‌های محصول',
              en: 'Product sections',
              de: 'Produktbereiche',
              it: 'Sezioni prodotto',
              es: 'Secciones del producto',
            })}
            className="flex items-center gap-6"
          >
            {PRODUCT_TABS.map((tab) => (
              <AppLink
                key={tab.id}
                locale={locale}
                routeId={tab.id}
                onNavigate={onNavigate}
                className={`shrink-0 whitespace-nowrap text-[13px] transition-colors ${
                  routeId === tab.id
                    ? 'font-semibold text-[#0071e3] dark:text-[#2997ff]'
                    : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                }`}
              >
                {t(tab.label)}
              </AppLink>
            ))}
          </nav>
        </div>
      </div>

      {/* =====================================================================
          1. PRODUCT OVERVIEW
         ===================================================================== */}
      {routeId === 'product-overview' && (
        <>
          <section className="py-20 sm:py-28">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <div className="max-w-3xl">
                <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                  {t({
                    fa: 'محصول · نمای کلی',
                    en: 'Product · Overview',
                    de: 'Produkt · Überblick',
                    it: 'Prodotto · Panoramica',
                    es: 'Producto · Resumen',
                  })}
                </p>
                <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
                  {t({
                    fa: 'یک نرم‌افزار یکپارچه با ۱۴ بخش متصل برای تمام نیازهای کسب‌وکار.',
                    en: 'One unified platform with 14 toggleable features for your whole business.',
                    de: 'Eine einheitliche Plattform mit 14 aktivierbaren Bereichen für Ihr gesamtes Unternehmen.',
                    it: 'Un’unica piattaforma con 14 moduli attivabili per tutta la tua azienda.',
                    es: 'Una plataforma unificada con 14 módulos activables para todo tu negocio.',
                  })}
                </h1>
                <p className="mt-5 text-[17.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {t({
                    fa: 'برندیار از روز اول طوری ساخته شده که فروش کالا و خدمات، انبارداری چندانباره، اجرای پروژه، حسابداری دوبل و پورسانت کارشناسان فروش به هم وصل باشند، چه از نسخه ابری استفاده کنید، چه آفلاین روی کامپیوتر و شبکه داخلی دفتر.',
                    en: 'Brandyar is built from day one to connect physical goods, delivery projects, multi-warehouse stock, double-entry accounting, and tiered sales commissions in one cohesive platform, whether running on Cloud, Offline Desktop, or Office LAN.',
                    de: 'Brandyar verbindet von Grund auf Waren- und Dienstleistungsverkauf, Mehrlager-Bestandsführung, Projekte, doppelte Buchführung und gestaffelte Vertriebsprovisionen in einem System — in der Cloud, offline auf dem Desktop oder im Büronetzwerk (LAN).',
                    it: 'Brandyar nasce per collegare vendita di prodotti e servizi, magazzino multi-sede, progetti operativi, contabilità in partita doppia e provvigioni vendite in un unico ambiente — in Cloud, Desktop offline o Rete d’ufficio (LAN).',
                    es: 'Brandyar conecta desde el primer día venta de productos y servicios, inventario multialmacén, proyectos, contabilidad de partida doble y comisiones escalonadas en un solo sistema: en Cloud, Desktop offline o Red de oficina (LAN).',
                  })}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-6 border-y border-black/[0.08] py-8 dark:border-white/[0.08] lg:grid-cols-4">
                {ARCHITECTURE_STATS.map((stat) => (
                  <div key={stat.value.en}>
                    <p className="text-[24px] font-semibold text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                      {pickLocale(stat.value, locale)}
                    </p>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                      {pickLocale(stat.label, locale)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-14">
                <ProductFrame screenshotKey="overview" locale={locale} />
              </div>
            </div>
          </section>

          <section className="bg-[#f5f5f7] py-20 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-28">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <h2 className="max-w-2xl text-[30px] font-semibold leading-tight tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[40px]">
                {t({
                  fa: 'پنج قدم پیوسته از اولین تماس مشتری تا سند حسابداری و فیش پورسانت',
                  en: 'Five connected stages from lead capture to balance sheet & payroll',
                  de: 'Fünf vernetzte Schritte vom ersten Kundenkontakt bis zu Bilanz und Provision',
                  it: 'Cinque fasi collegate dal primo contatto al bilancio e alla busta paga',
                  es: 'Cinco pasos conectados desde el primer contacto hasta el balance y las comisiones',
                })}
              </h2>

              <div className="mt-12 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
                {CONNECTED_FLOW_STEPS.map((step) => (
                  <div
                    key={step.id}
                    className="grid gap-6 py-8 md:grid-cols-12 md:items-start"
                  >
                    <div className="md:col-span-4">
                      <span className="text-[12.5px] font-semibold text-[#0071e3] tabular-nums dark:text-[#2997ff]">
                        {isFa ? `${step.indexFa}.` : `${step.indexEn}.`}
                      </span>
                      <h3 className="mt-1.5 text-[20px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                        {pickLocale(step.title, locale)}
                      </h3>
                    </div>
                    <div className="md:col-span-8">
                      <p className="text-[15.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                        {pickLocale(step.summary, locale)}
                      </p>
                      <ul className="mt-4 space-y-2 text-[14px] text-[#1d1d1f] dark:text-[#e4e4e7]">
                        {pickLocale(step.highlights, locale).map((h) => (
                          <li key={h} className="flex items-start gap-2.5">
                            <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {/* 5 Built-In Onboarding Templates */}
              <div className="mt-16">
                <h2 className="text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                  {t({
                    fa: '۵ الگوی آماده شروع کار (بدون شلوغی اضافی)',
                    en: '5 Built-In Onboarding Templates (Zero Interface Bloat)',
                    de: '5 fertige Startvorlagen ohne überladene Menüs',
                    it: '5 modelli pronti per iniziare senza interfacce affollate',
                    es: '5 plantillas listas para empezar sin menús saturados',
                  })}
                </h2>
                <p className="mt-2.5 max-w-2xl text-[15.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                  {t({
                    fa: 'هر کدام از ۱۴ بخش امکانات را می‌توانید هر زمان خواستید روشن یا خاموش کنید، بدون اینکه هیچ سابقه‌ای پاک شود. از یکی از الگوهای زیر شروع کنید و همراه رشد کسب‌وکارتان بخش‌های جدید را فعال نمایید.',
                    en: 'Every one of the 14 feature areas can be toggled on or off anytime without deleting underlying data. Pick a template during onboarding and evolve smoothly.',
                    de: 'Jeder der 14 Funktionsbereiche lässt sich jederzeit ein- oder ausschalten, ohne dass Daten verloren gehen. Wählen Sie beim Start eine Vorlage und erweitern Sie Ihr System nach Bedarf.',
                    it: 'Ognuna delle 14 aree può essere attivata o nascosta in qualsiasi momento senza cancellare alcun dato. Scegli un modello iniziale e cresci al tuo ritmo.',
                    es: 'Cada una de las 14 áreas se puede activar o desactivar en cualquier momento sin perder datos. Elige una plantilla al iniciar y amplía conforme crece tu negocio.',
                  })}
                </p>

                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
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

              <div className="mt-12 flex flex-wrap items-center gap-6">
                <AppLink
                  locale={locale}
                  routeId="product-modules"
                  onNavigate={onNavigate}
                  className="emil-press inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0071e3] px-6 text-[14.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                >
                  {t({
                    fa: 'مشاهده جزئیات تمام امکانات',
                    en: 'Explore all 14 features',
                    de: 'Alle 14 Bereiche entdecken',
                    it: 'Esplora tutte le 14 aree',
                    es: 'Explorar las 14 áreas',
                  })}
                </AppLink>
                <AppLink
                  locale={locale}
                  routeId="product-automation"
                  onNavigate={onNavigate}
                  className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                >
                  <span>
                    {t({
                      fa: 'مشاهده بخش اتوماسیون',
                      en: 'Continue to Automation',
                      de: 'Weiter zur Automatisierung',
                      it: 'Vai ad Automazione',
                      es: 'Continuar a Automatización',
                    })}
                  </span>
                  <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                </AppLink>
              </div>
            </div>
          </section>
        </>
      )}

      {/* =====================================================================
          2. PRODUCT MODULES (ALL 14 REAL MODULES)
         ===================================================================== */}
      {routeId === 'product-modules' && (
        <>
          <section className="py-20 sm:py-28">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <div className="max-w-3xl">
                <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                  {t({
                    fa: 'محصول · امکانات کامل برندیار',
                    en: 'Product · All Features',
                    de: 'Produkt · Alle Funktionen',
                    it: 'Prodotto · Tutte le funzionalità',
                    es: 'Producto · Todas las funciones',
                  })}
                </p>
                <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
                  {t({
                    fa: 'تمام امکانات کسب‌وکار در بخش‌های متصل و قابل انتخاب.',
                    en: 'Every connected feature area inside one calm workspace.',
                    de: 'Alle vernetzten Geschäftsbereiche in einer ruhigen Oberfläche.',
                    it: 'Ogni area aziendale connessa in un unico spazio di lavoro ordinato.',
                    es: 'Todas las áreas del negocio conectadas en un solo entorno claro.',
                  })}
                </h1>
                <p className="mt-5 text-[17px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {t({
                    fa: 'روی هر کدام از بخش‌های زیر (از جمله کارتابل مرکزی وظایف و تقویم، CRM، مالی و انبار) کلیک کنید تا امکانات، زیربخش‌ها و نمای واقعی محیط کار آن را ببینید. هر بخشی را می‌توانید هر زمان خواستید بدون حذف اطلاعات روشن یا خاموش کنید.',
                    en: 'Select any feature area below, including Central Tasks & Smart Calendar, CRM, Finance, and Inventory, to inspect its exact sub-tabs, capabilities, and real workspace interface. Every section toggles cleanly without losing data.',
                    de: 'Wählen Sie unten einen beliebigen Bereich — von Aufgaben & Kalender über CRM bis Finanzen und Lager — um Unteransichten, Funktionen und echte Programmoberflächen anzusehen. Jeder Bereich lässt sich verlustfrei ein- oder ausblenden.',
                    it: 'Seleziona un’area qui sotto — tra Attività e Calendario, CRM, Finanza e Magazzino — per scoprire viste, capacità e schermate reali. Ogni modulo si attiva o si nasconde senza mai perdere dati.',
                    es: 'Selecciona cualquier área a continuación —como Tareas y Calendario, CRM, Finanzas o Inventario— para ver sus vistas, capacidades e interfaz real. Cada módulo se activa o desactiva sin borrar datos.',
                  })}
                </p>
              </div>

              <div className="mt-14 grid gap-12 lg:grid-cols-12">
                {/* Quiet Left Selector List: All 14 Real Modules */}
                <div className="lg:col-span-4">
                  <div className="sticky top-20 max-h-[calc(100vh-7rem)] divide-y divide-black/[0.06] overflow-y-auto border-y border-black/[0.06] pe-1 dark:divide-white/[0.08] dark:border-white/[0.08]">
                    {MODULES_INVENTORY.map((mod, idx) => {
                      const active = mod.id === selectedModule.id;
                      const num = isFa
                        ? new Intl.NumberFormat('fa-IR', { minimumIntegerDigits: 2 }).format(idx + 1)
                        : String(idx + 1).padStart(2, '0');
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => setSelectedModuleId(mod.id)}
                          className="flex w-full items-baseline gap-3 py-3.5 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3]"
                        >
                          <span
                            className={`text-[12px] font-semibold tabular-nums ${
                              active
                                ? 'text-[#0071e3] dark:text-[#2997ff]'
                                : 'text-[#86868b] dark:text-[#8e8e98]'
                            }`}
                          >
                            {num}.
                          </span>
                          <span
                            className={`text-[14.5px] font-semibold leading-snug ${
                              active
                                ? 'text-[#1d1d1f] dark:text-[#fafafa]'
                                : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                            }`}
                          >
                            {pickLocale(mod.shortName, locale)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Clean Right Detail Canvas */}
                <div className="lg:col-span-8">
                  <div key={selectedModule.id} className="emil-swap rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08] sm:p-10">
                    {selectedModule.editionNote && (
                      <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                        {pickLocale(selectedModule.editionNote, locale)}
                      </p>
                    )}
                    <h2 className="mt-1 text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[34px]">
                      {pickLocale(selectedModule.name, locale)}
                    </h2>
                    <p className="mt-1.5 text-[14.5px] font-medium text-[#1d1d1f]/80 dark:text-[#e4e4e7]">
                      {pickLocale(selectedModule.tagline, locale)}
                    </p>
                    <p className="mt-3.5 text-[15.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                      {pickLocale(selectedModule.description, locale)}
                    </p>

                    <div className="mt-8 border-t border-black/[0.07] pt-7 dark:border-white/[0.08]">
                      <h3 className="text-[12.5px] font-semibold text-[#6e6e73] dark:text-[#b4b4bd]">
                        {t({
                          fa: 'زیربخش‌های این قابلیت',
                          en: 'Sub-Sections & Views',
                          de: 'Unterbereiche & Ansichten',
                          it: 'Sottosezioni e viste',
                          es: 'Subsecciones y vistas',
                        })}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.9] text-[#1d1d1f] dark:text-[#e4e4e7]">
                        {pickLocale(selectedModule.subSections, locale).join(' · ')}
                      </p>
                    </div>

                    <div className="mt-7 border-t border-black/[0.07] pt-7 dark:border-white/[0.08]">
                      <h3 className="text-[12.5px] font-semibold text-[#6e6e73] dark:text-[#b4b4bd]">
                        {t({
                          fa: 'امکانات کلیدی',
                          en: 'Key Capabilities',
                          de: 'Kernfunktionen',
                          it: 'Funzionalità chiave',
                          es: 'Capacidades clave',
                        })}
                      </h3>
                      <ul className="mt-4 space-y-3 text-[14.5px] leading-[1.7] text-[#1d1d1f] dark:text-[#e4e4e7]">
                        {pickLocale(selectedModule.capabilities, locale).map((cap) => (
                          <li key={cap} className="flex items-start gap-2.5">
                            <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {selectedModule.screenshot && (
                      <div className="mt-9">
                        <ProductFrame screenshotKey={selectedModule.screenshot} locale={locale} />
                      </div>
                    )}

                    {(() => {
                      const dedicatedMap: Partial<Record<string, RouteId>> = {
                        crm: 'module-crm',
                        finance: 'module-accounting',
                        inventory: 'module-inventory',
                        hr: 'module-hr-payroll',
                        storefront: 'module-storefront',
                      };
                      const dedicatedRoute = dedicatedMap[selectedModule.id];
                      if (!dedicatedRoute) return null;
                      const modLabel = pickLocale(selectedModule.shortName, locale);
                      return (
                        <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-black/[0.07] pt-6 dark:border-white/[0.08]">
                          <AppLink
                            locale={locale}
                            routeId={dedicatedRoute}
                            onNavigate={onNavigate}
                            className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                          >
                            <span>
                              {t({
                                fa: `مشاهده صفحه تخصصی ${modLabel}`,
                                en: `Explore full ${modLabel} page`,
                                de: `Detailseite zu ${modLabel} öffnen`,
                                it: `Scopri la pagina dedicata a ${modLabel}`,
                                es: `Ver la página dedicada de ${modLabel}`,
                              })}
                            </span>
                            <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                          </AppLink>
                          {selectedModule.id === 'finance' && (
                            <AppLink
                              locale={locale}
                              routeId={isFa ? 'module-checks-moadian' : 'module-global-invoicing'}
                              onNavigate={onNavigate}
                              className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                            >
                              <span>
                                {t({
                                  fa: 'صفحه تخصصی چک صیادی و سامانه مؤدیان',
                                  en: 'Explore PEPPOL & ZATCA E-Invoicing',
                                  de: 'PEPPOL & E-Rechnung im Detail',
                                  it: 'Esplora PEPPOL e fatturazione elettronica',
                                  es: 'Explorar PEPPOL y facturación electrónica',
                                })}
                              </span>
                              <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                            </AppLink>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5 Storefront Themes Spotlight */}
          <section className="bg-[#f5f5f7] py-20 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-24">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                  {t({
                    fa: 'فروشگاه‌ساز داخلی نسخه ابری',
                    en: 'Built-In Storefront Builder (Pro Cloud)',
                    de: 'Integrierter Online-Shop (Pro Cloud)',
                    it: 'Negozio online integrato (Pro Cloud)',
                    es: 'Tienda online integrada (Pro Cloud)',
                  })}
                </p>
                <h2 className="mt-2.5 text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[36px]">
                  {t({
                    fa: '۵ قالب آماده فروشگاه اینترنتی بدون نیاز به وردپرس و افزونه.',
                    en: '5 built-in editorial themes synced live to Inventory.',
                    de: '5 integrierte Shop-Designs, live mit Ihrem Lager synchronisiert.',
                    it: '5 temi integrati sincronizzati in tempo reale con il magazzino.',
                    es: '5 temas integrados sincronizados en vivo con tu inventario.',
                  })}
                </h2>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {STOREFRONT_THEMES.map((theme) => (
                  <div key={theme.id} className="rounded-[16px] bg-white p-6 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.08]">
                    <h3 className="text-[15.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                      {pickLocale(theme.name, locale)}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                      {pickLocale(theme.style, locale)}
                    </p>
                    <p className="mt-3 border-t border-black/[0.06] pt-3 text-[12px] leading-relaxed text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#d4d4d8]">
                      {pickLocale(theme.bestFor, locale)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* =====================================================================
          3. PRODUCT AUTOMATION (5 REAL TRIGGERS + 3 ACTIONS)
         ===================================================================== */}
      {routeId === 'product-automation' && (
        <>
          <section className="py-20 sm:py-28">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <div className="max-w-3xl">
                <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                  {t({
                    fa: 'محصول · اتوماسیون و وب‌هوک‌ها',
                    en: 'Product · Workflow Automation',
                    de: 'Produkt · Workflow-Automatisierung',
                    it: 'Prodotto · Automazione flussi',
                    es: 'Producto · Automatización de flujos',
                  })}
                </p>
                <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
                  {t({
                    fa: 'کارهای تکراری را به قوانین هوشمند و وب‌هوک‌ها بسپارید.',
                    en: 'Automated order workflows paired with 5 real event triggers.',
                    de: 'Automatisierte Auftragsabläufe kombiniert mit 5 echten Ereignis-Auslösern.',
                    it: 'Flussi ordini automatici abbinati a 5 trigger di eventi reali.',
                    es: 'Flujos de pedidos automáticos junto a 5 disparadores reales de eventos.',
                  })}
                </h1>
                <p className="mt-5 text-[17.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {t({
                    fa: 'در برندیار علاوه بر به‌روزرسانی خودکار انبار، پروژه و حسابداری هنگام تأیید سفارش، می‌توانید با ۵ رویداد کلیدی و ۳ اقدام خودکار برای تیم اعلان بفرستید، کار بسازید یا به n8n و پنل پیامکی وب‌هوک ارسال کنید.',
                    en: 'Brandyar pairs automatic stock, project, and double-entry updates on order confirmation with configurable event-driven rules featuring 1-click Test Run, Run History, and outbound webhooks to n8n or Zapier.',
                    de: 'Brandyar kombiniert automatische Lager-, Projekt- und Buchungsupdates bei Auftragsbestätigung mit eigenen Regeln, 1-Klick-Testlauf, Ausführungsverlauf und Webhooks an n8n oder Zapier.',
                    it: 'Brandyar unisce aggiornamenti automatici di magazzino, progetti e contabilità alla conferma ordine con regole configurabili, test in 1 clic, storico esecuzioni e webhook verso n8n o Zapier.',
                    es: 'Brandyar combina actualizaciones automáticas de stock, proyectos y contabilidad al confirmar pedidos con reglas configurables, prueba en 1 clic, historial y webhooks hacia n8n o Zapier.',
                  })}
                </p>
              </div>

              {/* 5 Real Triggers */}
              <div className="mt-16">
                <h2 className="text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                  {t({
                    fa: '۵ رویداد کلیدی اتوماسیون',
                    en: '5 Workspace Event Triggers',
                    de: '5 Ereignis-Auslöser im Arbeitsbereich',
                    it: '5 trigger di eventi del workspace',
                    es: '5 disparadores de eventos del espacio',
                  })}
                </h2>
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {AUTOMATION_TRIGGERS.map((trigger) => (
                    <div key={trigger.event} className="rounded-[16px] bg-[#f5f5f7] p-7 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                      <code dir="ltr" className="font-mono-code text-[13px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                        {trigger.event}
                      </code>
                      <h3 className="mt-2.5 text-[19px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                        {pickLocale(trigger.title, locale)}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                        {pickLocale(trigger.description, locale)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3 Real Actions */}
              <div className="mt-16 border-t border-black/[0.08] pt-14 dark:border-white/[0.08]">
                <h2 className="text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                  {t({
                    fa: '۳ اقدام خودکار همراه با تست یک‌کلیک و گزارش اجرا',
                    en: '3 Real Actions with 1-Click Test Run & Run Logs',
                    de: '3 direkte Aktionen mit 1-Klick-Testlauf & Protokoll',
                    it: '3 azioni reali con test in 1 clic e log di esecuzione',
                    es: '3 acciones reales con prueba en 1 clic e historial',
                  })}
                </h2>
                <div className="mt-8 grid gap-6 md:grid-cols-3">
                  {AUTOMATION_ACTIONS.map((act) => (
                    <div key={act.action} className="border-t border-black/[0.08] pt-6 dark:border-white/[0.08]">
                      <code dir="ltr" className="font-mono-code text-[12.5px] text-[#0071e3] dark:text-[#2997ff]">
                        {act.action}
                      </code>
                      <h3 className="mt-2 text-[20px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                        {pickLocale(act.title, locale)}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                        {pickLocale(act.description, locale)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#f5f5f7] py-20 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11]">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <ProductFrame screenshotKey="projects" locale={locale} />
            </div>
          </section>
        </>
      )}

      {/* =====================================================================
          4. PRODUCT AI & INTELLIGENCE (18 REAL COPILOT TOOLS + 6 MCP TOOLS)
         ===================================================================== */}
      {routeId === 'product-ai' && (
        <>
          <section className="bg-black py-24 text-white dark:border-b dark:border-white/[0.08] dark:bg-[#050507] sm:py-32">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <div className="max-w-3xl">
                <p className="text-[13px] font-medium text-[#2997ff]">
                  {t({
                    fa: 'محصول · دستیار هوشمند و سرور MCP',
                    en: 'Product · AI Copilot & MCP Server',
                    de: 'Produkt · KI-Copilot & MCP-Server',
                    it: 'Prodotto · Copilot IA e Server MCP',
                    es: 'Producto · Copiloto IA y Servidor MCP',
                  })}
                </p>
                <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight sm:text-[52px]">
                  {t({
                    fa: 'دستیار هوشمند با ۱۸ ابزار و ۶ ابزار سرور MCP، با رعایت کامل دسترسی‌ها.',
                    en: '18 live AI Copilot tools and 6 MCP tools, strictly permission-enforced.',
                    de: '18 KI-Copilot-Werkzeuge und 6 MCP-Tools — strikt nach Benutzerrechten.',
                    it: '18 strumenti del Copilot IA e 6 strumenti MCP, sempre nel rispetto dei permessi.',
                    es: '18 herramientas de Copiloto IA y 6 herramientas MCP, siempre sujetas a permisos.',
                  })}
                </h1>
                <p className="mt-5 text-[17.5px] leading-[1.7] text-[#a1a1a6]">
                  {t({
                    fa: 'دستیار هوشمند برندیار در نسخه ابری صرفاً یک چت ساده نیست؛ مستقیماً به ۱۸ ابزار گزارش‌گیری و ثبت اطلاعات وصل است و دقیقاً همان مجوزها و حریم مشتریان همان کاربر را رعایت می‌کند.',
                    en: 'No toy chatbot wrapper: Brandyar’s Pro Cloud AI Copilot invokes 18 real read and action tools under the exact permissions and sales-rep visibility of the logged-in user, logging every operation to the Audit Trail.',
                    de: 'Kein einfacher Chatbot: Der KI-Copilot in Pro Cloud nutzt 18 echte Auswertungs- und Aktionswerkzeuge genau im Rahmen der Rechte des angemeldeten Benutzers und protokolliert jeden Schritt im Audit-Log.',
                    it: 'Nessun semplice chatbot: il Copilot IA di Pro Cloud usa 18 strumenti reali di analisi e azione rispettando esattamente permessi e visibilità dell’utente collegato, con registrazione nel registro di controllo.',
                    es: 'Nada de un simple chat: el Copiloto IA de Pro Cloud ejecuta 18 herramientas reales de consulta y acción bajo los permisos exactos del usuario activo y deja traza completa en auditoría.',
                  })}
                </p>
              </div>

              <div className="mt-14 grid gap-6 lg:grid-cols-3">
                {AI_CARDS_BY_LOCALE[locale].map((card) => {
                  const Icon = card.icon;
                  return (
                    <div key={card.title} className="rounded-[16px] bg-[#161617] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                      <Icon className="h-5 w-5 text-[#2997ff]" />
                      <p className="mt-4 text-[12px] font-medium text-[#2997ff]">{card.label}</p>
                      <h2 className="mt-1.5 text-[21px] font-semibold text-white">{card.title}</h2>
                      <p className="mt-3 text-[14.5px] leading-[1.7] text-[#a1a1a6]">{card.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Complete Catalog of 18 AI Copilot Tools + 6 MCP Tools */}
          <section className="bg-white py-20 dark:bg-[#09090b] sm:py-28">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <div className="grid gap-12 lg:grid-cols-2">
                <div>
                  <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                    {t({
                      fa: '۱۰ ابزار گزارش‌گیری زنده',
                      en: '10 Read & Analytics Tools',
                      de: '10 Lese- & Analyse-Werkzeuge',
                      it: '10 strumenti di lettura e analisi',
                      es: '10 herramientas de consulta y análisis',
                    })}
                  </p>
                  <h2 className="mt-2 text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                    {t({
                      fa: 'پاسخ فوری از روی آمار واقعی شرکت',
                      en: 'Live Operational Intelligence',
                      de: 'Sofortige Antworten aus Ihren Live-Daten',
                      it: 'Risposte immediate dai dati operativi reali',
                      es: 'Respuestas al instante desde tus datos reales',
                    })}
                  </h2>
                  <ul className="mt-6 divide-y divide-black/[0.07] border-y border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08]">
                    {readTools.map((tool) => (
                      <li key={tool.name} className="py-3.5">
                        <code dir="ltr" className="font-mono-code text-[13px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                          {tool.name}
                        </code>
                        <p className="mt-1 text-[14px] text-[#6e6e73] dark:text-[#b4b4bd]">
                          {pickLocale(tool.description, locale)}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                    {t({
                      fa: '۸ ابزار ثبت و اقدام (با ثبت در تاریخچه)',
                      en: '8 Audited Action Tools',
                      de: '8 protokollierte Aktions-Werkzeuge',
                      it: '8 strumenti di azione tracciati',
                      es: '8 herramientas de acción auditadas',
                    })}
                  </p>
                  <h2 className="mt-2 text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                    {t({
                      fa: 'ثبت سریع اطلاعات با دستور ساده',
                      en: 'Execute Real Actions Safely',
                      de: 'Echte Aktionen sicher ausführen',
                      it: 'Esegui azioni reali in sicurezza',
                      es: 'Ejecuta acciones reales con seguridad',
                    })}
                  </h2>
                  <ul className="mt-6 divide-y divide-black/[0.07] border-y border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08]">
                    {actionTools.map((tool) => (
                      <li key={tool.name} className="py-3.5">
                        <code dir="ltr" className="font-mono-code text-[13px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                          {tool.name}
                        </code>
                        <p className="mt-1 text-[14px] text-[#6e6e73] dark:text-[#b4b4bd]">
                          {pickLocale(tool.description, locale)}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 6 Live MCP Tools */}
              <div className="mt-16 rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08] sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                      {t({
                        fa: 'سرور بومی JSON-RPC MCP (نسخه سازمانی)',
                        en: 'Native JSON-RPC MCP Server (Enterprise)',
                        de: 'Nativer JSON-RPC-MCP-Server (Enterprise)',
                        it: 'Server MCP JSON-RPC nativo (Enterprise)',
                        es: 'Servidor MCP JSON-RPC nativo (Enterprise)',
                      })}
                    </p>
                    <h2 className="mt-1.5 text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                      {t({
                        fa: '۶ ابزار آماده برای اتصال Claude Desktop، Cursor و عامل‌های هوشمند',
                        en: '6 Live MCP Tools for Claude Desktop, Cursor & Enterprise Agents',
                        de: '6 Live-MCP-Tools für Claude Desktop, Cursor & Unternehmens-Agenten',
                        it: '6 strumenti MCP live per Claude Desktop, Cursor e agenti aziendali',
                        es: '6 herramientas MCP activas para Claude Desktop, Cursor y agentes',
                      })}
                    </h2>
                  </div>
                  <AppLink
                    locale={locale}
                    routeId="docs-api"
                    onNavigate={onNavigate}
                    className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                  >
                    <span>
                      {t({
                        fa: 'مشاهده مرجع API و MCP',
                        en: 'Read API & MCP Docs',
                        de: 'API- & MCP-Doku lesen',
                        it: 'Leggi la guida API e MCP',
                        es: 'Ver documentación API y MCP',
                      })}
                    </span>
                    <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                  </AppLink>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {MCP_TOOLS.map((tool) => (
                    <div key={tool.name} className="rounded-[18px] bg-white p-5 dark:bg-[#18181c] dark:ring-1 dark:ring-white/[0.08]">
                      <code dir="ltr" className="font-mono-code text-[13px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                        {tool.name}
                      </code>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                        {pickLocale(tool.purpose, locale)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* =====================================================================
          5. PRODUCT INTEGRATIONS (STRICT EN/EU GLOBAL vs FA IRAN SEPARATION)
         ===================================================================== */}
      {routeId === 'product-integrations' && (
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {t({
                  fa: 'محصول · یکپارچه‌سازی‌ها و استانداردها',
                  en: 'Product · Integrations & Standards',
                  de: 'Produkt · Integrationen & Standards',
                  it: 'Prodotto · Integrazioni e standard',
                  es: 'Producto · Integraciones y estándares',
                })}
              </p>
              <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
                {t({
                  fa: 'متصل به درگاه زیبال، سامانه مؤدیان، وب‌هوک‌ها و زیرساخت شرکت شما.',
                  en: 'Native global gateways, PEPPOL & ZATCA tax compliance, webhooks & MCP.',
                  de: 'Zahlungsanbieter, PEPPOL-E-Rechnung, Webhooks und MCP direkt eingebaut.',
                  it: 'Pagamenti globali, conformità PEPPOL e ZATCA, webhook e MCP integrati.',
                  es: 'Pasarelas de pago, cumplimiento PEPPOL y ZATCA, webhooks y MCP nativos.',
                })}
              </h1>
              <p className="mt-5 text-[17px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                {t({
                  fa: 'بدون نیاز به افزونه‌های متفرقه؛ درگاه پرداخت آنلاین، سامانه مؤدیان، دفتر چک صیادی و ابزارهای اتصال به نرم‌افزارهای دیگر به‌صورت داخلی در برندیار آماده هستند.',
                  en: 'Zero patchwork plugins. Global payment rails, server-side e-invoicing generators, exact-cent FX accounting, and open developer interfaces are built natively into Brandyar.',
                  de: 'Kein Flickenteppich aus Drittanbieter-Plugins: Zahlungsanbieter, E-Rechnungs-Exporte, Mehrwährungs-Buchhaltung und offene Schnittstellen sind direkt in Brandyar integriert.',
                  it: 'Nessun mosaico di plugin esterni: pagamenti online, fatturazione elettronica, contabilità multivaluta al centesimo e API aperte sono integrati nativamente in Brandyar.',
                  es: 'Sin parches ni plugins frágiles: cobros online, facturación electrónica, contabilidad multidivisa al céntimo e interfaces abiertas vienen integrados de serie en Brandyar.',
                })}
              </p>
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-2">
              {INTEGRATIONS_BY_LOCALE[locale].map((group) => (
                <div key={group.title} className="rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                  <p className="text-[12.5px] font-medium text-[#0071e3] dark:text-[#2997ff]">{group.kicker}</p>
                  <h2 className="mt-2 text-[22px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">{group.title}</h2>
                  <ul className="mt-5 space-y-3 text-[14.5px] leading-[1.7] text-[#1d1d1f] dark:text-[#e4e4e7]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <AppLink
                locale={locale}
                routeId="docs-api"
                onNavigate={onNavigate}
                className="emil-press inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0071e3] px-6 text-[14.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
              >
                {t({
                  fa: 'مشاهده مرجع API و MCP',
                  en: 'Read API & MCP Reference',
                  de: 'API- & MCP-Referenz öffnen',
                  it: 'Leggi il riferimento API e MCP',
                  es: 'Ver referencia de API y MCP',
                })}
              </AppLink>
              <a
                href={CLOUD_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
              >
                <span>
                  {t({
                    fa: 'شروع ۳۰ روز تست رایگان ابری',
                    en: 'Start 30-Day Free Trial',
                    de: '30 Tage kostenlos testen',
                    it: 'Inizia 30 giorni gratis',
                    es: 'Probar 30 días gratis',
                  })}
                </span>
                <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
