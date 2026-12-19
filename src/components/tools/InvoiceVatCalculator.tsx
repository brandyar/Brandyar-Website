import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Plus, RotateCcw, Trash2 } from 'lucide-react';
import type { SupportedLocale } from '../../i18n/config';

type VatMode = 'forward' | 'reverse';
type GlobalCurrency = 'USD' | 'EUR' | 'GBP' | 'AED' | 'SAR';

interface InvoiceLineItem {
  id: string;
  name: string;
  qty: number;
  unitPrice: number;
  unitCost: number;
}

interface InvoiceVatCalculatorProps {
  locale: SupportedLocale;
}

const GLOBAL_PRESETS: { label: string; rate: number }[] = [
  { label: 'EU Reverse Charge (0%)', rate: 0 },
  { label: 'UAE VAT (5%)', rate: 5 },
  { label: 'US Sales Tax (8.25%)', rate: 8.25 },
  { label: 'KSA ZATCA (15%)', rate: 15 },
  { label: 'Germany VAT (19%)', rate: 19 },
  { label: 'UK / EU Standard (20%)', rate: 20 },
];

const FA_PRESETS: { label: string; rate: number }[] = [
  { label: 'ارزش‌افزوده رسمی (۱۰٪)', rate: 10 },
  { label: 'معاف از مالیات (۰٪)', rate: 0 },
  { label: 'نرخ ۹٪', rate: 9 },
];

function getInitialItems(locale: SupportedLocale): InvoiceLineItem[] {
  if (locale === 'fa') {
    return [
      { id: 'l1', name: 'تجهیزات سخت‌افزاری (بسته فروشگاهی)', qty: 2, unitPrice: 12_500_000, unitCost: 8_800_000 },
      { id: 'l2', name: 'خدمات نصب، راه‌اندازی و آموزش', qty: 1, unitPrice: 5_000_000, unitCost: 1_500_000 },
    ];
  }
  return [
    { id: 'l1', name: 'Commercial Hardware Kit', qty: 3, unitPrice: 650, unitCost: 390 },
    { id: 'l2', name: 'Onboarding & Installation Service', qty: 1, unitPrice: 450, unitCost: 140 },
  ];
}

function formatAmount(amount: number, locale: SupportedLocale, currency: GlobalCurrency): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  if (locale === 'fa') {
    return `${new Intl.NumberFormat('fa-IR').format(Math.round(safe))} تومان`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safe);
}

function formatPct(val: number, locale: SupportedLocale): string {
  const num = new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en-US', {
    maximumFractionDigits: 2,
  }).format(val);
  return locale === 'fa' ? `${num}٪` : `${num}%`;
}

