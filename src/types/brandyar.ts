import type { LocalizedRecord, SupportedLocale } from '../i18n/config';

export type Lang = SupportedLocale;

export type PageId = 'home' | 'modules' | 'download' | 'demo';

export type CurrencyCode = 'IRT' | 'USD' | 'EUR' | 'GBP' | 'AED';

export type BillingCycle = 'monthly' | 'annual';

export type PlatformKey = 'windows-x86_64' | 'darwin-aarch64' | 'darwin-x86_64' | 'linux-x86_64';

export type ScreenshotKey = 'overview' | 'pipeline' | 'inventory' | 'projects' | 'finance';

export interface ReleasePlatformInfo {
  url: string;
  signature?: string;
}

export interface ReleaseManifest {
  version: string;
  notes: string;
  pub_date: string;
  platforms: Record<PlatformKey, ReleasePlatformInfo>;
  source: 'live' | 'fallback';
  fetchedAt: string;
}

export interface PublicPlan {
  code: 'free' | 'pro_lan' | 'pro' | 'enterprise' | string;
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
  annualOnly?: boolean;
  billingModel?: 'subscription' | 'perpetual' | 'free' | 'custom';
  includedSupportYears?: number;
  maintenanceRenewalPercent?: number;
  maxDevicesPerUser?: number;
  graceDays?: number;
  customPricing?: boolean;
  isPopular?: boolean;
}

export interface PlansPayload {
  plans: PublicPlan[];
  source: 'live' | 'fallback';
  fetchedAt: string;
}

export type BilingualText = LocalizedRecord<string>;
export type LocalizedStringList = LocalizedRecord<string[]>;

export interface FlowStepItem {
  id: string;
  indexFa: string;
  indexEn: string;
  title: BilingualText;
  shortLabel: BilingualText;
  summary: BilingualText;
  highlights: LocalizedStringList;
  screenshot: ScreenshotKey;
  secondaryScreenshot?: ScreenshotKey;
  windowLabel: BilingualText;
}

export interface DeploymentModeItem {
  id: string;
  eyebrow: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  points: LocalizedStringList;
  ctaLabel: BilingualText;
  ctaAction: 'download' | 'cloud' | 'demo';
  featured?: boolean;
}

export interface DeploymentMatrixRow {
  id: string;
  attribute: BilingualText;
  free: BilingualText;
  proLan: BilingualText;
  cloud: BilingualText;
  enterprise: BilingualText;
}

export interface AudienceTabItem {
  id: string;
  label: BilingualText;
  headline: BilingualText;
  description: BilingualText;
  painPoint: BilingualText;
  capabilities: LocalizedStringList;
  modulesUsed: LocalizedStringList;
  screenshot: ScreenshotKey;
}

export interface ModuleDetailItem {
  id: string;
  group: 'commercial' | 'operations' | 'finance' | 'growth' | 'platform';
  name: BilingualText;
  shortName: BilingualText;
  tagline: BilingualText;
  editionNote?: BilingualText;
  description: BilingualText;
  subSections: LocalizedStringList;
  capabilities: LocalizedStringList;
  screenshot?: ScreenshotKey;
}

export interface ReplacedToolItem {
  id: string;
  category: BilingualText;
  fragmentedBefore: BilingualText;
  unifiedAfter: BilingualText;
}

export interface OnboardingTemplateItem {
  id: string;
  slug: string;
  name: BilingualText;
  audience: BilingualText;
  includedModules: BilingualText;
}

export interface AiToolItem {
  name: string;
  category: 'read' | 'action';
  description: BilingualText;
}

export interface McpToolItem {
  name: string;
  purpose: BilingualText;
}

export interface AutomationTriggerItem {
  event: string;
  title: BilingualText;
  description: BilingualText;
}

export interface AutomationActionItem {
  action: string;
  title: BilingualText;
  description: BilingualText;
}

export interface StorefrontThemeItem {
  id: string;
  name: BilingualText;
  style: BilingualText;
  bestFor: BilingualText;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}
