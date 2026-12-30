import { useEffect, useMemo, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import {
  LOCALE_REGISTRY,
  pickLocale,
  type LocalizedRecord,
  type SupportedLocale,
} from '../../i18n/config';
import type { PublicPlan } from '../../types/brandyar';

interface StackToolOption {
  id: string;
  label: string;
  sublabel: string;
  billingType: 'per-seat' | 'flat';
  defaultCost: number;
  hoursSavedPerWeek: number;
  enabled: boolean;
}

interface StackSavingsCalculatorProps {
  locale: SupportedLocale;
  plans: PublicPlan[];
}

function getDefaultTools(locale: SupportedLocale): StackToolOption[] {
  if (locale === 'fa') {
    return [
      {
        id: 'crm',
        label: 'نرم‌افزار CRM و پیگیری فروش',
        sublabel: 'اشتراک ماهانه به ازای هر کاربر',
        billingType: 'per-seat',
        defaultCost: 350_000,
        hoursSavedPerWeek: 2.5,
        enabled: true,
      },
      {
        id: 'accounting',
        label: 'نرم‌افزار حسابداری، چک و مؤدیان',
        sublabel: 'هزینه ماهانه پشتیبانی، تمدید و بخش مالیاتی',
        billingType: 'flat',
        defaultCost: 950_000,
        hoursSavedPerWeek: 3,
        enabled: true,
      },
      {
        id: 'inventory',
        label: 'نرم‌افزار انبارداری و کاردکس کالا',
        sublabel: 'هزینه ماهانه زیرسیستم انبار و انتقال کالا',
        billingType: 'flat',
        defaultCost: 650_000,
        hoursSavedPerWeek: 2,
        enabled: true,
      },
      {
        id: 'storefront',
        label: 'سایت فروشگاهی، هاست و افزونه‌های رابط',
        sublabel: 'هاست، نگهداری فنی و افزونه اتصال به حسابداری',
        billingType: 'flat',
        defaultCost: 1_200_000,
        hoursSavedPerWeek: 2.5,
        enabled: true,
      },
      {
        id: 'projects',
        label: 'ابزار مدیریت پروژه و وظایف تیم',
        sublabel: 'اشتراک ماهانه به ازای هر کاربر',
        billingType: 'per-seat',
        defaultCost: 220_000,
        hoursSavedPerWeek: 1.5,
        enabled: false,
      },
      {
        id: 'hr',
        label: 'محاسبه حقوق، پورسانت و کارکرد تیم',
        sublabel: 'هزینه نرم‌افزار حقوق یا زمان اکسل ماهانه',
        billingType: 'flat',
        defaultCost: 500_000,
        hoursSavedPerWeek: 1.5,
        enabled: false,
      },
    ];
  }

  if (locale === 'de') {
    return [
      {
        id: 'crm',
        label: 'Separates CRM & Pipeline',
        sublabel: 'Monatliches Abo pro Nutzer',
        billingType: 'per-seat',
        defaultCost: 25,
        hoursSavedPerWeek: 2.5,
        enabled: true,
      },
      {
        id: 'accounting',
        label: 'Buchhaltung & Faktura',
        sublabel: 'Monatliches Firmenabo',
        billingType: 'flat',
        defaultCost: 45,
        hoursSavedPerWeek: 3,
        enabled: true,
      },
      {
        id: 'inventory',
        label: 'Lager- & Warenwirtschafts-Add-on',
        sublabel: 'Monatliche Gebühr für Bestände & Einkauf',
        billingType: 'flat',
        defaultCost: 65,
        hoursSavedPerWeek: 2,
        enabled: true,
      },
      {
        id: 'storefront',
        label: 'Online-Shop + Sync-Plugins',
        sublabel: 'Shop-Tarif plus Schnittstellen-Erweiterungen',
        billingType: 'flat',
        defaultCost: 55,
        hoursSavedPerWeek: 2.5,
        enabled: true,
      },
      {
        id: 'projects',
        label: 'Projekt- & Zeiterfassungs-App',
        sublabel: 'Monatliches Abo pro Nutzer',
        billingType: 'per-seat',
        defaultCost: 12,
        hoursSavedPerWeek: 1.5,
        enabled: false,
      },
      {
        id: 'hr',
        label: 'Provisions- & Lohn-Tool',
        sublabel: 'Monatliches Zusatzpaket',
        billingType: 'flat',
        defaultCost: 39,
        hoursSavedPerWeek: 1.5,
        enabled: false,
      },
    ];
  }

  if (locale === 'it') {
    return [
      {
        id: 'crm',
        label: 'CRM e pipeline dedicati',
        sublabel: 'Abbonamento mensile per utente',
        billingType: 'per-seat',
        defaultCost: 25,
        hoursSavedPerWeek: 2.5,
        enabled: true,
      },
      {
        id: 'accounting',
        label: 'Contabilità e fatturazione Cloud',
        sublabel: 'Abbonamento aziendale mensile',
        billingType: 'flat',
        defaultCost: 45,
        hoursSavedPerWeek: 3,
        enabled: true,
      },
      {
        id: 'inventory',
        label: 'Gestionale magazzino e ordini',
        sublabel: 'Canone mensile giacenze e fornitori',
        billingType: 'flat',
        defaultCost: 65,
        hoursSavedPerWeek: 2,
        enabled: true,
      },
      {
        id: 'storefront',
        label: 'E-commerce + plugin di sincronizzazione',
        sublabel: 'Piano negozio più connettori magazzino',
        billingType: 'flat',
        defaultCost: 55,
        hoursSavedPerWeek: 2.5,
        enabled: true,
      },
      {
        id: 'projects',
        label: 'App progetti e tracciamento ore',
        sublabel: 'Abbonamento mensile per utente',
        billingType: 'per-seat',
        defaultCost: 12,
        hoursSavedPerWeek: 1.5,
        enabled: false,
      },
      {
        id: 'hr',
        label: 'Strumento provvigioni e paghe',
        sublabel: 'Modulo mensile dedicato',
        billingType: 'flat',
        defaultCost: 39,
        hoursSavedPerWeek: 1.5,
        enabled: false,
      },
    ];
  }

  if (locale === 'es') {
    return [
      {
        id: 'crm',
        label: 'CRM y embudo de ventas',
        sublabel: 'Suscripción mensual por usuario',
        billingType: 'per-seat',
        defaultCost: 25,
        hoursSavedPerWeek: 2.5,
        enabled: true,
      },
      {
        id: 'accounting',
        label: 'Contabilidad y facturación Cloud',
        sublabel: 'Suscripción mensual de empresa',
        billingType: 'flat',
        defaultCost: 45,
        hoursSavedPerWeek: 3,
        enabled: true,
      },
      {
        id: 'inventory',
        label: 'Módulo de inventario y almacén',
        sublabel: 'Herramienta mensual de stock y compras',
        billingType: 'flat',
        defaultCost: 65,
        hoursSavedPerWeek: 2,
        enabled: true,
      },
      {
        id: 'storefront',
        label: 'Tienda online + plugins de enlace',
        sublabel: 'Plan e-commerce más conectores de inventario',
        billingType: 'flat',
        defaultCost: 55,
        hoursSavedPerWeek: 2.5,
        enabled: true,
      },
      {
        id: 'projects',
        label: 'App de proyectos y control horario',
        sublabel: 'Suscripción mensual por usuario',
        billingType: 'per-seat',
        defaultCost: 12,
        hoursSavedPerWeek: 1.5,
        enabled: false,
      },
      {
        id: 'hr',
        label: 'Herramienta de comisiones y nómina',
        sublabel: 'Complemento mensual dedicado',
        billingType: 'flat',
        defaultCost: 39,
        hoursSavedPerWeek: 1.5,
        enabled: false,
      },
    ];
  }

  return [
    {
      id: 'crm',
      label: 'Dedicated CRM & Pipeline',
      sublabel: 'Monthly per-seat subscription',
      billingType: 'per-seat',
      defaultCost: 25,
      hoursSavedPerWeek: 2.5,
      enabled: true,
    },
    {
      id: 'accounting',
      label: 'Cloud Accounting & Invoicing',
      sublabel: 'Monthly company subscription',
      billingType: 'flat',
      defaultCost: 45,
      hoursSavedPerWeek: 3,
      enabled: true,
    },
    {
      id: 'inventory',
      label: 'Inventory & Warehouse Add-on',
      sublabel: 'Monthly stock & PO tracking tool',
      billingType: 'flat',
      defaultCost: 69,
      hoursSavedPerWeek: 2,
      enabled: true,
    },
    {
      id: 'storefront',
      label: 'E-Commerce Store + Sync Plugins',
      sublabel: 'Storefront plan plus inventory bridge apps',
      billingType: 'flat',
      defaultCost: 59,
      hoursSavedPerWeek: 2.5,
      enabled: true,
    },
    {
      id: 'projects',
      label: 'Project & Time Tracking App',
      sublabel: 'Monthly per-seat subscription',
      billingType: 'per-seat',
      defaultCost: 12,
      hoursSavedPerWeek: 1.5,
      enabled: false,
    },
    {
      id: 'hr',
      label: 'Sales Commission & Payroll Tool',
      sublabel: 'Monthly payroll or commission add-on',
      billingType: 'flat',
      defaultCost: 40,
      hoursSavedPerWeek: 1.5,
      enabled: false,
    },
  ];
}

function isEuroLocale(locale: SupportedLocale): boolean {
  return locale === 'de' || locale === 'it' || locale === 'es';
}

function formatMoney(amount: number, locale: SupportedLocale): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  if (locale === 'fa') {
    return `${new Intl.NumberFormat('fa-IR').format(safe)} تومان`;
  }
  return new Intl.NumberFormat(LOCALE_REGISTRY[locale].bcp47, {
    style: 'currency',
    currency: isEuroLocale(locale) ? 'EUR' : 'USD',
    maximumFractionDigits: 0,
  }).format(safe);
}

