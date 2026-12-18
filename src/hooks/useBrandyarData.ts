import { useEffect, useState } from 'react';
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
    nameFa: 'دسکتاپ آفلاین رایگان',
    nameEn: 'Free Offline Desktop',
    includedSeats: 3,
    maxSeats: 3,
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
    isPopular: false,
  },
  {
    code: 'pro',
    slug: 'pro',
    nameFa: 'ابر حرفه‌ای (Pro)',
    nameEn: 'Pro Cloud',
    includedSeats: 3,
    maxSeats: 50,
    priceMonthlyIrt: 1490000,
    priceAnnualIrt: 14900000,
    extraSeatMonthlyIrt: 250000,
    extraSeatAnnualIrt: 2500000,
    priceMonthlyUsdCents: 2900,
    priceAnnualUsdCents: 29000,
    extraSeatMonthlyUsdCents: 500,
    extraSeatAnnualUsdCents: 5000,
    priceMonthlyEurCents: 2700,
    priceAnnualEurCents: 27000,
    extraSeatMonthlyEurCents: 450,
    extraSeatAnnualEurCents: 4500,
    trialDays: 30,
    isPopular: true,
  },
  {
    code: 'enterprise',
    slug: 'enterprise',
    nameFa: 'سازمانی (Enterprise)',
    nameEn: 'Enterprise',
    includedSeats: 10,
    maxSeats: 500,
    priceMonthlyIrt: 5900000,
    priceAnnualIrt: 59000000,
    extraSeatMonthlyIrt: 200000,
    extraSeatAnnualIrt: 2000000,
    priceMonthlyUsdCents: 11900,
    priceAnnualUsdCents: 119000,
    extraSeatMonthlyUsdCents: 400,
    extraSeatAnnualUsdCents: 4000,
    priceMonthlyEurCents: 10900,
    priceAnnualEurCents: 109000,
    extraSeatMonthlyEurCents: 350,
    extraSeatAnnualEurCents: 3500,
    trialDays: 0,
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
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(parsed);
  } catch {
    return parsed.toISOString().slice(0, 10);
  }
}

export function formatLocalizedNumber(value: number, lang: Lang): string {
  const locale = lang === 'fa' ? 'fa-IR' : 'en-US';
  return new Intl.NumberFormat(locale).format(value);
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
} {
  const effectiveSeats = Math.min(Math.max(requestedSeats, plan.includedSeats), plan.maxSeats);
  const extraSeats = Math.max(0, effectiveSeats - plan.includedSeats);

  let basePrice = 0;
  let extraSeatUnitPrice = 0;

  if (currency === 'IRT') {
    basePrice = cycle === 'monthly' ? plan.priceMonthlyIrt : plan.priceAnnualIrt;
    extraSeatUnitPrice = cycle === 'monthly' ? plan.extraSeatMonthlyIrt : plan.extraSeatAnnualIrt;
  } else if (currency === 'USD') {
    basePrice =
      (cycle === 'monthly' ? plan.priceMonthlyUsdCents : plan.priceAnnualUsdCents) / 100;
    extraSeatUnitPrice =
      (cycle === 'monthly' ? plan.extraSeatMonthlyUsdCents : plan.extraSeatAnnualUsdCents) / 100;
  } else {
    basePrice =
      (cycle === 'monthly' ? plan.priceMonthlyEurCents : plan.priceAnnualEurCents) / 100;
    extraSeatUnitPrice =
      (cycle === 'monthly' ? plan.extraSeatMonthlyEurCents : plan.extraSeatAnnualEurCents) / 100;
  }

  const total = Math.round((basePrice + extraSeats * extraSeatUnitPrice) * 100) / 100;

  return {
    effectiveSeats,
    extraSeats,
    basePrice,
    extraSeatUnitPrice,
    total,
  };
}

export function formatMoney(amount: number, currency: CurrencyCode, lang: Lang): string {
  if (amount === 0) {
    return lang === 'fa' ? 'رایگان' : 'Free';
  }
  if (currency === 'IRT') {
    const num = new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US', {
      maximumFractionDigits: 0,
    }).format(amount);
    return lang === 'fa' ? `${num} تومان` : `${num} IRT`;
  }
  const hasFraction = Math.abs(amount % 1) > 0.001;
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: hasFraction ? 2 : 0,
  }).format(amount);
  return currency === 'USD' ? `$${formatted}` : `€${formatted}`;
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
