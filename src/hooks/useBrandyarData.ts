import { useEffect, useState } from 'react';
import { LOCALE_REGISTRY } from '../i18n/config';
import type {
  BillingCycle,
  CurrencyCode,
  Lang,
  PlatformKey,
  PlansPayload,
  PublicPlan,
  ReleaseManifest,
} from '../types/brandyar';

export const CLIENT_FALLBACK_RELEASE: ReleaseManifest = {
  version: '1.0.7',
  notes:
    'Offline desktop stability improvements, one-click Office LAN Host/Client synchronization, sales rep privacy enforcement, and Cloud ↔ Offline workspace transfer reliability updates.',
  pub_date: '2026-12-16T00:00:00Z',
  platforms: {
    'windows-x86_64': {
      url: 'https://dl.brandyar.com/1.0.7/Brandyar_1.0.7_x64-setup.exe',
    },
    'darwin-aarch64': {
      url: 'https://dl.brandyar.com/1.0.7/Brandyar_1.0.7_aarch64.dmg',
    },
    'darwin-x86_64': {
      url: 'https://dl.brandyar.com/1.0.7/Brandyar_1.0.7_x64.dmg',
    },
    'linux-x86_64': {
      url: 'https://dl.brandyar.com/1.0.7/Brandyar_1.0.7_amd64.AppImage',
    },
  },
  source: 'fallback',
  fetchedAt: '',
};

export const CLIENT_FALLBACK_PLANS: PublicPlan[] = [
  {
    code: 'free',
    slug: 'free',
    nameFa: 'شروع',
    nameEn: 'Start',
    includedSeats: 1,
    maxSeats: 1,
    priceMonthlyIrt: 0,
    priceAnnualIrt: 0,
    extraSeatMonthlyIrt: 0,
    extraSeatAnnualIrt: 0,
    priceMonthlyUsdCents: 0,
    priceAnnualUsdCents: 0,
    extraSeatMonthlyUsdCents: 0,
    extraSeatAnnualUsdCents: 0,
    priceMonthlyEurCents: 0,
    priceAnnualEurCents: 0,
    extraSeatMonthlyEurCents: 0,
    extraSeatAnnualEurCents: 0,
    trialDays: 0,
    annualOnly: false,
    billingModel: 'free',
    maxDevicesPerUser: 1,
    graceDays: 0,
    isPopular: false,
  },
  {
    code: 'pro_lan',
    slug: 'pro_lan',
    nameFa: 'پرو LAN',
    nameEn: 'Pro (LAN)',
    includedSeats: 10,
    maxSeats: 25,
    priceMonthlyIrt: 14900000,
    priceAnnualIrt: 14900000,
    extraSeatMonthlyIrt: 1500000,
    extraSeatAnnualIrt: 1500000,
    priceMonthlyUsdCents: 29000,
    priceAnnualUsdCents: 29000,
    extraSeatMonthlyUsdCents: 3000,
    extraSeatAnnualUsdCents: 3000,
    priceMonthlyEurCents: 27000,
    priceAnnualEurCents: 27000,
    extraSeatMonthlyEurCents: 2800,
    extraSeatAnnualEurCents: 2800,
    trialDays: 0,
    annualOnly: true,
    billingModel: 'perpetual',
    includedSupportYears: 1,
    maintenanceRenewalPercent: 25,
    maxDevicesPerUser: 1,
    graceDays: 0,
    isPopular: false,
  },
  {
    code: 'pro',
    slug: 'pro',
    nameFa: 'کلود',
    nameEn: 'Cloud',
    includedSeats: 10,
    maxSeats: 500,
    priceMonthlyIrt: 2490000,
    priceAnnualIrt: 24900000,
    extraSeatMonthlyIrt: 250000,
    extraSeatAnnualIrt: 2500000,
    priceMonthlyUsdCents: 4900,
    priceAnnualUsdCents: 49000,
    extraSeatMonthlyUsdCents: 500,
    extraSeatAnnualUsdCents: 5000,
    priceMonthlyEurCents: 4500,
    priceAnnualEurCents: 45000,
    extraSeatMonthlyEurCents: 450,
    extraSeatAnnualEurCents: 4500,
    trialDays: 30,
    annualOnly: false,
    billingModel: 'subscription',
    maxDevicesPerUser: 2,
    graceDays: 0,
    isPopular: true,
  },
  {
    code: 'enterprise',
    slug: 'enterprise',
    nameFa: 'استقرار اختصاصی',
    nameEn: 'Self-Hosted & Enterprise',
    includedSeats: 10,
    maxSeats: 500,
    priceMonthlyIrt: 0,
    priceAnnualIrt: 0,
    extraSeatMonthlyIrt: 0,
    extraSeatAnnualIrt: 0,
    priceMonthlyUsdCents: 0,
    priceAnnualUsdCents: 0,
    extraSeatMonthlyUsdCents: 0,
    extraSeatAnnualUsdCents: 0,
    priceMonthlyEurCents: 0,
    priceAnnualEurCents: 0,
    extraSeatMonthlyEurCents: 0,
    extraSeatAnnualEurCents: 0,
    trialDays: 0,
    annualOnly: false,
    billingModel: 'custom',
    maxDevicesPerUser: 2,
    graceDays: 0,
    customPricing: true,
    isPopular: false,
  },
];

