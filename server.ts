import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  LOCALE_REGISTRY,
  parsePathname,
  type SupportedLocale,
} from './src/i18n/config.ts';
import {
  generateSitemapXml,
  renderCrawlerBodyShell,
  renderSeoHeadTags,
} from './src/seo/routeMeta.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolvePort(): number {
  const portFlagIdx = process.argv.indexOf('--port');
  if (portFlagIdx !== -1 && process.argv[portFlagIdx + 1]) {
    const parsed = Number(process.argv[portFlagIdx + 1]);
    if (Number.isInteger(parsed) && parsed > 0) return parsed;
  }
  const eqFlag = process.argv.find((arg) => arg.startsWith('--port='));
  if (eqFlag) {
    const parsed = Number(eqFlag.slice('--port='.length));
    if (Number.isInteger(parsed) && parsed > 0) return parsed;
  }
  if (
    process.env.NODE_ENV !== 'production' &&
    process.env.PORT &&
    process.env.NGINX_PORT &&
    process.env.PORT === process.env.NGINX_PORT
  ) {
    return Number(process.env.DEFAULT_APP_PORT || 3000);
  }
  return Number(process.env.PORT || 3000);
}

function resolveHost(): string {
  const hostFlagIdx = process.argv.indexOf('--host');
  if (hostFlagIdx !== -1 && process.argv[hostFlagIdx + 1]) {
    return process.argv[hostFlagIdx + 1];
  }
  const eqFlag = process.argv.find((arg) => arg.startsWith('--host='));
  if (eqFlag) {
    return eqFlag.slice('--host='.length);
  }
  return '0.0.0.0';
}

const PORT = resolvePort();
const HOST = resolveHost();
const CACHE_TTL_MS = 120_000;

interface ReleasePlatformInfo {
  url: string;
  signature?: string;
}

interface ReleaseManifest {
  version: string;
  notes: string;
  pub_date: string;
  platforms: Record<string, ReleasePlatformInfo>;
  source: 'live' | 'fallback';
  fetchedAt: string;
}

interface PublicPlan {
  code: string;
  slug?: string;
  name?: string;
  nameFa?: string;
  nameEn?: string;
  includedSeats: number;
  maxSeats: number;
  priceMonthlyIrt: number;
  priceAnnualIrt: number;
  extraSeatMonthlyIrt: number;
  extraSeatAnnualIrt: number;
  priceMonthlyUsdCents: number;
  priceAnnualUsdCents: number;
  extraSeatMonthlyUsdCents: number;
  extraSeatAnnualUsdCents: number;
  priceMonthlyEurCents: number;
  priceAnnualEurCents: number;
  extraSeatMonthlyEurCents: number;
  extraSeatAnnualEurCents: number;
  trialDays?: number;
  isPopular?: boolean;
  annualOnly?: boolean;
  billingModel?: 'subscription' | 'perpetual' | 'free' | 'custom';
  includedSupportYears?: number;
  maintenanceRenewalPercent?: number;
  maxDevicesPerUser?: number;
  graceDays?: number;
  customPricing?: boolean;
}

interface PlansPayload {
  plans: PublicPlan[];
  source: 'live' | 'fallback';
  fetchedAt: string;
}

const FALLBACK_RELEASE: Omit<ReleaseManifest, 'fetchedAt'> = {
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
};

