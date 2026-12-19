import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Plus, RotateCcw, Trash2 } from 'lucide-react';
import type { SupportedLocale } from '../../i18n/config';

type CompModel = 'base-plus' | 'pure-commission';
type EngineMode = 'marginal' | 'non-marginal' | 'flat';

interface CommissionTier {
  id: string;
  minSales: number;
  rate: number;
}

interface CommissionCalculatorProps {
  locale: SupportedLocale;
}

function getDefaults(locale: SupportedLocale) {
  if (locale === 'fa') {
    return {
      baseSalary: 18_000_000,
      monthlySales: 480_000_000,
      advances: 2_000_000,
      flatRate: 5,
      tiers: [
        { id: 't1', minSales: 0, rate: 3 },
        { id: 't2', minSales: 200_000_000, rate: 5 },
        { id: 't3', minSales: 400_000_000, rate: 8 },
      ] as CommissionTier[],
    };
  }
  return {
    baseSalary: 3500,
    monthlySales: 68000,
    advances: 0,
    flatRate: 6,
    tiers: [
      { id: 't1', minSales: 0, rate: 4 },
      { id: 't2', minSales: 25000, rate: 7 },
      { id: 't3', minSales: 50000, rate: 10 },
    ] as CommissionTier[],
  };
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

function formatNumber(val: number, locale: SupportedLocale): string {
  return new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en-US', {
    maximumFractionDigits: 2,
  }).format(val);
}

function computeCommission(
  sales: number,
  mode: EngineMode,
  flatRate: number,
  tiers: CommissionTier[],
) {
  const cleanSales = Math.max(0, sales);
  const sorted = [...tiers]
    .map((t) => ({ ...t, minSales: Math.max(0, t.minSales), rate: Math.max(0, t.rate) }))
    .sort((a, b) => a.minSales - b.minSales);

  if (mode === 'flat') {
    const earned = (cleanSales * Math.max(0, flatRate)) / 100;
    return {
      totalCommission: earned,
      rows: [
        {
          id: 'flat',
          from: 0,
          to: null as number | null,
          rate: Math.max(0, flatRate),
          salesInBracket: cleanSales,
          commission: earned,
          active: cleanSales > 0,
        },
      ],
    };
  }

  if (mode === 'non-marginal') {
    let activeIdx = 0;
    for (let i = 0; i < sorted.length; i++) {
      if (cleanSales >= sorted[i].minSales) {
        activeIdx = i;
      }
    }
    const activeTier = sorted[activeIdx] ?? { id: 't0', minSales: 0, rate: 0 };
    const totalCommission = (cleanSales * activeTier.rate) / 100;
    const rows = sorted.map((tier, idx) => {
      const next = sorted[idx + 1];
      const isWinner = idx === activeIdx && cleanSales > 0;
      return {
        id: tier.id,
        from: tier.minSales,
        to: next ? next.minSales : null,
        rate: tier.rate,
        salesInBracket: isWinner ? cleanSales : 0,
        commission: isWinner ? totalCommission : 0,
        active: isWinner,
      };
    });
    return { totalCommission, rows };
  }

  // Marginal (progressive)
  let totalCommission = 0;
  const rows = sorted.map((tier, idx) => {
    const next = sorted[idx + 1];
    const upper = next ? next.minSales : Infinity;
    const slice = Math.max(0, Math.min(cleanSales, upper) - tier.minSales);
    const commission = (slice * tier.rate) / 100;
    totalCommission += commission;
    return {
      id: tier.id,
      from: tier.minSales,
      to: next ? next.minSales : null,
      rate: tier.rate,
      salesInBracket: slice,
      commission,
      active: slice > 0,
    };
  });

  return { totalCommission, rows };
}