export function detectVisitorOS(): PlatformKey {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return 'windows-x86_64';
  }
  const ua = navigator.userAgent.toLowerCase();
  const platform = (navigator.platform || '').toLowerCase();

  if (ua.includes('win') || platform.includes('win')) {
    return 'windows-x86_64';
  }
  if (ua.includes('mac') || platform.includes('mac')) {
    // Most modern macOS devices run Apple Silicon; allow effortless switching to Intel below
    const isLikelyIntel = ua.includes('intel mac os x 10_13') || ua.includes('intel mac os x 10_14');
    return isLikelyIntel ? 'darwin-x86_64' : 'darwin-aarch64';
  }
  if (ua.includes('linux') || platform.includes('linux')) {
    return 'linux-x86_64';
  }
  return 'windows-x86_64';
}

export function getPlatformInstallerUrl(release: ReleaseManifest, platform: PlatformKey): string {
  const v = release.version;
  const fromManifest = release.platforms?.[platform]?.url;
  if (fromManifest && fromManifest.startsWith('https://dl.brandyar.com/')) {
    return fromManifest;
  }
  switch (platform) {
    case 'windows-x86_64':
      return `https://dl.brandyar.com/${v}/Brandyar_${v}_x64-setup.exe`;
    case 'darwin-aarch64':
      return `https://dl.brandyar.com/${v}/Brandyar_${v}_aarch64.dmg`;
    case 'darwin-x86_64':
      return `https://dl.brandyar.com/${v}/Brandyar_${v}_x64.dmg`;
    case 'linux-x86_64':
      return `https://dl.brandyar.com/${v}/Brandyar_${v}_amd64.AppImage`;
  }
}

export function formatReleaseDate(isoDate: string, lang: Lang): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  try {
    if (lang === 'fa') {
      return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(parsed);
    }
    const intlLocale = LOCALE_REGISTRY[lang]?.htmlLang ?? 'en-US';
    return new Intl.DateTimeFormat(intlLocale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(parsed);
  } catch {
    return parsed.toISOString().slice(0, 10);
  }
}

export function formatLocalizedNumber(value: number, lang: Lang): string {
  const intlLocale = LOCALE_REGISTRY[lang]?.htmlLang ?? 'en-US';
  return new Intl.NumberFormat(intlLocale).format(value);
}

