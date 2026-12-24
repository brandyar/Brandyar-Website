import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  LOCALE_REGISTRY,
  pickLocale,
  type LocalizedRecord,
  type SupportedLocale,
} from '../../i18n/config';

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

const PRESETS_BY_LOCALE: Record<SupportedLocale, { label: string; rate: number }[]> = {
  fa: [
    { label: 'ارزش‌افزوده رسمی (۱۰٪)', rate: 10 },
    { label: 'معاف از مالیات (۰٪)', rate: 0 },
    { label: 'نرخ ۹٪', rate: 9 },
  ],
  en: [
    { label: 'EU Reverse Charge (0%)', rate: 0 },
    { label: 'UAE VAT (5%)', rate: 5 },
    { label: 'US Sales Tax (8.25%)', rate: 8.25 },
    { label: 'KSA ZATCA (15%)', rate: 15 },
    { label: 'Germany VAT (19%)', rate: 19 },
    { label: 'UK / EU Standard (20%)', rate: 20 },
  ],
  de: [
    { label: 'EU Reverse Charge (0 %)', rate: 0 },
    { label: 'Ermäßigt DE (7 %)', rate: 7 },
    { label: 'Schweiz MwSt (8,1 %)', rate: 8.1 },
    { label: 'Deutschland Regel (19 %)', rate: 19 },
    { label: 'Österreich / EU (20 %)', rate: 20 },
  ],
  it: [
    { label: 'Reverse Charge UE (0%)', rate: 0 },
    { label: 'IVA ridotta IT (4%)', rate: 4 },
    { label: 'IVA ridotta IT (10%)', rate: 10 },
    { label: 'IVA ordinaria IT (22%)', rate: 22 },
    { label: 'Germania (19%)', rate: 19 },
  ],
  es: [
    { label: 'Inversión sujeto pasivo (0 %)', rate: 0 },
    { label: 'IVA superreducido (4 %)', rate: 4 },
    { label: 'IVA reducido ES (10 %)', rate: 10 },
    { label: 'IVA general ES (21 %)', rate: 21 },
    { label: 'Alemania (19 %)', rate: 19 },
  ],
};

function getDefaultVatRate(locale: SupportedLocale): number {
  if (locale === 'fa') return 10;
  if (locale === 'de') return 19;
  if (locale === 'it') return 22;
  if (locale === 'es') return 21;
  return 20;
}

function getDefaultCurrency(locale: SupportedLocale): GlobalCurrency {
  if (locale === 'de' || locale === 'it' || locale === 'es') return 'EUR';
  return 'USD';
}

