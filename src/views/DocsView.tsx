import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import {
  AUTOMATION_TRIGGERS,
  CLOUD_APP_URL,
  DEPLOYMENT_MATRIX,
  MCP_TOOLS,
  STOREFRONT_THEMES,
} from '../data/content';
import { pickLocale, type LocalizedRecord, type RouteId, type SupportedLocale } from '../i18n/config';
import type { ReleaseManifest } from '../types/brandyar';

type DocsRouteId = 'docs-api' | 'docs-documentation' | 'docs-ecosystem';

interface DocsViewProps {
  locale: SupportedLocale;
  routeId: DocsRouteId;
  release: ReleaseManifest;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

const DOCS_TABS: { id: DocsRouteId; label: LocalizedRecord<string> }[] = [
  {
    id: 'docs-api',
    label: { fa: 'مرجع API و MCP', en: 'API & MCP', de: 'API & MCP', it: 'API e MCP', es: 'API y MCP' },
  },
  {
    id: 'docs-documentation',
    label: { fa: 'راهنمای فنی و نصب', en: 'Documentation', de: 'Dokumentation', it: 'Documentazione', es: 'Documentación' },
  },
  {
    id: 'docs-ecosystem',
    label: { fa: 'اکوسیستم و قالب‌ها', en: 'Ecosystem', de: 'Ökosystem', it: 'Ecosistema', es: 'Ecosistema' },
  },
];

interface GuideEntry {
  num: string;
  title: string;
  body: string;
  points: string[];
}

const GUIDES_BY_LOCALE: Record<SupportedLocale, GuideEntry[]> = {
  fa: [
    {
      num: '۰۱.',
      title: 'نصب و شروع کار با پلن شروع (رایگان دسکتاپ)',
      body: 'فایل نصب متناسب با سیستم‌عامل خود (ویندوز، مک Apple Silicon یا Intel، یا لینوکس) را از صفحه دانلود دریافت و نصب کنید. برنامه بدون نیاز به اینترنت و بدون نصب هیچ سرور جداگانه‌ای روی کامپیوتر شما اجرا می‌شود.',
      points: [
        'رایگان همیشگی برای ۱ کاربر روی یک سیستم محلی، بدون شبکه دفتر',
        'پشتیبان‌گیری و بازیابی سریع JSON در هر لحظه روی کامپیوتر خودتان',
        'پشتیبانی کامل از تقویم شمسی، تومان و ریال، دفتر چک صیادی و سامانه مؤدیان',
      ],
    },
    {
      num: '۰۲.',
      title: 'اشتراک‌گذاری روی شبکه داخلی دفتر — پرو LAN',
      body: 'با خرید یک‌بار و دائمی لایسنس پرو LAN و روشن کردن حالت میزبان شبکه روی یکی از کامپیوترهای دفتر، ۱۰ تا ۲۵ همکار روی وای‌فای یا شبکه داخلی دفتر به‌صورت زنده با هم کار می‌کنند.',
      points: [
        'هیچ بخشی از اطلاعات مالی و مشتریان از شبکه داخلی دفتر خارج نمی‌شود',
        'شامل ۱ سال آپدیت و پشتیبانی رایگان · تمدید اختیاری سالانه ۲۵٪؛ بدون قفل‌شدن برنامه حتی در صورت عدم تمدید',
      ],
    },
    {
      num: '۰۳.',
      title: 'انتقال دوطرفه اطلاعات بین دسکتاپ و کلود',
      body: 'در بخش تنظیمات برندیار، ابزار انتقال کامل فضای کاری تمام مشتریان، سفارش‌ها، کاردکس انبار، قراردادها، فایل‌ها و اسناد حسابداری دوبل را بین دسکتاپ و نسخه کلود منتقل می‌کند.',
      points: [
        'می‌توانید رایگان و محلی شروع کنید و هنگام رشد تیم بدون دوباره‌کاری به کلود بروید',
        'هر زمان خواستید نسخه کامل اطلاعات ابری خود را به دسکتاپ برگردانید',
      ],
    },
    {
      num: '۰۴.',
      title: 'تنظیم دسترسی ۳ سطحی و پورسانت فروش',
      body: 'در بخش منابع انسانی (نقش‌ها و دسترسی‌ها) نقش‌های دلخواه بسازید و سطح مشاهده داده هر نقش یا عضو را در ۳ حالت «فقط خودش»، «دپارتمان خودش» یا «کل شرکت» تنظیم کنید و پله‌های پورسانت فروش را تعریف نمایید.',
      points: [
        'اعمال کامل ۳ سطح دسترسی روی سرور در لیست‌ها، وظایف، پرونده مشتری، جستجو، خروجی اکسل و دستیار هوشمند',
        'مدیران دپارتمان‌ها نمای تیم خود را دارند و مدیرعامل دید کل شرکت و امکان انتقال مشتری دارد',
      ],
    },
    {
      num: '۰۵.',
      title: 'استقرار سازمانی و اختصاصی',
      body: 'در نسخه سازمانی می‌توانید برندیار را روی سرور خودتان یا در هر مدل استقرار متناسب با نیاز سازمان راه‌اندازی کنید و از همراهی تیم ما بهره ببرید.',
      points: [
        'جداسازی کامل اطلاعات هر شرکت و شعبه همراه با گزارش کامل تاریخچه تغییرات',
        'یکپارچه‌سازی سفارشی با سایر سامانه‌ها، استودیو ترجمه و شرایط توافقی',
      ],
    },
  ],
  en: [
    {
      num: '01.',
      title: 'Install & Run Start Desktop (Free)',
      body: 'Download the signed installer for Windows, macOS (Apple Silicon or Intel), or Linux from the Download Center. Brandyar runs locally with embedded PGlite storage and requires zero manual server setup or internet connection.',
      points: [
        'Forever free for 1 active user on a single local PC (no LAN sharing)',
        'One-click local JSON backup and restore right from Settings',
        'Full native support for multi-currency FX accounting, PEPPOL UBL XML & ZATCA QR',
      ],
    },
    {
      num: '02.',
      title: 'Activate Office LAN — Pro (LAN)',
      body: 'Activate a one-time perpetual Pro (LAN) license key and enable Host Mode on one workstation. Between 10 and 25 teammates connect over office Wi-Fi or Ethernet with real-time multi-user sync.',
      points: [
        'Zero operational data ever leaves your physical building',
        'Includes 1 year free updates & support · optional 25%/yr renewal; never locks if you do not renew',
      ],
    },
    {
      num: '03.',
      title: 'Bidirectional Cloud ↔ Offline Workspace Transfer',
      body: 'Brandyar’s built-in transfer tool moves complete workspace backups, customers, deals, stock Kardex, contracts, files, and balanced double-entry journals, between Offline Desktop and Pro Cloud (my.brandyar.com) in both directions.',
      points: [
        'Start free offline and scale cleanly to Pro Cloud with zero manual re-entry',
        'Pull complete local copies back to Desktop anytime for full data sovereignty',
      ],
    },
    {
      num: '04.',
      title: 'Configure 3-Level Data Scope & Commission Payroll',
      body: 'Under HR → Roles & Permissions, create custom workspace roles and assign 3-level Row-Level Data Scope (Own Records, Own HR Department, or All Organization) per role or team member, while pairing reps with flat, marginal, or non-marginal sales commission plans.',
      points: [
        'Server-side isolation across lists, 360° profiles, tasks, search, CSV exports & AI Copilot',
        'Department managers see their team records cleanly while executives retain organization-wide visibility',
      ],
    },
    {
      num: '05.',
      title: 'Enterprise & Custom Deployment',
      body: 'Deploy Brandyar self-hosted on your own infrastructure or in any setup tailored to your organization, with dedicated onboarding and flexible capacity from 10 to 500+ seats.',
      points: [
        'Strict multi-workspace isolation, encrypted auth & extended audit logs',
        'Custom integrations with your existing systems & tailored agreements',
      ],
    },
  ],
  de: [
    {
      num: '01.',
      title: 'Start Desktop installieren & nutzen (Kostenlos)',
      body: 'Laden Sie den signierten Installer für Windows, macOS (Apple Silicon oder Intel) oder Linux aus dem Download-Center. Brandyar läuft lokal ohne manuelle Servereinrichtung und ohne Internetverbindung.',
      points: [
        'Dauerhaft kostenlos für 1 aktiven Nutzer auf einem lokalen PC (ohne LAN-Freigabe)',
        'Lokales JSON-Backup und Wiederherstellung mit einem Klick direkt in den Einstellungen',
        'Volle Unterstützung für Mehrwährungs-Buchhaltung, PEPPOL UBL XML & ZATCA QR',
      ],
    },
    {
      num: '02.',
      title: 'Büronetzwerk aktivieren — Pro (LAN)',
      body: 'Aktivieren Sie eine dauerhafte Pro (LAN)-Lizenz als Einmalzahlung und schalten Sie auf einem Arbeitsplatz den Host-Modus ein. 10 bis 25 Teammitglieder arbeiten über WLAN oder Ethernet live zusammen.',
      points: [
        'Keine Geschäftsdaten verlassen jemals Ihr Firmengebäude',
        '1 Jahr kostenlose Updates & Support · optional 25 %/Jahr; läuft ohne Verlängerung dauerhaft weiter',
      ],
    },
    {
      num: '03.',
      title: 'Beidseitige Übertragung Cloud ↔ Desktop',
      body: 'Das integrierte Transfer-Werkzeug überträgt komplette Arbeitsbereiche — Kunden, Aufträge, Lagerbewegungen, Verträge, Dateien und doppelte Buchungen — in beide Richtungen zwischen Desktop und Pro Cloud.',
      points: [
        'Kostenlos lokal starten und ohne Neuerfassung in die Pro Cloud wechseln',
        'Jederzeit eine vollständige lokale Kopie aus der Cloud zurück auf den Desktop holen',
      ],
    },
    {
      num: '04.',
      title: '3-Stufen-Datenschutz & Provisionen einrichten',
      body: 'Erstellen Sie unter HR → Rollen & Rechte eigene Rollen, weisen Sie pro Rolle oder Person den 3-Stufen-Datenschutz (Eigene, Abteilung, Gesamt) zu und hinterlegen Sie feste oder gestaffelte Provisionspläne.',
      points: [
        'Serverseitige Trennung in Listen, Kundenakten, Aufgaben, Suche, CSV-Export und KI-Copilot',
        'Abteilungsleitungen sehen ihr Team übersichtlich, die Geschäftsführung behält den Gesamtüberblick',
      ],
    },
    {
      num: '05.',
      title: 'Self-Hosted & individueller Enterprise-Betrieb',
      body: 'Betreiben Sie Brandyar auf Ihrer eigenen Infrastruktur oder in einem maßgeschneiderten Setup mit persönlichem Onboarding und flexibler Kapazität von 10 bis über 500 Arbeitsplätzen.',
      points: [
        'Strikte Mandantentrennung, verschlüsselte Anmeldung und erweitertes Audit-Protokoll',
        'Individuelle Integrationen in Ihre Systemlandschaft und maßgeschneiderte Vereinbarungen',
      ],
    },
  ],
  it: [
    {
      num: '01.',
      title: 'Installa e avvia Start Desktop (Gratis)',
      body: 'Scarica il programma di installazione firmato per Windows, macOS (Apple Silicon o Intel) o Linux dal Centro Download. Brandyar gira in locale senza configurare alcun server né connessione internet.',
      points: [
        'Gratuito per sempre per 1 utente attivo su un singolo PC locale (senza condivisione LAN)',
        'Backup e ripristino locale in JSON con un clic direttamente dalle Impostazioni',
        'Supporto nativo per contabilità multivaluta, PEPPOL UBL XML e ZATCA QR',
      ],
    },
    {
      num: '02.',
      title: 'Attiva la Rete d’ufficio — Pro (LAN)',
      body: 'Attiva una licenza perpetua Pro (LAN) una tantum e abilita la modalità Host su una postazione. Da 10 a 25 colleghi lavorano insieme in tempo reale su Wi-Fi o Ethernet aziendale.',
      points: [
        'Nessun dato operativo esce mai dalla sede della tua azienda',
        '1 anno di aggiornamenti e supporto inclusi · rinnovo opzionale 25%/anno; nessun blocco senza rinnovo',
      ],
    },
    {
      num: '03.',
      title: 'Trasferimento bidirezionale Cloud ↔ Desktop',
      body: 'Lo strumento integrato sposta l’intero spazio di lavoro — clienti, trattative, movimentazioni magazzino, contratti, file e scritture in partita doppia — in entrambe le direzioni tra Desktop offline e Pro Cloud.',
      points: [
        'Inizia gratis offline e passa a Pro Cloud senza reinserire alcun dato',
        'Riporta in qualsiasi momento una copia completa dal Cloud al tuo Desktop',
      ],
    },
    {
      num: '04.',
      title: 'Configura la visibilità a 3 livelli e le provvigioni',
      body: 'In Risorse Umane → Ruoli e Permessi crea ruoli su misura, assegna la visibilità dati a 3 livelli (Propri, Reparto, Azienda) per ruolo o persona e abbina piani provvigionali fissi o a scaglioni.',
      points: [
        'Isolamento lato server su elenchi, schede 360°, attività, ricerca, export CSV e Copilot IA',
        'I responsabili vedono solo il proprio reparto mentre la direzione mantiene la visione completa',
      ],
    },
    {
      num: '05.',
      title: 'Enterprise e installazione Self-Hosted',
      body: 'Installa Brandyar in modalità Self-Hosted sulla tua infrastruttura o nel modello più adatto alla tua organizzazione, con affiancamento dedicato da 10 a oltre 500 utenti.',
      points: [
        'Isolamento rigoroso tra workspace, autenticazione cifrata e registro di controllo esteso',
        'Integrazioni su misura con i tuoi sistemi esistenti e condizioni personalizzate',
      ],
    },
  ],
  es: [
    {
      num: '01.',
      title: 'Instala y usa Start Desktop (Gratis)',
      body: 'Descarga el instalador firmado para Windows, macOS (Apple Silicon o Intel) o Linux desde el Centro de Descargas. Brandyar funciona de forma local sin configurar servidores ni conexión a internet.',
      points: [
        'Gratis para siempre para 1 usuario activo en un solo equipo local (sin red LAN)',
        'Copia de seguridad y restauración local en JSON con un clic desde Ajustes',
        'Soporte nativo para contabilidad multidivisa, PEPPOL UBL XML y ZATCA QR',
      ],
    },
    {
      num: '02.',
      title: 'Activa la Red de oficina — Pro (LAN)',
      body: 'Activa una licencia perpetua Pro (LAN) de pago único y habilita el Modo Host en un equipo. Entre 10 y 25 compañeros trabajan en tiempo real a través del Wi-Fi o cable de la oficina.',
      points: [
        'Ningún dato operativo sale nunca de tu oficina',
        '1 año de actualizaciones y soporte gratis · renovación opcional 25 %/año; nunca se bloquea sin renovar',
      ],
    },
    {
      num: '03.',
      title: 'Transferencia bidireccional Cloud ↔ Desktop',
      body: 'La herramienta integrada mueve el espacio de trabajo completo —clientes, pedidos, kárdex de almacén, contratos, archivos y asientos de partida doble— en ambos sentidos entre Desktop offline y Pro Cloud.',
      points: [
        'Empieza gratis en local y pasa a Pro Cloud sin volver a cargar información',
        'Descarga copias locales completas desde Cloud a tu escritorio cuando quieras',
      ],
    },
    {
      num: '04.',
      title: 'Configura la privacidad en 3 niveles y comisiones',
      body: 'En RR. HH. → Roles y Permisos crea roles a medida, asigna la visibilidad de datos en 3 niveles (Propios, Departamento o Toda la empresa) por rol o usuario y define planes de comisión fijos o escalonados.',
      points: [
        'Aislamiento en servidor en listados, fichas 360°, tareas, búsqueda, CSV y Copiloto IA',
        'Cada jefe de área ve solo su equipo mientras dirección conserva la visión global',
      ],
    },
    {
      num: '05.',
      title: 'Despliegue Enterprise y Self-Hosted',
      body: 'Despliega Brandyar en tu propia infraestructura o en la configuración que necesite tu organización, con acompañamiento dedicado desde 10 hasta más de 500 usuarios.',
      points: [
        'Aislamiento estricto por espacio, autenticación cifrada y registro de auditoría ampliado',
        'Integraciones a medida con tus sistemas actuales y condiciones personalizadas',
      ],
    },
  ],
};

const ECOSYSTEM_BY_LOCALE: Record<SupportedLocale, { title: string; body: string }[]> = {
  fa: [
    {
      title: 'نرم‌افزار دسکتاپ آفلاین و شبکه دفتر',
      body: 'اجرای سبک و سریع روی ویندوز، مک (Apple Silicon و Intel) و لینوکس بدون نیاز به اینترنت، همراه با آپدیت خودکار و اشتراک‌گذاری روی شبکه داخلی دفتر.',
    },
    {
      title: 'نسخه کلود حرفه‌ای',
      body: 'دسترسی از هر جا و روی هر دستگاه، ۳۰ روز تست رایگان، دستیار هوشمند با ۱۸ ابزار، لینک پرداخت آنلاین زیبال و انتقال دوطرفه با دسکتاپ.',
    },
    {
      title: 'فروشگاه اینترنتی ۵ قالبه و پنل مشتری',
      body: '۵ قالب آماده، صفحه‌ساز بلوکی، وبلاگ، نظرات تأییدشده، سئوی فنی، دامنه اختصاصی و پنل مشتری برای تأیید پیش‌فاکتور، پیگیری پروژه و پرداخت آنلاین.',
    },
    {
      title: 'استودیو ترجمه زنده',
      body: 'ابزار داخلی برای شخصی‌سازی اصطلاحات نرم‌افزار مطابق ادبیات شرکت شما یا اضافه کردن زبان‌های جدید کنار پشتیبانی کامل فارسی و تقویم شمسی.',
    },
    {
      title: 'آرشیو مرکزی فایل‌ها (محلی و S3)',
      body: 'پوشه‌بندی و نگهداری فایل‌ها متصل به مشتریان، قراردادها، پروژه‌ها و کالاها روی دیسک محلی یا فضای ابری S3 با رعایت کامل سطح دسترسی.',
    },
    {
      title: 'API، وب‌هوک‌ها و یکپارچه‌سازی سازمانی',
      body: 'کلیدهای API با مجوز محدود، ۵ رویداد وب‌هوک برای اتوماسیون، فرم‌های جذب سرنخ، استقرار اختصاصی متناسب با نیاز سازمان و اتصال به ابزارهای هوشمند.',
    },
  ],
  en: [
    {
      title: 'Offline Desktop App & Office LAN',
      body: 'Fast native binaries for Windows, macOS (Apple Silicon & Intel), and Linux with zero-setup local storage, signed updates via dl.brandyar.com, and Office LAN sharing.',
    },
    {
      title: 'Pro Cloud Workspace (my.brandyar.com)',
      body: 'Managed Cloud infrastructure, anywhere access, 30-day free trial, 18-tool AI Copilot, Stripe/PayPal payment links, and bidirectional Desktop transfers.',
    },
    {
      title: '5-Theme Storefront & Customer Portal',
      body: '5 editorial themes, modular section builder, built-in blog, verified reviews, server-injected SEO, custom domains, and a self-service Client Portal.',
    },
    {
      title: 'Live Translation Studio',
      body: 'Built-in studio for customizing business terminology or introducing additional languages dynamically on top of native LTR/RTL support.',
    },
    {
      title: 'Central File Vault (Local & S3)',
      body: 'Folder-structured versioned storage linked to customers, contracts, projects, and SKUs, supporting local disk or S3-compatible object storage with strict permissions.',
    },
    {
      title: 'API Keys, Webhooks & Custom Deployment',
      body: 'Scoped API Keys, 5 outbound webhook triggers for automation tools, public CRM lead forms, custom enterprise deployment, and AI agent integrations.',
    },
  ],
  de: [
    {
      title: 'Offline-Desktop-App & Büronetzwerk (LAN)',
      body: 'Schnelle native Apps für Windows, macOS (Apple Silicon & Intel) und Linux mit lokaler Datenhaltung, signierten Updates über dl.brandyar.com und LAN-Freigabe.',
    },
    {
      title: 'Pro Cloud Arbeitsbereich (my.brandyar.com)',
      body: 'Verwaltete Cloud-Infrastruktur, Zugriff von überall, 30 Tage kostenloser Test, KI-Copilot mit 18 Werkzeugen, Stripe-/PayPal-Links und Cloud-↔-Desktop-Transfer.',
    },
    {
      title: 'Online-Shop mit 5 Designs & Kundenportal',
      body: '5 fertige Designs, modularer Seitenbaukasten, integrierter Blog, verifizierte Bewertungen, technisches SEO, eigene Domains und Self-Service-Kundenportal.',
    },
    {
      title: 'Live-Übersetzungsstudio',
      body: 'Integriertes Studio zur Anpassung betrieblicher Begriffe oder zum Hinzufügen weiterer Sprachen auf Basis nativer LTR-/RTL-Unterstützung.',
    },
    {
      title: 'Zentraler Datei-Tresor (Lokal & S3)',
      body: 'Strukturierte Dateiablage verknüpft mit Kunden, Verträgen, Projekten und Artikeln — auf lokalem Speicher oder S3-kompatiblem Objektspeicher mit strengen Rechten.',
    },
    {
      title: 'API-Schlüssel, Webhooks & Enterprise-Betrieb',
      body: 'Berechtigte API-Schlüssel, 5 Webhook-Auslöser für Automatisierung, öffentliche Lead-Formulare, individueller Self-Hosted-Betrieb und KI-Agenten-Anbindung.',
    },
  ],
  it: [
    {
      title: 'App Desktop offline e Rete d’ufficio (LAN)',
      body: 'Applicazioni native veloci per Windows, macOS (Apple Silicon e Intel) e Linux con archivio locale pronto all’uso, aggiornamenti firmati e condivisione LAN.',
    },
    {
      title: 'Workspace Pro Cloud (my.brandyar.com)',
      body: 'Infrastruttura Cloud gestita, accesso ovunque, 30 giorni di prova gratuita, Copilot IA con 18 strumenti, link Stripe/PayPal e trasferimento bidirezionale.',
    },
    {
      title: 'Negozio online a 5 temi e Portale Clienti',
      body: '5 temi pronti, builder a sezioni modulari, blog integrato, recensioni verificate, SEO automatica, domini personalizzati e Portale Clienti self-service.',
    },
    {
      title: 'Studio di traduzione live',
      body: 'Strumento integrato per personalizzare la terminologia aziendale o aggiungere nuove lingue con supporto nativo LTR e RTL.',
    },
    {
      title: 'Archivio file centrale (Locale e S3)',
      body: 'Cartelle ordinate e collegate a clienti, contratti, progetti e articoli, su disco locale o storage compatibile S3 con controllo rigoroso dei permessi.',
    },
    {
      title: 'Chiavi API, Webhook e deploy su misura',
      body: 'Chiavi API granulari, 5 webhook in uscita per automazioni, moduli lead pubblici, installazione Enterprise dedicata e integrazione con agenti IA.',
    },
  ],
  es: [
    {
      title: 'App Desktop offline y Red de oficina (LAN)',
      body: 'Aplicaciones nativas rápidas para Windows, macOS (Apple Silicon e Intel) y Linux con almacenamiento local inmediato, actualizaciones firmadas y red LAN.',
    },
    {
      title: 'Espacio Pro Cloud (my.brandyar.com)',
      body: 'Infraestructura Cloud gestionada, acceso desde cualquier lugar, 30 días gratis, Copiloto IA con 18 herramientas, cobros Stripe/PayPal y transferencia bidireccional.',
    },
    {
      title: 'Tienda online de 5 temas y Portal de Clientes',
      body: '5 temas integrados, constructor modular, blog, reseñas verificadas, SEO técnico automático, dominios propios y Portal de Clientes autoservicio.',
    },
    {
      title: 'Estudio de traducción en vivo',
      body: 'Herramienta integrada para adaptar la terminología del software a tu empresa o añadir nuevos idiomas sobre soporte nativo LTR y RTL.',
    },
    {
      title: 'Bóveda central de archivos (Local y S3)',
      body: 'Almacenamiento por carpetas vinculado a clientes, contratos, proyectos y productos, en disco local o almacenamiento S3 con permisos estrictos.',
    },
    {
      title: 'Claves API, Webhooks y despliegue a medida',
      body: 'Claves API acotadas, 5 webhooks salientes para automatización, formularios públicos de leads, despliegue Enterprise propio e integración con agentes IA.',
    },
  ],
};

export function DocsView({ locale, routeId, release, onNavigate }: DocsViewProps) {
  const isFa = locale === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);

