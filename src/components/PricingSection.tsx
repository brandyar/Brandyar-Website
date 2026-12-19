import { useEffect, useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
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

export function PricingSection({
  locale,
  plans,
  plansLoading,
  onNavigate,
  surface = 'white',
}: PricingSectionProps) {
  const isFa = locale === 'fa';
  // Strictly separate currencies by market: FA -> IRT only; EN -> USD / EUR only
  const [globalCurrency, setGlobalCurrency] = useState<'USD' | 'EUR'>('USD');
  const [cycle, setCycle] = useState<BillingCycle>('annual');
  const [seats, setSeats] = useState<number>(5);

  const activeCurrency: CurrencyCode = isFa ? 'IRT' : globalCurrency;

  useEffect(() => {
    if (!isFa && globalCurrency !== 'USD' && globalCurrency !== 'EUR') {
      setGlobalCurrency('USD');
    }
  }, [isFa, globalCurrency]);

  const handleSeatChange = (next: number) => {
    setSeats(Math.min(100, Math.max(1, next)));
  };

  const isGray = surface === 'gray';

  return (
    <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
      {/* Clean Configurator Bar */}
      <div
        className={`rounded-[16px] p-6 sm:p-8 ${
          isGray
            ? 'bg-white ring-1 ring-black/[0.06] dark:bg-[#111114] dark:ring-white/[0.08]'
            : 'bg-[#f5f5f7] ring-1 ring-black/[0.06] dark:bg-[#111114] dark:ring-white/[0.08]'
        }`}
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Currency switcher ONLY for Global English (USD / EUR); FA is cleanly Toman-native */}
          {!isFa && (
            <div className="lg:col-span-3">
              <span className="block text-[12.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
                Currency
              </span>
              <div className="mt-2.5 inline-flex w-full rounded-full bg-[#e8e8ed]/85 p-1 dark:bg-white/[0.07] dark:ring-1 dark:ring-white/[0.08]">
                {(['USD', 'EUR'] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setGlobalCurrency(code)}
                    className={`emil-segment flex-1 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium ${
                      globalCurrency === code
                        ? 'bg-white text-[#1d1d1f] shadow-xs dark:bg-white/[0.15] dark:text-[#fafafa] dark:shadow-[0_1px_3px_rgba(0,0,0,0.45)]'
                        : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                    }`}
                  >
                    {code === 'USD' ? 'USD ($)' : 'EUR (€)'}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Billing Cycle */}
          <div className={isFa ? 'lg:col-span-4' : 'lg:col-span-3'}>
            <span className="block text-[12.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
              {isFa ? 'دوره صورتحساب (تومان)' : 'Billing Cycle'}
            </span>
            <div className="mt-2.5 inline-flex w-full rounded-full bg-[#e8e8ed]/85 p-1 dark:bg-white/[0.07] dark:ring-1 dark:ring-white/[0.08]">
              {(
                [
                  { id: 'monthly', label: isFa ? 'ماهانه' : 'Monthly' },
                  { id: 'annual', label: isFa ? 'سالانه' : 'Annual' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCycle(item.id)}
                  className={`emil-segment flex-1 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium ${
                    cycle === item.id
                      ? 'bg-white text-[#1d1d1f] shadow-xs dark:bg-white/[0.15] dark:text-[#fafafa] dark:shadow-[0_1px_3px_rgba(0,0,0,0.45)]'
                      : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Seat Calculator Slider */}
          <div className={isFa ? 'lg:col-span-8' : 'lg:col-span-6'}>
            <div className="flex items-center justify-between gap-4">
              <label
                htmlFor="brandyar-seat-range"
                className="text-[12.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]"
              >
                {isFa ? 'تعداد کاربران فعال تیم' : 'Active Team Seats'}
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSeatChange(seats - 1)}
                  disabled={seats <= 1}
                  aria-label={isFa ? 'کاهش کاربر' : 'Decrease seats'}
                  className="emil-press-sm inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1d1d1f] ring-1 ring-black/10 hover:bg-[#f5f5f7] disabled:opacity-40 sm:h-8 sm:w-8 dark:bg-white/[0.08] dark:text-[#fafafa] dark:ring-white/[0.12] dark:hover:bg-white/[0.14]"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="min-w-[72px] text-center text-[14.5px] font-semibold text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                  {formatLocalizedNumber(seats, locale)}{' '}
                  {isFa ? 'کاربر' : seats === 1 ? 'seat' : 'seats'}
                </span>
                <button
                  type="button"
                  onClick={() => handleSeatChange(seats + 1)}
                  disabled={seats >= 100}
                  aria-label={isFa ? 'افزایش کاربر' : 'Increase seats'}
                  className="emil-press-sm inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1d1d1f] ring-1 ring-black/10 hover:bg-[#f5f5f7] disabled:opacity-40 sm:h-8 sm:w-8 dark:bg-white/[0.08] dark:text-[#fafafa] dark:ring-white/[0.12] dark:hover:bg-white/[0.14]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="mt-3">
              <input
                id="brandyar-seat-range"
                type="range"
                min={1}
                max={100}
                step={1}
                value={seats}
                onChange={(e) => handleSeatChange(Number(e.target.value))}
                className="brandyar-slider"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3 Calm Plan Columns */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const code = plan.code.toLowerCase();
          const isPro = code === 'pro' || plan.isPopular;
          const isFree = code === 'free';
          const isEnterprise = code === 'enterprise';

          const calc = calculatePlanPrice(plan, seats, activeCurrency, cycle);
          const highlights = PLAN_HIGHLIGHTS[code]?.[locale] || PLAN_HIGHLIGHTS.pro[locale];

          const title = isFa
            ? plan.nameFa ||
              (isFree
                ? 'رایگان (دسکتاپ آفلاین)'
                : isPro
                  ? 'حرفه‌ای (Pro ابری)'
                  : 'سازمانی (Enterprise)')
            : plan.nameEn ||
              (isFree ? 'Free (Offline Desktop)' : isPro ? 'Pro Cloud' : 'Enterprise');

          const seatExceedsPlan = seats > plan.maxSeats;

          return (
            <div
              key={plan.code}
              className={`flex flex-col justify-between rounded-[16px] p-8 ${
                isPro
                  ? 'bg-white ring-2 ring-[#0071e3] dark:bg-[#16161b] dark:ring-1 dark:ring-white/35'
                  : isGray
                    ? 'bg-white ring-1 ring-black/[0.07] dark:bg-[#111114] dark:ring-white/[0.08]'
                    : 'bg-[#f5f5f7] ring-1 ring-black/[0.07] dark:bg-[#111114] dark:ring-white/[0.08]'
              }`}
            >
              <div>
                <p
                  className={`text-[12.5px] font-medium ${
                    isPro
                      ? 'text-[#0071e3] dark:text-[#2997ff]'
                      : 'text-[#6e6e73] dark:text-[#b4b4bd]'
                  }`}
                >
                  {isPro
                    ? isFa
                      ? 'محبوب‌ترین · ۳۰ روز تست رایگان ابری'
                      : 'Most Popular · 30-Day Free Trial'
                    : isFree
                      ? isFa
                        ? 'رایگان همیشگی · تا ۳ کاربر'
                        : 'Forever Free · Up to 3 seats'
                      : isFa
                        ? 'سازمانی · تا ۵۰۰ کاربر فعال'
                        : 'Enterprise · Up to 500 seats'}
                </p>

                <h3 className="mt-2.5 text-[24px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                  {title}
                </h3>

                <div
                  aria-live="polite"
                  aria-atomic="true"
                  className="mt-6 border-y border-black/[0.06] py-5 dark:border-white/[0.08]"
                >
                  {plansLoading ? (
                    <div
                      aria-busy="true"
                      className="h-9 w-36 rounded-[8px] bg-black/[0.06] dark:bg-white/[0.08]"
                    />
                  ) : (
                    <>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-[32px] font-semibold tracking-tight text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                          {formatMoney(calc.total, activeCurrency, locale)}
                        </span>
                        {!isFree && (
                          <span className="text-[13.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                            / {cycle === 'monthly' ? (isFa ? 'ماه' : 'month') : isFa ? 'سال' : 'year'}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-[12.5px] leading-relaxed text-[#6e6e73] tabular-nums dark:text-[#b4b4bd]">
                        {isFree
                          ? isFa
                            ? 'دسکتاپ آفلاین + شبکه داخلی دفتر (۱ تا ۳ کاربر)'
                            : 'Offline Desktop + Office LAN (1 to 3 seats)'
                          : seatExceedsPlan
                            ? isFa
                              ? `حداکثر ${formatLocalizedNumber(plan.maxSeats, locale)} کاربر (محاسبه‌شده برای ${formatLocalizedNumber(calc.effectiveSeats, locale)} کاربر)`
                              : `Max ${plan.maxSeats} seats (calculated for ${calc.effectiveSeats} seats)`
                            : calc.extraSeats > 0
                              ? isFa
                                ? `پایه ${formatLocalizedNumber(plan.includedSeats, locale)} کاربر + ${formatLocalizedNumber(calc.extraSeats, locale)} کاربر اضافه × ${formatMoney(calc.extraSeatUnitPrice, activeCurrency, locale)}`
                                : `Base ${plan.includedSeats} seats + ${calc.extraSeats} extra × ${formatMoney(calc.extraSeatUnitPrice, activeCurrency, locale)}`
                              : isFa
                                ? `شامل ${formatLocalizedNumber(plan.includedSeats, locale)} کاربر · کاربر اضافه ${formatMoney(calc.extraSeatUnitPrice, activeCurrency, locale)}`
                                : `Includes ${plan.includedSeats} seats · Extra seat ${formatMoney(calc.extraSeatUnitPrice, activeCurrency, locale)}`}
                      </p>
                    </>
                  )}
                </div>

                <ul className="mt-6 space-y-3 text-[14px] leading-relaxed text-[#1d1d1f] dark:text-[#d4d4d8]">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-1 h-4 w-4 shrink-0 ${
                          isPro
                            ? 'text-[#0071e3] dark:text-[#2997ff]'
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
                    className="emil-press flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#1d1d1f] px-5 text-[14px] font-medium text-white hover:bg-[#333336] dark:bg-white/[0.1] dark:text-[#fafafa] dark:ring-1 dark:ring-white/[0.12] dark:hover:bg-white/[0.16]"
                  >
                    {isFa ? 'دانلود دسکتاپ رایگان' : 'Download Desktop Free'}
                  </AppLink>
                ) : isEnterprise ? (
                  <AppLink
                    locale={locale}
                    routeId="demo"
                    onNavigate={onNavigate}
                    className="emil-press flex min-h-[44px] w-full items-center justify-center rounded-full bg-white px-5 text-[14px] font-medium text-[#1d1d1f] ring-1 ring-black/15 hover:bg-[#f5f5f7] dark:bg-transparent dark:text-[#fafafa] dark:ring-white/[0.16] dark:hover:bg-white/[0.06]"
                  >
                    {isFa ? 'درخواست مشاوره سازمانی' : 'Contact Enterprise'}
                  </AppLink>
                ) : (
                  <a
                    href={CLOUD_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="emil-press flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#0071e3] px-5 text-[14px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                  >
                    {isFa ? 'شروع ۳۰ روز تست رایگان ابری' : 'Start 30-Day Free Trial'}
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
