import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { ARCHITECTURE_STATS, CLOUD_APP_URL, FAQ_ITEMS } from '../data/content';
import { pickLocale, type LocalizedRecord, type RouteId, type SupportedLocale } from '../i18n/config';

interface AboutViewProps {
  locale: SupportedLocale;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

const PRINCIPLES_BY_LOCALE: Record<
  SupportedLocale,
  { num: string; title: string; body: string }[]
> = {
  fa: [
    {
      num: '۰۱.',
      title: 'یکپارچگی واقعی از فروش تا حسابداری',
      body: 'به‌جای اینکه برای CRM، انبار، حسابداری، پروژه و فروشگاه اینترنتی پنج نرم‌افزار جدا و چند فایل اکسل داشته باشید، در برندیار همه چیز به هم وصل است و با ثبت هر سفارش، تمام بخش‌ها خودکار به‌روز می‌شوند.',
    },
    {
      num: '۰۲.',
      title: 'ساخته‌شده برای نیاز واقعی کسب‌وکارهای ایرانی',
      body: 'محیط راست‌به‌چپ تمیز، تقویم شمسی کامل، حسابداری دقیق تومانی و ریالی، دفتر چک صیادی با ۶ وضعیت، درگاه پرداخت آنلاین زیبال و شناسه ۲۲ کاراکتری سامانه مؤدیان از ابتدا بخشی از خود نرم‌افزار بوده‌اند.',
    },
    {
      num: '۰۳.',
      title: 'مالکیت کامل اطلاعات و آزادی انتخاب',
      body: 'اطلاعات شرکت شما نباید در یک سرویس ابری قفل شود. می‌توانید رایگان و آفلاین روی کامپیوتر یا شبکه داخلی دفتر کار کنید، با نسخه ابری از همه‌جا متصل شوید یا روی سرور اختصاصی خودتان نصب کنید، و هر وقت خواستید اطلاعات را بین این دو منتقل نمایید.',
    },
    {
      num: '۰۴.',
      title: 'محیط ساده و آرام، کنار امنیت جدی',
      body: 'ظاهر خلوت و راحت برندیار باعث می‌شود تیم فروش، انبار و مالی سریع با آن کار کنند؛ در حالی که پشت صحنه، حسابداری دوبل دقیق، تفکیک مشتریان هر کارشناس و گزارش کامل تاریخچه تغییرات از کسب‌وکار شما محافظت می‌کند.',
    },
  ],
  en: [
    {
      num: '01.',
      title: 'One Unified Core (14 Connected Features)',
      body: 'Instead of gluing CRM, inventory, accounting, projects, payroll, and online stores together with fragile spreadsheets, Brandyar runs one unified platform updating every department together in real time.',
    },
    {
      num: '02.',
      title: 'Built for Multi-Currency & Regional Tax Compliance',
      body: 'Exact-cent multi-currency accounting with automatic realized FX gain/loss journals, EU PEPPOL BIS 3.0 UBL 2.1 XML, EU Reverse Charge, UAE TRN, KSA ZATCA TLV QR, and native Stripe & PayPal rails.',
    },
    {
      num: '03.',
      title: 'True Data Ownership & Zero Cloud Lock-In',
      body: 'Your business records should never be held hostage. Run free and offline on Desktop, collaborate over Office LAN, launch on Pro Cloud, or deploy Enterprise your way—moving full workspace backups freely.',
    },
    {
      num: '04.',
      title: 'Simple Interface, Serious Controls',
      body: 'A clean, calm interface that teams actually enjoy using—backed by true double-entry accounting, server-enforced data privacy across the app and AI Copilot, and a complete audit log.',
    },
  ],
  de: [
    {
      num: '01.',
      title: 'Ein einheitlicher Kern (14 vernetzte Bereiche)',
      body: 'Statt CRM, Lager, Buchhaltung, Projekte, Lohnabrechnung und Online-Shop über fragile Tabellen zusammenzuhalten, verbindet Brandyar alle Abteilungen in einer Plattform in Echtzeit.',
    },
    {
      num: '02.',
      title: 'Gebaut für Mehrwährung & E-Rechnung',
      body: 'Cent-genaue Mehrwährungs-Buchhaltung mit automatischen Kursdifferenzen, EU-PEPPOL BIS 3.0 UBL 2.1 XML, EU-Reverse-Charge, internationalen Steuerprofilen sowie nativem Stripe & PayPal.',
    },
    {
      num: '03.',
      title: 'Echte Datensouveränität ohne Cloud-Zwang',
      body: 'Ihre Geschäftsdaten gehören Ihnen. Arbeiten Sie kostenlos offline auf dem Desktop, im Büronetzwerk (LAN), in der Pro Cloud oder Self-Hosted — mit vollständigem Export und Wechsel in beide Richtungen.',
    },
    {
      num: '04.',
      title: 'Ruhige Oberfläche, starke Kontrolle',
      body: 'Eine klare Oberfläche, mit der Teams gern arbeiten — gestützt auf echte doppelte Buchführung, serverseitigen 3-Stufen-Datenschutz bis in den KI-Copilot und ein lückenloses Audit-Log.',
    },
  ],
  it: [
    {
      num: '01.',
      title: 'Un unico cuore connesso (14 aree integrate)',
      body: 'Invece di incollare CRM, magazzino, contabilità, progetti, provvigioni e negozio online con fogli di calcolo fragili, Brandyar aggiorna ogni reparto insieme in tempo reale.',
    },
    {
      num: '02.',
      title: 'Progettato per multivaluta e conformità fiscale',
      body: 'Contabilità multivaluta al centesimo con utili/perdite su cambi automatici, PEPPOL BIS 3.0 UBL 2.1 XML, Reverse Charge UE, profili fiscali internazionali e pagamenti nativi Stripe e PayPal.',
    },
    {
      num: '03.',
      title: 'Vera proprietà dei dati, zero vincoli Cloud',
      body: 'I dati aziendali non dovrebbero mai restare prigionieri di un servizio. Lavora gratis offline su Desktop, in Rete d’ufficio (LAN), in Pro Cloud o Self-Hosted spostando i backup liberamente.',
    },
    {
      num: '04.',
      title: 'Interfaccia semplice, controlli rigorosi',
      body: 'Un’interfaccia pulita che il team usa con naturalezza — sostenuta da partita doppia autentica, privacy dei dati a 3 livelli anche nel Copilot IA e registro di controllo completo.',
    },
  ],
  es: [
    {
      num: '01.',
      title: 'Un núcleo unificado (14 áreas conectadas)',
      body: 'En lugar de unir CRM, inventario, contabilidad, proyectos, nómina y tienda online con hojas de cálculo frágiles, Brandyar actualiza cada departamento a la vez en tiempo real.',
    },
    {
      num: '02.',
      title: 'Preparado para multidivisa y fiscalidad regional',
      body: 'Contabilidad multidivisa al céntimo con diferencias de cambio automáticas, PEPPOL BIS 3.0 UBL 2.1 XML, inversión del sujeto pasivo UE, perfiles fiscales internacionales y Stripe y PayPal nativos.',
    },
    {
      num: '03.',
      title: 'Propiedad real de tus datos, sin ataduras',
      body: 'La información de tu empresa nunca debe quedar cautiva. Trabaja gratis en escritorio offline, en Red de oficina (LAN), en Pro Cloud o Self-Hosted moviendo copias completas cuando quieras.',
    },
    {
      num: '04.',
      title: 'Interfaz serena, control serio',
      body: 'Un diseño limpio que todo el equipo adopta sin fricción, respaldado por partida doble real, privacidad en 3 niveles aplicada incluso al Copiloto IA y registro completo de auditoría.',
    },
  ],
};

const TRANSPARENCY_BY_LOCALE: Record<SupportedLocale, string[]> = {
  fa: [
    '۱۴ بخش امکانات قابل انتخاب با ۵ الگوی آماده شروع کار (خدماتی، فروشگاهی، اجرایی، کامل و دلخواه).',
    'نسخه وب واکنش‌گرا در مرورگر موبایل و تبلت + نرم‌افزار رسمی دسکتاپ برای ویندوز، مک و لینوکس.',
    'پشتیبانی کامل از سامانه مؤدیان، دفتر چک صیادی، خزانه‌داری و خروجی اکسل و بکاپ کامل در هر لحظه.',
    'دستیار هوشمند با ۱۸ ابزار در نسخه ابری + سرور MCP با ۶ ابزار و ۵ رویداد وب‌هوک برای اتصال به ابزارهای بیرونی.',
  ],
  en: [
    '14 toggleable workspace features backed by 5 built-in onboarding templates (Service, Commerce, Operations, Full, Custom).',
    'Responsive web experience for mobile & tablet browsers plus official signed Desktop apps for Windows, macOS, and Linux.',
    'Server-side e-invoicing generators (PEPPOL BIS 3.0 UBL XML, ZATCA TLV Base64 QR, EU Reverse Charge) plus full CSV and backup exports.',
    '18 audited AI Copilot tools on Cloud + 6 live JSON-RPC MCP tools and 5 outbound webhook triggers for n8n, Zapier, and custom apps.',
  ],
  de: [
    '14 aktivierbare Bereiche mit 5 fertigen Startvorlagen (Dienstleistung, Handel, Betrieb, Komplett, Individuell).',
    'Responsive Web-App für Smartphone und Tablet sowie offiziell signierte Desktop-Apps für Windows, macOS und Linux.',
    'Serverseitige E-Rechnungs-Exporte (PEPPOL BIS 3.0 UBL XML, EU-Reverse-Charge, ZATCA QR) sowie vollständige CSV- und Backup-Exporte.',
    '18 protokollierte KI-Copilot-Werkzeuge in der Cloud + 6 Live-MCP-Tools und 5 ausgehende Webhooks für n8n, Zapier und eigene Systeme.',
  ],
  it: [
    '14 aree attivabili con 5 modelli di avvio pronti (Servizi, Commercio, Operativo, Completo, Personalizzato).',
    'Esperienza web responsive su smartphone e tablet più app Desktop ufficiali firmate per Windows, macOS e Linux.',
    'Fatturazione elettronica lato server (PEPPOL BIS 3.0 UBL XML, Reverse Charge UE, ZATCA QR) più esportazioni CSV e backup completi.',
    '18 strumenti Copilot IA tracciati in Cloud + 6 strumenti MCP live e 5 webhook in uscita per n8n, Zapier e app personalizzate.',
  ],
  es: [
    '14 áreas activables respaldadas por 5 plantillas de inicio (Servicios, Comercio, Operaciones, Completo y Personalizado).',
    'Versión web adaptable para móvil y tablet más aplicaciones oficiales firmadas para Windows, macOS y Linux.',
    'Generadores de factura electrónica en servidor (PEPPOL BIS 3.0 UBL XML, Reverse Charge UE, ZATCA QR) más exportación CSV y copias completas.',
    '18 herramientas de Copiloto IA auditadas en Cloud + 6 herramientas MCP activas y 5 webhooks salientes para n8n, Zapier y apps propias.',
  ],
};

export function AboutView({ locale, onNavigate }: AboutViewProps) {
  const isFa = locale === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);