  return (
    <div className="bg-white dark:bg-[#09090b]">
      {/* Quiet Sub-Nav */}
      <div className="border-b border-black/[0.06] bg-[#f5f5f7]/75 dark:border-white/[0.08] dark:bg-[#0f0f11]/85">
        <div className="mx-auto flex max-w-[1120px] items-center gap-6 overflow-x-auto px-5 py-3 sm:px-8">
          <span className="shrink-0 text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
            {t({ fa: 'مستندات', en: 'Docs', de: 'Doku', it: 'Docs', es: 'Docs' })}
          </span>
          <span className="h-3.5 w-px shrink-0 bg-black/15 dark:bg-white/15" aria-hidden="true" />
          <nav
            aria-label={t({
              fa: 'بخش‌های مستندات',
              en: 'Docs sections',
              de: 'Dokumentationsbereiche',
              it: 'Sezioni documentazione',
              es: 'Secciones de documentación',
            })}
            className="flex items-center gap-6"
          >
            {DOCS_TABS.map((tab) => (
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
          1. DOCS -> API & MCP
         ===================================================================== */}
      {routeId === 'docs-api' && (
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {t({
                  fa: 'مستندات · مرجع API، وب‌هوک و MCP',
                  en: 'Docs · API, Webhooks & MCP Reference',
                  de: 'Doku · API-, Webhook- & MCP-Referenz',
                  it: 'Docs · Riferimento API, Webhook e MCP',
                  es: 'Docs · Referencia de API, Webhooks y MCP',
                })}
              </p>
              <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[50px]">
                {t({
                  fa: 'آدرس‌های عمومی API، کلیدهای دسترسی، وب‌هوک‌ها و سرور MCP.',
                  en: 'Live public APIs, Scoped API Keys, Webhooks & JSON-RPC MCP.',
                  de: 'Öffentliche APIs, berechtigte API-Schlüssel, Webhooks & JSON-RPC MCP.',
                  it: 'API pubbliche live, chiavi API mirate, Webhook e MCP JSON-RPC.',
                  es: 'APIs públicas activas, claves API acotadas, Webhooks y MCP JSON-RPC.',
                })}
              </h1>
              <p className="mt-5 text-[17px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                {t({
                  fa: 'مرجع فنی برای دریافت آخرین نسخه دسکتاپ، لیست پلن‌ها، ثبت مستقیم فرم‌های سایت در CRM، ۵ رویداد وب‌هوک اتوماسیون و ۶ ابزار سرور MCP.',
                  en: 'Official contracts for Desktop releases, live billing plans, CRM lead capture, 5 outbound automation webhooks, Scoped API Keys, and 6 JSON-RPC MCP Server tools.',
                  de: 'Offizielle Schnittstellen für Desktop-Releases, Live-Tarife, CRM-Lead-Erfassung, 5 Automations-Webhooks, API-Schlüssel und 6 JSON-RPC-MCP-Werkzeuge.',
                  it: 'Specifiche ufficiali per release Desktop, piani live, acquisizione lead CRM, 5 webhook di automazione, chiavi API e 6 strumenti del server MCP JSON-RPC.',
                  es: 'Contratos oficiales para lanzamientos Desktop, planes en vivo, captura de leads CRM, 5 webhooks de automatización, claves API y 6 herramientas MCP JSON-RPC.',
                })}
              </p>
            </div>

            <div className="mt-14 space-y-8">
              {/* Endpoint 1: Releases */}
              <div className="rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-[20px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {t({
                      fa: '۱. اطلاعات آخرین نسخه دسکتاپ',
                      en: '1. Live Desktop Releases Manifest',
                      de: '1. Live-Manifest der Desktop-Releases',
                      it: '1. Manifest live delle release Desktop',
                      es: '1. Manifiesto en vivo de versiones Desktop',
                    })}
                  </h2>
                  <span dir="ltr" className="font-mono-code text-[13px] text-[#0071e3] dark:text-[#2997ff]">
                    GET https://dl.brandyar.com/latest.json
                  </span>
                </div>
                <p className="mt-2.5 text-[14.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {t({
                    fa: `آخرین نسخه منتشرشده: v${release.version}. لینک فایل‌های نصب ویندوز، مک (Apple Silicon و Intel) و لینوکس مستقیم از همین خروجی ساخته می‌شوند.`,
                    en: `Current live version: v${release.version}. Signed installers for Windows, macOS (Apple Silicon & Intel), and Linux are resolved dynamically from the live version field.`,
                    de: `Aktuelle Version: v${release.version}. Signierte Installer für Windows, macOS (Apple Silicon & Intel) und Linux werden dynamisch über das Versionsfeld bereitgestellt.`,
                    it: `Versione attuale live: v${release.version}. Gli installer firmati per Windows, macOS (Apple Silicon e Intel) e Linux vengono risolti dinamicamente da questo manifest.`,
                    es: `Versión activa actual: v${release.version}. Los instaladores firmados para Windows, macOS (Apple Silicon e Intel) y Linux se resuelven dinámicamente desde este campo.`,
                  })}
                </p>
                <pre
                  dir="ltr"
                  className="font-mono-code mt-5 overflow-x-auto rounded-[16px] bg-[#161617] p-5 text-[12.5px] leading-relaxed text-[#f5f5f7] dark:bg-[#09090b] dark:ring-1 dark:ring-white/[0.08]"
                >
{`{
  "version": "${release.version}",
  "pub_date": "${release.pub_date}",
  "platforms": {
    "windows-x86_64": { "url": "https://dl.brandyar.com/${release.version}/Brandyar_${release.version}_x64-setup.exe" },
    "darwin-aarch64": { "url": "https://dl.brandyar.com/${release.version}/Brandyar_${release.version}_aarch64.dmg" },
    "darwin-x86_64":  { "url": "https://dl.brandyar.com/${release.version}/Brandyar_${release.version}_x64.dmg" },
    "linux-x86_64":   { "url": "https://dl.brandyar.com/${release.version}/Brandyar_${release.version}_amd64.AppImage" }
  }
}`}
                </pre>
              </div>

              {/* Endpoint 2: Billing Plans */}
              <div className="rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-[20px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {t({
                      fa: '۲. لیست پلن‌ها و فرمول محاسبه هزینه کاربران',
                      en: '2. Public Billing Plans & Deterministic Seat Formula',
                      de: '2. Öffentliche Tarife & Sitzplatz-Berechnung',
                      it: '2. Piani pubblici e formula deterministica utenti',
                      es: '2. Planes públicos y fórmula de cálculo por usuarios',
                    })}
                  </h2>
                  <span dir="ltr" className="font-mono-code text-[13px] text-[#0071e3] dark:text-[#2997ff]">
                    GET https://my.brandyar.com/api/public/billing/plans
                  </span>
                </div>
                <p className="mt-2.5 text-[14.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {t({
                    fa: 'مبلغ پایه هر پلن و هزینه هر کاربر اضافه به‌صورت تومان (IRT) برای دوره‌های ماهانه و سالانه (۲ ماه رایگان در خرید سالانه) در این آدرس در دسترس است.',
                    en: 'USD and EUR base plans and extra-seat unit prices are returned in integer cents (divide by 100) for monthly and annual billing (10x monthly = 2 months free).',
                    de: 'EUR- und USD-Grundpreise sowie Preise pro Zusatzplatz werden in Cent-Ganzzahlen (durch 100 teilen) für Monats- und Jahresabrechnung geliefert (10× monatlich = 2 Monate gratis).',
                    it: 'I prezzi base e per utente aggiuntivo in EUR e USD sono restituiti in centesimi interi (dividere per 100) per piani mensili e annuali (10× mensile = 2 mesi gratis).',
                    es: 'Los precios base y por usuario adicional en EUR y USD se devuelven en céntimos enteros (dividir por 100) para facturación mensual y anual (10× mensual = 2 meses gratis).',
                  })}
                </p>
                <pre
                  dir="ltr"
                  className="font-mono-code mt-5 overflow-x-auto rounded-[16px] bg-[#161617] p-5 text-[12.5px] leading-relaxed text-[#f5f5f7] dark:bg-[#09090b] dark:ring-1 dark:ring-white/[0.08]"
                >
{`effectiveSeats = clamp(requestedSeats, plan.includedSeats, plan.maxSeats)
extraSeats     = max(0, effectiveSeats - plan.includedSeats)
totalPrice     = basePrice + extraSeats * extraSeatUnitPrice`}
                </pre>
              </div>

              {/* Endpoint 3: Lead Capture */}
              <div className="rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-[20px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {t({
                      fa: '۳. ثبت مستقیم فرم سایت در CRM',
                      en: '3. Public CRM Lead Capture (Fires lead.captured)',
                      de: '3. Öffentliche CRM-Lead-Erfassung (löst lead.captured aus)',
                      it: '3. Acquisizione lead CRM pubblica (attiva lead.captured)',
                      es: '3. Captura pública de leads CRM (dispara lead.captured)',
                    })}
                  </h2>
                  <span dir="ltr" className="font-mono-code text-[13px] text-[#0071e3] dark:text-[#2997ff]">
                    POST https://my.brandyar.com/api/public/lead-forms/:slug
                  </span>
                </div>
                <p className="mt-2.5 text-[14.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {t({
                    fa: 'هر درخواست معتبر بلافاصله یک سرنخ جدید در CRM می‌سازد، قوانین اتوماسیون lead.captured را اجرا می‌کند و پاسخ HTTP 201 برمی‌گرداند.',
                    en: 'Creates a CRM contact inside your workspace immediately, triggers any lead.captured automation rule, and responds with HTTP 201 Created.',
                    de: 'Legt sofort einen CRM-Kontakt in Ihrem Arbeitsbereich an, startet passende lead.captured-Regeln und antwortet mit HTTP 201 Created.',
                    it: 'Crea subito un contatto CRM nel workspace, esegue le automazioni lead.captured configurate e risponde con HTTP 201 Created.',
                    es: 'Crea al instante un contacto CRM en tu espacio, dispara las reglas lead.captured configuradas y responde con HTTP 201 Created.',
                  })}
                </p>
                <pre
                  dir="ltr"
                  className="font-mono-code mt-5 overflow-x-auto rounded-[16px] bg-[#161617] p-5 text-[12.5px] leading-relaxed text-[#f5f5f7] dark:bg-[#09090b] dark:ring-1 dark:ring-white/[0.08]"
                >
{`{
  "name": "string (required, min 2)",
  "company": "string (optional)",
  "email": "string (required, valid email)",
  "phone": "string (optional)",
  "city": "string (optional)",
  "notes": "string (optional)"
}`}
                </pre>
              </div>

              {/* Section 4: 6 Live MCP Tools */}
              <div className="rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-[20px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {t({
                      fa: '۴. ابزارهای سرور JSON-RPC MCP (نسخه سازمانی)',
                      en: '4. Native JSON-RPC MCP Server Tools (Enterprise)',
                      de: '4. Native JSON-RPC-MCP-Server-Werkzeuge (Enterprise)',
                      it: '4. Strumenti del server MCP JSON-RPC nativo (Enterprise)',
                      es: '4. Herramientas del servidor MCP JSON-RPC nativo (Enterprise)',
                    })}
                  </h2>
                  <span dir="ltr" className="font-mono-code text-[13px] text-[#0071e3] dark:text-[#2997ff]">
                    Scoped API Key Auth · Audit Logged
                  </span>
                </div>
                <p className="mt-2.5 text-[14.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {t({
                    fa: 'ابزارهایی مثل Claude Desktop، Cursor یا عامل‌های هوشمند شرکت با کلید API دارای مجوز محدود به ۶ ابزار زیر وصل می‌شوند:',
                    en: 'Connect Claude Desktop, Cursor, or internal AI agents using Scoped API Keys across 6 live workspace tools:',
                    de: 'Verbinden Sie Claude Desktop, Cursor oder interne KI-Agenten per berechtigtem API-Schlüssel mit 6 Live-Werkzeugen:',
                    it: 'Collega Claude Desktop, Cursor o agenti IA interni tramite chiavi API mirate ai 6 strumenti live seguenti:',
                    es: 'Conecta Claude Desktop, Cursor o agentes IA internos con claves API acotadas a estas 6 herramientas activas:',
                  })}
                </p>

                <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {MCP_TOOLS.map((tool) => (
                    <div key={tool.name} className="rounded-[16px] bg-white p-5 dark:bg-[#18181c] dark:ring-1 dark:ring-white/[0.08]">
                      <code dir="ltr" className="font-mono-code text-[13px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                        {tool.name}
                      </code>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                        {pickLocale(tool.purpose, locale)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 5: 5 Automation Webhook Events */}
              <div className="rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                <h2 className="text-[20px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                  {t({
                    fa: '۵. رویدادهای وب‌هوک خروجی (n8n و سرویس‌های بیرونی)',
                    en: '5. Outbound Automation Webhook Events (n8n / Zapier)',
                    de: '5. Ausgehende Automations-Webhooks (n8n / Zapier)',
                    it: '5. Eventi webhook in uscita per automazioni (n8n / Zapier)',
                    es: '5. Eventos webhook salientes para automatización (n8n / Zapier)',
                  })}
                </h2>
                <div className="mt-5 divide-y divide-black/[0.07] border-y border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08]">
                  {AUTOMATION_TRIGGERS.map((tr) => (
                    <div key={tr.event} className="grid gap-2 py-3.5 md:grid-cols-12 md:items-center">
                      <code dir="ltr" className="font-mono-code text-[13px] font-semibold text-[#0071e3] dark:text-[#2997ff] md:col-span-3">
                        {tr.event}
                      </code>
                      <span className="text-[14px] font-medium text-[#1d1d1f] dark:text-[#fafafa] md:col-span-3">
                        {pickLocale(tr.title, locale)}
                      </span>
                      <span className="text-[13.5px] text-[#6e6e73] dark:text-[#b4b4bd] md:col-span-6">
                        {pickLocale(tr.description, locale)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          2. DOCS -> DOCUMENTATION & DEPLOYMENT GUIDES
         ===================================================================== */}
      {routeId === 'docs-documentation' && (
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {t({
                  fa: 'مستندات · راهنمای نصب و راه‌اندازی',
                  en: 'Docs · Setup & Deployment Guides',
                  de: 'Doku · Einrichtungs- & Betriebshandbücher',
                  it: 'Docs · Guide di installazione e configurazione',
                  es: 'Docs · Guías de instalación y despliegue',
                })}
              </p>
              <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[50px]">
                {t({
                  fa: 'راهنمای نسخه آفلاین، شبکه داخلی دفتر، انتقال به ابر و استقرار سازمانی.',
                  en: 'Guides for Offline Desktop, Office LAN, Cloud Transfer & Enterprise.',
                  de: 'Anleitungen für Offline-Desktop, Büronetzwerk (LAN), Cloud-Transfer & Enterprise.',
                  it: 'Guide per Desktop offline, Rete d’ufficio (LAN), trasferimento Cloud ed Enterprise.',
                  es: 'Guías para Desktop offline, Red de oficina (LAN), transferencia Cloud y Enterprise.',
                })}
              </h1>
            </div>

            <div className="mt-14 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
              {GUIDES_BY_LOCALE[locale].map((guide) => (
                <div key={guide.num} className="grid gap-8 py-10 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <span className="text-[12.5px] font-semibold text-[#0071e3] tabular-nums dark:text-[#2997ff]">
                      {guide.num}
                    </span>
                    <h2 className="mt-1.5 text-[21px] font-semibold leading-snug text-[#1d1d1f] dark:text-[#fafafa]">
                      {guide.title}
                    </h2>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-[15.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">{guide.body}</p>
                    <ul className="mt-4 space-y-2 text-[14px] text-[#1d1d1f] dark:text-[#e4e4e7]">
                      {guide.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Deployment Comparison Matrix */}
            <div className="mt-16">
              <h2 className="text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {t({
                  fa: 'مقایسه کامل روش‌های استفاده از برندیار',
                  en: 'Complete Deployment Comparison Matrix',
                  de: 'Vollständiger Vergleich aller Betriebsmodelle',
                  it: 'Confronto completo delle modalità di distribuzione',
                  es: 'Comparativa completa de modalidades de despliegue',
                })}
              </h2>
              <div className="mt-6 overflow-x-auto rounded-[16px] bg-[#f5f5f7] p-2 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08] sm:p-4">
                <table className="w-full min-w-[840px] text-start text-[13.5px]">
                  <thead>
                    <tr className="border-b border-black/[0.08] text-[#6e6e73] dark:border-white/[0.08] dark:text-[#b4b4bd]">
                      <th className="px-4 py-3.5 text-start font-medium">
                        {t({ fa: 'ویژگی', en: 'Specification', de: 'Merkmal', it: 'Specifica', es: 'Característica' })}
                      </th>
                      <th className="px-4 py-3.5 text-start font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                        {t({ fa: 'شروع', en: 'Start', de: 'Start', it: 'Start', es: 'Start' })}
                      </th>
                      <th className="px-4 py-3.5 text-start font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                        {t({ fa: 'پرو LAN', en: 'Pro (LAN)', de: 'Pro (LAN)', it: 'Pro (LAN)', es: 'Pro (LAN)' })}
                      </th>
                      <th className="px-4 py-3.5 text-start font-semibold text-[#0071e3] dark:text-[#2997ff]">
                        {t({ fa: 'کلود', en: 'Cloud', de: 'Cloud', it: 'Cloud', es: 'Cloud' })}
                      </th>
                      <th className="px-4 py-3.5 text-start font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                        {t({
                          fa: 'استقرار اختصاصی',
                          en: 'Self-Hosted',
                          de: 'Self-Hosted',
                          it: 'Self-Hosted',
                          es: 'Self-Hosted',
                        })}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/[0.06] bg-white dark:divide-white/[0.08] dark:bg-[#141417]">
                    {DEPLOYMENT_MATRIX.map((row) => (
                      <tr key={row.id}>
                        <td className="px-4 py-3.5 font-medium text-[#1d1d1f] dark:text-[#fafafa]">
                          {pickLocale(row.attribute, locale)}
                        </td>
                        <td className="px-4 py-3.5 text-[#6e6e73] dark:text-[#b4b4bd]">
                          {pickLocale(row.free, locale)}
                        </td>
                        <td className="px-4 py-3.5 text-[#6e6e73] dark:text-[#b4b4bd]">
                          {pickLocale(row.proLan, locale)}
                        </td>
                        <td className="px-4 py-3.5 font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                          {pickLocale(row.cloud, locale)}
                        </td>
                        <td className="px-4 py-3.5 text-[#6e6e73] dark:text-[#b4b4bd]">
                          {pickLocale(row.enterprise, locale)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <AppLink
                locale={locale}
                routeId="download"
                onNavigate={onNavigate}
                className="emil-press inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0071e3] px-6 text-[14.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
              >
                {t({
                  fa: 'رفتن به صفحه دانلود دسکتاپ',
                  en: 'Open Download Center',
                  de: 'Download-Center öffnen',
                  it: 'Apri il Centro Download',
                  es: 'Abrir Centro de Descargas',
                })}
              </AppLink>
              <AppLink
                locale={locale}
                routeId="docs-api"
                onNavigate={onNavigate}
                className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
              >
                <span>
                  {t({
                    fa: 'مشاهده مرجع API و MCP',
                    en: 'Read API & MCP Reference',
                    de: 'API- & MCP-Referenz lesen',
                    it: 'Leggi il riferimento API e MCP',
                    es: 'Ver referencia de API y MCP',
                  })}
                </span>
                <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
              </AppLink>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          3. DOCS -> ECOSYSTEM & 5 STOREFRONT THEMES
         ===================================================================== */}
      {routeId === 'docs-ecosystem' && (
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {t({
                  fa: 'مستندات · اکوسیستم برندیار',
                  en: 'Docs · Brandyar Ecosystem',
                  de: 'Doku · Brandyar-Ökosystem',
                  it: 'Docs · Ecosistema Brandyar',
                  es: 'Docs · Ecosistema Brandyar',
                })}
              </p>
              <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[50px]">
                {t({
                  fa: 'اکوسیستم یکپارچه از دسکتاپ آفلاین تا فروشگاه ۵ قالبه و استودیو ترجمه.',
                  en: 'One cohesive ecosystem across Desktop, Cloud, 5-Theme Storefront & Studio.',
                  de: 'Ein durchgängiges Ökosystem von Offline-Desktop über Cloud bis Shop und Übersetzungsstudio.',
                  it: 'Un ecosistema coerente tra Desktop, Cloud, Negozio a 5 temi e Studio.',
                  es: 'Un ecosistema coherente entre Desktop, Cloud, Tienda de 5 temas y Estudio.',
                })}
              </h1>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {ECOSYSTEM_BY_LOCALE[locale].map((item) => (
                <div key={item.title} className="rounded-[16px] bg-[#f5f5f7] p-7 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                  <h2 className="text-[19px] font-semibold leading-snug text-[#1d1d1f] dark:text-[#fafafa]">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-[14.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">{item.body}</p>
                </div>
              ))}
            </div>

            {/* 5 Built-in Storefront Themes Showcase */}
            <div className="mt-16 border-t border-black/[0.08] pt-14 dark:border-white/[0.08]">
              <h2 className="text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                {t({
                  fa: '۵ قالب آماده فروشگاه‌ساز برندیار',
                  en: '5 Built-In Storefront Themes',
                  de: '5 integrierte Shop-Designs',
                  it: '5 temi integrati per il negozio online',
                  es: '5 temas integrados para tienda online',
                })}
              </h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {STOREFRONT_THEMES.map((theme) => (
                  <div key={theme.id} className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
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

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <a
                href={CLOUD_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="emil-press inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0071e3] px-6 text-[14.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
              >
                {t({
                  fa: 'شروع ۳۰ روز تست رایگان در my.brandyar.com',
                  en: 'Start 30-Day Trial on my.brandyar.com',
                  de: '30 Tage kostenlos testen auf my.brandyar.com',
                  it: 'Inizia 30 giorni gratis su my.brandyar.com',
                  es: 'Prueba 30 días gratis en my.brandyar.com',
                })}
              </a>
              <AppLink
                locale={locale}
                routeId="download"
                onNavigate={onNavigate}
                className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
              >
                <span>
                  {t({
                    fa: 'دانلود رایگان نسخه دسکتاپ',
                    en: 'Download Desktop Free',
                    de: 'Desktop kostenlos herunterladen',
                    it: 'Scarica Desktop gratis',
                    es: 'Descargar Desktop gratis',
                  })}
                </span>
                <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
              </AppLink>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
