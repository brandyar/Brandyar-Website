import type { SeoLandingRouteId, SupportedLocale } from '../i18n/config';
import { getEuSeoPageContent } from '../i18n/euSeoPages';
import { SEO_COMPARE_PAGES } from './seoComparePages';
import {
  SEO_FREE_PAGES,
  type SeoLandingPageSpec,
  type SeoPageLocaleContent,
} from './seoFreePages';
import { SEO_MODULE_PAGES } from './seoModulePages';
import { SEO_PILLAR_PAGES } from './seoPillarPages';
import { SEO_SOLUTION_PAGES } from './seoSolutionPages';

export type {
  SeoLandingPageSpec,
  SeoPageBeforeAfter,
  SeoPageFaq,
  SeoPageFeature,
  SeoPageFreeRow,
  SeoPageLocaleContent,
  SeoPageRelatedLink,
  SeoPageStat,
} from './seoFreePages';

export const SEO_LANDING_PAGES: Record<SeoLandingRouteId, SeoLandingPageSpec> = {
  ...SEO_FREE_PAGES,
  ...SEO_MODULE_PAGES,
  ...SEO_PILLAR_PAGES,
  ...SEO_SOLUTION_PAGES,
  ...SEO_COMPARE_PAGES,
};

export function getSeoPageContent(
  routeId: SeoLandingRouteId,
  locale: SupportedLocale,
): SeoPageLocaleContent {
  if (locale === 'de' || locale === 'it' || locale === 'es') {
    const euContent = getEuSeoPageContent(routeId, locale);
    if (euContent) return euContent;
  }
  const spec = SEO_LANDING_PAGES[routeId];
  return (spec.locales[locale] ?? spec.locales.en ?? spec.locales.fa) as SeoPageLocaleContent;
}