export function CommissionCalculator({ locale }: CommissionCalculatorProps) {
  const isFa = locale === 'fa';
  const [compModel, setCompModel] = useState<CompModel>('base-plus');
  const [engineMode, setEngineMode] = useState<EngineMode>('marginal');
  const [baseSalary, setBaseSalary] = useState(() => getDefaults(locale).baseSalary);
  const [monthlySales, setMonthlySales] = useState(() => getDefaults(locale).monthlySales);
  const [advances, setAdvances] = useState(() => getDefaults(locale).advances);
  const [flatRate, setFlatRate] = useState(() => getDefaults(locale).flatRate);
  const [tiers, setTiers] = useState<CommissionTier[]>(() => getDefaults(locale).tiers);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const d = getDefaults(locale);
    setBaseSalary(d.baseSalary);
    setMonthlySales(d.monthlySales);
    setAdvances(d.advances);
    setFlatRate(d.flatRate);
    setTiers(d.tiers);
  }, [locale]);

  const effectiveBase = compModel === 'base-plus' ? Math.max(0, baseSalary) : 0;
  const cleanAdvances = Math.max(0, advances);

  const activeResult = useMemo(
    () => computeCommission(monthlySales, engineMode, flatRate, tiers),
    [monthlySales, engineMode, flatRate, tiers],
  );

  const comparison = useMemo(() => {
    const marginal = computeCommission(monthlySales, 'marginal', flatRate, tiers).totalCommission;
    const nonMarginal = computeCommission(monthlySales, 'non-marginal', flatRate, tiers).totalCommission;
    const flat = computeCommission(monthlySales, 'flat', flatRate, tiers).totalCommission;
    return { marginal, nonMarginal, flat };
  }, [monthlySales, flatRate, tiers]);

  const grossPay = effectiveBase + activeResult.totalCommission;
  const netPay = Math.max(0, grossPay - cleanAdvances);
  const effectiveRate = monthlySales > 0 ? (activeResult.totalCommission / monthlySales) * 100 : 0;

  const updateTier = (id: string, field: 'minSales' | 'rate', value: number) => {
    setTiers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, [field]: Number.isFinite(value) ? value : 0 } : t)),
    );
  };

  const addTier = () => {
    const sorted = [...tiers].sort((a, b) => a.minSales - b.minSales);
    const last = sorted[sorted.length - 1];
    const step = isFa ? 200_000_000 : 25000;
    const nextMin = last ? last.minSales + step : step;
    const nextRate = last ? Math.min(50, last.rate + 2) : 5;
    setTiers((prev) => [...prev, { id: `t${Date.now()}`, minSales: nextMin, rate: nextRate }]);
  };

  const removeTier = (id: string) => {
    if (tiers.length <= 1) return;
    setTiers((prev) => prev.filter((t) => t.id !== id));
  };

  const resetDefaults = () => {
    const d = getDefaults(locale);
    setBaseSalary(d.baseSalary);
    setMonthlySales(d.monthlySales);
    setAdvances(d.advances);
    setFlatRate(d.flatRate);
    setTiers(d.tiers);
    setCompModel('base-plus');
    setEngineMode('marginal');
  };

  const handleCopySummary = () => {
    const modeLabel =
      engineMode === 'marginal'
        ? isFa
          ? 'پلکانی تصاعدی'
          : 'Marginal Tiered'
        : engineMode === 'non-marginal'
          ? isFa
            ? 'کل فروش (پلکانی)'
            : 'Non-Marginal (Cliff)'
          : isFa
            ? 'نرخ ثابت'
            : 'Flat Rate';

    const lines = isFa
      ? [
          `خلاصه محاسبه حقوق و پورسانت فروش (${modeLabel})`,
          `فروش ماهانه: ${formatMoney(monthlySales, locale)}`,
          `حقوق پایه: ${formatMoney(effectiveBase, locale)}`,
          `پورسانت کسب‌شده (${formatNumber(effectiveRate, locale)}٪ موثر): ${formatMoney(activeResult.totalCommission, locale)}`,
          `کسر مساعده: ${formatMoney(cleanAdvances, locale)}`,
          `خالص پرداختی نهایی: ${formatMoney(netPay, locale)}`,
        ]
      : [
          `Sales Commission & Payslip Summary (${modeLabel})`,
          `Monthly Sales: ${formatMoney(monthlySales, locale)}`,
          `Base Salary: ${formatMoney(effectiveBase, locale)}`,
          `Earned Commission (${formatNumber(effectiveRate, locale)}% effective): ${formatMoney(activeResult.totalCommission, locale)}`,
          `Salary Advances Deducted: ${formatMoney(cleanAdvances, locale)}`,
          `Net Take-Home Payout: ${formatMoney(netPay, locale)}`,
        ];

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(lines.join('\n')).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left Column: Inputs & Tier Editor */}
      <div className="space-y-6 lg:col-span-7">
        <div className="rounded-[16px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.08] dark:bg-[#111114]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
              {isFa ? 'تنظیمات فروش و مدل پرداخت' : 'Compensation & Sales Inputs'}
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

          {/* Compensation Model Segmented Control */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-[12.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa ? 'ساختار حقوقی' : 'Compensation Model'}
              </span>
              <div className="mt-2 grid grid-cols-2 rounded-[12px] bg-[#f5f5f7] p-1 ring-1 ring-black/[0.06] dark:bg-white/[0.06] dark:ring-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setCompModel('base-plus')}
                  className={`emil-segment rounded-[9px] px-3 py-2 text-[12.5px] ${
                    compModel === 'base-plus'
                      ? 'bg-white font-semibold text-[#1d1d1f] shadow-xs dark:bg-white/[0.15] dark:text-[#fafafa]'
                      : 'font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                  }`}
                >
                  {isFa ? 'ثابت + پورسانت' : 'Base + Comm.'}
                </button>
                <button
                  type="button"
                  onClick={() => setCompModel('pure-commission')}
                  className={`emil-segment rounded-[9px] px-3 py-2 text-[12.5px] ${
                    compModel === 'pure-commission'
                      ? 'bg-white font-semibold text-[#1d1d1f] shadow-xs dark:bg-white/[0.15] dark:text-[#fafafa]'
                      : 'font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                  }`}
                >
                  {isFa ? 'فقط پورسانت' : 'Pure Comm.'}
                </button>
              </div>
            </div>

            <div>
              <span className="block text-[12.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa ? 'روش محاسبه پورسانت' : 'Commission Engine'}
              </span>
              <div className="mt-2 grid grid-cols-3 rounded-[12px] bg-[#f5f5f7] p-1 ring-1 ring-black/[0.06] dark:bg-white/[0.06] dark:ring-white/[0.08]">
                {(
                  [
                    { id: 'marginal', en: 'Marginal', fa: 'پلکانی تصاعدی' },
                    { id: 'non-marginal', en: 'Cliff', fa: 'کل فروش' },
                    { id: 'flat', en: 'Flat', fa: 'ثابت' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEngineMode(opt.id)}
                    className={`emil-segment rounded-[9px] px-2 py-2 text-[12px] ${
                      engineMode === opt.id
                        ? 'bg-white font-semibold text-[#1d1d1f] shadow-xs dark:bg-white/[0.15] dark:text-[#fafafa]'
                        : 'font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                    }`}
                  >
                    {isFa ? opt.fa : opt.en}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Numeric Inputs */}
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <div className="flex items-center justify-between text-[13px] font-medium text-[#1d1d1f] dark:text-[#fafafa]">
                <span>{isFa ? 'فروش قطعی ماهانه (تومان)' : 'Confirmed Monthly Sales (USD)'}</span>
                <span className="tabular-nums text-[#0071e3] dark:text-[#2997ff]">
                  {formatMoney(monthlySales, locale)}
                </span>
              </div>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={isFa ? 10_000_000 : 1000}
                value={monthlySales}
                onChange={(e) => setMonthlySales(Math.max(0, Number(e.target.value) || 0))}
                className="mt-2 w-full rounded-[10px] border border-black/[0.12] bg-[#fbfbfd] px-4 py-2.5 text-[16px] font-medium text-[#1d1d1f] tabular-nums focus:border-[#0071e3] focus:bg-white focus:outline-none sm:text-[15px] dark:border-white/[0.12] dark:bg-[#18181c] dark:text-[#fafafa] dark:focus:border-[#2997ff] dark:focus:bg-[#1d1d22]"
              />
              <input
                type="range"
                min={0}
                max={isFa ? 1_500_000_000 : 200000}
                step={isFa ? 10_000_000 : 1000}
                value={Math.min(monthlySales, isFa ? 1_500_000_000 : 200000)}
                onChange={(e) => setMonthlySales(Number(e.target.value))}
                aria-label={isFa ? 'اسلایدر فروش ماهانه' : 'Monthly sales slider'}
                className="brandyar-slider mt-3 w-full cursor-pointer accent-[#0071e3] dark:accent-[#2997ff]"
              />
            </label>

            {compModel === 'base-plus' && (
              <label className="block">
                <span className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#fafafa]">
                  {isFa ? 'حقوق پایه ماهانه (تومان)' : 'Monthly Base Salary (USD)'}
                </span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={isFa ? 1_000_000 : 250}
                  value={baseSalary}
                  onChange={(e) => setBaseSalary(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-2 w-full rounded-[10px] border border-black/[0.12] bg-[#fbfbfd] px-4 py-2.5 text-[16px] text-[#1d1d1f] tabular-nums focus:border-[#0071e3] focus:bg-white focus:outline-none sm:text-[15px] dark:border-white/[0.12] dark:bg-[#18181c] dark:text-[#fafafa] dark:focus:border-[#2997ff] dark:focus:bg-[#1d1d22]"
                />
              </label>
            )}

            <label className={compModel === 'pure-commission' ? 'block sm:col-span-2' : 'block'}>
              <span className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'مساعده یا کسورات ماهانه (تومان)' : 'Salary Advances / Deductions (USD)'}
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={isFa ? 500_000 : 100}
                value={advances}
                onChange={(e) => setAdvances(Math.max(0, Number(e.target.value) || 0))}
                className="mt-2 w-full rounded-[10px] border border-black/[0.12] bg-[#fbfbfd] px-4 py-2.5 text-[16px] text-[#1d1d1f] tabular-nums focus:border-[#0071e3] focus:bg-white focus:outline-none sm:text-[15px] dark:border-white/[0.12] dark:bg-[#18181c] dark:text-[#fafafa] dark:focus:border-[#2997ff] dark:focus:bg-[#1d1d22]"
              />
            </label>
          </div>
        </div>

        {/* Tiered Brackets or Flat Rate Card */}
        <div className="rounded-[16px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.08] dark:bg-[#111114]">
          {engineMode === 'flat' ? (
            <div>
              <h3 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'درصد پورسانت ثابت روی کل فروش' : 'Flat Commission Rate on Total Sales'}
              </h3>
              <p className="mt-1 text-[13.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa
                  ? 'تمام فروش ماهانه کارشناس بدون پله‌بندی در این درصد ضرب می‌شود.'
                  : 'All confirmed monthly sales earn this single flat percentage.'}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <input
                  type="number"
                  min={0}
                  max={100}
                  step={0.5}
                  value={flatRate}
                  onChange={(e) => setFlatRate(Math.max(0, Number(e.target.value) || 0))}
                  className="w-32 rounded-[12px] border border-black/[0.12] bg-[#fbfbfd] px-4 py-2.5 text-[16px] font-semibold text-[#1d1d1f] tabular-nums focus:border-[#0071e3] focus:bg-white focus:outline-none dark:border-white/[0.12] dark:bg-[#18181c] dark:text-[#fafafa] dark:focus:border-[#2997ff] dark:focus:bg-[#1d1d22]"
                />
                <span className="text-[15px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">%</span>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {isFa ? 'پله‌های پورسانت فروش' : 'Commission Brackets'}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {engineMode === 'marginal'
                      ? isFa
                        ? 'در حالت پلکانی تصاعدی، فقط سهم فروش هر پله با درصد آن پله محاسبه می‌شود.'
                        : 'Marginal mode applies each rate only to the revenue slice inside that bracket.'
                      : isFa
                        ? 'در حالت کل فروش، با عبور از سقف پله جدید، کل فروش ماهانه با درصد بالاتر حساب می‌شود.'
                        : 'Non-Marginal (cliff) mode multiplies your entire monthly sales by the highest tier reached.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addTier}
                  className="emil-press-sm inline-flex items-center gap-1.5 rounded-full bg-[#1d1d1f] px-3.5 py-1.5 text-[12.5px] font-medium text-white hover:bg-[#333336] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{isFa ? 'افزودن پله' : 'Add Tier'}</span>
                </button>
              </div>

              <div className="mt-5 space-y-3">
                {tiers.map((tier, idx) => (
                  <div
                    key={tier.id}
                    className="grid grid-cols-12 items-center gap-3 rounded-[12px] bg-[#f5f5f7] p-3 dark:bg-[#18181c] dark:ring-1 dark:ring-white/[0.06]"
                  >
                    <div className="col-span-12 sm:col-span-2">
                      <span className="text-[12.5px] font-semibold text-[#6e6e73] tabular-nums dark:text-[#b4b4bd]">
                        {isFa ? `پله ${formatNumber(idx + 1, locale)}` : `Tier ${idx + 1}`}
                      </span>
                    </div>
                    <label className="col-span-7 sm:col-span-5">
                      <span className="block text-[11px] text-[#6e6e73] dark:text-[#b4b4bd]">
                        {isFa ? 'از مبلغ فروش (تومان)' : 'From Sales (USD)'}
                      </span>
                      <input
                        type="number"
                        inputMode="numeric"
                        min={0}
                        step={isFa ? 10_000_000 : 1000}
                        value={tier.minSales}
                        onChange={(e) => updateTier(tier.id, 'minSales', Number(e.target.value))}
                        className="mt-1 w-full rounded-[8px] border border-black/[0.1] bg-white px-3 py-1.5 text-[16px] text-[#1d1d1f] tabular-nums focus:border-[#0071e3] focus:outline-none sm:text-[13.5px] dark:border-white/[0.12] dark:bg-[#111114] dark:text-[#fafafa] dark:focus:border-[#2997ff]"
                      />
                    </label>
                    <label className="col-span-3 sm:col-span-3">
                      <span className="block text-[11px] text-[#6e6e73] dark:text-[#b4b4bd]">
                        {isFa ? 'درصد پورسانت' : 'Rate (%)'}
                      </span>
                      <input
                        type="number"
                        inputMode="decimal"
                        min={0}
                        max={100}
                        step={0.5}
                        value={tier.rate}
                        onChange={(e) => updateTier(tier.id, 'rate', Number(e.target.value))}
                        className="mt-1 w-full rounded-[8px] border border-black/[0.1] bg-white px-3 py-1.5 text-[16px] text-[#1d1d1f] tabular-nums focus:border-[#0071e3] focus:outline-none sm:text-[13.5px] dark:border-white/[0.12] dark:bg-[#111114] dark:text-[#fafafa] dark:focus:border-[#2997ff]"
                      />
                    </label>
                    <div className="col-span-2 flex justify-end pt-4">
                      <button
                        type="button"
                        onClick={() => removeTier(tier.id)}
                        disabled={tiers.length <= 1}
                        aria-label={isFa ? 'حذف پله' : 'Remove tier'}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#6e6e73] hover:bg-black/[0.06] hover:text-[#1d1d1f] disabled:opacity-30 sm:h-9 sm:w-9 dark:text-[#b4b4bd] dark:hover:bg-white/[0.08] dark:hover:text-[#fafafa]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Live Payslip Preview & Tier Breakdown */}
      <div className="space-y-6 lg:col-span-5">
        <div className="rounded-[16px] bg-[#1d1d1f] p-7 text-white sm:p-8 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.12]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[12.5px] font-medium text-[#a1a1a6]">
              {isFa ? 'خالص پرداختی فیش حقوقی' : 'Estimated Net Payslip'}
            </p>
            <button
              type="button"
              onClick={handleCopySummary}
              aria-live="polite"
              className="emil-press-sm inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-medium text-white hover:bg-white/15"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[#30d158]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copied ? (isFa ? 'کپی شد' : 'Copied') : isFa ? 'کپی خلاصه' : 'Copy'}</span>
            </button>
          </div>

          <p
            aria-live="polite"
            className="mt-3 text-[34px] font-semibold tracking-tight tabular-nums sm:text-[40px]"
          >
            {formatMoney(netPay, locale)}
          </p>
          <p className="mt-1 text-[13px] text-[#a1a1a6] tabular-nums">
            {isFa
              ? `نرخ مؤثر پورسانت: ${formatNumber(effectiveRate, locale)}٪ از کل فروش`
              : `Effective commission rate: ${formatNumber(effectiveRate, locale)}% of total sales`}
          </p>

          <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-[14px]">
            <div className="flex items-center justify-between">
              <dt className="text-[#a1a1a6]">{isFa ? 'حقوق پایه ماهانه' : 'Base Salary'}</dt>
              <dd className="font-medium tabular-nums">{formatMoney(effectiveBase, locale)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#a1a1a6]">{isFa ? 'پورسانت کسب‌شده' : 'Earned Commission'}</dt>
              <dd className="font-semibold text-[#2997ff] tabular-nums">
                {formatMoney(activeResult.totalCommission, locale)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#a1a1a6]">{isFa ? 'جمع ناخالص' : 'Gross Total'}</dt>
              <dd className="font-medium tabular-nums">{formatMoney(grossPay, locale)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#a1a1a6]">{isFa ? 'کسر مساعده و کسورات' : 'Advances Deducted'}</dt>
              <dd className="font-medium text-[#ff9f0a] tabular-nums">
                {cleanAdvances > 0
                  ? `${isFa ? '' : '-'}${formatMoney(cleanAdvances, locale)}`
                  : formatMoney(0, locale)}
              </dd>
            </div>
          </dl>
        </div>

        {/* Tier Breakdown Table */}
        <div className="rounded-[16px] border border-black/[0.08] bg-[#f5f5f7] p-6 dark:border-white/[0.08] dark:bg-[#111114]">
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
            {isFa ? 'تفکیک محاسبه در هر پله' : 'Bracket-by-Bracket Breakdown'}
          </h3>
          <div className="mt-4 space-y-2.5">
            {activeResult.rows.map((row) => (
              <div
                key={row.id}
                className={`rounded-[10px] p-3.5 text-[13px] ${
                  row.active
                    ? 'bg-white ring-1 ring-black/[0.06] dark:bg-[#18181c] dark:ring-white/[0.08]'
                    : 'bg-white/50 text-[#86868b] dark:bg-white/[0.03] dark:text-[#8e8e98]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                    {row.to === null
                      ? isFa
                        ? `بالاتر از ${formatMoney(row.from, locale)}`
                        : `Above ${formatMoney(row.from, locale)}`
                      : isFa
                        ? `${formatMoney(row.from, locale)} تا ${formatMoney(row.to, locale)}`
                        : `${formatMoney(row.from, locale)} to ${formatMoney(row.to, locale)}`}
                  </span>
                  <span className="font-semibold text-[#0071e3] tabular-nums dark:text-[#2997ff]">
                    {formatNumber(row.rate, locale)}%
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[12.5px] text-[#6e6e73] tabular-nums dark:text-[#b4b4bd]">
                  <span>
                    {isFa ? 'سهم فروش:' : 'Sales slice:'} {formatMoney(row.salesInBracket, locale)}
                  </span>
                  <span className="font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {formatMoney(row.commission, locale)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Instant 3-Model Comparison */}
          <div className="mt-5 border-t border-black/[0.08] pt-4 dark:border-white/[0.08]">
            <p className="text-[12px] font-semibold text-[#6e6e73] dark:text-[#b4b4bd]">
              {isFa ? 'مقایسه سریع هر ۳ مدل روی همین رقم فروش:' : 'Compare all 3 models on this sales volume:'}
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
              {(
                [
                  { id: 'marginal', label: isFa ? 'پلکانی تصاعدی' : 'Marginal', val: comparison.marginal },
                  { id: 'non-marginal', label: isFa ? 'کل فروش' : 'Cliff', val: comparison.nonMarginal },
                  { id: 'flat', label: isFa ? 'نرخ ثابت' : 'Flat', val: comparison.flat },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setEngineMode(item.id)}
                  className={`rounded-[12px] p-2.5 text-center transition-colors ${
                    engineMode === item.id
                      ? 'bg-[#0071e3] text-white dark:bg-white dark:text-[#09090b]'
                      : 'bg-white text-[#1d1d1f] hover:bg-black/[0.04] dark:bg-[#18181c] dark:text-[#e4e4e7] dark:ring-1 dark:ring-white/[0.08] dark:hover:bg-white/[0.08]'
                  }`}
                >
                  <span className="block text-[11px] opacity-80">{item.label}</span>
                  <span className="mt-1 block text-[12.5px] font-semibold tabular-nums">
                    {formatMoney(item.val, locale)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