export function StackSavingsCalculator({ locale, plans }: StackSavingsCalculatorProps) {
  const isFa = locale === 'fa';
  const useEur = isEuroLocale(locale);
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);

  const [seats, setSeats] = useState<number>(6);
  const [preferOffline, setPreferOffline] = useState<boolean>(false);
  const [annualBilling, setAnnualBilling] = useState<boolean>(true);
  const [tools, setTools] = useState<StackToolOption[]>(() => getDefaultTools(locale));

  useEffect(() => {
    setTools(getDefaultTools(locale));
  }, [locale]);

  const toggleTool = (id: string) => {
    setTools((prev) =>
      prev.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item)),
    );
  };

  const updateCost = (id: string, nextCost: number) => {
    setTools((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, defaultCost: Math.max(0, Number.isFinite(nextCost) ? nextCost : 0) } : item,
      ),
    );
  };

  const resetDefaults = () => {
    setSeats(6);
    setPreferOffline(false);
    setAnnualBilling(true);
    setTools(getDefaultTools(locale));
  };

  const calc = useMemo(() => {
    const activeTools = tools.filter((item) => item.enabled);
    const currentMonthly = activeTools.reduce((sum, item) => {
      return sum + (item.billingType === 'per-seat' ? item.defaultCost * seats : item.defaultCost);
    }, 0);
    const currentAnnual = currentMonthly * 12;
    const weeklyHoursSaved = activeTools.reduce((sum, item) => sum + item.hoursSavedPerWeek, 0);
    const annualHoursSaved = Math.round(weeklyHoursSaved * 50);

    const proLanPlan = plans.find((p) => p.code === 'pro_lan');
    const proPlan = plans.find((p) => p.code === 'pro');

    let recommendedName = t({
      fa: 'کلود',
      en: 'Brandyar Cloud',
      de: 'Brandyar Cloud',
      it: 'Brandyar Cloud',
      es: 'Brandyar Cloud',
    });
    let brandyarAnnual = 0;

    let isEnterprise = false;
    let isPerpetualLan = false;
    let optionalRenewalAnnual = 0;
    if (seats === 1 && preferOffline) {
      recommendedName = t({
        fa: 'شروع · ۱ کاربر محلی رایگان',
        en: 'Start (1 local seat · Free)',
        de: 'Start (1 lokaler Platz · Kostenlos)',
        it: 'Start (1 utente locale · Gratis)',
        es: 'Start (1 usuario local · Gratis)',
      });
      brandyarAnnual = 0;
    } else if (seats <= (proLanPlan?.maxSeats ?? 25) && preferOffline) {
      isPerpetualLan = true;
      recommendedName = t({
        fa: 'پرو LAN · دائمی (۱۰ تا ۲۵ کاربر)',
        en: 'Brandyar Pro (LAN · Perpetual, 10–25 seats)',
        de: 'Brandyar Pro (LAN · Dauerhaft, 10–25 Nutzer)',
        it: 'Brandyar Pro (LAN · Perpetua, 10–25 utenti)',
        es: 'Brandyar Pro (LAN · Perpetua, 10–25 usuarios)',
      });
      const included = proLanPlan?.includedSeats ?? 10;
      const extraSeats = Math.max(0, seats - included);
      if (isFa) {
        const baseOneTime = proLanPlan?.priceAnnualIrt ?? 14_900_000;
        const extraOneTime = proLanPlan?.extraSeatAnnualIrt ?? 1_500_000;
        brandyarAnnual = baseOneTime + extraSeats * extraOneTime;
      } else if (useEur) {
        const baseOneTime = (proLanPlan?.priceAnnualEurCents ?? 27000) / 100;
        const extraOneTime = (proLanPlan?.extraSeatAnnualEurCents ?? 2800) / 100;
        brandyarAnnual = baseOneTime + extraSeats * extraOneTime;
      } else {
        const baseOneTime = (proLanPlan?.priceAnnualUsdCents ?? 29000) / 100;
        const extraOneTime = (proLanPlan?.extraSeatAnnualUsdCents ?? 3000) / 100;
        brandyarAnnual = baseOneTime + extraSeats * extraOneTime;
      }
      optionalRenewalAnnual = Math.round(brandyarAnnual * 0.25 * 100) / 100;
    } else if (seats <= (proPlan?.maxSeats ?? 500)) {
      const included = proPlan?.includedSeats ?? 10;
      const extraSeats = Math.max(0, seats - included);
      if (isFa) {
        const baseM = proPlan?.priceMonthlyIrt ?? 2_490_000;
        const extraM = proPlan?.extraSeatMonthlyIrt ?? 250_000;
        const baseA = proPlan?.priceAnnualIrt ?? 24_900_000;
        const extraA = proPlan?.extraSeatAnnualIrt ?? 2_500_000;
        brandyarAnnual = annualBilling
          ? baseA + extraSeats * extraA
          : (baseM + extraSeats * extraM) * 12;
      } else if (useEur) {
        const baseM = (proPlan?.priceMonthlyEurCents ?? 4500) / 100;
        const extraM = (proPlan?.extraSeatMonthlyEurCents ?? 450) / 100;
        const baseA = (proPlan?.priceAnnualEurCents ?? 45000) / 100;
        const extraA = (proPlan?.extraSeatAnnualEurCents ?? 4500) / 100;
        brandyarAnnual = annualBilling
          ? baseA + extraSeats * extraA
          : (baseM + extraSeats * extraM) * 12;
      } else {
        const baseM = (proPlan?.priceMonthlyUsdCents ?? 4900) / 100;
        const extraM = (proPlan?.extraSeatMonthlyUsdCents ?? 500) / 100;
        const baseA = (proPlan?.priceAnnualUsdCents ?? 49000) / 100;
        const extraA = (proPlan?.extraSeatAnnualUsdCents ?? 5000) / 100;
        brandyarAnnual = annualBilling
          ? baseA + extraSeats * extraA
          : (baseM + extraSeats * extraM) * 12;
      }
    } else {
      isEnterprise = true;
      recommendedName = t({
        fa: 'استقرار اختصاصی',
        en: 'Self-Hosted Enterprise',
        de: 'Self-Hosted Enterprise',
        it: 'Self-Hosted Enterprise',
        es: 'Self-Hosted Enterprise',
      });
      brandyarAnnual = 0;
    }

    const brandyarMonthlyAvg = brandyarAnnual / 12;
    const annualSavings = isEnterprise ? 0 : Math.max(0, currentAnnual - brandyarAnnual);
    const monthlySavings = annualSavings / 12;
    const savingsPct =
      isEnterprise || currentAnnual <= 0 ? 0 : Math.round((annualSavings / currentAnnual) * 100);

    return {
      activeCount: activeTools.length,
      currentMonthly,
      currentAnnual,
      recommendedName,
      brandyarAnnual,
      brandyarMonthlyAvg,
      annualSavings,
      monthlySavings,
      savingsPct,
      annualHoursSaved,
      isEnterprise,
      isPerpetualLan,
      optionalRenewalAnnual,
    };
  }, [tools, seats, preferOffline, annualBilling, plans, isFa, useEur, locale]);

  const currencyLabel = useEur ? 'EUR' : 'USD';

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left Column: Team Size & Disconnected Tools Checklist */}
      <div className="space-y-6 lg:col-span-7">
        <div className="rounded-[16px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.08] dark:bg-[#111114]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
              {t({
                fa: 'اندازه تیم و مدل استفاده',
                en: 'Team Size & Billing Preference',
                de: 'Teamgröße & Abrechnungsmodell',
                it: 'Dimensione team e fatturazione',
                es: 'Tamaño del equipo y modalidad',
              })}
            </h2>
            <button
              type="button"
              onClick={resetDefaults}
              className="emil-press-sm inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] px-3 py-1.5 text-[12.5px] font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:bg-white/[0.08] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>
                {t({ fa: 'بازنشانی', en: 'Reset', de: 'Zurücksetzen', it: 'Ripristina', es: 'Restablecer' })}
              </span>
            </button>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between text-[14px] font-medium text-[#1d1d1f] dark:text-[#fafafa]">
              <span>
                {t({
                  fa: 'تعداد کاربران فعال تیم',
                  en: 'Active Team Seats',
                  de: 'Aktive Team-Arbeitsplätze',
                  it: 'Utenti attivi del team',
                  es: 'Usuarios activos del equipo',
                })}
              </span>
              <span className="text-[18px] font-semibold text-[#0071e3] tabular-nums dark:text-[#2997ff]">
                {t({
                  fa: `${new Intl.NumberFormat('fa-IR').format(seats)} کاربر`,
                  en: `${seats} seats`,
                  de: `${seats} Nutzer`,
                  it: `${seats} utenti`,
                  es: `${seats} usuarios`,
                })}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={60}
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              aria-label={t({
                fa: 'تعداد کاربران تیم',
                en: 'Team seats',
                de: 'Team-Nutzer',
                it: 'Utenti del team',
                es: 'Usuarios del equipo',
              })}
              className="brandyar-slider mt-3 w-full cursor-pointer accent-[#0071e3] dark:accent-[#2997ff]"
            />
            <div className="mt-1.5 flex justify-between text-[11.5px] text-[#86868b] tabular-nums dark:text-[#8e8e98]">
              <span>
                {t({
                  fa: '۱ کاربر (رایگان)',
                  en: '1 seat (Free)',
                  de: '1 Nutzer (Gratis)',
                  it: '1 utente (Gratis)',
                  es: '1 usuario (Gratis)',
                })}
              </span>
              <span>
                {t({
                  fa: '۱۰ تا ۲۵ (پرو LAN)',
                  en: '10–25 (Pro LAN)',
                  de: '10–25 (Pro LAN)',
                  it: '10–25 (Pro LAN)',
                  es: '10–25 (Pro LAN)',
                })}
              </span>
              <span>
                {t({
                  fa: 'تا ۵۰۰ کلود',
                  en: 'Up to 500 Cloud',
                  de: 'Bis 500 Cloud',
                  it: 'Fino a 500 Cloud',
                  es: 'Hasta 500 Cloud',
                })}
              </span>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setAnnualBilling((prev) => !prev)}
              className={`flex items-center justify-between rounded-[12px] border p-3.5 text-start transition-colors ${
                annualBilling
                  ? 'border-[#0071e3] bg-[#0071e3]/[0.05] dark:border-[#2997ff] dark:bg-[#2997ff]/[0.1]'
                  : 'border-black/[0.08] bg-[#f5f5f7] dark:border-white/[0.08] dark:bg-[#18181c]'
              }`}
            >
              <div>
                <span className="block text-[13.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                  {t({
                    fa: 'پرداخت سالانه برندیار',
                    en: 'Annual Billing',
                    de: 'Jährliche Abrechnung',
                    it: 'Fatturazione annuale',
                    es: 'Facturación anual',
                  })}
                </span>
                <span className="mt-0.5 block text-[12px] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {t({
                    fa: '۲ ماه رایگان روی کل کاربران',
                    en: '2 months free across all seats',
                    de: '2 Monate gratis für alle Nutzer',
                    it: '2 mesi gratis su tutti gli utenti',
                    es: '2 meses gratis en todos los usuarios',
                  })}
                </span>
              </div>
              <span
                className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${
                  annualBilling
                    ? 'bg-[#0071e3] text-white dark:bg-[#2997ff]'
                    : 'border border-black/20 bg-white dark:border-white/25 dark:bg-[#111114]'
                }`}
              >
                {annualBilling && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              </span>
            </button>

            <button
              type="button"
              disabled={seats > 25}
              onClick={() => setPreferOffline((prev) => !prev)}
              className={`flex items-center justify-between rounded-[12px] border p-3.5 text-start transition-colors disabled:opacity-45 ${
                preferOffline && seats <= 25
                  ? 'border-[#0071e3] bg-[#0071e3]/[0.05] dark:border-[#2997ff] dark:bg-[#2997ff]/[0.1]'
                  : 'border-black/[0.08] bg-[#f5f5f7] dark:border-white/[0.08] dark:bg-[#18181c]'
              }`}
            >
              <div>
                <span className="block text-[13.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                  {t({
                    fa: 'حالت محلی / شبکه دفتر (شروع / پرو LAN)',
                    en: 'Local / LAN (Start / Pro LAN)',
                    de: 'Lokal / LAN (Start / Pro LAN)',
                    it: 'Locale / LAN (Start / Pro LAN)',
                    es: 'Local / LAN (Start / Pro LAN)',
                  })}
                </span>
                <span className="mt-0.5 block text-[12px] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {t({
                    fa: '۱ کاربر رایگان یا ۱۰ تا ۲۵ کاربر LAN',
                    en: '1 seat free or 10–25 seats LAN',
                    de: '1 Nutzer gratis oder 10–25 im LAN',
                    it: '1 utente gratis o 10–25 in LAN',
                    es: '1 usuario gratis o 10–25 en LAN',
                  })}
                </span>
              </div>
              <span
                className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${
                  preferOffline && seats <= 25
                    ? 'bg-[#0071e3] text-white dark:bg-[#2997ff]'
                    : 'border border-black/20 bg-white dark:border-white/25 dark:bg-[#111114]'
                }`}
              >
                {preferOffline && seats <= 25 && <Check className="h-3.5 w-3.5" />}
              </span>
            </button>
          </div>
        </div>

        {/* Fragmented Tools List */}
        <div className="rounded-[16px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.08] dark:bg-[#111114]">
          <h3 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
            {t({
              fa: 'نرم‌افزارهایی که الان جداگانه پرداخت می‌کنید',
              en: 'Disconnected Tools You Currently Pay For',
              de: 'Getrennte Tools, die Sie aktuell bezahlen',
              it: 'Strumenti separati che paghi attualmente',
              es: 'Herramientas separadas que pagas hoy',
            })}
          </h3>
          <p className="mt-1 text-[13px] text-[#6e6e73] dark:text-[#b4b4bd]">
            {t({
              fa: 'هر ابزاری را تیک بزنید و در صورت نیاز مبلغ ماهانه واقعی خودتان را ویرایش کنید.',
              en: 'Toggle the apps in your current stack and adjust their monthly cost to match your real bills.',
              de: 'Wählen Sie Ihre aktuellen Abos aus und passen Sie die monatlichen Beträge an Ihre echten Rechnungen an.',
              it: 'Seleziona gli strumenti che usi oggi e regola i costi mensili in base alle tue fatture reali.',
              es: 'Activa las apps que utilizas y ajusta sus costes mensuales para reflejar tus facturas reales.',
            })}
          </p>

          <div className="mt-5 space-y-3">
            {tools.map((tool) => (
              <div
                key={tool.id}
                className={`flex flex-col gap-3 rounded-[12px] border p-4 transition-colors sm:flex-row sm:items-center sm:justify-between ${
                  tool.enabled
                    ? 'border-[#0071e3]/30 bg-[#fbfbfd] dark:border-[#2997ff]/35 dark:bg-[#18181c]'
                    : 'border-black/[0.06] bg-[#f5f5f7]/60 opacity-70 dark:border-white/[0.06] dark:bg-white/[0.03]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleTool(tool.id)}
                  className="flex flex-1 items-start gap-3 text-start"
                >
                  <span
                    className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] ${
                      tool.enabled
                        ? 'bg-[#0071e3] text-white dark:bg-[#2997ff]'
                        : 'border border-black/20 bg-white dark:border-white/25 dark:bg-[#111114]'
                    }`}
                  >
                    {tool.enabled && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  </span>
                  <span>
                    <span className="block text-[14px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                      {tool.label}
                    </span>
                    <span className="mt-0.5 block text-[12px] text-[#6e6e73] dark:text-[#b4b4bd]">
                      {tool.sublabel}
                    </span>
                  </span>
                </button>

                <div className="flex items-center gap-2 sm:shrink-0">
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={isFa ? 50_000 : 5}
                    disabled={!tool.enabled}
                    value={tool.defaultCost}
                    onChange={(e) => updateCost(tool.id, Number(e.target.value))}
                    aria-label={tool.label}
                    className="w-32 rounded-[8px] border border-black/[0.12] bg-white px-3 py-1.5 text-[16px] font-medium text-[#1d1d1f] tabular-nums focus:border-[#0071e3] focus:outline-none disabled:bg-transparent sm:text-[13.5px] dark:border-white/[0.12] dark:bg-[#111114] dark:text-[#fafafa] dark:focus:border-[#2997ff]"
                  />
                  <span className="text-[11.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {tool.billingType === 'per-seat'
                      ? t({
                          fa: 'تومان / کاربر',
                          en: `${currencyLabel} / seat`,
                          de: `${currencyLabel} / Nutzer`,
                          it: `${currencyLabel} / utente`,
                          es: `${currencyLabel} / usuario`,
                        })
                      : t({
                          fa: 'تومان / ماه',
                          en: `${currencyLabel} / mo`,
                          de: `${currencyLabel} / Mon.`,
                          it: `${currencyLabel} / mese`,
                          es: `${currencyLabel} / mes`,
                        })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Live Savings Result */}
      <div className="space-y-6 lg:col-span-5">
        <div className="rounded-[16px] bg-[#1d1d1f] p-7 text-white sm:p-8 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.12]">
          <p className="text-[12.5px] font-medium text-[#a1a1a6]">
            {calc.isEnterprise
              ? t({
                  fa: 'پیشنهاد اختصاصی برای سازمان شما',
                  en: 'Tailored Enterprise Quote',
                  de: 'Individuelles Enterprise-Angebot',
                  it: 'Offerta Enterprise su misura',
                  es: 'Propuesta Enterprise a medida',
                })
              : t({
                  fa: 'برآورد صرفه‌جویی سالانه شما با برندیار',
                  en: 'Estimated Annual Cash Savings',
                  de: 'Geschätzte jährliche Ersparnis',
                  it: 'Risparmio annuo stimato',
                  es: 'Ahorro anual estimado',
                })}
          </p>
          <p
            aria-live="polite"
            className="mt-3 text-[34px] font-semibold tracking-tight text-[#30d158] tabular-nums sm:text-[42px]"
          >
            {calc.isEnterprise
              ? t({
                  fa: 'توافقی',
                  en: 'Custom',
                  de: 'Auf Anfrage',
                  it: 'Su misura',
                  es: 'A medida',
                })
              : formatMoney(calc.annualSavings, locale)}
          </p>
          <p className="mt-1.5 text-[13.5px] text-[#a1a1a6] tabular-nums">
            {calc.isEnterprise
              ? t({
                  fa: 'بسته به مدل استقرار و نیاز سازمان شما محاسبه می‌شود — برای دریافت پیشنهاد تماس بگیرید.',
                  en: 'Tailored to your deployment model and organization needs — contact us for a custom quote.',
                  de: 'Passend zu Ihrem Betriebsmodell — sprechen Sie uns für ein individuelles Angebot an.',
                  it: 'Calibrato sulle esigenze della tua azienda — contattaci per una proposta dedicata.',
                  es: 'Adaptado a tu modelo de despliegue — contáctanos para una propuesta a medida.',
                })
              : t({
                  fa: `معادل ${formatMoney(calc.monthlySavings, locale)} در ماه (${new Intl.NumberFormat('fa-IR').format(calc.savingsPct)}٪ کاهش هزینه)`,
                  en: `${formatMoney(calc.monthlySavings, locale)} saved per month (${calc.savingsPct}% lower software spend)`,
                  de: `${formatMoney(calc.monthlySavings, locale)} pro Monat gespart (${calc.savingsPct} % weniger Kosten)`,
                  it: `${formatMoney(calc.monthlySavings, locale)} risparmiati al mese (${calc.savingsPct}% in meno)`,
                  es: `${formatMoney(calc.monthlySavings, locale)} ahorrados al mes (${calc.savingsPct} % menos gasto)`,
                })}
          </p>

          <dl className="mt-6 space-y-3.5 border-t border-white/10 pt-5 text-[14px]">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#a1a1a6]">
                {t({
                  fa: `جمع سالانه ${new Intl.NumberFormat('fa-IR').format(calc.activeCount)} ابزار جداگانه`,
                  en: `Current Annual Stack (${calc.activeCount} apps)`,
                  de: `Aktuelle Jahreskosten (${calc.activeCount} Tools)`,
                  it: `Spesa annua attuale (${calc.activeCount} app)`,
                  es: `Gasto anual actual (${calc.activeCount} apps)`,
                })}
              </dt>
              <dd className="font-medium text-white tabular-nums">
                {formatMoney(calc.currentAnnual, locale)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#a1a1a6]">
                {calc.isPerpetualLan
                  ? t({
                      fa: 'لایسنس دائمی برندیار (یک‌بار پرداخت)',
                      en: 'Brandyar Perpetual License (One-Time)',
                      de: 'Brandyar Dauerlizenz (Einmalig)',
                      it: 'Licenza perpetua Brandyar (Una tantum)',
                      es: 'Licencia perpetua Brandyar (Pago único)',
                    })
                  : t({
                      fa: 'هزینه سالانه برندیار',
                      en: 'Brandyar Annual Cost',
                      de: 'Brandyar Jahreskosten',
                      it: 'Costo annuo Brandyar',
                      es: 'Coste anual Brandyar',
                    })}
              </dt>
              <dd className="font-semibold text-[#2997ff] tabular-nums">
                {calc.isEnterprise
                  ? t({
                      fa: 'تماس بگیرید',
                      en: 'Contact us',
                      de: 'Kontakt aufnehmen',
                      it: 'Contattaci',
                      es: 'Contáctanos',
                    })
                  : formatMoney(calc.brandyarAnnual, locale)}
              </dd>
            </div>
            {calc.isPerpetualLan && (
              <div className="flex items-center justify-between gap-2 text-[12.5px]">
                <dt className="text-[#8e8e98]">
                  {t({
                    fa: 'تمدید اختیاری سالانه آپدیت (۲۵٪ از سال دوم)',
                    en: 'Optional annual updates (25%, after yr 1)',
                    de: 'Optionale Updates (25 %, ab Jahr 2)',
                    it: 'Aggiornamenti opzionali (25%, dal 2° anno)',
                    es: 'Actualizaciones opcionales (25 %, año 2+)',
                  })}
                </dt>
                <dd className="text-[#c7c7cc] tabular-nums">
                  {formatMoney(calc.optionalRenewalAnnual, locale)}
                </dd>
              </div>
            )}
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#a1a1a6]">
                {t({
                  fa: 'نسخه پیشنهادی',
                  en: 'Recommended Edition',
                  de: 'Empfohlene Edition',
                  it: 'Edizione consigliata',
                  es: 'Edición recomendada',
                })}
              </dt>
              <dd className="text-end text-[13px] font-medium text-white">
                {calc.recommendedName}
              </dd>
            </div>
          </dl>
        </div>

        {/* Hidden Operational Time Saved */}
        <div className="rounded-[16px] border border-black/[0.08] bg-[#f5f5f7] p-6 dark:border-white/[0.08] dark:bg-[#111114]">
          <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
            {t({
              fa: 'فراتر از هزینه اشتراک',
              en: 'Beyond Direct Subscription Spend',
              de: 'Mehr als reine Lizenzkosten',
              it: 'Oltre il costo degli abbonamenti',
              es: 'Más allá del coste de licencias',
            })}
          </p>
          <h3 className="mt-2 text-[22px] font-semibold tracking-tight text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
            {t({
              fa: `حدود ${new Intl.NumberFormat('fa-IR').format(calc.annualHoursSaved)} ساعت صرفه‌جویی در سال`,
              en: `~${new Intl.NumberFormat('en-US').format(calc.annualHoursSaved)} team hours saved per year`,
              de: `~${new Intl.NumberFormat('de-DE').format(calc.annualHoursSaved)} gesparte Teamstunden pro Jahr`,
              it: `~${new Intl.NumberFormat('it-IT').format(calc.annualHoursSaved)} ore di team risparmiate l’anno`,
              es: `~${new Intl.NumberFormat('es-ES').format(calc.annualHoursSaved)} horas de equipo ahorradas al año`,
            })}
          </h3>
          <p className="mt-2 text-[14px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
            {t({
              fa: 'با حذف کپی کردن دستی فاکتورها بین CRM و حسابداری، رفع مغایرت موجودی انبار و محاسبه دستی پورسانت در اکسل، زمان قابل توجهی برای فروش و رشد کسب‌وکار آزاد می‌شود.',
              en: 'Eliminating manual re-entry between CRM, inventory, storefront, accounting, and month-end commission sheets gives your team back weeks of productive time every year.',
              de: 'Ohne manuelles Übertragen zwischen CRM, Lager, Shop, Buchhaltung und Provisionslisten gewinnt Ihr Team jedes Jahr wertvolle Arbeitswochen zurück.',
              it: 'Eliminando il doppio inserimento tra CRM, magazzino, e-commerce, contabilità e fogli provvigioni il tuo team recupera settimane di lavoro ogni anno.',
              es: 'Al eliminar la carga duplicada entre CRM, inventario, tienda, contabilidad y hojas de comisiones, tu equipo recupera semanas de trabajo productivo cada año.',
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
