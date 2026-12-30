import { useEffect, useState } from 'react';
import { Check, ChevronDown, Minus, Plus } from 'lucide-react';
import { CLOUD_APP_URL, PLAN_HIGHLIGHTS } from '../data/content';
import {
  calculatePlanPrice,
  formatLocalizedNumber,
  formatMoney,
} from '../hooks/useBrandyarData';
import {
  buildLocalePath,
  pickLocale,
  type LocalizedRecord,
  type RouteId,
  type SupportedLocale,
} from '../i18n/config';
import type { BillingCycle, CurrencyCode, PublicPlan } from '../types/brandyar';
import { AppLink } from './AppLink';

interface PricingSectionProps {
  locale: SupportedLocale;
  plans: PublicPlan[];
  plansLoading: boolean;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
  surface?: 'white' | 'gray';
}

type CalcMode = 'pro_lan' | 'pro';

const CURRENCY_OPTIONS: { code: Exclude<CurrencyCode, 'IRT'>; label: string }[] = [
  { code: 'USD', label: 'USD ($)' },
  { code: 'EUR', label: 'EUR (€)' },
  { code: 'GBP', label: 'GBP (£)' },
  { code: 'AED', label: 'AED' },
];

const P = {
  cycleAria: { fa: 'انتخاب دوره پرداخت', en: 'Billing cycle', de: 'Abrechnungszeitraum', it: 'Ciclo di fatturazione', es: 'Ciclo de facturación' },
  monthly: { fa: 'ماهانه', en: 'Monthly', de: 'Monatlich', it: 'Mensile', es: 'Mensual' },
  annual: { fa: 'سالانه', en: 'Annual', de: 'Jährlich', it: 'Annuale', es: 'Anual' },
  currencySr: { fa: 'ارز', en: 'Currency', de: 'Währung', it: 'Valuta', es: 'Divisa' },
  startTitle: { fa: 'شروع', en: 'Start', de: 'Start', it: 'Start', es: 'Start' },
  proLanTitle: { fa: 'پرو LAN', en: 'Pro (LAN)', de: 'Pro (LAN)', it: 'Pro (LAN)', es: 'Pro (LAN)' },
  cloudTitle: { fa: 'کلود', en: 'Cloud', de: 'Cloud', it: 'Cloud', es: 'Cloud' },
  startEyebrow: {
    fa: 'رایگان همیشگی · تک‌کاربره محلی',
    en: 'Free Forever · 1 Local Seat',
    de: 'Dauerhaft kostenlos · 1 lokaler Platz',
    it: 'Gratis per sempre · 1 utente locale',
    es: 'Gratis para siempre · 1 usuario local',
  },
  proLanEyebrow: {
    fa: 'شبکه داخلی دفتر · ۱۰ تا ۲۵ کاربر · دائمی',
    en: 'Office LAN · 10 to 25 Seats · Perpetual',
    de: 'Büronetz (LAN) · 10–25 Plätze · Dauerhaft',
    it: 'Rete d’ufficio (LAN) · 10–25 utenti · Perpetua',
    es: 'Red de oficina (LAN) · 10–25 usuarios · Perpetua',
  },
  cloudEyebrow: {
    fa: 'محبوب‌ترین · ۱۰ تا ۵۰۰ کاربر',
    en: 'Most Popular · 10 to 500 Seats',
    de: 'Am beliebtesten · 10 bis 500 Plätze',
    it: 'Più scelto · 10–500 utenti',
    es: 'Más popular · 10 a 500 usuarios',
  },
  oneTimeLabel: {
    fa: 'یک‌بار پرداخت · دائمی',
    en: 'One-Time · Perpetual',
    de: 'Einmalzahlung · Dauerhaft',
    it: 'Pagamento unico · Perpetua',
    es: 'Pago único · Perpetua',
  },
  mo: { fa: 'ماه', en: 'mo', de: 'Monat', it: 'mese', es: 'mes' },
  yr: { fa: 'سال', en: 'yr', de: 'Jahr', it: 'anno', es: 'año' },
  freeSub1: {
    fa: '۱ کاربر روی یک سیستم محلی، بدون شبکه دفتر',
    en: '1 user · 1 local PC (no LAN)',
    de: '1 Benutzer · 1 lokaler PC (ohne LAN)',
    it: '1 utente · 1 PC locale (senza LAN)',
    es: '1 usuario · 1 PC local (sin LAN)',
  },
  freeSub2: {
    fa: 'رایگان همیشگی روی ویندوز، مک و لینوکس',
    en: 'Free forever on Windows, macOS & Linux',
    de: 'Dauerhaft kostenlos für Windows, macOS & Linux',
    it: 'Gratis per sempre su Windows, macOS e Linux',
    es: 'Gratis para siempre en Windows, macOS y Linux',
  },
  saveAnnual: {
    fa: 'با پرداخت سالانه ۲ ماه رایگان ذخیره کنید',
    en: 'Save 2 months free with annual billing',
    de: '2 Monate gratis bei jährlicher Zahlung',
    it: 'Risparmia 2 mesi gratis con il piano annuale',
    es: 'Ahorra 2 meses gratis con facturación anual',
  },
  ctaFree: {
    fa: 'شروع رایگان و دانلود',
    en: 'Start Free on Desktop',
    de: 'Kostenlos auf Desktop starten',
    it: 'Inizia gratis su Desktop',
    es: 'Empezar gratis en Escritorio',
  },
  ctaLan: {
    fa: 'خرید لایسنس دائمی',
    en: 'Buy Perpetual License',
    de: 'Dauerlizenz kaufen',
    it: 'Acquista licenza perpetua',
    es: 'Comprar licencia perpetua',
  },
  ctaCloud: {
    fa: 'شروع با نسخه کلود',
    en: 'Start with Cloud',
    de: 'Mit Cloud starten',
    it: 'Inizia con Cloud',
    es: 'Empezar con Cloud',
  },
  entEyebrow: {
    fa: 'سازمانی · ۱۰ کاربر به بالا',
    en: 'Enterprise · 10+ Seats',
    de: 'Enterprise · Ab 10 Plätzen',
    it: 'Enterprise · Oltre 10 utenti',
    es: 'Enterprise · 10+ usuarios',
  },
  entHeading: {
    fa: 'تعداد اعضای فعال تیم شما چقدر است؟',
    en: 'How many active team members?',
    de: 'Wie viele aktive Teammitglieder haben Sie?',
    it: 'Quanti membri attivi ha il tuo team?',
    es: '¿Cuántos miembros activos tiene tu equipo?',
  },
  calcPlanAria: {
    fa: 'انتخاب نسخه محاسبه‌گر',
    en: 'Calculator plan',
    de: 'Tarif für Rechner wählen',
    it: 'Seleziona piano calcolatore',
    es: 'Plan de la calculadora',
  },
  decSeats: { fa: 'کاهش کاربر', en: 'Decrease seats', de: 'Plätze verringern', it: 'Riduci utenti', es: 'Reducir usuarios' },
  incSeats: { fa: 'افزایش کاربر', en: 'Increase seats', de: 'Plätze erhöhen', it: 'Aumenta utenti', es: 'Aumentar usuarios' },
  seatsAria: { fa: 'تعداد کاربران فعال تیم', en: 'Active team members', de: 'Aktive Teammitglieder', it: 'Membri attivi', es: 'Miembros activos' },
  sliderAria: { fa: 'اسلایدر تعداد کاربران', en: 'Team seats slider', de: 'Schieberegler Teamgröße', it: 'Selettore numero utenti', es: 'Control deslizante de usuarios' },
  seatsUnit: { fa: 'کاربر', en: 'seats', de: 'Plätze', it: 'utenti', es: 'usuarios' },
  lanCeiling: {
    fa: 'سقف شبکه دفتر: ۲۵ کاربر',
    en: 'Office LAN ceiling: 25 seats',
    de: 'Büronetz-Obergrenze: 25 Plätze',
    it: 'Limite rete LAN: 25 utenti',
    es: 'Límite red LAN: 25 usuarios',
  },
  cloudCeiling: {
    fa: 'تا ۵۰۰ کاربر در کلود',
    en: 'Up to 500 Cloud seats',
    de: 'Bis zu 500 Cloud-Plätze',
    it: 'Fino a 500 utenti in Cloud',
    es: 'Hasta 500 usuarios en Cloud',
  },
  annualBonus: {
    fa: 'شامل ۲ ماه رایگان در پرداخت سالانه',
    en: 'Includes 2 months free on annual billing',
    de: 'Inklusive 2 Gratismonate bei jährlicher Abrechnung',
    it: 'Include 2 mesi gratuiti con fatturazione annuale',
    es: 'Incluye 2 meses gratis con facturación anual',
  },
  ctaCloudWs: {
    fa: 'شروع با نسخه کلود',
    en: 'Start Cloud Workspace',
    de: 'Cloud-Workspace starten',
    it: 'Avvia workspace Cloud',
    es: 'Iniciar espacio en Cloud',
  },
  ctaReqLan: {
    fa: 'خرید لایسنس دائمی',
    en: 'Buy Perpetual License',
    de: 'Dauerlizenz kaufen',
    it: 'Acquista licenza perpetua',
    es: 'Comprar licencia perpetua',
  },
  selfHostedTitle: {
    fa: 'استقرار اختصاصی',
    en: 'Self-Hosted Deployment',
    de: 'Self-Hosted-Bereitstellung',
    it: 'Installazione Self-Hosted',
    es: 'Despliegue Self-Hosted',
  },
  selfHostedBody: {
    fa: 'استقرار روی سرور خودتان یا مدل اختصاصی متناسب با سازمان شما، با شرایط توافقی.',
    en: 'Deploy on your own servers or in a setup tailored to your company. Custom terms.',
    de: 'Betrieb auf Ihrer eigenen Infrastruktur oder als maßgeschneidertes Modell für Ihr Unternehmen.',
    it: 'Installazione sulla tua infrastruttura o in una configurazione su misura per la tua azienda.',
    es: 'Despliega en tu propia infraestructura o en un formato adaptado a tu organización.',
  },
  contactUs: { fa: 'تماس با ما', en: 'Contact Us', de: 'Kontakt aufnehmen', it: 'Contattaci', es: 'Contáctanos' },
  grandfatherNote: {
    fa: 'کاربران نسخه‌های ۱.۰.۹ و قبل‌تر دسکتاپ با ۲ یا ۳ کاربر فعال، پس از بروزرسانی نیز ظرفیت و دسترسی شبکه دفتر خود را حفظ می‌کنند.',
    en: 'Already on Desktop v1.0.9 or earlier with 2–3 active users? Your seats and Office LAN access stay intact when you update.',
    de: 'Bereits auf Desktop v1.0.9 oder früher mit 2–3 aktiven Benutzern? Ihre Plätze und der Büronetzwerk-Zugang bleiben beim Update erhalten.',
    it: 'Usi già Desktop v1.0.9 o precedente con 2–3 utenti attivi? I tuoi posti e l’accesso LAN restano invariati dopo l’aggiornamento.',
    es: '¿Ya usas Escritorio v1.0.9 o anterior con 2–3 usuarios activos? Tus plazas y acceso en red LAN se mantienen al actualizar.',
  },
};

