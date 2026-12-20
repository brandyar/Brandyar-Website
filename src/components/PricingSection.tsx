import { useEffect, useState } from 'react';
import { Check, ChevronDown, Minus, Plus } from 'lucide-react';
import { CLOUD_APP_URL, PLAN_HIGHLIGHTS } from '../data/content';
import {
  calculatePlanPrice,
  formatLocalizedNumber,
  formatMoney,
} from '../hooks/useBrandyarData';
import type { RouteId, SupportedLocale } from '../i18n/config';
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

export function PricingSection({
  locale,
  plans,
  plansLoading,
  onNavigate,
  surface = 'white',
}: PricingSectionProps) {
  const isFa = locale === 'fa';
  const [globalCurrency, setGlobalCurrency] = useState<Exclude<CurrencyCode, 'IRT'>>('USD');
  const [cycle, setCycle] = useState<BillingCycle>('annual');
  const [calcMode, setCalcMode] = useState<CalcMode>('pro');
  const [calcSeats, setCalcSeats] = useState<number>(25);

  const activeCurrency: CurrencyCode = isFa ? 'IRT' : globalCurrency;

  useEffect(() => {
    if (isFa) return;
    if (!CURRENCY_OPTIONS.some((c) => c.code === globalCurrency)) {
      setGlobalCurrency('USD');
    }
  }, [isFa, globalCurrency]);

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

  return (
    <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
      {/* Large Centered Billing Cycle Toggle + Currency Dropdown */}
      <div className="flex flex-col items-center justify-center gap-4">
        <div
          role="group"
          aria-label={isFa ? 'انتخاب دوره پرداخت' : 'Billing cycle'}
          className="inline-flex items-center rounded-full bg-[#e8e8ed]/90 p-1.5 shadow-inner dark:bg-white/[0.08] dark:ring-1 dark:ring-white/[0.1]"
        >
          {(
            [
              { id: 'monthly', label: isFa ? 'ماهانه' : 'Monthly' },
              { id: 'annual', label: isFa ? 'سالانه' : 'Annual' },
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

        {/* Currency Selector Dropdown (EN) or Toman Indicator (FA) */}
        <div className="flex items-center justify-center">
          {isFa ? (
            <span className="text-[13px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
              پرداخت به تومان · درگاه امن زیبال (شتاب)
            </span>
          ) : (
            <div className="relative inline-flex items-center">
              <label htmlFor="brandyar-currency-select" className="sr-only">
                Currency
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

      {/* 3 Core Cards Side-by-Side (Free, Pro Offline, Cloud) */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {coreCards.map((plan) => {
          const code = plan.code.toLowerCase();
          const isFree = code === 'free';
          const isProLan = code === 'pro_lan';
          const isCloud = code === 'pro';

          const baseCalc = calculatePlanPrice(plan, plan.includedSeats, activeCurrency, cycle);
          const monthlyEquivalent =
            cycle === 'annual' && !isFree
              ? Math.round((baseCalc.total / 12) * 100) / 100
              : baseCalc.total;
          const highlights = PLAN_HIGHLIGHTS[code]?.[locale] || PLAN_HIGHLIGHTS.pro[locale];

          const title = isFree
            ? isFa
              ? 'رایگان (Free)'
              : 'Free'
            : isProLan
              ? isFa
                ? 'پرو (آفلاین)'
                : 'Pro (Offline)'
              : isFa
                ? 'کلود (Cloud)'
                : 'Cloud';

          const eyebrow = isFree
            ? isFa
              ? 'رایگان همیشگی · تک‌کاربره آفلاین'
              : 'Free Forever · 1 Offline Seat'
            : isProLan
              ? isFa
                ? 'شبکه داخلی دفتر (LAN) · ۱۰ تا ۲۵ کاربر'
                : 'Office LAN · 10 to 25 Seats'
              : isFa
                ? 'محبوب‌ترین · ۱۰ تا ۵۰۰ کاربر'
                : 'Most Popular · 10 to 500 Seats';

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
                        {!isFree && (
                          <span
                            className={`text-[13.5px] ${
                              isCloud ? 'text-[#a1a1a6]' : 'text-[#6e6e73] dark:text-[#b4b4bd]'
                            }`}
                          >
                            /{' '}
                            {cycle === 'monthly'
                              ? isFa
                                ? 'ماه'
                                : 'mo'
                              : isFa
                                ? 'سال'
                                : 'yr'}
                          </span>
                        )}
                      </div>

                      <p
                        className={`mt-2 text-[12.5px] leading-relaxed tabular-nums ${
                          isCloud ? 'text-[#c7c7cc]' : 'text-[#6e6e73] dark:text-[#b4b4bd]'
                        }`}
                      >
                        {isFree
                          ? isFa
                            ? '۱ کاربر فعال روی یک سیستم (بدون شبکه داخلی LAN)'
                            : '1 active user on a single local PC (no LAN)'
                          : cycle === 'annual'
                            ? isFa
                              ? `معادل ${formatMoney(monthlyEquivalent, activeCurrency, locale)} در ماه · ۲ ماه رایگان در پرداخت سالانه`
                              : `Equals ${formatMoney(monthlyEquivalent, activeCurrency, locale)}/mo · 2 months free annually`
                            : isFa
                              ? `با پرداخت سالانه ۲ ماه رایگان ذخیره کنید`
                              : `Save 2 months free with annual billing`}
                      </p>

                      <p
                        className={`mt-1.5 text-[12px] tabular-nums ${
                          isCloud ? 'text-[#8e8e98]' : 'text-[#86868b] dark:text-[#8e8e98]'
                        }`}
                      >
                        {isFree
                          ? isFa
                            ? '۱ دستگاه فعال هم‌زمان'
                            : '1 active device'
                          : isFa
                            ? `شامل ${formatLocalizedNumber(plan.includedSeats, locale)} کاربر پایه · کاربر اضافه ${formatMoney(baseCalc.extraSeatUnitPrice, activeCurrency, locale)} · ${formatLocalizedNumber(maxDevices, locale)} دستگاه/کاربر`
                            : `Includes ${plan.includedSeats} seats · Extra ${formatMoney(baseCalc.extraSeatUnitPrice, activeCurrency, locale)} · ${maxDevices} ${maxDevices === 1 ? 'device' : 'devices'}/user`}
                      </p>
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
                    {isFa ? 'دانلود دسکتاپ رایگان' : 'Download Free Desktop'}
                  </AppLink>
                ) : isProLan ? (
                  <AppLink
                    locale={locale}
                    routeId="demo"
                    onNavigate={onNavigate}
                    className="emil-press flex min-h-[44px] w-full items-center justify-center rounded-full bg-white px-4 text-[13.5px] font-medium text-[#1d1d1f] ring-1 ring-black/15 hover:bg-[#f5f5f7] dark:bg-white/[0.08] dark:text-[#fafafa] dark:ring-white/[0.14] dark:hover:bg-white/[0.14]"
                  >
                    {isFa ? 'تهیه لایسنس پرو آفلاین' : 'Get Pro (Offline) License'}
                  </AppLink>
                ) : (
                  <a
                    href={CLOUD_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="emil-press flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#0071e3] px-4 text-[13.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                  >
                    {isFa ? 'شروع با نسخه کلود' : 'Start with Cloud'}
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
            {/* Left / Start: Title + Plan Switcher + Slider + Presets */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[12.5px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                    {isFa ? 'سازمانی · ۱۰ کاربر به بالا' : 'Enterprise · 10+ Seats'}
                  </p>
                  <h3 className="mt-1 text-[21px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[23px]">
                    {isFa ? 'تعداد اعضای فعال تیم شما چقدر است؟' : 'How many active team members?'}
                  </h3>
                </div>

                {/* Mini Mode Toggle inside Enterprise Card */}
                <div
                  role="group"
                  aria-label={isFa ? 'انتخاب نسخه محاسبه‌گر' : 'Calculator plan'}
                  className="inline-flex rounded-full bg-[#e8e8ed]/90 p-1 dark:bg-white/[0.08] dark:ring-1 dark:ring-white/[0.1]"
                >
                  {(
                    [
                      { id: 'pro_lan', label: isFa ? 'پرو آفلاین' : 'Pro (Offline)' },
                      { id: 'pro', label: isFa ? 'کلود' : 'Cloud' },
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
                    aria-label={isFa ? 'کاهش کاربر' : 'Decrease seats'}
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
                    aria-label={isFa ? 'تعداد کاربران فعال تیم' : 'Active team members'}
                    className="w-16 bg-transparent text-center text-[15px] font-semibold text-[#1d1d1f] tabular-nums focus:outline-none dark:text-[#fafafa]"
                  />
                  <button
                    type="button"
                    onClick={() => handleSeatChange(clampedSeats + 1)}
                    disabled={clampedSeats >= calcMaxSeats}
                    aria-label={isFa ? 'افزایش کاربر' : 'Increase seats'}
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
                  aria-label={isFa ? 'اسلایدر تعداد کاربران' : 'Team seats slider'}
                  className="brandyar-slider"
                />
                <div className="mt-1.5 flex items-center justify-between text-[11.5px] text-[#86868b] tabular-nums dark:text-[#8e8e98]">
                  <span>
                    {formatLocalizedNumber(calcMinSeats, locale)} {isFa ? 'کاربر' : 'seats'}
                  </span>
                  <span>
                    {calcMode === 'pro_lan'
                      ? isFa
                        ? 'سقف شبکه داخلی آفلاین: ۲۵ کاربر'
                        : 'Office LAN ceiling: 25 seats'
                      : isFa
                        ? 'مقیاس‌پذیر تا ۵۰۰ کاربر ابری'
                        : 'Scales up to 500 Cloud seats'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right / End: Live Total Output & CTA */}
            <div className="flex flex-col justify-between rounded-[14px] bg-white p-6 ring-1 ring-black/[0.06] dark:bg-[#18181f] dark:ring-white/[0.1] lg:col-span-5">
              <div aria-live="polite" aria-atomic="true">
                <p className="text-[12.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
                  {calcMode === 'pro_lan'
                    ? isFa
                      ? `پرو آفلاین · ${formatLocalizedNumber(clampedSeats, locale)} کاربر`
                      : `Pro (Offline) · ${clampedSeats} seats`
                    : isFa
                      ? `کلود · ${formatLocalizedNumber(clampedSeats, locale)} کاربر`
                      : `Cloud · ${clampedSeats} seats`}
                </p>

                <div className="mt-2 flex flex-wrap items-baseline gap-1.5">
                  <span className="text-[30px] font-semibold tracking-tight text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                    {calcPrice
                      ? formatMoney(calcPrice.total, activeCurrency, locale)
                      : '—'}
                  </span>
                  <span className="text-[13.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                    / {cycle === 'monthly' ? (isFa ? 'ماه' : 'mo') : isFa ? 'سال' : 'yr'}
                  </span>
                </div>

                {calcPrice && calcPlan && (
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#6e6e73] tabular-nums dark:text-[#b4b4bd]">
                    {calcPrice.extraSeats > 0
                      ? isFa
                        ? `پایه ${formatLocalizedNumber(calcPlan.includedSeats, locale)} کاربر + ${formatLocalizedNumber(calcPrice.extraSeats, locale)} کاربر اضافه × ${formatMoney(calcPrice.extraSeatUnitPrice, activeCurrency, locale)}`
                        : `Base ${calcPlan.includedSeats} + ${calcPrice.extraSeats} extra × ${formatMoney(calcPrice.extraSeatUnitPrice, activeCurrency, locale)}`
                      : isFa
                        ? `شامل ${formatLocalizedNumber(calcPlan.includedSeats, locale)} کاربر پایه · کاربر اضافه ${formatMoney(calcPrice.extraSeatUnitPrice, activeCurrency, locale)}`
                        : `Includes ${calcPlan.includedSeats} base seats · Extra ${formatMoney(calcPrice.extraSeatUnitPrice, activeCurrency, locale)}`}
                  </p>
                )}

                {cycle === 'annual' && (
                  <p className="mt-1 text-[12px] font-medium text-[#0071e3] dark:text-[#4aa8ff]">
                    {isFa
                      ? 'شامل ۲ ماه رایگان در پرداخت سالانه'
                      : 'Includes 2 months free on annual billing'}
                  </p>
                )}
              </div>

              <div className="mt-5">
                {calcMode === 'pro' ? (
                  <a
                    href={CLOUD_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="emil-press flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#0071e3] px-5 text-[13.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                  >
                    {isFa ? 'شروع با نسخه کلود' : 'Start Cloud Workspace'}
                  </a>
                ) : (
                  <AppLink
                    locale={locale}
                    routeId="demo"
                    onNavigate={onNavigate}
                    className="emil-press flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#1d1d1f] px-5 text-[13.5px] font-medium text-white hover:bg-[#333336] dark:bg-white/[0.12] dark:text-[#fafafa] dark:ring-1 dark:ring-white/[0.14] dark:hover:bg-white/[0.18]"
                  >
                    {isFa ? 'درخواست لایسنس پرو آفلاین' : 'Request Pro (Offline) License'}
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
              {isFa ? 'استقرار اختصاصی (Self-Hosted)' : 'Self-Hosted Deployment'}
            </h4>
            <p className="mt-1 text-[13.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
              {isFa
                ? 'استقرار اختصاصی روی زیرساخت خودتان یا هر مدل متناسب با نیاز سازمان شما با شرایط توافقی.'
                : 'Dedicated self-hosted deployment or any model tailored to your organization, priced by agreement.'}
            </p>
          </div>
          <a
            href={isFa ? '/fa/contact' : '/contact'}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('demo');
            }}
            className="emil-press inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-full bg-white px-6 text-[13.5px] font-medium text-[#1d1d1f] ring-1 ring-black/15 hover:bg-[#f5f5f7] dark:bg-transparent dark:text-[#fafafa] dark:ring-white/[0.2] dark:hover:bg-white/[0.08]"
          >
            {isFa ? 'تماس با ما' : 'Contact Us'}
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
        {isFa
          ? 'تضمین کاربران قبلی: نصب‌های قبلی دسکتاپ (نسخه ۱.۰.۹ و قبل‌تر) که ۲ یا ۳ کاربر فعال داشته‌اند، هنگام بروزرسانی به‌طور خودکار ظرفیت و دسترسی شبکه داخلی دفتر خود را حفظ می‌کنند.'
          : 'Grandfathering guarantee: Pre-existing Desktop installations (v1.0.9 and earlier) with 2 or 3 active users automatically retain their existing seats and Office LAN access when upgrading.'}
      </p>
    </div>
  );
}
