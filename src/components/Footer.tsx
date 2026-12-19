import { Moon, Sun } from 'lucide-react';
import { CLOUD_APP_URL } from '../data/content';
import type { ThemeMode } from '../hooks/useTheme';
import {
  ENABLED_LOCALES,
  resolveRouteForLocale,
  type RouteId,
  type SupportedLocale,
} from '../i18n/config';
import type { ReleaseManifest } from '../types/brandyar';
import { AppLink } from './AppLink';

interface FooterProps {
  locale: SupportedLocale;
  activeRoute: RouteId;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
  release: ReleaseManifest;
}

export function Footer({
  locale,
  activeRoute,
  theme,
  onToggleTheme,
  onNavigate,
  release,
}: FooterProps) {
  const isFa = locale === 'fa';
  const isDark = theme === 'dark';
  const linkClass = 'transition-colors hover:text-[#1d1d1f] dark:hover:text-[#fafafa]';

  return (
    <footer className="border-t border-black/[0.06] bg-[#f5f5f7] text-[#6e6e73] dark:border-white/[0.08] dark:bg-[#09090b] dark:text-[#b4b4bd]">
      <div className="mx-auto max-w-[1160px] px-5 py-16 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <AppLink
              locale={locale}
              routeId="home"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2.5 text-[18px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]"
            >
              <img
                src="/assets/aistudio/brandyar-icon-black_9e0c191b.png"
                alt={isFa ? 'لوگوی برندیار' : 'Brandyar logo'}
                className="h-[22px] w-[22px] shrink-0 object-contain dark:invert"
              />
              <span>{isFa ? 'برندیار' : 'Brandyar'}</span>
            </AppLink>
            <p className="mt-3 max-w-xs text-[13.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
              {isFa
                ? 'نرم‌افزار یکپارچه مدیریت کسب‌وکار برای فروش، مشتریان، انبار، پروژه و حسابداری دوبل؛ در نسخه ابری، آفلاین و تحت شبکه دفتر.'
                : 'One calm business platform for CRM, Sales, Inventory, Projects, and Double-Entry Finance across Cloud, Desktop Offline, or Office LAN.'}
            </p>
            <p className="mt-4 text-[12px] text-[#86868b] tabular-nums dark:text-[#8e8e98]">
              {isFa ? 'دسکتاپ' : 'Desktop'}{' '}
              <span dir="ltr" className="font-mono-code text-[#1d1d1f] dark:text-[#fafafa]">
                v{release.version}
              </span>
            </p>
          </div>

          {/* Core Features */}
          <div>
            <h4 className="text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
              {isFa ? 'امکانات اصلی' : 'Core Features'}
            </h4>
            <ul className="mt-3.5 space-y-2.5 text-[13px]">
              <li>
                <AppLink locale={locale} routeId="module-crm" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'نرم‌افزار CRM فارسی' : 'CRM & Sales Pipeline'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="module-sales-invoicing" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'فروش و صدور فاکتور' : 'Sales & Invoicing'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="module-accounting" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'حسابداری دوبل' : 'Double-Entry Accounting'}
                </AppLink>
              </li>
              <li>
                <AppLink
                  locale={locale}
                  routeId={isFa ? 'module-checks-moadian' : 'module-global-invoicing'}
                  onNavigate={onNavigate}
                  className={linkClass}
                >
                  {isFa ? 'چک صیادی و مؤدیان' : 'PEPPOL & ZATCA Invoicing'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="module-inventory" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'انبارداری چندانباره' : 'Multi-Warehouse Stock'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="module-projects-contracts" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'پروژه و قرارداد ۶ مرحله‌ای' : 'Projects & Contracts'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="module-hr-payroll" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'حقوق و پورسانت فروش' : 'HR & Sales Commissions'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="module-storefront" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'فروشگاه‌ساز آنلاین' : 'Online Storefront'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="module-offline-lan" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'آفلاین و شبکه دفتر' : 'Offline & Office LAN'}
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Free Edition, Industries & Comparisons */}
          <div>
            <h4 className="text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
              {isFa ? 'نسخه رایگان و راهکارها' : 'Free, Industries & Compare'}
            </h4>
            <ul className="mt-3.5 space-y-2.5 text-[13px]">
              <li>
                <AppLink locale={locale} routeId="free" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'نسخه رایگان همیشگی' : 'Free Business Software'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="free-crm" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'CRM رایگان' : 'Free Offline CRM'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="free-accounting" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'حسابداری رایگان' : 'Free Accounting'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="free-inventory" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'انبارداری رایگان' : 'Free Inventory'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="solution-sales-teams" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'تیم‌های فروش و پورسانت' : 'For Sales Teams'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="solution-wholesale" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'شرکت‌های پخش و بازرگانی' : 'For Wholesale & B2B'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="solution-agencies" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'آژانس‌ها و شرکت‌های خدماتی' : 'For Agencies'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="solution-retail" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'فروشگاه‌ها و خرده‌فروشی' : 'For Retail Stores'}
                </AppLink>
              </li>
              {!isFa && (
                <li>
                  <AppLink locale={locale} routeId="solution-international" onNavigate={onNavigate} className={linkClass}>
                    International & Export
                  </AppLink>
                </li>
              )}
            </ul>
          </div>

          {/* Platform & Docs */}
          <div>
            <h4 className="text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
              {isFa ? 'پلتفرم و مستندات' : 'Platform & Docs'}
            </h4>
            <ul className="mt-3.5 space-y-2.5 text-[13px]">
              <li>
                <AppLink locale={locale} routeId="product-overview" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'نمای کلی محصول' : 'Product Overview'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="product-modules" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'فهرست تمام امکانات' : 'All Features'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="product-automation" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'اتوماسیون و وب‌هوک' : 'Automation'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="product-ai" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'هوش مصنوعی و MCP' : 'AI & MCP'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="security" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'امنیت و مالکیت داده' : 'Security & Privacy'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="deploy-self-hosted" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'سرور اختصاصی (Self-Hosted)' : 'Self-Hosted Enterprise'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="docs-documentation" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'راهنمای راه‌اندازی' : 'Setup Guides'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="docs-api" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'مرجع API و MCP' : 'API & MCP Reference'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="tools" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'ابزارهای آنلاین رایگان' : 'Free Calculators'}
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Company & Actions */}
          <div>
            <h4 className="text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
              {isFa ? 'شرکت و شروع کار' : 'Company'}
            </h4>
            <ul className="mt-3.5 space-y-2.5 text-[13px]">
              <li>
                <AppLink locale={locale} routeId="pricing" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'قیمت‌گذاری' : 'Pricing'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="download" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'دانلود دسکتاپ' : 'Download Desktop'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="compare-spreadsheets" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'جایگزین اکسل' : 'Replace Spreadsheets'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="compare-offline-vs-cloud" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'آفلاین در برابر ابری' : 'Offline vs Cloud'}
                </AppLink>
              </li>
              <li>
                <AppLink
                  locale={locale}
                  routeId={isFa ? 'compare-wordpress-store' : 'compare-odoo'}
                  onNavigate={onNavigate}
                  className={linkClass}
                >
                  {isFa ? 'در برابر وردپرس و ووکامرس' : 'Brandyar vs Odoo'}
                </AppLink>
              </li>
              <li>
                <AppLink
                  locale={locale}
                  routeId={isFa ? 'compare-all-in-one' : 'compare-zoho'}
                  onNavigate={onNavigate}
                  className={linkClass}
                >
                  {isFa ? 'یکپارچه در برابر نرم‌افزارهای جدا' : 'Brandyar vs Zoho'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="changelog" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'تاریخچه نسخه‌ها' : 'Changelog'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="about" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'درباره ما' : 'About Brandyar'}
                </AppLink>
              </li>
              <li>
                <AppLink locale={locale} routeId="sitemap" onNavigate={onNavigate} className={linkClass}>
                  {isFa ? 'نقشه سایت' : 'Sitemap'}
                </AppLink>
              </li>
              <li>
                <a
                  href={CLOUD_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {isFa ? 'تست رایگان ابری (۳۰ روز)' : 'Cloud Free Trial (30 Days)'}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Quiet Meta, Theme & URL Locale Switcher */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-black/[0.06] pt-6 text-[12px] dark:border-white/[0.08] sm:flex-row sm:items-center">
          <p>
            {isFa
              ? '© برندیار (Brandyar). تمامی حقوق محفوظ است.'
              : '© Brandyar. All rights reserved.'}
          </p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 text-[#6e6e73] transition-colors hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>
                {isDark
                  ? isFa
                    ? 'حالت روشن'
                    : 'Light'
                  : isFa
                    ? 'حالت تیره'
                    : 'Dark'}
              </span>
            </button>
            <span className="h-3 w-px bg-black/15 dark:bg-white/15" aria-hidden="true" />
            {ENABLED_LOCALES.map((loc) => (
              <AppLink
                key={loc.code}
                locale={loc.code}
                routeId={resolveRouteForLocale(activeRoute, loc.code)}
                onNavigate={onNavigate}
                className={
                  loc.code === locale
                    ? 'font-semibold text-[#1d1d1f] dark:text-[#fafafa]'
                    : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                }
              >
                {loc.nativeLabel}
              </AppLink>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