function defaultCurrencyForLocale(locale: SupportedLocale): Exclude<CurrencyCode, 'IRT'> {
  if (locale === 'de' || locale === 'it' || locale === 'es') return 'EUR';
  return 'USD';
}

export function PricingSection({
  locale,
  plans,
  plansLoading,
  onNavigate,
  surface = 'white',
}: PricingSectionProps) {
  const isFa = locale === 'fa';
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);
  const [globalCurrency, setGlobalCurrency] = useState<Exclude<CurrencyCode, 'IRT'>>(() =>
    defaultCurrencyForLocale(locale),
  );
  const [cycle, setCycle] = useState<BillingCycle>('annual');
  const [calcMode, setCalcMode] = useState<CalcMode>('pro');
  const [calcSeats, setCalcSeats] = useState<number>(25);

  useEffect(() => {
    if (!isFa) {
      setGlobalCurrency(defaultCurrencyForLocale(locale));
    }
  }, [locale, isFa]);

  const activeCurrency: CurrencyCode = isFa ? 'IRT' : globalCurrency;

  const freePlan = plans.find((p) => p.code.toLowerCase() === 'free') ?? plans[0];
  const proLanPlan = plans.find((p) => p.code.toLowerCase() === 'pro_lan') ?? plans[1];
  const cloudPlan = plans.find((p) => p.code.toLowerCase() === 'pro') ?? plans[2];

  const calcPlan = calcMode === 'pro_lan' ? proLanPlan : cloudPlan;
  const calcMinSeats = calcPlan?.includedSeats ?? 10;
  const calcMaxSeats = calcPlan?.maxSeats ?? (calcMode === 'pro_lan' ? 25 : 500);
  const clampedSeats = Math.min(Math.max(calcSeats, calcMinSeats), calcMaxSeats);

  const handleModeSwitch = (next: CalcMode) => {
    setCalcMode(next);
    const maxForNext = next === 'pro_lan' ? (proLanPlan?.maxSeats ?? 25) : (cloudPlan?.maxSeats ?? 500);
    const minForNext = next === 'pro_lan' ? (proLanPlan?.includedSeats ?? 10) : (cloudPlan?.includedSeats ?? 10);
    setCalcSeats((prev) => Math.min(Math.max(prev, minForNext), maxForNext));
  };

  const handleSeatChange = (next: number) => {
    if (!Number.isFinite(next)) return;
    setCalcSeats(Math.min(calcMaxSeats, Math.max(calcMinSeats, Math.round(next))));
  };

  const calcPresets = calcMode === 'pro_lan' ? [10, 15, 20, 25] : [10, 25, 50, 100, 250, 500];
  const calcPrice = calcPlan
    ? calculatePlanPrice(calcPlan, clampedSeats, activeCurrency, cycle)
    : null;

  const isGray = surface === 'gray';
  const baseCardBg = isGray
    ? 'bg-white ring-1 ring-black/[0.07] dark:bg-[#111114] dark:ring-white/[0.08]'
    : 'bg-[#f5f5f7] ring-1 ring-black/[0.07] dark:bg-[#111114] dark:ring-white/[0.08]';

  const coreCards = [freePlan, proLanPlan, cloudPlan].filter(Boolean) as PublicPlan[];

  const formatAnnualEquals = (monthlyEq: number) => {
    const m = formatMoney(monthlyEq, activeCurrency, locale);
    if (locale === 'fa') return `معادل ${m} در ماه · ۲ ماه رایگان در پرداخت سالانه`;
    if (locale === 'de') return `Entspricht ${m}/Monat · 2 Monate gratis jährlich`;
    if (locale === 'it') return `Equivale a ${m}/mese · 2 mesi gratis sull’annuale`;
    if (locale === 'es') return `Equivale a ${m}/mes · 2 meses gratis al año`;
    return `Equals ${m}/mo · 2 months free annually`;
  };

  const formatSeatsMeta = (included: number, extraUnit: number, maxDevices: number) => {
    const extraStr = formatMoney(extraUnit, activeCurrency, locale);
    if (locale === 'fa') {
      return `شامل ${formatLocalizedNumber(included, locale)} کاربر پایه · کاربر اضافه ${extraStr} · ${formatLocalizedNumber(maxDevices, locale)} دستگاه/کاربر`;
    }
    if (locale === 'de') {
      return `Inkl. ${included} Plätze · Weiterer Platz ${extraStr} · ${maxDevices} ${maxDevices === 1 ? 'Gerät' : 'Geräte'}/Nutzer`;
    }
    if (locale === 'it') {
      return `Include ${included} utenti · Extra ${extraStr} · ${maxDevices} ${maxDevices === 1 ? 'dispositivo' : 'dispositivi'}/utente`;
    }
    if (locale === 'es') {
      return `Incluye ${included} usuarios · Extra ${extraStr} · ${maxDevices} ${maxDevices === 1 ? 'dispositivo' : 'dispositivos'}/usuario`;
    }
    return `Includes ${included} seats · Extra ${extraStr} · ${maxDevices} ${maxDevices === 1 ? 'device' : 'devices'}/user`;
  };

  const formatCalcBreakdown = (included: number, extraSeats: number, extraUnit: number) => {
    const extraStr = formatMoney(extraUnit, activeCurrency, locale);
    if (extraSeats > 0) {
      if (locale === 'fa') {
        return `پایه ${formatLocalizedNumber(included, locale)} کاربر + ${formatLocalizedNumber(extraSeats, locale)} کاربر اضافه × ${extraStr}`;
      }
      if (locale === 'de') return `Basis ${included} + ${extraSeats} extra × ${extraStr}`;
      if (locale === 'it') return `Base ${included} + ${extraSeats} extra × ${extraStr}`;
      if (locale === 'es') return `Base ${included} + ${extraSeats} extra × ${extraStr}`;
      return `Base ${included} + ${extraSeats} extra × ${extraStr}`;
    }
    if (locale === 'fa') {
      return `شامل ${formatLocalizedNumber(included, locale)} کاربر پایه · کاربر اضافه ${extraStr}`;
    }
    if (locale === 'de') return `Inkl. ${included} Basisplätze · Weiterer Platz ${extraStr}`;
    if (locale === 'it') return `Include ${included} utenti base · Extra ${extraStr}`;
    if (locale === 'es') return `Incluye ${included} usuarios base · Extra ${extraStr}`;
    return `Includes ${included} base seats · Extra ${extraStr}`;
  };

  const formatPerpetualRenewal = (annualRenewal: number) => {
    const r = formatMoney(annualRenewal, activeCurrency, locale);
    if (locale === 'fa') {
      return `۱ سال آپدیت رایگان · تمدید اختیاری (۲۵٪): ${r}/سال`;
    }
    if (locale === 'de') {
      return `1 Jahr Updates inkl. · Optional (25 %): ${r}/Jahr`;
    }
    if (locale === 'it') {
      return `1 anno di aggiornamenti incl. · Opzionale (25%): ${r}/anno`;
    }
    if (locale === 'es') {
      return `1 año de actualizaciones incl. · Opcional (25 %): ${r}/año`;
    }
    return `1 yr free updates · Optional renewal (25%): ${r}/yr`;
  };

  const formatPerpetualNote = () => {
    if (locale === 'fa') {
      return 'پس از سال اول هرگز قفل نمی‌شود · سرویس‌های ابری، AI و فروشگاه جداگانه‌اند';
    }
    if (locale === 'de') {
      return 'Läuft dauerhaft ohne Sperre · Cloud, KI & Shop sind separat';
    }
    if (locale === 'it') {
      return 'Non si blocca mai · Cloud, AI e store online sono separati';
    }
    if (locale === 'es') {
      return 'Nunca se bloquea · Cloud, IA y tienda son independientes';
    }
    return 'Never locks after year 1 · Cloud, AI & Store are separate';
  };

  return (
    <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
      {/* Large Centered Billing Cycle Toggle + Currency Dropdown */}
      <div className="flex flex-col items-center justify-center gap-4">
        <div
          role="group"
          aria-label={t(P.cycleAria)}
          className="inline-flex items-center rounded-full bg-[#e8e8ed]/90 p-1.5 shadow-inner dark:bg-white/[0.08] dark:ring-1 dark:ring-white/[0.1]"
        >
          {(
            [
              { id: 'monthly', label: t(P.monthly) },
              { id: 'annual', label: t(P.annual) },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={cycle === item.id}
              onClick={() => setCycle(item.id)}
              className={`emil-segment min-w-[126px] whitespace-nowrap rounded-full px-7 py-2.5 text-[15px] font-semibold transition-all sm:min-w-[144px] sm:text-[15.5px] ${
                cycle === item.id
                  ? 'bg-white text-[#1d1d1f] shadow-[0_2px_8px_rgba(0,0,0,0.08)] dark:bg-white/[0.18] dark:text-[#fafafa] dark:shadow-[0_2px_10px_rgba(0,0,0,0.45)]'
                  : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Currency Selector Dropdown (Global) or Toman Indicator (FA) */}
        <div className="flex items-center justify-center">
          {isFa ? (
            <span className="text-[13px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
              پرداخت به تومان · درگاه امن زیبال (شتاب)
            </span>
          ) : (
            <div className="relative inline-flex items-center">
              <label htmlFor="brandyar-currency-select" className="sr-only">
                {t(P.currencySr)}
              </label>
              <select
                id="brandyar-currency-select"
                value={globalCurrency}
                onChange={(e) => setGlobalCurrency(e.target.value as Exclude<CurrencyCode, 'IRT'>)}
                className="appearance-none rounded-full bg-white py-1.5 pe-8 ps-4 text-[13px] font-medium text-[#1d1d1f] ring-1 ring-black/10 transition-colors hover:ring-black/20 focus:border-[#0071e3] focus:outline-none dark:bg-[#16161b] dark:text-[#fafafa] dark:ring-white/[0.14] dark:hover:ring-white/25"
              >
                {CURRENCY_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute end-2.5 h-3.5 w-3.5 text-[#6e6e73] dark:text-[#b4b4bd]"
                aria-hidden="true"
              />
            </div>
          )}
        </div>
      </div>

      {/* 3 Core Cards Side-by-Side (Start, Pro LAN, Cloud) */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {coreCards.map((plan) => {
          const code = plan.code.toLowerCase();
          const isFree = code === 'free';
          const isProLan = code === 'pro_lan';
          const isCloud = code === 'pro';

          const baseCalc = calculatePlanPrice(plan, plan.includedSeats, activeCurrency, cycle);
          const isPerpetualCard = isProLan || baseCalc.isPerpetual;
          const monthlyEquivalent =
            cycle === 'annual' && !isFree && !isPerpetualCard
              ? Math.round((baseCalc.total / 12) * 100) / 100
              : baseCalc.total;
          const highlights = pickLocale(PLAN_HIGHLIGHTS[code] ?? PLAN_HIGHLIGHTS.pro, locale);

          const title = isFree ? t(P.startTitle) : isProLan ? t(P.proLanTitle) : t(P.cloudTitle);
          const eyebrow = isFree ? t(P.startEyebrow) : isProLan ? t(P.proLanEyebrow) : t(P.cloudEyebrow);
          const maxDevices = plan.maxDevicesPerUser ?? (isCloud ? 2 : 1);

          return (
            <div
              key={plan.code}
              className={`flex flex-col justify-between rounded-[18px] p-7 sm:p-8 ${
                isCloud
                  ? 'bg-[#111114] text-white ring-1 ring-black/15 shadow-[0_18px_50px_rgba(0,0,0,0.16)] dark:bg-[#18181f] dark:ring-1 dark:ring-white/25 dark:shadow-[0_18px_50px_rgba(0,0,0,0.5)]'
                  : baseCardBg
              }`}
            >
              <div>
                <p
                  className={`text-[12.5px] font-medium ${
                    isCloud
                      ? 'text-[#2997ff]'
                      : 'text-[#6e6e73] dark:text-[#b4b4bd]'
                  }`}
                >
                  {eyebrow}
                </p>

                <h3
                  className={`mt-2.5 text-[24px] font-semibold leading-snug tracking-tight ${
                    isCloud ? 'text-white' : 'text-[#1d1d1f] dark:text-[#fafafa]'
                  }`}
                >
                  {title}
                </h3>

                <div
                  aria-live="polite"
                  aria-atomic="true"
                  className={`mt-5 border-y py-5 ${
                    isCloud
                      ? 'border-white/[0.12]'
                      : 'border-black/[0.06] dark:border-white/[0.08]'
                  }`}
                >
                  {plansLoading ? (
                    <div
                      aria-busy="true"
                      className={`h-9 w-36 rounded-[8px] ${
                        isCloud ? 'bg-white/10' : 'bg-black/[0.06] dark:bg-white/[0.08]'
                      }`}
                    />
                  ) : (
                    <>
                      <div className="flex flex-wrap items-baseline gap-1.5">
                        <span
                          className={`text-[30px] font-semibold tracking-tight tabular-nums ${
                            isCloud ? 'text-white' : 'text-[#1d1d1f] dark:text-[#fafafa]'
                          }`}
                        >
                          {formatMoney(baseCalc.total, activeCurrency, locale)}
                        </span>
                        {isPerpetualCard ? (
                          <span className="text-[12.5px] font-medium text-[#0071e3] dark:text-[#4aa8ff]">
                            {t(P.oneTimeLabel)}
                          </span>
                        ) : !isFree ? (
                          <span
                            className={`text-[13.5px] ${
                              isCloud ? 'text-[#a1a1a6]' : 'text-[#6e6e73] dark:text-[#b4b4bd]'
                            }`}
                          >
                            / {cycle === 'monthly' ? t(P.mo) : t(P.yr)}
                          </span>
                        ) : null}
                      </div>

                      <p
                        className={`mt-2 text-[12.5px] leading-relaxed tabular-nums ${
                          isCloud ? 'text-[#c7c7cc]' : 'text-[#6e6e73] dark:text-[#b4b4bd]'
                        }`}
                      >
                        {isFree
                          ? t(P.freeSub1)
                          : isPerpetualCard
                            ? formatPerpetualRenewal(baseCalc.annualRenewalTotal)
                            : cycle === 'annual'
                              ? formatAnnualEquals(monthlyEquivalent)
                              : t(P.saveAnnual)}
                      </p>

                      <p
                        className={`mt-1.5 text-[12px] tabular-nums ${
                          isCloud ? 'text-[#8e8e98]' : 'text-[#86868b] dark:text-[#8e8e98]'
                        }`}
                      >
                        {isFree
                          ? t(P.freeSub2)
                          : formatSeatsMeta(plan.includedSeats, baseCalc.extraSeatUnitPrice, maxDevices)}
                      </p>
                      {isPerpetualCard && (
                        <p className="mt-1.5 text-[11.5px] text-[#86868b] dark:text-[#8e8e98]">
                          {formatPerpetualNote()}
                        </p>
                      )}
                    </>
                  )}
                </div>

                <ul
                  className={`mt-6 space-y-2.5 text-[13.5px] leading-relaxed ${
                    isCloud ? 'text-[#e4e4e7]' : 'text-[#1d1d1f] dark:text-[#d4d4d8]'
                  }`}
                >
                  {highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-1 h-3.5 w-3.5 shrink-0 ${
                          isCloud
                            ? 'text-[#2997ff]'
                            : 'text-[#86868b] dark:text-[#8e8e98]'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                {isFree ? (
                  <AppLink
                    locale={locale}
                    routeId="download"
                    onNavigate={onNavigate}
                    className="emil-press flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#1d1d1f] px-4 text-[13.5px] font-medium text-white hover:bg-[#333336] dark:bg-white/[0.1] dark:text-[#fafafa] dark:ring-1 dark:ring-white/[0.14] dark:hover:bg-white/[0.16]"
                  >
                    {t(P.ctaFree)}
                  </AppLink>
                ) : isProLan ? (
                  <AppLink
                    locale={locale}
                    routeId="demo"
                    onNavigate={onNavigate}
                    className="emil-press flex min-h-[44px] w-full items-center justify-center rounded-full bg-white px-4 text-[13.5px] font-medium text-[#1d1d1f] ring-1 ring-black/15 hover:bg-[#f5f5f7] dark:bg-white/[0.08] dark:text-[#fafafa] dark:ring-white/[0.14] dark:hover:bg-white/[0.14]"
                  >
                    {t(P.ctaLan)}
                  </AppLink>
                ) : (
                  <a
                    href={CLOUD_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="emil-press flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#0071e3] px-4 text-[13.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                  >
                    {t(P.ctaCloud)}
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Combined Horizontal Enterprise Card (10+ Seat Calculator + Unpriced Self-Hosted Strip) */}
      <div
        className={`mt-8 overflow-hidden rounded-[18px] ${
          isGray
            ? 'bg-white ring-1 ring-black/[0.07] dark:bg-[#111114] dark:ring-white/[0.08]'
            : 'bg-[#f5f5f7] ring-1 ring-black/[0.07] dark:bg-[#111114] dark:ring-white/[0.08]'
        }`}
      >
        <div className="p-6 sm:p-8 lg:p-9">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[12.5px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                    {t(P.entEyebrow)}
                  </p>
                  <h3 className="mt-1 text-[21px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[23px]">
                    {t(P.entHeading)}
                  </h3>
                </div>

                {/* Mini Mode Toggle inside Enterprise Card */}
                <div
                  role="group"
                  aria-label={t(P.calcPlanAria)}
                  className="inline-flex rounded-full bg-[#e8e8ed]/90 p-1 dark:bg-white/[0.08] dark:ring-1 dark:ring-white/[0.1]"
                >
                  {(
                    [
                      { id: 'pro_lan', label: t(P.proLanTitle) },
                      { id: 'pro', label: t(P.cloudTitle) },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={calcMode === opt.id}
                      onClick={() => handleModeSwitch(opt.id)}
                      className={`emil-segment whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12.5px] font-medium ${
                        calcMode === opt.id
                          ? 'bg-white text-[#1d1d1f] shadow-xs dark:bg-white/[0.18] dark:text-[#fafafa]'
                          : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Controls: Stepper + Numeric Input + Slider */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white p-1 ring-1 ring-black/[0.09] dark:bg-white/[0.06] dark:ring-white/[0.12]">
                  <button
                    type="button"
                    onClick={() => handleSeatChange(clampedSeats - 1)}
                    disabled={clampedSeats <= calcMinSeats}
                    aria-label={t(P.decSeats)}
                    className="emil-press-sm inline-flex h-8 w-8 items-center justify-center rounded-full text-[#1d1d1f] hover:bg-[#f5f5f7] disabled:opacity-35 dark:text-[#fafafa] dark:hover:bg-white/[0.12]"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={calcMinSeats}
                    max={calcMaxSeats}
                    value={clampedSeats}
                    onChange={(e) => handleSeatChange(Number(e.target.value))}
                    aria-label={t(P.seatsAria)}
                    className="w-16 bg-transparent text-center text-[15px] font-semibold text-[#1d1d1f] tabular-nums focus:outline-none dark:text-[#fafafa]"
                  />
                  <button
                    type="button"
                    onClick={() => handleSeatChange(clampedSeats + 1)}
                    disabled={clampedSeats >= calcMaxSeats}
                    aria-label={t(P.incSeats)}
                    className="emil-press-sm inline-flex h-8 w-8 items-center justify-center rounded-full text-[#1d1d1f] hover:bg-[#f5f5f7] disabled:opacity-35 dark:text-[#fafafa] dark:hover:bg-white/[0.12]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                {/* Quick Presets */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {calcPresets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handleSeatChange(preset)}
                      className={`rounded-full px-3 py-1 text-[12px] font-medium tabular-nums transition-colors ${
                        clampedSeats === preset
                          ? 'bg-[#1d1d1f] text-white dark:bg-white dark:text-[#09090b]'
                          : 'bg-white text-[#6e6e73] ring-1 ring-black/[0.08] hover:text-[#1d1d1f] dark:bg-white/[0.06] dark:text-[#b4b4bd] dark:ring-white/[0.1] dark:hover:text-[#fafafa]'
                      }`}
                    >
                      {formatLocalizedNumber(preset, locale)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <input
                  id="brandyar-enterprise-seat-range"
                  type="range"
                  min={calcMinSeats}
                  max={calcMaxSeats}
                  step={1}
                  value={clampedSeats}
                  onChange={(e) => handleSeatChange(Number(e.target.value))}
                  aria-label={t(P.sliderAria)}
                  className="brandyar-slider"
                />
                <div className="mt-1.5 flex items-center justify-between text-[11.5px] text-[#86868b] tabular-nums dark:text-[#8e8e98]">
                  <span>
                    {formatLocalizedNumber(calcMinSeats, locale)} {t(P.seatsUnit)}
                  </span>
                  <span>{calcMode === 'pro_lan' ? t(P.lanCeiling) : t(P.cloudCeiling)}</span>
                </div>
              </div>
            </div>

            {/* Right / End: Live Total Output & CTA */}
            <div className="flex flex-col justify-between rounded-[14px] bg-white p-6 ring-1 ring-black/[0.06] dark:bg-[#18181f] dark:ring-white/[0.1] lg:col-span-5">
              <div aria-live="polite" aria-atomic="true">
                <p className="text-[12.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
                  {calcMode === 'pro_lan' ? t(P.proLanTitle) : t(P.cloudTitle)} ·{' '}
                  {formatLocalizedNumber(clampedSeats, locale)} {t(P.seatsUnit)}
                </p>

                <div className="mt-2 flex flex-wrap items-baseline gap-1.5">
                  <span className="text-[30px] font-semibold tracking-tight text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                    {calcPrice ? formatMoney(calcPrice.total, activeCurrency, locale) : '—'}
                  </span>
                  {calcMode === 'pro_lan' ? (
                    <span className="text-[12.5px] font-medium text-[#0071e3] dark:text-[#4aa8ff]">
                      {t(P.oneTimeLabel)}
                    </span>
                  ) : (
                    <span className="text-[13.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                      / {cycle === 'monthly' ? t(P.mo) : t(P.yr)}
                    </span>
                  )}
                </div>

                {calcPrice && calcPlan && (
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#6e6e73] tabular-nums dark:text-[#b4b4bd]">
                    {formatCalcBreakdown(
                      calcPlan.includedSeats,
                      calcPrice.extraSeats,
                      calcPrice.extraSeatUnitPrice,
                    )}
                  </p>
                )}

                {calcMode === 'pro_lan' && calcPrice ? (
                  <div className="mt-2 space-y-1">
                    <p className="text-[12.5px] font-medium text-[#0071e3] tabular-nums dark:text-[#4aa8ff]">
                      {formatPerpetualRenewal(calcPrice.annualRenewalTotal)}
                    </p>
                    <p className="text-[11.5px] text-[#86868b] dark:text-[#8e8e98]">
                      {formatPerpetualNote()}
                    </p>
                  </div>
                ) : cycle === 'annual' ? (
                  <p className="mt-1 text-[12px] font-medium text-[#0071e3] dark:text-[#4aa8ff]">
                    {t(P.annualBonus)}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                {calcMode === 'pro' ? (
                  <a
                    href={CLOUD_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="emil-press flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#0071e3] px-5 text-[13.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                  >
                    {t(P.ctaCloudWs)}
                  </a>
                ) : (
                  <AppLink
                    locale={locale}
                    routeId="demo"
                    onNavigate={onNavigate}
                    className="emil-press flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#1d1d1f] px-5 text-[13.5px] font-medium text-white hover:bg-[#333336] dark:bg-white/[0.12] dark:text-[#fafafa] dark:ring-1 dark:ring-white/[0.14] dark:hover:bg-white/[0.18]"
                  >
                    {t(P.ctaReqLan)}
                  </AppLink>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip inside the same card: Unpriced Self-Hosted Option */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-black/[0.07] bg-black/[0.02] px-6 py-5 dark:border-white/[0.08] dark:bg-white/[0.025] sm:flex-row sm:items-center sm:px-8 lg:px-9">
          <div>
            <h4 className="text-[15.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
              {t(P.selfHostedTitle)}
            </h4>
            <p className="mt-1 text-[13.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
              {t(P.selfHostedBody)}
            </p>
          </div>
          <a
            href={buildLocalePath(locale, 'demo')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('demo');
            }}
            className="emil-press inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-full bg-white px-6 text-[13.5px] font-medium text-[#1d1d1f] ring-1 ring-black/15 hover:bg-[#f5f5f7] dark:bg-transparent dark:text-[#fafafa] dark:ring-white/[0.2] dark:hover:bg-white/[0.08]"
          >
            {t(P.contactUs)}
          </a>
        </div>
      </div>

      {/* Grandfathering Guarantee Note */}
      <p
        className={`mt-6 rounded-[12px] px-5 py-3.5 text-center text-[13px] leading-relaxed ${
          isGray
            ? 'bg-white text-[#6e6e73] ring-1 ring-black/[0.05] dark:bg-[#111114] dark:text-[#b4b4bd] dark:ring-white/[0.08]'
            : 'bg-[#f5f5f7] text-[#6e6e73] ring-1 ring-black/[0.05] dark:bg-[#111114] dark:text-[#b4b4bd] dark:ring-white/[0.08]'
        }`}
      >
        {t(P.grandfatherNote)}
      </p>
    </div>
  );
}