const FALLBACK_PLANS: PublicPlan[] = [
  {
    code: 'free',
    slug: 'free',
    name: 'Start',
    nameFa: 'انفرادی',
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
    name: 'LAN',
    nameFa: 'شبکه',
    nameEn: 'LAN',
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
    name: 'Cloud',
    nameFa: 'ابری',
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
    name: 'Self-Hosted & Enterprise',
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

let releaseCache: { data: ReleaseManifest; expiresAt: number } | null = null;
let plansCache: { data: PlansPayload; expiresAt: number } | null = null;

function sanitizeVersion(raw: unknown): string {
  if (typeof raw !== 'string') return FALLBACK_RELEASE.version;
  const cleaned = raw.trim().replace(/^v/i, '');
  return /^[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z.-]+)?$/.test(cleaned)
    ? cleaned
    : FALLBACK_RELEASE.version;
}

function normalizePlan(raw: Record<string, unknown>, fallback: PublicPlan): PublicPlan {
  const num = (val: unknown, fb: number): number => {
    const parsed = typeof val === 'number' ? val : Number(val);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : fb;
  };

  const localizedName =
    raw.name && typeof raw.name === 'object' ? (raw.name as Record<string, unknown>) : null;

  const isProLan = fallback.code === 'pro_lan';
  const proLanIrt = num(
    raw.oneTimePriceIrt ?? raw.annualPriceIrt ?? raw.priceAnnualIrt ?? raw.price_annual_irt,
    fallback.priceAnnualIrt,
  );
  const proLanExtraIrt = num(
    raw.extraSeatOneTimeIrt ?? raw.extraSeatAnnualIrt ?? raw.extra_seat_annual_irt,
    fallback.extraSeatAnnualIrt,
  );
  const proLanUsdCents = num(
    raw.oneTimePriceUsdCents ??
      raw.annualPriceUsdCents ??
      raw.priceAnnualUsdCents ??
      raw.price_annual_usd_cents,
    fallback.priceAnnualUsdCents,
  );
  const proLanExtraUsdCents = num(
    raw.extraSeatOneTimeUsdCents ?? raw.extraSeatAnnualUsdCents ?? raw.extra_seat_annual_usd_cents,
    fallback.extraSeatAnnualUsdCents,
  );
  const proLanEurCents = num(
    raw.oneTimePriceEurCents ??
      raw.annualPriceEurCents ??
      raw.priceAnnualEurCents ??
      raw.price_annual_eur_cents,
    fallback.priceAnnualEurCents,
  );
  const proLanExtraEurCents = num(
    raw.extraSeatOneTimeEurCents ?? raw.extraSeatAnnualEurCents ?? raw.extra_seat_annual_eur_cents,
    fallback.extraSeatAnnualEurCents,
  );

  return {
    code: String(raw.code || raw.slug || fallback.code).toLowerCase(),
    slug: String(raw.slug || raw.code || fallback.slug || fallback.code).toLowerCase(),
    name:
      fallback.code === 'free' || isProLan || fallback.code === 'pro'
        ? fallback.name
        : typeof raw.name === 'string'
          ? raw.name
          : typeof localizedName?.en === 'string'
            ? localizedName.en
            : fallback.name,
    nameFa:
      fallback.code === 'free' || isProLan || fallback.code === 'pro'
        ? fallback.nameFa
        : typeof raw.nameFa === 'string'
          ? raw.nameFa
          : typeof localizedName?.fa === 'string'
            ? localizedName.fa
            : fallback.nameFa,
    nameEn:
      fallback.code === 'free' || isProLan || fallback.code === 'pro'
        ? fallback.nameEn
        : typeof raw.nameEn === 'string'
          ? raw.nameEn
          : typeof localizedName?.en === 'string'
            ? localizedName.en
            : fallback.nameEn,
    includedSeats: num(raw.includedSeats ?? raw.included_seats, fallback.includedSeats),
    maxSeats: num(raw.maxSeats ?? raw.max_seats, fallback.maxSeats),
    priceMonthlyIrt: isProLan
      ? proLanIrt
      : num(raw.monthlyPriceIrt ?? raw.priceMonthlyIrt ?? raw.price_monthly_irt, fallback.priceMonthlyIrt),
    priceAnnualIrt: isProLan
      ? proLanIrt
      : num(raw.annualPriceIrt ?? raw.priceAnnualIrt ?? raw.price_annual_irt, fallback.priceAnnualIrt),
    extraSeatMonthlyIrt: isProLan
      ? proLanExtraIrt
      : num(raw.extraSeatMonthlyIrt ?? raw.extra_seat_monthly_irt, fallback.extraSeatMonthlyIrt),
    extraSeatAnnualIrt: isProLan
      ? proLanExtraIrt
      : num(raw.extraSeatAnnualIrt ?? raw.extra_seat_annual_irt, fallback.extraSeatAnnualIrt),
    priceMonthlyUsdCents: isProLan
      ? proLanUsdCents
      : num(
          raw.monthlyPriceUsdCents ?? raw.priceMonthlyUsdCents ?? raw.price_monthly_usd_cents,
          fallback.priceMonthlyUsdCents,
        ),
    priceAnnualUsdCents: isProLan
      ? proLanUsdCents
      : num(
          raw.annualPriceUsdCents ?? raw.priceAnnualUsdCents ?? raw.price_annual_usd_cents,
          fallback.priceAnnualUsdCents,
        ),
    extraSeatMonthlyUsdCents: isProLan
      ? proLanExtraUsdCents
      : num(
          raw.extraSeatMonthlyUsdCents ?? raw.extra_seat_monthly_usd_cents,
          fallback.extraSeatMonthlyUsdCents,
        ),
    extraSeatAnnualUsdCents: isProLan
      ? proLanExtraUsdCents
      : num(
          raw.extraSeatAnnualUsdCents ?? raw.extra_seat_annual_usd_cents,
          fallback.extraSeatAnnualUsdCents,
        ),
    priceMonthlyEurCents: isProLan
      ? proLanEurCents
      : num(
          raw.monthlyPriceEurCents ?? raw.priceMonthlyEurCents ?? raw.price_monthly_eur_cents,
          fallback.priceMonthlyEurCents,
        ),
    priceAnnualEurCents: isProLan
      ? proLanEurCents
      : num(
          raw.annualPriceEurCents ?? raw.priceAnnualEurCents ?? raw.price_annual_eur_cents,
          fallback.priceAnnualEurCents,
        ),
    extraSeatMonthlyEurCents: isProLan
      ? proLanExtraEurCents
      : num(
          raw.extraSeatMonthlyEurCents ?? raw.extra_seat_monthly_eur_cents,
          fallback.extraSeatMonthlyEurCents,
        ),
    extraSeatAnnualEurCents: isProLan
      ? proLanExtraEurCents
      : num(
          raw.extraSeatAnnualEurCents ?? raw.extra_seat_annual_eur_cents,
          fallback.extraSeatAnnualEurCents,
        ),
    trialDays: num(raw.trialDays ?? raw.trial_days, fallback.trialDays ?? 0),
    annualOnly: isProLan
      ? true
      : typeof raw.annualOnly === 'boolean'
        ? raw.annualOnly
        : typeof raw.annual_only === 'boolean'
          ? raw.annual_only
          : fallback.annualOnly,
    billingModel: isProLan ? 'perpetual' : fallback.billingModel,
    includedSupportYears: isProLan ? 1 : fallback.includedSupportYears,
    maintenanceRenewalPercent: isProLan
      ? num(raw.maintenanceRenewalPercent ?? raw.maintenance_renewal_percent, 25)
      : fallback.maintenanceRenewalPercent,
    maxDevicesPerUser: num(
      raw.maxDevicesPerUser ?? raw.max_devices_per_user ?? raw.maxConcurrentSessions,
      fallback.maxDevicesPerUser ?? 1,
    ),
    graceDays: isProLan ? 0 : num(raw.graceDays ?? raw.grace_days, fallback.graceDays ?? 0),
    customPricing: fallback.code === 'enterprise' ? true : fallback.customPricing,
    isPopular:
      typeof raw.isPopular === 'boolean'
        ? raw.isPopular
        : typeof raw.featured === 'boolean'
          ? raw.featured
          : fallback.isPopular,
  };
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 4500): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'User-Agent': 'Brandyar-Website/1.0',
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function getLatestRelease(): Promise<ReleaseManifest> {
  const now = Date.now();
  if (releaseCache && releaseCache.expiresAt > now) {
    return releaseCache.data;
  }

  try {
    const raw = (await fetchJsonWithTimeout('https://dl.brandyar.com/latest.json')) as Record<
      string,
      unknown
    >;
    const version = sanitizeVersion(raw?.version);
    const platformsRaw =
      raw && typeof raw.platforms === 'object' && raw.platforms !== null
        ? (raw.platforms as Record<string, ReleasePlatformInfo>)
        : {};

    const manifest: ReleaseManifest = {
      version,
      notes:
        typeof raw?.notes === 'string' && raw.notes.trim()
          ? raw.notes.trim()
          : FALLBACK_RELEASE.notes,
      pub_date:
        typeof raw?.pub_date === 'string' && !Number.isNaN(Date.parse(raw.pub_date))
          ? raw.pub_date
          : FALLBACK_RELEASE.pub_date,
      platforms: {
        'windows-x86_64': {
          url: `https://dl.brandyar.com/${version}/Brandyar_${version}_x64-setup.exe`,
          signature: platformsRaw['windows-x86_64']?.signature,
        },
        'darwin-aarch64': {
          url: `https://dl.brandyar.com/${version}/Brandyar_${version}_aarch64.dmg`,
          signature: platformsRaw['darwin-aarch64']?.signature,
        },
        'darwin-x86_64': {
          url: `https://dl.brandyar.com/${version}/Brandyar_${version}_x64.dmg`,
          signature: platformsRaw['darwin-x86_64']?.signature,
        },
        'linux-x86_64': {
          url: `https://dl.brandyar.com/${version}/Brandyar_${version}_amd64.AppImage`,
          signature: platformsRaw['linux-x86_64']?.signature,
        },
      },
      source: 'live',
      fetchedAt: new Date().toISOString(),
    };

    releaseCache = { data: manifest, expiresAt: now + CACHE_TTL_MS };
    return manifest;
  } catch {
    const fallback: ReleaseManifest = {
      ...FALLBACK_RELEASE,
      fetchedAt: new Date().toISOString(),
    };
    releaseCache = { data: fallback, expiresAt: now + 30_000 };
    return fallback;
  }
}

async function getBillingPlans(): Promise<PlansPayload> {
  const now = Date.now();
  if (plansCache && plansCache.expiresAt > now) {
    return plansCache.data;
  }

  try {
    const raw = (await fetchJsonWithTimeout(
      'https://my.brandyar.com/api/public/billing/plans',
    )) as Record<string, unknown>;

    const rawPlans = Array.isArray(raw?.plans) ? (raw.plans as Record<string, unknown>[]) : [];
    if (rawPlans.length === 0) {
      throw new Error('Empty plans array');
    }

    const canonicalKey = (rawKey: unknown): string => {
      const cleaned = String(rawKey || '')
        .toLowerCase()
        .replace(/^plan[_-]/, '')
        .replace(/-/g, '_');
      if (cleaned === 'pro_lan' || cleaned === 'prolan' || cleaned === 'lan') return 'pro_lan';
      if (cleaned === 'free' || cleaned === 'free_solo' || cleaned === 'solo') return 'free';
      if (cleaned === 'pro' || cleaned === 'pro_cloud' || cleaned === 'cloud') return 'pro';
      if (cleaned === 'enterprise' || cleaned === 'self_hosted') return 'enterprise';
      return cleaned;
    };

    const findMatch = (code: string) =>
      rawPlans.find((item) => {
        const candidates = [item.code, item.slug, item.id].map(canonicalKey);
        return candidates.includes(code);
      });

    const mergedPlans = FALLBACK_PLANS.map((fb) => {
      const matched = findMatch(fb.code);
      if (!matched) return fb;
      if (fb.code === 'enterprise') {
        return fb;
      }
      const normalized = normalizePlan(matched, fb);
      return { ...normalized, code: fb.code, slug: fb.slug };
    });

    const payload: PlansPayload = {
      plans: mergedPlans,
      source: 'live',
      fetchedAt: new Date().toISOString(),
    };

    plansCache = { data: payload, expiresAt: now + CACHE_TTL_MS };
    return payload;
  } catch {
    const fallback: PlansPayload = {
      plans: FALLBACK_PLANS,
      source: 'fallback',
      fetchedAt: new Date().toISOString(),
    };
    plansCache = { data: fallback, expiresAt: now + 30_000 };
    return fallback;
  }
}

function resolveOrigin(req: express.Request): string {
  const envUrl = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (envUrl && /^https?:\/\//.test(envUrl)) {
    return envUrl;
  }
  const proto = (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim() || req.protocol || 'https';
  const host = (req.headers['x-forwarded-host'] as string)?.split(',')[0]?.trim() || req.get('host') || 'brandyar.com';
  return `${proto}://${host}`;
}

function injectSeoIntoHtml(
  template: string,
  origin: string,
  locale: SupportedLocale,
  routeId: ReturnType<typeof parsePathname>['routeId'],
  releaseVersion?: string,
): string {
  const localeCfg = LOCALE_REGISTRY[locale];
  const headTags = renderSeoHeadTags(origin, locale, routeId, releaseVersion);
  const crawlerShell = renderCrawlerBodyShell(locale, routeId);

  return template
    .replace('__HTML_LANG__', localeCfg.code)
    .replace('__HTML_DIR__', localeCfg.dir)
    .replace('<!--SEO_HEAD-->', headTags)
    .replace('<!--SEO_SSR_BODY-->', crawlerShell);
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Healthcheck endpoint for Coolify / Docker zero-downtime deployments
  app.get('/health', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({
      ok: true,
      status: 'healthy',
      uptime: Math.round(process.uptime()),
    });
  });

  // Live API Proxy Endpoints
  app.get('/api/releases/latest', async (_req, res) => {
    const release = await getLatestRelease();
    res.setHeader('Cache-Control', 'public, max-age=120');
    res.json(release);
  });

  app.get('/api/billing/plans', async (_req, res) => {
    const plans = await getBillingPlans();
    res.setHeader('Cache-Control', 'public, max-age=120');
    res.json(plans);
  });

  app.post('/api/demo-request', async (req, res) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const company = typeof body.company === 'string' ? body.company.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const city = typeof body.city === 'string' ? body.city.trim() : '';
    const notes = typeof body.notes === 'string' ? body.notes.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({ ok: false, error: 'invalid_name' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email) || email.length > 160) {
      res.status(400).json({ ok: false, error: 'invalid_email' });
      return;
    }

    const payload = {
      name,
      email,
      ...(company ? { company: company.slice(0, 140) } : {}),
      ...(phone ? { phone: phone.slice(0, 40) } : {}),
      ...(city ? { city: city.slice(0, 80) } : {}),
      ...(notes ? { notes: notes.slice(0, 1200) } : {}),
    };

    const slug = (process.env.LEAD_FORM_SLUG || process.env.VITE_LEAD_FORM_SLUG || '').trim();
    if (slug && /^[a-zA-Z0-9_-]{2,80}$/.test(slug)) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 5000);
        const upstream = await fetch(
          `https://my.brandyar.com/api/public/lead-forms/${encodeURIComponent(slug)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(payload),
            signal: controller.signal,
          },
        );
        clearTimeout(timer);

        if (upstream.ok) {
          res.json({ ok: true, delivered: 'crm' });
          return;
        }
      } catch {
        // Fallback confirmation
      }
    }

    res.json({ ok: true, delivered: 'accepted' });
  });

  // Dynamic Multilingual SEO Endpoints
  app.get('/robots.txt', (req, res) => {
    const origin = resolveOrigin(req);
    res.type('text/plain; charset=utf-8');
    res.send(`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const origin = resolveOrigin(req);
    res.type('application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(generateSitemapXml(origin));
  });

  const distDir = path.resolve(__dirname, 'dist');
  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(distDir);

  if (isProd) {
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        index: false,
        maxAge: '1y',
        immutable: true,
      }),
    );
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '1d',
      }),
    );
    const prodTemplate = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

    app.get('*', async (req, res) => {
      const parsed = parsePathname(req.path);
      if (parsed.redirectPath) {
        res.redirect(301, parsed.redirectPath);
        return;
      }

      const origin = resolveOrigin(req);
      const release = releaseCache?.data;
      const html = injectSeoIntoHtml(
        prodTemplate,
        origin,
        parsed.locale,
        parsed.routeId,
        release?.version,
      );
      res
        .status(200)
        .setHeader('Content-Type', 'text/html; charset=utf-8')
        .setHeader('Content-Language', LOCALE_REGISTRY[parsed.locale].htmlLang)
        .setHeader('Cache-Control', 'public, max-age=0, must-revalidate')
        .send(html);
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      try {
        const parsed = parsePathname(req.path);
        if (parsed.redirectPath) {
          res.redirect(301, parsed.redirectPath);
          return;
        }

        const rawTemplate = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawTemplate);
        const origin = resolveOrigin(req);
        const release = releaseCache?.data;
        const html = injectSeoIntoHtml(
          transformed,
          origin,
          parsed.locale,
          parsed.routeId,
          release?.version,
        );
        res
          .status(200)
          .setHeader('Content-Type', 'text/html; charset=utf-8')
          .setHeader('Content-Language', LOCALE_REGISTRY[parsed.locale].htmlLang)
          .send(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  }

  const server = app.listen(PORT, HOST, () => {
    console.log(`Brandyar SEO-ready server running on http://${HOST}:${PORT}`);
  });

  const shutdown = (signal: string) => {
    console.log(`Received ${signal}, shutting down gracefully...`);
    if (typeof server.closeIdleConnections === 'function') {
      server.closeIdleConnections();
    }
    server.close(() => {
      process.exit(0);
    });
    if (!isProd && typeof server.closeAllConnections === 'function') {
      server.closeAllConnections();
    }
    setTimeout(() => {
      process.exit(0);
    }, 3_000).unref();
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

startServer().catch((err) => {
  console.error('Failed to start Brandyar server:', err);
  process.exit(1);
});