  const principles = PRINCIPLES_BY_LOCALE[locale];
  const transparencyPoints = TRANSPARENCY_BY_LOCALE[locale];

  return (
    <div className="bg-white dark:bg-[#09090b]">
      {/* Opening Statement */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {t({
                fa: 'درباره برندیار',
                en: 'About Brandyar',
                de: 'Über Brandyar',
                it: 'Chi siamo · Brandyar',
                es: 'Acerca de Brandyar',
              })}
            </p>
            <h1 className="mt-3 text-[36px] font-semibold leading-[1.1] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[54px]">
              {t({
                fa: 'ساخته‌شده برای نظم روزمره کسب‌وکار و مالکیت واقعی اطلاعات.',
                en: 'Built for operational calm and true data ownership.',
                de: 'Gemacht für klare Abläufe und echte Datensouveränität.',
                it: 'Progettato per l’ordine operativo e la vera proprietà dei dati.',
                es: 'Creado para la calma operativa y la propiedad real de tus datos.',
              })}
            </h1>
            <p className="mt-6 text-[18px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
              {t({
                fa: 'برندیار یک نرم‌افزار یکپارچه مدیریت کسب‌وکار است که فاصله بین CRM، انبارداری، مدیریت پروژه، حقوق و پورسانت، فروشگاه اینترنتی و حسابداری دوبل را از بین می‌برد و به شما آزادی می‌دهد بین نسخه ابری، آفلاین و شبکه داخلی دفتر انتخاب کنید.',
                en: 'Brandyar is a unified modular Business Operating System built to replace disconnected CRMs, stock spreadsheets, task boards, commission sheets, online stores, and legacy accounting, giving teams full freedom across Cloud, Offline Desktop, Office LAN, and tailored Enterprise deployment.',
                de: 'Brandyar ist ein modulares Business-Betriebssystem, das getrennte CRM-, Lager-, Projekt-, Provisions-, Shop- und Buchhaltungstools ablöst — mit voller Freiheit zwischen Cloud, Offline-Desktop, Büronetzwerk (LAN) und Self-Hosted.',
                it: 'Brandyar è un sistema operativo aziendale modulare che sostituisce CRM, fogli di magazzino, gestione progetti, provvigioni, e-commerce e contabilità separati, offrendo piena libertà tra Cloud, Desktop offline, Rete d’ufficio (LAN) e Self-Hosted.',
                es: 'Brandyar es un sistema operativo empresarial modular que sustituye CRM, hojas de inventario, proyectos, comisiones, tiendas online y contabilidad dispersos, dándote libertad total entre Cloud, Desktop offline, Red de oficina (LAN) y Self-Hosted.',
              })}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-black/[0.08] pt-10 dark:border-white/[0.08] lg:grid-cols-4">
            {ARCHITECTURE_STATS.map((stat) => (
              <div key={stat.value.en}>
                <p className="text-[24px] font-semibold text-[#1d1d1f] tabular-nums dark:text-[#fafafa] sm:text-[28px]">
                  {pickLocale(stat.value, locale)}
                </p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                  {pickLocale(stat.label, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Four Principles */}
      <section className="bg-[#f5f5f7] py-20 sm:py-28 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11]">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <h2 className="text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[38px]">
            {t({
              fa: 'چهار اصل طراحی در برندیار',
              en: 'Our Core Product Principles',
              de: 'Unsere vier Produktprinzipien',
              it: 'I nostri quattro principi di prodotto',
              es: 'Nuestros cuatro principios de producto',
            })}
          </h2>

          <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.num} className="border-t border-black/[0.08] pt-6 dark:border-white/[0.08]">
                <span className="text-[12.5px] font-semibold text-[#0071e3] tabular-nums dark:text-[#2997ff]">
                  {p.num}
                </span>
                <h3 className="mt-2 text-[22px] font-semibold leading-snug text-[#1d1d1f] dark:text-[#fafafa]">
                  {p.title}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {p.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-[16px] bg-white p-8 sm:p-10 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.08]">
            <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
              {t({
                fa: 'شفافیت کامل',
                en: 'Product Transparency',
                de: 'Volle Transparenz',
                it: 'Trasparenza sul prodotto',
                es: 'Transparencia de producto',
              })}
            </p>
            <h3 className="mt-2 text-[22px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
              {t({
                fa: 'امکاناتی که همین امروز آماده استفاده هستند',
                en: 'What ships in production today',
                de: 'Was heute bereits produktiv verfügbar ist',
                it: 'Cosa è già pronto in produzione oggi',
                es: 'Lo que ya está disponible hoy en producción',
              })}
            </h3>
            <ul className="mt-5 grid gap-3.5 text-[14.5px] leading-[1.68] text-[#1d1d1f] dark:text-[#e4e4e7] md:grid-cols-2">
              {transparencyPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Authentic FAQs */}
      <section className="bg-white py-20 sm:py-28 dark:bg-[#09090b]">
        <div className="mx-auto max-w-[840px] px-5 sm:px-8">
          <h2 className="text-center text-[30px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[38px]">
            {t({
              fa: 'سوالات پرتکرار درباره برندیار',
              en: 'Key Questions About Brandyar',
              de: 'Häufige Fragen zu Brandyar',
              it: 'Domande frequenti su Brandyar',
              es: 'Preguntas frecuentes sobre Brandyar',
            })}
          </h2>

          <div className="mt-12 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
            {FAQ_ITEMS.map((item) => {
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
                      {pickLocale(item.question, locale)}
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
                        {pickLocale(item.answer, locale)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Contact & Next Step Band */}
      <section className="bg-black py-20 text-white dark:border-t dark:border-white/[0.08] dark:bg-[#050507]">
        <div className="mx-auto flex max-w-[1120px] flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-[28px] font-semibold tracking-tight sm:text-[36px]">
              {t({
                fa: 'آماده آشنایی نزدیک‌تر با برندیار هستید؟',
                en: 'Ready to experience Brandyar firsthand?',
                de: 'Bereit, Brandyar selbst zu erleben?',
                it: 'Pronto a provare Brandyar dal vivo?',
                es: '¿Listo para probar Brandyar de primera mano?',
              })}
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#a1a1a6]">
              {t({
                fa: 'نسخه ابری را ۳۰ روز رایگان تست کنید، دسکتاپ آفلاین را دریافت نمایید یا جلسه معرفی رزرو کنید.',
                en: 'Try Pro Cloud free for 30 days, download Offline Desktop, or schedule a tailored demo.',
                de: 'Testen Sie Pro Cloud 30 Tage kostenlos, laden Sie den Offline-Desktop oder vereinbaren Sie eine persönliche Demo.',
                it: 'Prova Pro Cloud gratis per 30 giorni, scarica il Desktop offline o prenota una demo su misura.',
                es: 'Prueba Pro Cloud gratis 30 días, descarga Desktop offline o agenda una demo personalizada.',
              })}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <AppLink
              locale={locale}
              routeId="demo"
              onNavigate={onNavigate}
              className="emil-press inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#0071e3] px-6 text-[14.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
            >
              {t({
                fa: 'درخواست دمو',
                en: 'Request Demo',
                de: 'Demo anfragen',
                it: 'Richiedi demo',
                es: 'Solicitar demo',
              })}
            </AppLink>
            <a
              href={CLOUD_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#2997ff] hover:underline"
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
    </div>
  );
}
