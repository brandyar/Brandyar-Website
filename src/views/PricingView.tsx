import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PricingSection } from '../components/PricingSection';
import { DEPLOYMENT_MATRIX, FAQ_ITEMS } from '../data/content';
import {
  pickLocale,
  type LocalizedRecord,
  type RouteId,
  type SupportedLocale,
} from '../i18n/config';
import type { PublicPlan } from '../types/brandyar';

interface PricingViewProps {
  locale: SupportedLocale;
  plans: PublicPlan[];
  plansLoading: boolean;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

const PV = {
  eyebrow: {
    fa: 'تعرفه شفاف · پرو LAN دائمی · کلود با ۲ ماه رایگان سالانه',
    en: 'Simple Pricing · Perpetual Pro (LAN) · Cloud with 2 Months Free Annually',
    de: 'Klare Preise · Dauerhafte Pro (LAN)-Lizenz · Cloud 2 Monate gratis jährlich',
    it: 'Prezzi chiari · Licenza perpetua Pro (LAN) · Cloud con 2 mesi gratis',
    es: 'Precios claros · Licencia perpetua Pro (LAN) · Cloud con 2 meses gratis',
  },
  h1: {
    fa: 'با پلن شروع رایگان آغاز کنید؛ با رشد تیم ارتقا دهید.',
    en: 'Start free on your computer. Upgrade as your team grows.',
    de: 'Kostenlos auf Ihrem Computer starten. Bei Wachstum erweitern.',
    it: 'Inizia gratis sul tuo computer. Passa al piano superiore quando cresci.',
    es: 'Empieza gratis en tu ordenador. Escala cuando crezca tu equipo.',
  },
  sub: {
    fa: 'شروع رایگان (۱ کاربر)، پرو LAN دائمی و یک‌بار پرداخت (۱۰ تا ۲۵ کاربر)، کلود اشتراکی (۱۰ تا ۵۰۰ کاربر) و استقرار اختصاصی.',
    en: 'Start (free solo), Pro (LAN) one-time perpetual license (10–25 seats), Cloud subscription (10–500 seats), plus Self-Hosted Enterprise.',
    de: 'Start (kostenlos für 1 Platz), Pro (LAN) als Einmalzahlung (10–25 Plätze), Cloud-Abo (10–500 Plätze) sowie Self-Hosted Enterprise.',
    it: 'Start (gratis per 1), Pro (LAN) con licenza perpetua una tantum (10–25 utenti), Cloud in abbonamento (10–500) e Self-Hosted.',
    es: 'Start (gratis para 1), Pro (LAN) con licencia perpetua de pago único (10–25 usuarios), Cloud por suscripción (10–500) y Self-Hosted.',
  },
  upEyebrow: {
    fa: 'ارتقا فقط وقتی لازم شد',
    en: 'Upgrade When Ready',
    de: 'Erst erweitern, wenn nötig',
    it: 'Aggiorna solo quando serve',
    es: 'Actualiza solo cuando lo necesites',
  },
  upH2: {
    fa: 'چه زمانی تیم‌ها از پلن شروع ارتقا می‌دهند؟',
    en: 'When teams move up from Start.',
    de: 'Wann Teams von Start aufsteigen.',
    it: 'Quando i team passano da Start ai piani superiori.',
    es: 'Cuándo los equipos pasan de Start a planes superiores.',
  },
  upSub: {
    fa: 'پلن شروع برای استفاده تک‌کاربره هیچ تاریخ انقضایی ندارد. هر زمان تیم شما بزرگ‌تر شد، لایسنس دائمی پرو LAN بخرید یا فضای کاری خود را به کلود منتقل کنید.',
    en: 'Start never expires for solo use. When your team grows, buy a perpetual Pro (LAN) license for your office or move your workspace to Cloud.',
    de: 'Start läuft für Einzelnutzer unbegrenzt. Wenn Ihr Team wächst, kaufen Sie eine dauerhafte Pro (LAN)-Lizenz oder wechseln Sie in die Cloud.',
    it: 'Start non scade mai per uso singolo. Quando il team cresce, acquista la licenza perpetua Pro (LAN) o trasferisci lo spazio su Cloud.',
    es: 'Start nunca caduca para uso individual. Cuando crezca tu equipo, compra la licencia perpetua Pro (LAN) o traslada tu espacio a Cloud.',
  },
  matrixH2: {
    fa: 'مقایسه کامل پلن‌ها و روش‌های استقرار',
    en: 'Compare all plans & deployment modes',
    de: 'Alle Tarife & Betriebsmodelle im Vergleich',
    it: 'Confronta tutti i piani e le modalità di utilizzo',
    es: 'Compara todos los planes y modos de despliegue',
  },
  matrixSub: {
    fa: 'تمامی پلن‌ها بر پایه یک هسته واحد طراحی شده‌اند؛ تفاوت فقط در محل نگهداری اطلاعات، شبکه داخلی، تعداد کاربران و امکانات آنلاین است.',
    en: 'Every edition runs on the exact same unified platform, differing only in hosting model, LAN sharing, seat capacity, and cloud features.',
    de: 'Alle Editionen basieren auf derselben Plattform – sie unterscheiden sich nur bei Hosting, LAN-Freigabe, Nutzerzahl und Cloud-Funktionen.',
    it: 'Ogni edizione si basa sulla stessa piattaforma unificata: cambiano solo hosting, condivisione LAN, numero di utenti e funzioni Cloud.',
    es: 'Todas las ediciones usan la misma plataforma unificada; solo cambian el alojamiento, el uso en LAN, la capacidad y las funciones Cloud.',
  },
  thCap: { fa: 'ویژگی و قابلیت', en: 'Capability', de: 'Funktion', it: 'Funzionalità', es: 'Capacidad' },
  thStart: { fa: 'شروع', en: 'Start', de: 'Start', it: 'Start', es: 'Start' },
  thLan: { fa: 'پرو LAN', en: 'Pro (LAN)', de: 'Pro (LAN)', it: 'Pro (LAN)', es: 'Pro (LAN)' },
  thCloud: { fa: 'کلود', en: 'Cloud', de: 'Cloud', it: 'Cloud', es: 'Cloud' },
  thSelf: { fa: 'استقرار اختصاصی', en: 'Self-Hosted', de: 'Self-Hosted', it: 'Self-Hosted', es: 'Self-Hosted' },
  faqEyebrow: { fa: 'سوالات پرتکرار', en: 'FAQ', de: 'FAQ', it: 'FAQ', es: 'Preguntas frecuentes' },
  faqH2: {
    fa: 'سوالات متداول درباره تعرفه و امکانات',
    en: 'Frequently Asked Questions',
    de: 'Häufig gestellte Fragen zu Preisen & Modulen',
    it: 'Domande frequenti su prezzi e funzionalità',
    es: 'Preguntas frecuentes sobre precios y funciones',
  },
};

const UPGRADE_TRIGGERS: Record<SupportedLocale, { step: string; title: string; body: string }[]> = {
  fa: [
    {
      step: '۰۱',
      title: 'اضافه کردن همکاران در دفتر',
      body: 'با خرید یک‌بار و دائمی لایسنس پرو LAN، ۱۰ تا ۲۵ همکار بدون اینترنت روی شبکه دفتر کار می‌کنند و برنامه هرگز قفل نمی‌شود.',
    },
    {
      step: '۰۲',
      title: 'کار خارج از دفتر و فروشگاه آنلاین',
      body: 'وقتی دسترسی از موبایل و وب، فروشگاه ۵ قالبه متصل به انبار، پنل مشتری و لینک پرداخت آنلاین می‌خواهید.',
    },
    {
      step: '۰۳',
      title: 'گسترش تیم فروش و شعب',
      body: 'وقتی مدیر فروش دسترسی ۳ سطحی (فرد، دپارتمان، کل شرکت) و محاسبه پورسانت پلکانی می‌خواهد.',
    },
    {
      step: '۰۴',
      title: 'دستیار هوشمند و اتصال ابزارها',
      body: 'وقتی گزارش‌گیری سریع با دستیار هوشمند، وب‌هوک‌های اتوماسیون و API را برای تیم فعال می‌کنید.',
    },
  ],
  en: [
    {
      step: '01',
      title: 'Adding teammates in the office',
      body: 'Buy a one-time perpetual Pro (LAN) license so 10 to 25 people work over office Wi-Fi forever with zero lock-out.',
    },
    {
      step: '02',
      title: 'Remote work & online store',
      body: 'Move to Cloud for anywhere access, a live-stock 5-theme store, Client Portal, and Stripe or PayPal links.',
    },
    {
      step: '03',
      title: 'Growing sales teams & branches',
      body: 'Give managers 3-level data scope (own, department, or all) and automatic tiered sales commissions.',
    },
    {
      step: '04',
      title: 'AI Copilot, webhooks & API',
      body: 'Turn on the 18-tool AI Copilot, n8n/Zapier webhooks, and scoped API keys for your workspace.',
    },
  ],
  de: [
    {
      step: '01',
      title: 'Kollegen im Büro verbinden',
      body: 'Kaufen Sie einmalig die dauerhafte Pro (LAN)-Lizenz für 10 bis 25 Personen im lokalen WLAN – ohne Sperrung nach Jahr 1.',
    },
    {
      step: '02',
      title: 'Mobiles Arbeiten & Onlineshop',
      body: 'Wechseln Sie in die Cloud für weltweiten Zugriff, den 5-Theme-Shop am Live-Lager, Kundenportal und Stripe/PayPal.',
    },
    {
      step: '03',
      title: 'Wachsende Vertriebsteams & Filialen',
      body: 'Nutzen Sie 3-Stufen-Datenschutz (eigen, Abteilung, gesamt) und automatische Staffelprovisionen.',
    },
    {
      step: '04',
      title: 'KI-Copilot, Webhooks & API',
      body: 'Schalten Sie 18 KI-Werkzeuge, n8n/Zapier-Webhooks und API-Schlüssel für Ihren Arbeitsbereich frei.',
    },
  ],
  it: [
    {
      step: '01',
      title: 'Aggiungere colleghi in ufficio',
      body: 'Acquista una licenza perpetua Pro (LAN) una tantum per 10–25 persone sulla rete Wi-Fi locale, senza alcun blocco futuro.',
    },
    {
      step: '02',
      title: 'Lavoro da remoto e store online',
      body: 'Passa al Cloud per accesso ovunque, store a 5 temi collegato al magazzino, Portale Clienti e Stripe/PayPal.',
    },
    {
      step: '03',
      title: 'Team vendite e filiali in crescita',
      body: 'Offri ai responsabili visibilità a 3 livelli (proprio, reparto, azienda) e provvigioni automatiche a scaglioni.',
    },
    {
      step: '04',
      title: 'AI Copilot, webhook e API',
      body: 'Attiva i 18 strumenti AI Copilot, i webhook n8n/Zapier e le chiavi API dedicate per il tuo workspace.',
    },
  ],
  es: [
    {
      step: '01',
      title: 'Sumar compañeros en la oficina',
      body: 'Compra una licencia perpetua Pro (LAN) de pago único para 10 a 25 personas en red local, sin bloqueos tras el primer año.',
    },
    {
      step: '02',
      title: 'Trabajo remoto y tienda online',
      body: 'Pasa a Cloud para acceder desde cualquier lugar, con tienda de 5 temas, Portal de Clientes y enlaces Stripe/PayPal.',
    },
    {
      step: '03',
      title: 'Equipos comerciales y sucursales',
      body: 'Aplica privacidad en 3 niveles (propio, departamento, empresa) y comisiones escalonadas automáticas.',
    },
    {
      step: '04',
      title: 'AI Copilot, webhooks y API',
      body: 'Activa las 18 herramientas de IA, webhooks para n8n/Zapier y claves API con permisos para tu espacio.',
    },
  ],
};

export function PricingView({
  locale,
  plans,
  plansLoading,
  onNavigate,
}: PricingViewProps) {
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);

