import { useEffect, useMemo, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import type { SupportedLocale } from '../../i18n/config';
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

function formatMoney(amount: number, locale: SupportedLocale): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  if (locale === 'fa') {
    return `${new Intl.NumberFormat('fa-IR').format(safe)} تومان`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(safe);
}

export function StackSavingsCalculator({ locale, plans }: StackSavingsCalculatorProps) {
  const isFa = locale === 'fa';
  const [seats, setSeats] = useState<number>(6);
  const [preferOffline, setPreferOffline] = useState<boolean>(false);
  const [annualBilling, setAnnualBilling] = useState<boolean>(true);
  const [tools, setTools] = useState<StackToolOption[]>(() => getDefaultTools(locale));

  useEffect(() => {
    setTools(getDefaultTools(locale));
  }, [locale]);

  const toggleTool = (id: string) => {
    setTools((prev) =>
      prev.map((t) => (t.id === id ? { ...t, enabled: !t.enabled } : t)),
    );
  };

  const updateCost = (id: string, nextCost: number) => {
    setTools((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, defaultCost: Math.max(0, Number.isFinite(nextCost) ? nextCost : 0) } : t,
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
    const activeTools = tools.filter((t) => t.enabled);
    const currentMonthly = activeTools.reduce((sum, t) => {
      return sum + (t.billingType === 'per-seat' ? t.defaultCost * seats : t.defaultCost);
    }, 0);
    const currentAnnual = currentMonthly * 12;
    const weeklyHoursSaved = activeTools.reduce((sum, t) => sum + t.hoursSavedPerWeek, 0);
    const annualHoursSaved = Math.round(weeklyHoursSaved * 50);

    // Determine exact Brandyar cost from live plans
    const proLanPlan = plans.find((p) => p.code === 'pro_lan');
    const proPlan = plans.find((p) => p.code === 'pro');

    let recommendedName = isFa ? 'کلود (Cloud)' : 'Brandyar Cloud';
    let brandyarAnnual = 0;

    let isEnterprise = false;
    if (seats === 1 && preferOffline) {
      recommendedName = isFa
        ? 'رایگان (Free · ۱ کاربر آفلاین)'
        : 'Free (1 Seat Offline)';
      brandyarAnnual = 0;
    } else if (seats <= (proLanPlan?.maxSeats ?? 25) && preferOffline) {
      recommendedName = isFa
        ? 'پرو (آفلاین · ۱۰ تا ۲۵ کاربر)'
        : 'Brandyar Pro (Offline · 10–25 seats)';
      const included = proLanPlan?.includedSeats ?? 10;
      const extraSeats = Math.max(0, seats - included);
      if (isFa) {
        const baseM = proLanPlan?.priceMonthlyIrt ?? 1_490_000;
        const extraM = proLanPlan?.extraSeatMonthlyIrt ?? 150_000;
        const baseA = proLanPlan?.priceAnnualIrt ?? 14_900_000;
        const extraA = proLanPlan?.extraSeatAnnualIrt ?? 1_500_000;
        brandyarAnnual = annualBilling
          ? baseA + extraSeats * extraA
          : (baseM + extraSeats * extraM) * 12;
      } else {
        const baseM = (proLanPlan?.priceMonthlyUsdCents ?? 2900) / 100;
        const extraM = (proLanPlan?.extraSeatMonthlyUsdCents ?? 300) / 100;
        const baseA = (proLanPlan?.priceAnnualUsdCents ?? 29000) / 100;
        const extraA = (proLanPlan?.extraSeatAnnualUsdCents ?? 3000) / 100;
        brandyarAnnual = annualBilling
          ? baseA + extraSeats * extraA
          : (baseM + extraSeats * extraM) * 12;
      }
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
      recommendedName = isFa ? 'استقرار اختصاصی (Self-Hosted)' : 'Self-Hosted Enterprise';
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
    };
  }, [tools, seats, preferOffline, annualBilling, plans, isFa]);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left Column: Team Size & Disconnected Tools Checklist */}
      <div className="space-y-6 lg:col-span-7">
        <div className="rounded-[16px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.08] dark:bg-[#111114]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
              {isFa ? 'اندازه تیم و مدل استفاده' : 'Team Size & Billing Preference'}
            </h2>
            <button
              type="button"
              onClick={resetDefaults}
              className="emil-press-sm inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] px-3 py-1.5 text-[12.5px] font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:bg-white/[0.08] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{isFa ? 'بازنشانی' : 'Reset'}</span>
            </button>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between text-[14px] font-medium text-[#1d1d1f] dark:text-[#fafafa]">
              <span>{isFa ? 'تعداد کاربران فعال تیم' : 'Active Team Seats'}</span>
              <span className="text-[18px] font-semibold text-[#0071e3] tabular-nums dark:text-[#2997ff]">
                {isFa ? `${new Intl.NumberFormat('fa-IR').format(seats)} کاربر` : `${seats} seats`}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={60}
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              aria-label={isFa ? 'تعداد کاربران تیم' : 'Team seats'}
              className="brandyar-slider mt-3 w-full cursor-pointer accent-[#0071e3] dark:accent-[#2997ff]"
            />
            <div className="mt-1.5 flex justify-between text-[11.5px] text-[#86868b] tabular-nums dark:text-[#8e8e98]">
              <span>{isFa ? '۱ کاربر (رایگان)' : '1 seat (Free)'}</span>
              <span>{isFa ? '۱۰ تا ۲۵ (پرو آفلاین)' : '10–25 (Pro Offline)'}</span>
              <span>{isFa ? 'تا ۵۰۰ کلود' : 'Up to 500 Cloud'}</span>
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
                  {isFa ? 'پرداخت سالانه برندیار' : 'Annual Billing'}
                </span>
                <span className="mt-0.5 block text-[12px] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {isFa ? '۲ ماه رایگان روی کل کاربران' : '2 months free across all seats'}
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
                  {isFa ? 'حالت آفلاین (رایگان / پرو آفلاین)' : 'Offline (Free / Pro Offline)'}
                </span>
                <span className="mt-0.5 block text-[12px] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {isFa ? '۱ کاربر رایگان یا ۱۰ تا ۲۵ کاربر LAN' : '1 seat free or 10–25 seats LAN'}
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
            {isFa ? 'نرم‌افزارهایی که الان جداگانه پرداخت می‌کنید' : 'Disconnected Tools You Currently Pay For'}
          </h3>
          <p className="mt-1 text-[13px] text-[#6e6e73] dark:text-[#b4b4bd]">
            {isFa
              ? 'هر ابزاری را تیک بزنید و در صورت نیاز مبلغ ماهانه واقعی خودتان را ویرایش کنید.'
              : 'Toggle the apps in your current stack and adjust their monthly cost to match your real bills.'}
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
                      ? isFa
                        ? 'تومان / کاربر'
                        : 'USD / seat'
                      : isFa
                        ? 'تومان / ماه'
                        : 'USD / mo'}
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
              ? isFa
                ? 'پیشنهاد اختصاصی برای سازمان شما'
                : 'Tailored Enterprise Quote'
              : isFa
                ? 'برآورد صرفه‌جویی سالانه شما با برندیار'
                : 'Estimated Annual Cash Savings'}
          </p>
          <p
            aria-live="polite"
            className="mt-3 text-[34px] font-semibold tracking-tight text-[#30d158] tabular-nums sm:text-[42px]"
          >
            {calc.isEnterprise
              ? isFa
                ? 'توافقی'
                : 'Custom'
              : formatMoney(calc.annualSavings, locale)}
          </p>
          <p className="mt-1.5 text-[13.5px] text-[#a1a1a6] tabular-nums">
            {calc.isEnterprise
              ? isFa
                ? 'بسته به مدل استقرار و نیاز سازمان شما محاسبه می‌شود — برای دریافت پیشنهاد تماس بگیرید.'
                : 'Tailored to your deployment model and organization needs — contact us for a custom quote.'
              : isFa
                ? `معادل ${formatMoney(calc.monthlySavings, locale)} در ماه (${new Intl.NumberFormat('fa-IR').format(calc.savingsPct)}٪ کاهش هزینه)`
                : `${formatMoney(calc.monthlySavings, locale)} saved per month (${calc.savingsPct}% lower software spend)`}
          </p>

          <dl className="mt-6 space-y-3.5 border-t border-white/10 pt-5 text-[14px]">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#a1a1a6]">
                {isFa
                  ? `جمع سالانه ${new Intl.NumberFormat('fa-IR').format(calc.activeCount)} ابزار جداگانه`
                  : `Current Annual Stack (${calc.activeCount} apps)`}
              </dt>
              <dd className="font-medium text-white tabular-nums">
                {formatMoney(calc.currentAnnual, locale)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#a1a1a6]">{isFa ? 'هزینه سالانه برندیار' : 'Brandyar Annual Cost'}</dt>
              <dd className="font-semibold text-[#2997ff] tabular-nums">
                {calc.isEnterprise
                  ? isFa
                    ? 'تماس بگیرید'
                    : 'Contact us'
                  : formatMoney(calc.brandyarAnnual, locale)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#a1a1a6]">{isFa ? 'نسخه پیشنهادی' : 'Recommended Edition'}</dt>
              <dd className="text-end text-[13px] font-medium text-white">
                {calc.recommendedName}
              </dd>
            </div>
          </dl>
        </div>

        {/* Hidden Operational Time Saved */}
        <div className="rounded-[16px] border border-black/[0.08] bg-[#f5f5f7] p-6 dark:border-white/[0.08] dark:bg-[#111114]">
          <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
            {isFa ? 'فراتر از هزینه اشتراک' : 'Beyond Direct Subscription Spend'}
          </p>
          <h3 className="mt-2 text-[22px] font-semibold tracking-tight text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
            {isFa
              ? `حدود ${new Intl.NumberFormat('fa-IR').format(calc.annualHoursSaved)} ساعت صرفه‌جویی در سال`
              : `~${new Intl.NumberFormat('en-US').format(calc.annualHoursSaved)} team hours saved per year`}
          </h3>
          <p className="mt-2 text-[14px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
            {isFa
              ? 'با حذف کپی کردن دستی فاکتورها بین CRM و حسابداری، رفع مغایرت موجودی انبار و محاسبه دستی پورسانت در اکسل، زمان قابل توجهی برای فروش و رشد کسب‌وکار آزاد می‌شود.'
              : 'Eliminating manual re-entry between CRM, inventory, storefront, accounting, and month-end commission sheets gives your team back weeks of productive time every year.'}
          </p>
        </div>
      </div>
    </div>
  );
}