export function calculatePlanPrice(
  plan: PublicPlan,
  requestedSeats: number,
  currency: CurrencyCode,
  cycle: BillingCycle,
): {
  effectiveSeats: number;
  extraSeats: number;
  basePrice: number;
  extraSeatUnitPrice: number;
  total: number;
  effectiveCycle: BillingCycle;
  isPerpetual: boolean;
  annualRenewalTotal: number;
} {
  const isPerpetual = plan.code === 'pro_lan' || plan.billingModel === 'perpetual';
  const effectiveCycle: BillingCycle = isPerpetual || plan.annualOnly ? 'annual' : cycle;
  const effectiveSeats = Math.min(Math.max(requestedSeats, plan.includedSeats), plan.maxSeats);
  const extraSeats = Math.max(0, effectiveSeats - plan.includedSeats);

  let basePrice = 0;
  let extraSeatUnitPrice = 0;

  if (currency === 'IRT') {
    basePrice = effectiveCycle === 'monthly' ? plan.priceMonthlyIrt : plan.priceAnnualIrt;
    extraSeatUnitPrice =
      effectiveCycle === 'monthly' ? plan.extraSeatMonthlyIrt : plan.extraSeatAnnualIrt;
  } else if (currency === 'USD') {
    basePrice =
      (effectiveCycle === 'monthly' ? plan.priceMonthlyUsdCents : plan.priceAnnualUsdCents) / 100;
    extraSeatUnitPrice =
      (effectiveCycle === 'monthly'
        ? plan.extraSeatMonthlyUsdCents
        : plan.extraSeatAnnualUsdCents) / 100;
  } else if (currency === 'EUR') {
    basePrice =
      (effectiveCycle === 'monthly' ? plan.priceMonthlyEurCents : plan.priceAnnualEurCents) / 100;
    extraSeatUnitPrice =
      (effectiveCycle === 'monthly'
        ? plan.extraSeatMonthlyEurCents
        : plan.extraSeatAnnualEurCents) / 100;
  } else if (currency === 'GBP') {
    const usdBase =
      (effectiveCycle === 'monthly' ? plan.priceMonthlyUsdCents : plan.priceAnnualUsdCents) / 100;
    const usdExtra =
      (effectiveCycle === 'monthly'
        ? plan.extraSeatMonthlyUsdCents
        : plan.extraSeatAnnualUsdCents) / 100;
    basePrice = Math.round(usdBase * 0.79);
    extraSeatUnitPrice = Math.round(usdExtra * 0.79 * 100) / 100;
  } else {
    // AED (fixed USD peg ~3.6725)
    const usdBase =
      (effectiveCycle === 'monthly' ? plan.priceMonthlyUsdCents : plan.priceAnnualUsdCents) / 100;
    const usdExtra =
      (effectiveCycle === 'monthly'
        ? plan.extraSeatMonthlyUsdCents
        : plan.extraSeatAnnualUsdCents) / 100;
    basePrice = Math.round(usdBase * 3.67);
    extraSeatUnitPrice = Math.round(usdExtra * 3.67);
  }

  const total = Math.round((basePrice + extraSeats * extraSeatUnitPrice) * 100) / 100;
  const renewalPercent = plan.maintenanceRenewalPercent ?? 25;
  const annualRenewalTotal = isPerpetual
    ? Math.round(total * (renewalPercent / 100) * 100) / 100
    : 0;

  return {
    effectiveSeats,
    extraSeats,
    basePrice,
    extraSeatUnitPrice,
    total,
    effectiveCycle,
    isPerpetual,
    annualRenewalTotal,
  };
}

export function formatMoney(amount: number, currency: CurrencyCode, lang: Lang): string {
  if (amount === 0) {
    if (lang === 'fa') return 'رایگان';
    if (lang === 'de') return 'Kostenlos';
    if (lang === 'it' || lang === 'es') return 'Gratis';
    return 'Free';
  }
  const intlLocale = LOCALE_REGISTRY[lang]?.htmlLang ?? 'en-US';
  if (currency === 'IRT') {
    const num = new Intl.NumberFormat(intlLocale, {
      maximumFractionDigits: 0,
    }).format(amount);
    return lang === 'fa' ? `${num} تومان` : `${num} IRT`;
  }
  const hasFraction = Math.abs(amount % 1) > 0.001;
  const formatted = new Intl.NumberFormat(intlLocale, {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: hasFraction ? 2 : 0,
  }).format(amount);
  if (currency === 'USD') return `$${formatted}`;
  if (currency === 'EUR') return lang === 'de' || lang === 'es' || lang === 'it' ? `${formatted} €` : `€${formatted}`;
  if (currency === 'GBP') return `£${formatted}`;
  return `${formatted} AED`;
}

export function useBrandyarData() {
  const [release, setRelease] = useState<ReleaseManifest>(CLIENT_FALLBACK_RELEASE);
  const [releaseLoading, setReleaseLoading] = useState(true);
  const [plans, setPlans] = useState<PublicPlan[]>(CLIENT_FALLBACK_PLANS);
  const [plansSource, setPlansSource] = useState<'live' | 'fallback'>('fallback');
  const [plansLoading, setPlansLoading] = useState(true);
  const [detectedOS] = useState<PlatformKey>(() => detectVisitorOS());

  useEffect(() => {
    let active = true;

    fetch('/api/releases/latest')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Release fetch failed'))))
      .then((data: ReleaseManifest) => {
        if (active && data?.version) {
          setRelease(data);
        }
      })
      .catch(() => {
        // Fallback already populated
      })
      .finally(() => {
        if (active) setReleaseLoading(false);
      });

    fetch('/api/billing/plans')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Plans fetch failed'))))
      .then((data: PlansPayload) => {
        if (active && Array.isArray(data?.plans) && data.plans.length > 0) {
          setPlans(data.plans);
          setPlansSource(data.source || 'live');
        }
      })
      .catch(() => {
        // Fallback already populated
      })
      .finally(() => {
        if (active) setPlansLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return {
    release,
    releaseLoading,
    plans,
    plansSource,
    plansLoading,
    detectedOS,
  };
}