  return (
    <div className="bg-white dark:bg-[#09090b]">
      {/* Pricing Header & Interactive Calculator */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto mb-12 max-w-[780px] px-5 text-center sm:px-8">
          <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
            {t(PV.eyebrow)}
          </p>
          <h1 className="mt-3 text-[36px] font-semibold leading-[1.1] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[54px]">
            {t(PV.h1)}
          </h1>
          <p className="mt-5 text-[17px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
            {t(PV.sub)}
          </p>
        </div>

        <PricingSection
          locale={locale}
          plans={plans}
          plansLoading={plansLoading}
          onNavigate={onNavigate}
          surface="white"
        />
      </section>

      {/* Natural PLG Upgrade Triggers */}
      <section className="border-t border-black/[0.06] bg-white py-20 dark:border-white/[0.08] dark:bg-[#09090b] sm:py-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {t(PV.upEyebrow)}
            </p>
            <h2 className="mt-2.5 text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[36px]">
              {t(PV.upH2)}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
              {t(PV.upSub)}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {UPGRADE_TRIGGERS[locale].map((trigger) => (
              <div key={trigger.step} className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                <span className="text-[12.5px] font-semibold text-[#0071e3] tabular-nums dark:text-[#2997ff]">
                  {trigger.step}
                </span>
                <h3 className="mt-2.5 text-[16px] font-semibold leading-snug text-[#1d1d1f] dark:text-[#fafafa]">
                  {trigger.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">{trigger.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Deployment & Plan Matrix */}
      <section className="bg-[#f5f5f7] py-20 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[36px]">
              {t(PV.matrixH2)}
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
              {t(PV.matrixSub)}
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-[16px] bg-white p-2 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.08] sm:p-4">
            <table className="w-full min-w-[880px] text-start text-[13.5px]">
              <thead>
                <tr className="border-b border-black/[0.08] text-[#6e6e73] dark:border-white/[0.08] dark:text-[#b4b4bd]">
                  <th className="px-4 py-4 text-start font-medium">{t(PV.thCap)}</th>
                  <th className="px-4 py-4 text-start font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {t(PV.thStart)}
                  </th>
                  <th className="px-4 py-4 text-start font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {t(PV.thLan)}
                  </th>
                  <th className="px-4 py-4 text-start font-semibold text-[#0071e3] dark:text-[#2997ff]">
                    {t(PV.thCloud)}
                  </th>
                  <th className="px-4 py-4 text-start font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {t(PV.thSelf)}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
                {DEPLOYMENT_MATRIX.map((row) => (
                  <tr key={row.id}>
                    <td className="px-4 py-3.5 font-medium text-[#1d1d1f] dark:text-[#fafafa]">{t(row.attribute)}</td>
                    <td className="px-4 py-3.5 text-[#6e6e73] dark:text-[#b4b4bd]">{t(row.free)}</td>
                    <td className="px-4 py-3.5 text-[#6e6e73] dark:text-[#b4b4bd]">{t(row.proLan)}</td>
                    <td className="px-4 py-3.5 font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">{t(row.cloud)}</td>
                    <td className="px-4 py-3.5 text-[#6e6e73] dark:text-[#b4b4bd]">{t(row.enterprise)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* All Authentic FAQs */}
      <section className="bg-white py-20 dark:bg-[#09090b] sm:py-28">
        <div className="mx-auto max-w-[840px] px-5 sm:px-8">
          <div className="text-center">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {t(PV.faqEyebrow)}
            </p>
            <h2 className="mt-2 text-[30px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[38px]">
              {t(PV.faqH2)}
            </h2>
          </div>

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
                      {t(item.question)}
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
                        {t(item.answer)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