function getInitialItems(locale: SupportedLocale): InvoiceLineItem[] {
  if (locale === 'fa') {
    return [
      { id: 'l1', name: 'تجهیزات سخت‌افزاری (بسته فروشگاهی)', qty: 2, unitPrice: 12_500_000, unitCost: 8_800_000 },
      { id: 'l2', name: 'خدمات نصب، راه‌اندازی و آموزش', qty: 1, unitPrice: 5_000_000, unitCost: 1_500_000 },
    ];
  }
  if (locale === 'de') {
    return [
      { id: 'l1', name: 'Gewerbe-Hardwarepaket', qty: 3, unitPrice: 650, unitCost: 390 },
      { id: 'l2', name: 'Einrichtung & Inbetriebnahme', qty: 1, unitPrice: 450, unitCost: 140 },
    ];
  }
  if (locale === 'it') {
    return [
      { id: 'l1', name: 'Kit hardware commerciale', qty: 3, unitPrice: 650, unitCost: 390 },
      { id: 'l2', name: 'Servizio di installazione e avvio', qty: 1, unitPrice: 450, unitCost: 140 },
    ];
  }
  if (locale === 'es') {
    return [
      { id: 'l1', name: 'Kit de equipamiento comercial', qty: 3, unitPrice: 650, unitCost: 390 },
      { id: 'l2', name: 'Servicio de instalación y puesta en marcha', qty: 1, unitPrice: 450, unitCost: 140 },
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
  return new Intl.NumberFormat(LOCALE_REGISTRY[locale].bcp47, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safe);
}

function formatPct(val: number, locale: SupportedLocale): string {
  const num = new Intl.NumberFormat(LOCALE_REGISTRY[locale].bcp47, {
    maximumFractionDigits: 2,
  }).format(val);
  return locale === 'fa' ? `${num}٪` : `${num}%`;
}

export function InvoiceVatCalculator({ locale }: InvoiceVatCalculatorProps) {
  const isFa = locale === 'fa';
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);

  const [vatMode, setVatMode] = useState<VatMode>('forward');
  const [currency, setCurrency] = useState<GlobalCurrency>(() => getDefaultCurrency(locale));
  const [vatRate, setVatRate] = useState<number>(() => getDefaultVatRate(locale));
  const [discountPct, setDiscountPct] = useState<number>(0);
  const [items, setItems] = useState<InvoiceLineItem[]>(() => getInitialItems(locale));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setVatRate(getDefaultVatRate(locale));
    setCurrency(getDefaultCurrency(locale));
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
        name: t({
          fa: 'قلم جدید فاکتور',
          en: 'New Line Item',
          de: 'Neue Position',
          it: 'Nuova riga',
          es: 'Nueva línea',
        }),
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
    setVatRate(getDefaultVatRate(locale));
    setDiscountPct(0);
    setVatMode('forward');
    setCurrency(getDefaultCurrency(locale));
    setItems(getInitialItems(locale));
  };

  const handleCopy = () => {
    const lines = [
      t({
        fa: 'خلاصه محاسبه فاکتور و مالیات ارزش‌افزوده',
        en: `Invoice & VAT Summary (${currency})`,
        de: `Rechnungs- & MwSt-Übersicht (${currency})`,
        it: `Riepilogo Fattura e IVA (${currency})`,
        es: `Resumen de Factura e IVA (${currency})`,
      }),
      ...items.map(
        (i, idx) =>
          `${idx + 1}. ${i.name} (x${i.qty}): ${formatAmount(i.qty * i.unitPrice, locale, currency)}`,
      ),
      `${t({
        fa: 'مبلغ خالص مشمول مالیات',
        en: 'Net Taxable Subtotal',
        de: 'Nettobetrag',
        it: 'Imponibile netto',
        es: 'Base imponible neta',
      })}: ${formatAmount(calc.netAmount, locale, currency)}`,
      `${t({
        fa: 'مالیات ارزش‌افزوده',
        en: 'VAT / Tax',
        de: 'MwSt',
        it: 'IVA',
        es: 'IVA',
      })} (${formatPct(vatRate, locale)}): ${formatAmount(calc.vatAmount, locale, currency)}`,
      `${t({
        fa: 'مبلغ قابل پرداخت نهایی',
        en: 'Grand Total Payable',
        de: 'Gesamtbetrag brutto',
        it: 'Totale da pagare',
        es: 'Total a pagar',
      })}: ${formatAmount(calc.grandTotal, locale, currency)}`,
      `${t({
        fa: 'سود ناخالص',
        en: 'Gross Profit',
        de: 'Rohgewinn',
        it: 'Utile lordo',
        es: 'Beneficio bruto',
      })}: ${formatAmount(calc.grossProfit, locale, currency)} (${formatPct(calc.marginPct, locale)})`,
    ];

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(lines.join('\n')).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const presets = PRESETS_BY_LOCALE[locale];

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left Column: Tax Controls + Line Items */}
      <div className="space-y-6 lg:col-span-7">
        <div className="rounded-[16px] border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.08] dark:bg-[#111114]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
              {t({
                fa: 'تنظیمات مالیات ارزش‌افزوده و تخفیف',
                en: 'VAT Mode, Currency & Tax Presets',
                de: 'MwSt-Modus, Währung & Steuersätze',
                it: 'Modalità IVA, valuta e aliquote',
                es: 'Modo de IVA, divisa y tipos impositivos',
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

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-[12.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
                {t({
                  fa: 'جهت محاسبه مالیات',
                  en: 'Calculation Direction',
                  de: 'Berechnungsrichtung',
                  it: 'Direzione di calcolo',
                  es: 'Sentido del cálculo',
                })}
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
                  {t({
                    fa: 'مستقیم (افزودن)',
                    en: 'Forward (Add VAT)',
                    de: 'Netto → Brutto',
                    it: 'Aggiungi IVA',
                    es: 'Añadir IVA',
                  })}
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
                  {t({
                    fa: 'معکوس (استخراج)',
                    en: 'Reverse (Extract)',
                    de: 'Brutto → Netto',
                    it: 'Scorporo IVA',
                    es: 'Extraer IVA',
                  })}
                </button>
              </div>
            </div>

            {!isFa ? (
              <div>
                <span className="block text-[12.5px] font-medium text-[#6e6e73] dark:text-[#b4b4bd]">
                  {t({
                    fa: 'ارز فاکتور',
                    en: 'Invoice Currency',
                    de: 'Rechnungswährung',
                    it: 'Valuta fattura',
                    es: 'Divisa de factura',
                  })}
                </span>
                <div className="mt-2 grid grid-cols-5 rounded-[12px] bg-[#f5f5f7] p-1 ring-1 ring-black/[0.06] dark:bg-white/[0.06] dark:ring-white/[0.08]">
                  {(['EUR', 'USD', 'GBP', 'AED', 'SAR'] as GlobalCurrency[]).map((cur) => (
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
              {t({
                fa: 'نرخ‌های آماده مالیات ارزش‌افزوده',
                en: 'Regional VAT & Tax Presets',
                de: 'Steuersatz-Vorlagen',
                it: 'Aliquote IVA preimpostate',
                es: 'Tipos de IVA rápidos',
              })}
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
                {t({
                  fa: 'نرخ مالیات ارزش‌افزوده (٪)',
                  en: 'Custom VAT / Tax Rate (%)',
                  de: 'Individueller Steuersatz (%)',
                  it: 'Aliquota IVA personalizzata (%)',
                  es: 'Tipo de IVA personalizado (%)',
                })}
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
                {t({
                  fa: 'تخفیف کل فاکتور (٪)',
                  en: 'Invoice Discount (%)',
                  de: 'Rechnungsrabatt (%)',
                  it: 'Sconto fattura (%)',
                  es: 'Descuento de factura (%)',
                })}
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
                {t({
                  fa: 'اقلام فاکتور (کالا و خدمات)',
                  en: 'Invoice Line Items',
                  de: 'Rechnungspositionen',
                  it: 'Righe fattura',
                  es: 'Líneas de factura',
                })}
              </h3>
              <p className="mt-0.5 text-[12.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                {vatMode === 'reverse'
                  ? t({
                      fa: 'قیمت‌های واردشده شامل مالیات فرض می‌شوند و سیستم ارزش‌افزوده را از آن‌ها استخراج می‌کند.',
                      en: 'Entered unit prices are treated as VAT-inclusive gross amounts.',
                      de: 'Eingegebene Einzelpreise werden als Bruttopreise inkl. MwSt behandelt.',
                      it: 'I prezzi inseriti sono considerati lordi IVA inclusa per lo scorporo.',
                      es: 'Los precios introducidos se tratan como importes brutos con IVA incluido.',
                    })
                  : t({
                      fa: 'بهای تمام‌شده اختیاری است و برای محاسبه دقیق سود و حاشیه سود استفاده می‌شود.',
                      en: 'Optional unit cost lets you inspect exact Gross Profit Margin and Markup.',
                      de: 'Der optionale Einkaufspreis zeigt Ihnen Rohgewinn, Marge und Aufschlag genau an.',
                      it: 'Il costo unitario opzionale permette di calcolare margine lordo e ricarico.',
                      es: 'El coste unitario opcional permite ver el margen bruto y el recargo exactos.',
                    })}
              </p>
            </div>
            <button
              type="button"
              onClick={addItem}
              className="emil-press-sm inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1d1d1f] px-3.5 py-1.5 text-[12.5px] font-medium text-white hover:bg-[#333336] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>
                {t({
                  fa: 'ردیف جدید',
                  en: 'Add Item',
                  de: 'Position',
                  it: 'Aggiungi riga',
                  es: 'Añadir línea',
                })}
              </span>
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
                    {t({
                      fa: 'شرح کالا یا خدمت',
                      en: 'Description',
                      de: 'Beschreibung',
                      it: 'Descrizione',
                      es: 'Descripción',
                    })}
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
                    {t({ fa: 'تعداد', en: 'Qty', de: 'Menge', it: 'Q.tà', es: 'Cant.' })}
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
                    {t({
                      fa: 'قیمت فروش',
                      en: 'Unit Price',
                      de: 'Einzelpreis',
                      it: 'Prezzo',
                      es: 'Precio',
                    })}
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
                    {t({
                      fa: 'بهای تمام‌شده',
                      en: 'Unit Cost',
                      de: 'Einkauf',
                      it: 'Costo',
                      es: 'Coste',
                    })}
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
                    aria-label={t({
                      fa: 'حذف ردیف',
                      en: 'Remove item',
                      de: 'Position entfernen',
                      it: 'Rimuovi riga',
                      es: 'Eliminar línea',
                    })}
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
              {t({
                fa: 'مبلغ قابل پرداخت نهایی',
                en: 'Grand Total Payable',
                de: 'Gesamtbetrag brutto',
                it: 'Totale da pagare',
                es: 'Total a pagar',
              })}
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
              <span>
                {copied
                  ? t({ fa: 'کپی شد', en: 'Copied', de: 'Kopiert', it: 'Copiato', es: 'Copiado' })
                  : t({ fa: 'کپی خلاصه', en: 'Copy', de: 'Kopieren', it: 'Copia', es: 'Copiar' })}
              </span>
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
              ? t({
                  fa: `شامل ${formatAmount(calc.vatAmount, locale, currency)} ارزش‌افزوده استخراج‌شده`,
                  en: `Includes ${formatAmount(calc.vatAmount, locale, currency)} extracted VAT`,
                  de: `Enthält ${formatAmount(calc.vatAmount, locale, currency)} herausgerechnete MwSt`,
                  it: `Include ${formatAmount(calc.vatAmount, locale, currency)} di IVA scorporata`,
                  es: `Incluye ${formatAmount(calc.vatAmount, locale, currency)} de IVA desglosado`,
                })
              : t({
                  fa: `مالیات ارزش‌افزوده ${formatPct(vatRate, locale)} روی مبلغ خالص اعمال شده است`,
                  en: `${vatRate}% VAT added to net taxable subtotal`,
                  de: `${formatPct(vatRate, locale)} MwSt auf den Nettobetrag aufgeschlagen`,
                  it: `IVA al ${formatPct(vatRate, locale)} aggiunta all’imponibile netto`,
                  es: `${formatPct(vatRate, locale)} de IVA añadido sobre la base imponible`,
                })}
          </p>

          <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-[14px]">
            <div className="flex items-center justify-between">
              <dt className="text-[#a1a1a6]">
                {t({
                  fa: 'جمع اقلام',
                  en: 'Line Subtotal',
                  de: 'Zwischensumme',
                  it: 'Subtotale righe',
                  es: 'Subtotal líneas',
                })}
              </dt>
              <dd className="font-medium tabular-nums">
                {formatAmount(calc.rawSubtotal, locale, currency)}
              </dd>
            </div>
            {calc.discountAmount > 0 && (
              <div className="flex items-center justify-between">
                <dt className="text-[#a1a1a6]">
                  {t({
                    fa: `تخفیف (${formatPct(discountPct, locale)})`,
                    en: `Discount (${discountPct}%)`,
                    de: `Rabatt (${formatPct(discountPct, locale)})`,
                    it: `Sconto (${formatPct(discountPct, locale)})`,
                    es: `Descuento (${formatPct(discountPct, locale)})`,
                  })}
                </dt>
                <dd className="font-medium text-[#ff9f0a] tabular-nums">
                  {formatAmount(calc.discountAmount, locale, currency)}
                </dd>
              </div>
            )}
            <div className="flex items-center justify-between">
              <dt className="text-[#a1a1a6]">
                {t({
                  fa: 'مبلغ خالص مشمول مالیات',
                  en: 'Net Taxable Base',
                  de: 'Nettobetrag',
                  it: 'Imponibile netto',
                  es: 'Base imponible neta',
                })}
              </dt>
              <dd className="font-medium tabular-nums">
                {formatAmount(calc.netAmount, locale, currency)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#a1a1a6]">
                {t({
                  fa: `مالیات بر ارزش‌افزوده (${formatPct(vatRate, locale)})`,
                  en: `VAT / Tax (${vatRate}%)`,
                  de: `MwSt (${formatPct(vatRate, locale)})`,
                  it: `IVA (${formatPct(vatRate, locale)})`,
                  es: `IVA (${formatPct(vatRate, locale)})`,
                })}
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
            {t({
              fa: 'تحلیل سود ناخالص و حاشیه سود فاکتور',
              en: 'Profitability & Margin Analysis',
              de: 'Gewinn- & Margenanalyse',
              it: 'Analisi margine e redditività',
              es: 'Análisis de rentabilidad y margen',
            })}
          </h3>
          <p className="mt-1 text-[12.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
            {t({
              fa: 'محاسبه‌شده بر اساس فروش خالص (بدون مالیات) منهای بهای تمام‌شده کالاها.',
              en: 'Computed strictly on net revenue (excluding VAT) minus total unit cost.',
              de: 'Berechnet auf Basis des Nettoumsatzes (ohne MwSt) abzüglich der Gesamtkosten.',
              it: 'Calcolato sui ricavi netti (IVA esclusa) meno il costo totale dei prodotti.',
              es: 'Calculado sobre los ingresos netos (sin IVA) menos el coste total.',
            })}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-[10px] bg-white p-4 dark:bg-[#18181c] dark:ring-1 dark:ring-white/[0.08]">
              <span className="block text-[12px] text-[#6e6e73] dark:text-[#b4b4bd]">
                {t({
                  fa: 'حاشیه سود (Margin)',
                  en: 'Gross Margin',
                  de: 'Rohgewinnmarge',
                  it: 'Margine lordo',
                  es: 'Margen bruto',
                })}
              </span>
              <span className="mt-1 block text-[24px] font-semibold text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                {formatPct(calc.marginPct, locale)}
              </span>
            </div>
            <div className="rounded-[10px] bg-white p-4 dark:bg-[#18181c] dark:ring-1 dark:ring-white/[0.08]">
              <span className="block text-[12px] text-[#6e6e73] dark:text-[#b4b4bd]">
                {t({
                  fa: 'درصد افزایش قیمت (Markup)',
                  en: 'Markup on Cost',
                  de: 'Aufschlag (Markup)',
                  it: 'Ricarico (Markup)',
                  es: 'Recargo (Markup)',
                })}
              </span>
              <span className="mt-1 block text-[24px] font-semibold text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                {formatPct(calc.markupPct, locale)}
              </span>
            </div>
          </div>

          <dl className="mt-4 space-y-2 border-t border-black/[0.08] pt-4 text-[13.5px] dark:border-white/[0.08]">
            <div className="flex items-center justify-between">
              <dt className="text-[#6e6e73] dark:text-[#b4b4bd]">
                {t({
                  fa: 'جمع بهای تمام‌شده',
                  en: 'Total Cost of Goods',
                  de: 'Gesamteinkaufskosten',
                  it: 'Costo totale merci',
                  es: 'Coste total',
                })}
              </dt>
              <dd className="font-medium text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                {formatAmount(calc.totalCost, locale, currency)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#6e6e73] dark:text-[#b4b4bd]">
                {t({
                  fa: 'سود ناخالص این فاکتور',
                  en: 'Gross Profit',
                  de: 'Rohgewinn',
                  it: 'Utile lordo',
                  es: 'Beneficio bruto',
                })}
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
