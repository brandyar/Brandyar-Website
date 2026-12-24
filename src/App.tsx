import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { useBrandyarData } from './hooks/useBrandyarData';
import { useDocumentSeo } from './hooks/useDocumentSeo';
import { useTheme } from './hooks/useTheme';
import {
  buildLocalePath,
  isSeoLandingRoute,
  isToolRoute,
  parsePathname,
  resolveRouteForLocale,
  type ParsedRoute,
  type RouteId,
  type SupportedLocale,
} from './i18n/config';
import { AboutView } from './views/AboutView';
import { ChangelogView } from './views/ChangelogView';
import { DemoView } from './views/DemoView';
import { DocsView } from './views/DocsView';
import { DownloadView } from './views/DownloadView';
import { HomeView } from './views/HomeView';
import { PricingView } from './views/PricingView';
import { ProductView } from './views/ProductView';
import { SeoLandingView } from './views/SeoLandingView';
import { SitemapView } from './views/SitemapView';
import { SolutionsView } from './views/SolutionsView';
import { ToolsView } from './views/ToolsView';

function readCurrentLocation(): { route: ParsedRoute; hash: string } {
  if (typeof window === 'undefined') {
    return { route: parsePathname('/'), hash: '' };
  }
  return {
    route: parsePathname(window.location.pathname),
    hash: window.location.hash.replace(/^#/, ''),
  };
}

export default function App() {
  const [loc, setLoc] = useState(readCurrentLocation);
  const { release, releaseLoading, plans, plansLoading, detectedOS } = useBrandyarData();
  const { theme, toggleTheme } = useTheme();

  const { route, hash } = loc;

  // Normalize redundant '/en/...' paths cleanly to root '/...'
  useEffect(() => {
    if (route.redirectPath) {
      const target = route.redirectPath + (hash ? `#${hash}` : '');
      window.history.replaceState({}, '', target);
      setLoc(readCurrentLocation());
    }
  }, [route.redirectPath, hash]);

  useDocumentSeo(route.locale, route.routeId, release.version);

  useEffect(() => {
    const onPopState = () => {
      setLoc(readCurrentLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (
    routeId: RouteId,
    nextHash?: string,
    targetLocale?: SupportedLocale,
  ) => {
    const nextLocale = targetLocale ?? route.locale;
    const resolvedRouteId = resolveRouteForLocale(routeId, nextLocale);
    const cleanHash = (nextHash || '').replace(/^#/, '');
    const nextUrl = buildLocalePath(nextLocale, resolvedRouteId, cleanHash || undefined);

    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }

    setLoc({
      route: parsePathname(buildLocalePath(nextLocale, resolvedRouteId)),
      hash: cleanHash,
    });

    if (cleanHash && routeId !== 'solutions-business-type') {
      window.setTimeout(() => {
        const el = document.getElementById(cleanHash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else if (!cleanHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const { locale, routeId } = route;

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1d1d1f] dark:bg-[#09090b] dark:text-[#fafafa]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-[#0071e3] focus:px-4 focus:py-2 focus:text-[13.5px] focus:font-medium focus:text-white dark:focus:bg-white dark:focus:text-[#09090b]"
      >
        {locale === 'fa'
          ? 'پرش به محتوای اصلی'
          : locale === 'de'
            ? 'Zum Hauptinhalt springen'
            : locale === 'it'
              ? 'Vai al contenuto principale'
              : locale === 'es'
                ? 'Saltar al contenido principal'
                : 'Skip to main content'}
      </a>
      <Navbar
        locale={locale}
        activeRoute={routeId}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={handleNavigate}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {routeId === 'home' && (
          <HomeView
            locale={locale}
            release={release}
            detectedOS={detectedOS}
            plans={plans}
            plansLoading={plansLoading}
            onNavigate={handleNavigate}
          />
        )}

        {(routeId === 'product-overview' ||
          routeId === 'product-modules' ||
          routeId === 'product-automation' ||
          routeId === 'product-ai' ||
          routeId === 'product-integrations') && (
          <ProductView locale={locale} routeId={routeId} onNavigate={handleNavigate} />
        )}

        {(routeId === 'solutions-business-type' ||
          routeId === 'solutions-business-need') && (
          <SolutionsView
            locale={locale}
            routeId={routeId}
            activeHash={hash}
            onNavigate={handleNavigate}
          />
        )}

        {(routeId === 'docs-api' ||
          routeId === 'docs-documentation' ||
          routeId === 'docs-ecosystem') && (
          <DocsView
            locale={locale}
            routeId={routeId}
            release={release}
            onNavigate={handleNavigate}
          />
        )}

        {routeId === 'pricing' && (
          <PricingView
            locale={locale}
            plans={plans}
            plansLoading={plansLoading}
            onNavigate={handleNavigate}
          />
        )}

        {routeId === 'about' && <AboutView locale={locale} onNavigate={handleNavigate} />}

        {routeId === 'download' && (
          <DownloadView
            locale={locale}
            release={release}
            releaseLoading={releaseLoading}
            detectedOS={detectedOS}
            onNavigate={handleNavigate}
          />
        )}

        {routeId === 'demo' && <DemoView locale={locale} onNavigate={handleNavigate} />}

        {routeId === 'changelog' && (
          <ChangelogView locale={locale} release={release} onNavigate={handleNavigate} />
        )}

        {routeId === 'sitemap' && <SitemapView locale={locale} onNavigate={handleNavigate} />}

        {isToolRoute(routeId) && (
          <ToolsView locale={locale} routeId={routeId} plans={plans} onNavigate={handleNavigate} />
        )}

        {isSeoLandingRoute(routeId) && (
          <SeoLandingView locale={locale} routeId={routeId} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer
        locale={locale}
        activeRoute={routeId}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={handleNavigate}
        release={release}
      />
    </div>
  );
}