export function InvoiceVatCalculator({ locale }: InvoiceVatCalculatorProps) {
  const isFa = locale === 'fa';
  const [vatMode, setVatMode] = useState<VatMode>('forward');
  const [currency, setCurrency] = useState<GlobalCurrency>('USD');
  const [vatRate, setVatRate] = useState<number>(() => (locale === 'fa' ? 10 : 20));
  const [discountPct, setDiscountPct] = useState<number>(0);
  const [items, setItems] = useState<InvoiceLineItem[]>(() => getInitialItems(locale));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setVatRate(locale === 'fa' ? 10 : 20);
    setDiscountPct(0);
    setVatMode('forward');
    setItems(getInitialItems(locale));
  }, [locale]);

  const calc = useMemo(() => {
    const rawSubtotal = items.reduce(
      (sum, item) => sum + Math.max(0, item.qty) * Math.max(0, item.unitPrice),
      0,
    );
    const totalCost = items.reduce(
      (sum, item) => sum + Math.max(0, item.qty) * Math.max(0, item.unitCost),
      0,
    );
    const clampedDiscount = Math.min(100, Math.max(0, discountPct));
    const discountAmount = (rawSubtotal * clampedDiscount) / 100;
    const afterDiscount = Math.max(0, rawSubtotal - discountAmount);
    const rate = Math.max(0, vatRate);

    let netAmount = afterDiscount;
    let vatAmount = 0;
    let grandTotal = afterDiscount;

    if (vatMode === 'forward') {
      netAmount = afterDiscount;
      vatAmount = (netAmount * rate) / 100;
      grandTotal = netAmount + vatAmount;
    } else {
      // Reverse mode: entered prices already include VAT
      grandTotal = afterDiscount;
      netAmount = rate > 0 ? grandTotal / (1 + rate / 100) : grandTotal;
      vatAmount = grandTotal - netAmount;
    }

    const grossProfit = netAmount - totalCost;
    const marginPct = netAmount > 0 ? (grossProfit / netAmount) * 100 : 0;
    const markupPct = totalCost > 0 ? (grossProfit / totalCost) * 100 : 0;

    return {
      rawSubtotal,
      discountAmount,
      netAmount,
      vatAmount,
      grandTotal,
      totalCost,
      grossProfit,
      marginPct,
      markupPct,
    };
  }, [items, discountPct, vatRate, vatMode]);

  const updateItem = (
    id: string,
    field: keyof Omit<InvoiceLineItem, 'id'>,
    value: string | number,
  ) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: `l${Date.now()}`,
        name: isFa ? 'قلم جدید فاکتور' : 'New Line Item',
        qty: 1,
        unitPrice: isFa ? 2_500_000 : 250,
        unitCost: isFa ? 1_500_000 : 120,
      },
    ]);
  };

  const removeItem = (id: string) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const resetDefaults = () => {
    setVatRate(isFa ? 10 : 20);
    setDiscountPct(0);
    setVatMode('forward');
    setCurrency('USD');
    setItems(getInitialItems(locale));
  };

  const handleCopy = () => {
    const lines = isFa
      ? [
          'خلاصه محاسبه فاکتور و مالیات ارزش‌افزوده',
          ...items.map(
            (i, idx) =>
              `${idx + 1}. ${i.name} (${i.qty} عدد): ${formatAmount(i.qty * i.unitPrice, locale, currency)}`,
          ),
          `مبلغ خالص مشمول مالیات: ${formatAmount(calc.netAmount, locale, currency)}`,
          `مالیات ارزش‌افزوده (${formatPct(vatRate, locale)}): ${formatAmount(calc.vatAmount, locale, currency)}`,
          `مبلغ قابل پرداخت نهایی: ${formatAmount(calc.grandTotal, locale, currency)}`,
          `سود ناخالص: ${formatAmount(calc.grossProfit, locale, currency)} (حاشیه سود ${formatPct(calc.marginPct, locale)})`,
        ]
      : [
          `Invoice & VAT Summary (${currency})`,
          ...items.map(
            (i, idx) =>
              `${idx + 1}. ${i.name} (x${i.qty}): ${formatAmount(i.qty * i.unitPrice, locale, currency)}`,
          ),
          `Net Taxable Subtotal: ${formatAmount(calc.netAmount, locale, currency)}`,
          `VAT / Tax (${vatRate}%): ${formatAmount(calc.vatAmount, locale, currency)}`,
          `Grand Total Payable: ${formatAmount(calc.grandTotal, locale, currency)}`,
          `Gross Profit: ${formatAmount(calc.grossProfit, locale, currency)} (${formatPct(calc.marginPct, locale)} margin)`,
        ];

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(lines.join('\n')).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const presets = isFa ? FA_PRESETS : GLOBAL_PRESETS;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left Column: Tax Controls + Line Items */}
      <div className="space-y-6 lg:col-span-7">
        <div className="rounded-[16px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.08] dark:bg-[#111114]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
              {isFa ? 'تنظیمات مالیات ارزش‌افزوده و تخفیف' : 'VAT Mode, Currency & Tax Presets'}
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

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-[12.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa ? 'جهت محاسبه مالیات' : 'Calculation Direction'}
              </span>
              <div className="mt-2 grid grid-cols-2 rounded-[12px] bg-[#f5f5f7] p-1 ring-1 ring-black/[0.06] dark:bg-white/[0.06] dark:ring-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setVatMode('forward')}
                  className={`emil-segment rounded-[9px] px-3 py-2 text-[12.5px] ${
                    vatMode === 'forward'
                      ? 'bg-white font-semibold text-[#1d1d1f] shadow-xs dark:bg-white/[0.15] dark:text-[#fafafa]'
                      : 'font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                  }`}
                >
                  {isFa ? 'مستقیم (افزودن)' : 'Forward (Add VAT)'}
                </button>
                <button
                  type="button"
                  onClick={() => setVatMode('reverse')}
                  className={`emil-segment rounded-[9px] px-3 py-2 text-[12.5px] ${
                    vatMode === 'reverse'
                      ? 'bg-white font-semibold text-[#1d1d1f] shadow-xs dark:bg-white/[0.15] dark:text-[#fafafa]'
                      : 'font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                  }`}
                >
                  {isFa ? 'معکوس (استخراج)' : 'Reverse (Extract)'}
                </button>
              </div>
            </div>

            {!isFa ? (
              <div>
                <span className="block text-[12.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
                  Invoice Currency
                </span>
                <div className="mt-2 grid grid-cols-5 rounded-[12px] bg-[#f5f5f7] p-1 ring-1 ring-black/[0.06] dark:bg-white/[0.06] dark:ring-white/[0.08]">
                  {(['USD', 'EUR', 'GBP', 'AED', 'SAR'] as GlobalCurrency[]).map((cur) => (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => setCurrency(cur)}
                      className={`emil-segment rounded-[9px] py-2 text-[12px] ${
                        currency === cur
                          ? 'bg-white font-semibold text-[#1d1d1f] shadow-xs dark:bg-white/[0.15] dark:text-[#fafafa]'
                          : 'font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                      }`}
                    >
                      {cur}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <span className="block text-[12.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
                  واحد پولی فاکتور
                </span>
                <div className="mt-2 flex h-[40px] items-center rounded-[12px] bg-[#f5f5f7] px-4 text-[13.5px] font-semibold text-[#1d1d1f] dark:bg-[#18181c] dark:text-[#fafafa] dark:ring-1 dark:ring-white/[0.08]">
                  تومان ایران (محاسبه دقیق بدون خطای گرد کردن)
                </div>
              </div>
            )}
          </div>

          {/* One-Click Presets */}
          <div className="mt-5">
            <span className="block text-[12.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
              {isFa ? 'نرخ‌های آماده مالیات ارزش‌افزوده' : 'Regional VAT & Tax Presets'}
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setVatRate(p.rate)}
                  className={`emil-press-sm rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors ${
                    vatRate === p.rate
                      ? 'bg-[#0071e3] text-white dark:bg-white dark:text-[#09090b]'
                      : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-black/[0.08] dark:bg-white/[0.08] dark:text-[#e4e4e7] dark:hover:bg-white/[0.14]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'نرخ مالیات ارزش‌افزوده (٪)' : 'Custom VAT / Tax Rate (%)'}
              </span>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                step={0.25}
                value={vatRate}
                onChange={(e) => setVatRate(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1.5 w-full rounded-[10px] border border-black/[0.12] bg-[#fbfbfd] px-3.5 py-2 text-[16px] text-[#1d1d1f] tabular-nums focus:border-[#0071e3] focus:bg-white focus:outline-none sm:text-[14.5px] dark:border-white/[0.12] dark:bg-[#18181c] dark:text-[#fafafa] dark:focus:border-[#2997ff] dark:focus:bg-[#1d1d22]"
              />
            </label>
            <label className="block">
              <span className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'تخفیف کل فاکتور (٪)' : 'Invoice Discount (%)'}
              </span>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                step={1}
                value={discountPct}
                onChange={(e) => setDiscountPct(Math.min(100, Math.max(0, Number(e.target.value) || 0)))}
                className="mt-1.5 w-full rounded-[10px] border border-black/[0.12] bg-[#fbfbfd] px-3.5 py-2 text-[16px] text-[#1d1d1f] tabular-nums focus:border-[#0071e3] focus:bg-white focus:outline-none sm:text-[14.5px] dark:border-white/[0.12] dark:bg-[#18181c] dark:text-[#fafafa] dark:focus:border-[#2997ff] dark:focus:bg-[#1d1d22]"
              />
            </label>
          </div>
        </div>

        {/* Multi-Line Invoice Builder */}
        <div className="rounded-[16px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.08] dark:bg-[#111114]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'اقلام فاکتور (کالا و خدمات)' : 'Invoice Line Items'}
              </h3>
              <p className="mt-0.5 text-[12.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                {vatMode === 'reverse'
                  ? isFa
                    ? 'قیمت‌های واردشده شامل مالیات فرض می‌شوند و سیستم ارزش‌افزوده را از آن‌ها استخراج می‌کند.'
                    : 'Entered unit prices are treated as VAT-inclusive gross amounts.'
                  : isFa
                    ? 'بهای تمام‌شده اختیاری است و برای محاسبه دقیق سود و حاشیه سود استفاده می‌شود.'
                    : 'Optional unit cost lets you inspect exact Gross Profit Margin and Markup.'}
              </p>
            </div>
            <button
              type="button"
              onClick={addItem}
              className="emil-press-sm inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1d1d1f] px-3.5 py-1.5 text-[12.5px] font-medium text-white hover:bg-[#333336] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{isFa ? 'ردیف جدید' : 'Add Item'}</span>
            </button>
          </div>

          <div className="mt-5 space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 items-end gap-2.5 rounded-[12px] bg-[#f5f5f7] p-3.5 dark:bg-[#18181c] dark:ring-1 dark:ring-white/[0.06]"
              >
                <label className="col-span-12 sm:col-span-5">
                  <span className="block text-[11px] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {isFa ? 'شرح کالا یا خدمت' : 'Description'}
                  </span>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                    className="mt-1 w-full rounded-[8px] border border-black/[0.1] bg-white px-3 py-1.5 text-[16px] text-[#1d1d1f] focus:border-[#0071e3] focus:outline-none sm:text-[13.5px] dark:border-white/[0.12] dark:bg-[#111114] dark:text-[#fafafa] dark:focus:border-[#2997ff]"
                  />
                </label>
                <label className="col-span-3 sm:col-span-2">
                  <span className="block text-[11px] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {isFa ? 'تعداد' : 'Qty'}
                  </span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={1}
                    value={item.qty}
                    onChange={(e) => updateItem(item.id, 'qty', Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1 w-full rounded-[8px] border border-black/[0.1] bg-white px-2.5 py-1.5 text-[16px] text-[#1d1d1f] tabular-nums focus:border-[#0071e3] focus:outline-none sm:text-[13.5px] dark:border-white/[0.12] dark:bg-[#111114] dark:text-[#fafafa] dark:focus:border-[#2997ff]"
                  />
                </label>
                <label className="col-span-4 sm:col-span-2">
                  <span className="block text-[11px] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {isFa ? 'قیمت فروش' : 'Unit Price'}
                  </span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={isFa ? 100_000 : 10}
                    value={item.unitPrice}
                    onChange={(e) =>
                      updateItem(item.id, 'unitPrice', Math.max(0, Number(e.target.value) || 0))
                    }
                    className="mt-1 w-full rounded-[8px] border border-black/[0.1] bg-white px-2.5 py-1.5 text-[16px] text-[#1d1d1f] tabular-nums focus:border-[#0071e3] focus:outline-none sm:text-[13.5px] dark:border-white/[0.12] dark:bg-[#111114] dark:text-[#fafafa] dark:focus:border-[#2997ff]"
                  />
                </label>
                <label className="col-span-4 sm:col-span-2">
                  <span className="block text-[11px] text-[#6e6e73] dark:text-[#b4b4bd]">
                    {isFa ? 'بهای تمام‌شده' : 'Unit Cost'}
                  </span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={isFa ? 100_000 : 10}
                    value={item.unitCost}
                    onChange={(e) =>
                      updateItem(item.id, 'unitCost', Math.max(0, Number(e.target.value) || 0))
                    }
                    className="mt-1 w-full rounded-[8px] border border-black/[0.1] bg-white px-2.5 py-1.5 text-[16px] text-[#1d1d1f] tabular-nums focus:border-[#0071e3] focus:outline-none sm:text-[13.5px] dark:border-white/[0.12] dark:bg-[#111114] dark:text-[#fafafa] dark:focus:border-[#2997ff]"
                  />
                </label>
                <div className="col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    disabled={items.length <= 1}
                    aria-label={isFa ? 'حذف ردیف' : 'Remove item'}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#6e6e73] hover:bg-black/[0.06] hover:text-[#1d1d1f] disabled:opacity-30 sm:h-9 sm:w-9 dark:text-[#b4b4bd] dark:hover:bg-white/[0.08] dark:hover:text-[#fafafa]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Live Invoice Totals & Profit Margin */}
      <div className="space-y-6 lg:col-span-5">
        <div className="rounded-[16px] bg-[#1d1d1f] p-7 text-white sm:p-8 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.12]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[12.5px] font-medium text-[#a1a1a6]">
              {isFa ? 'مبلغ قابل پرداخت نهایی' : 'Grand Total Payable'}
            </p>
            <button
              type="button"
              onClick={handleCopy}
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
            {formatAmount(calc.grandTotal, locale, currency)}
          </p>
          <p className="mt-1 text-[13px] text-[#a1a1a6]">
            {vatMode === 'reverse'
              ? isFa
                ? `شامل ${formatAmount(calc.vatAmount, locale, currency)} ارزش‌افزوده استخراج‌شده`
                : `Includes ${formatAmount(calc.vatAmount, locale, currency)} extracted VAT`
              : isFa
                ? `مالیات ارزش‌افزوده ${formatPct(vatRate, locale)} روی مبلغ خالص اعمال شده است`
                : `${vatRate}% VAT added to net taxable subtotal`}
          </p>

          <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-[14px]">
            <div className="flex items-center justify-between">
              <dt className="text-[#a1a1a6]">{isFa ? 'جمع اقلام' : 'Line Subtotal'}</dt>
              <dd className="font-medium tabular-nums">
                {formatAmount(calc.rawSubtotal, locale, currency)}
              </dd>
            </div>
            {calc.discountAmount > 0 && (
              <div className="flex items-center justify-between">
                <dt className="text-[#a1a1a6]">
                  {isFa ? `تخفیف (${formatPct(discountPct, locale)})` : `Discount (${discountPct}%)`}
                </dt>
                <dd className="font-medium text-[#ff9f0a] tabular-nums">
                  {formatAmount(calc.discountAmount, locale, currency)}
                </dd>
              </div>
            )}
            <div className="flex items-center justify-between">
              <dt className="text-[#a1a1a6]">{isFa ? 'مبلغ خالص مشمول مالیات' : 'Net Taxable Base'}</dt>
              <dd className="font-medium tabular-nums">
                {formatAmount(calc.netAmount, locale, currency)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#a1a1a6]">
                {isFa ? `مالیات بر ارزش‌افزوده (${formatPct(vatRate, locale)})` : `VAT / Tax (${vatRate}%)`}
              </dt>
              <dd className="font-semibold text-[#2997ff] tabular-nums">
                {formatAmount(calc.vatAmount, locale, currency)}
              </dd>
            </div>
          </dl>
        </div>

        {/* Gross Margin & Markup Card */}
        <div className="rounded-[16px] border border-black/[0.08] bg-[#f5f5f7] p-6 dark:border-white/[0.08] dark:bg-[#111114]">
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
            {isFa ? 'تحلیل سود ناخالص و حاشیه سود فاکتور' : 'Profitability & Margin Analysis'}
          </h3>
          <p className="mt-1 text-[12.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
            {isFa
              ? 'محاسبه‌شده بر اساس فروش خالص (بدون مالیات) منهای بهای تمام‌شده کالاها.'
              : 'Computed strictly on net revenue (excluding VAT) minus total unit cost.'}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-[10px] bg-white p-4 dark:bg-[#18181c] dark:ring-1 dark:ring-white/[0.08]">
              <span className="block text-[12px] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa ? 'حاشیه سود (Margin)' : 'Gross Margin'}
              </span>
              <span className="mt-1 block text-[24px] font-semibold text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                {formatPct(calc.marginPct, locale)}
              </span>
            </div>
            <div className="rounded-[10px] bg-white p-4 dark:bg-[#18181c] dark:ring-1 dark:ring-white/[0.08]">
              <span className="block text-[12px] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa ? 'درصد افزایش قیمت (Markup)' : 'Markup on Cost'}
              </span>
              <span className="mt-1 block text-[24px] font-semibold text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                {formatPct(calc.markupPct, locale)}
              </span>
            </div>
          </div>

          <dl className="mt-4 space-y-2 border-t border-black/[0.08] pt-4 text-[13.5px] dark:border-white/[0.08]">
            <div className="flex items-center justify-between">
              <dt className="text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa ? 'جمع بهای تمام‌شده' : 'Total Cost of Goods'}
              </dt>
              <dd className="font-medium text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                {formatAmount(calc.totalCost, locale, currency)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa ? 'سود ناخالص این فاکتور' : 'Gross Profit'}
              </dt>
              <dd className="font-semibold text-[#0071e3] tabular-nums dark:text-[#2997ff]">
                {formatAmount(calc.grossProfit, locale, currency)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
