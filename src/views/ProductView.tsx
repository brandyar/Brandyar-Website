import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, Terminal } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { ProductFrame } from '../components/ProductFrame';
import {
  AI_COPILOT_TOOLS,
  ARCHITECTURE_STATS,
  AUTOMATION_ACTIONS,
  AUTOMATION_TRIGGERS,
  CLOUD_APP_URL,
  CONNECTED_FLOW_STEPS,
  MCP_TOOLS,
  MODULES_INVENTORY,
  ONBOARDING_TEMPLATES,
  STOREFRONT_THEMES,
} from '../data/content';
import type { RouteId, SupportedLocale } from '../i18n/config';

type ProductRouteId =
  | 'product-overview'
  | 'product-modules'
  | 'product-automation'
  | 'product-ai'
  | 'product-integrations';

interface ProductViewProps {
  locale: SupportedLocale;
  routeId: ProductRouteId;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

const PRODUCT_TABS: { id: ProductRouteId; label: { fa: string; en: string } }[] = [
  { id: 'product-overview', label: { fa: 'نمای کلی', en: 'Overview' } },
  { id: 'product-modules', label: { fa: 'امکانات', en: 'Features' } },
  { id: 'product-automation', label: { fa: 'اتوماسیون', en: 'Automation' } },
  { id: 'product-ai', label: { fa: 'هوش مصنوعی و MCP', en: 'AI & MCP' } },
  { id: 'product-integrations', label: { fa: 'یکپارچه‌سازی‌ها', en: 'Integrations' } },
];

export function ProductView({ locale, routeId, onNavigate }: ProductViewProps) {
  const isFa = locale === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;
  const [selectedModuleId, setSelectedModuleId] = useState(MODULES_INVENTORY[1].id);

  const selectedModule =
    MODULES_INVENTORY.find((m) => m.id === selectedModuleId) || MODULES_INVENTORY[0];

  const readTools = AI_COPILOT_TOOLS.filter((t) => t.category === 'read');
  const actionTools = AI_COPILOT_TOOLS.filter((t) => t.category === 'action');

  return (
    <div className="bg-white dark:bg-[#09090b]">
      {/* Quiet Apple Sub-Navigation Bar */}
      <div className="border-b border-black/[0.06] bg-[#f5f5f7]/75 dark:border-white/[0.08] dark:bg-[#0f0f11]/85">
        <div className="mx-auto flex max-w-[1120px] items-center gap-6 overflow-x-auto px-5 py-3 sm:px-8">
          <span className="shrink-0 text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
            {isFa ? 'محصول' : 'Product'}
          </span>
          <span className="h-3.5 w-px shrink-0 bg-black/15 dark:bg-white/15" aria-hidden="true" />
          <nav aria-label="Product sections" className="flex items-center gap-6">
            {PRODUCT_TABS.map((tab) => (
              <AppLink
                key={tab.id}
                locale={locale}
                routeId={tab.id}
                onNavigate={onNavigate}
                className={`shrink-0 whitespace-nowrap text-[13px] transition-colors ${
                  routeId === tab.id
                    ? 'font-semibold text-[#0071e3] dark:text-[#2997ff]'
                    : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                }`}
              >
                {tab.label[locale]}
              </AppLink>
            ))}
          </nav>
        </div>
      </div>

      {/* =====================================================================
          1. PRODUCT OVERVIEW
         ===================================================================== */}
      {routeId === 'product-overview' && (
        <>
          <section className="py-20 sm:py-28">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <div className="max-w-3xl">
                <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                  {isFa ? 'محصول · نمای کلی' : 'Product · Overview'}
                </p>
                <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
                  {isFa
                    ? 'یک نرم‌افزار یکپارچه با ۱۴ بخش متصل برای تمام نیازهای کسب‌وکار.'
                    : 'One unified platform with 14 toggleable features for your whole business.'}
                </h1>
                <p className="mt-5 text-[17.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {isFa
                    ? 'برندیار از روز اول طوری ساخته شده که فروش کالا و خدمات، انبارداری چندانباره، اجرای پروژه، حسابداری دوبل و پورسانت کارشناسان فروش به هم وصل باشند، چه از نسخه ابری استفاده کنید، چه آفلاین روی کامپیوتر و شبکه داخلی دفتر.'
                    : 'Brandyar is built from day one to connect physical goods, delivery projects, multi-warehouse stock, double-entry accounting, and tiered sales commissions in one cohesive platform, whether running on Cloud, Offline Desktop, or Office LAN.'}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-6 border-y border-black/[0.08] py-8 dark:border-white/[0.08] lg:grid-cols-4">
                {ARCHITECTURE_STATS.map((stat) => (
                  <div key={stat.value.en}>
                    <p className="text-[24px] font-semibold text-[#1d1d1f] tabular-nums dark:text-[#fafafa]">
                      {stat.value[locale]}
                    </p>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                      {stat.label[locale]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-14">
                <ProductFrame screenshotKey="overview" locale={locale} />
              </div>
            </div>
          </section>

          <section className="bg-[#f5f5f7] py-20 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-28">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <h2 className="max-w-2xl text-[30px] font-semibold leading-tight tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[40px]">
                {isFa
                  ? 'پنج قدم پیوسته از اولین تماس مشتری تا سند حسابداری و فیش پورسانت'
                  : 'Five connected stages from lead capture to balance sheet & payroll'}
              </h2>

              <div className="mt-12 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
                {CONNECTED_FLOW_STEPS.map((step) => (
                  <div
                    key={step.id}
                    className="grid gap-6 py-8 md:grid-cols-12 md:items-start"
                  >
                    <div className="md:col-span-4">
                      <span className="text-[12.5px] font-semibold text-[#0071e3] tabular-nums dark:text-[#2997ff]">
                        {isFa ? `${step.indexFa}.` : `${step.indexEn}.`}
                      </span>
                      <h3 className="mt-1.5 text-[20px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                        {step.title[locale]}
                      </h3>
                    </div>
                    <div className="md:col-span-8">
                      <p className="text-[15.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                        {step.summary[locale]}
                      </p>
                      <ul className="mt-4 space-y-2 text-[14px] text-[#1d1d1f] dark:text-[#e4e4e7]">
                        {step.highlights[locale].map((h) => (
                          <li key={h} className="flex items-start gap-2.5">
                            <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {/* 5 Built-In Onboarding Templates */}
              <div className="mt-16">
                <h2 className="text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                  {isFa
                    ? '۵ الگوی آماده شروع کار (بدون شلوغی اضافی)'
                    : '5 Built-In Onboarding Templates (Zero Interface Bloat)'}
                </h2>
                <p className="mt-2.5 max-w-2xl text-[15.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                  {isFa
                    ? 'هر کدام از ۱۴ بخش امکانات را می‌توانید هر زمان خواستید روشن یا خاموش کنید، بدون اینکه هیچ سابقه‌ای پاک شود. از یکی از الگوهای زیر شروع کنید و همراه رشد کسب‌وکارتان بخش‌های جدید را فعال نمایید.'
                    : 'Every one of the 14 feature areas can be toggled on or off anytime without deleting underlying data. Pick a template during onboarding and evolve smoothly.'}
                </p>

                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                  {ONBOARDING_TEMPLATES.map((tpl) => (
                    <div key={tpl.id} className="rounded-[16px] bg-white p-6 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.08]">
                      <h3 className="text-[15.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                        {tpl.name[locale]}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                        {tpl.audience[locale]}
                      </p>
                      <p className="mt-3 border-t border-black/[0.06] pt-3 text-[12px] leading-relaxed text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#d4d4d8]">
                        {tpl.includedModules[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-6">
                <AppLink
                  locale={locale}
                  routeId="product-modules"
                  onNavigate={onNavigate}
                  className="emil-press inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0071e3] px-6 text-[14.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                >
                  {isFa ? 'مشاهده جزئیات تمام امکانات' : 'Explore all 14 features'}
                </AppLink>
                <AppLink
                  locale={locale}
                  routeId="product-automation"
                  onNavigate={onNavigate}
                  className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                >
                  <span>{isFa ? 'مشاهده بخش اتوماسیون' : 'Continue to Automation'}</span>
                  <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                </AppLink>
              </div>
            </div>
          </section>
        </>
      )}

      {/* =====================================================================
          2. PRODUCT MODULES (ALL 14 REAL MODULES)
         ===================================================================== */}
      {routeId === 'product-modules' && (
        <>
          <section className="py-20 sm:py-28">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <div className="max-w-3xl">
                <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                  {isFa ? 'محصول · امکانات کامل برندیار' : 'Product · All Features'}
                </p>
                <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
                  {isFa
                    ? 'تمام امکانات کسب‌وکار در بخش‌های متصل و قابل انتخاب.'
                    : 'Every connected feature area inside one calm workspace.'}
                </h1>
                <p className="mt-5 text-[17px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {isFa
                    ? 'روی هر کدام از بخش‌های زیر (از جمله کارتابل مرکزی وظایف و تقویم، CRM، مالی و انبار) کلیک کنید تا امکانات، زیربخش‌ها و نمای واقعی محیط کار آن را ببینید. هر بخشی را می‌توانید هر زمان خواستید بدون حذف اطلاعات روشن یا خاموش کنید.'
                    : 'Select any feature area below, including Central Tasks & Smart Calendar, CRM, Finance, and Inventory, to inspect its exact sub-tabs, capabilities, and real workspace interface. Every section toggles cleanly without losing data.'}
                </p>
              </div>

              <div className="mt-14 grid gap-12 lg:grid-cols-12">
                {/* Quiet Left Selector List: All 14 Real Modules */}
                <div className="lg:col-span-4">
                  <div className="sticky top-20 max-h-[calc(100vh-7rem)] divide-y divide-black/[0.06] overflow-y-auto border-y border-black/[0.06] pe-1 dark:divide-white/[0.08] dark:border-white/[0.08]">
                    {MODULES_INVENTORY.map((mod, idx) => {
                      const active = mod.id === selectedModule.id;
                      const num = isFa
                        ? new Intl.NumberFormat('fa-IR', { minimumIntegerDigits: 2 }).format(idx + 1)
                        : String(idx + 1).padStart(2, '0');
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => setSelectedModuleId(mod.id)}
                          className="flex w-full items-baseline gap-3 py-3.5 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3]"
                        >
                          <span
                            className={`text-[12px] font-semibold tabular-nums ${
                              active
                                ? 'text-[#0071e3] dark:text-[#2997ff]'
                                : 'text-[#86868b] dark:text-[#8e8e98]'
                            }`}
                          >
                            {num}.
                          </span>
                          <span
                            className={`text-[14.5px] font-semibold leading-snug ${
                              active
                                ? 'text-[#1d1d1f] dark:text-[#fafafa]'
                                : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                            }`}
                          >
                            {mod.shortName[locale]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Clean Right Detail Canvas */}
                <div className="lg:col-span-8">
                  <div key={selectedModule.id} className="emil-swap rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08] sm:p-10">
                    {selectedModule.editionNote && (
                      <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                        {selectedModule.editionNote[locale]}
                      </p>
                    )}
                    <h2 className="mt-1 text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[34px]">
                      {selectedModule.name[locale]}
                    </h2>
                    <p className="mt-1.5 text-[14.5px] font-medium text-[#1d1d1f]/80 dark:text-[#e4e4e7]">
                      {selectedModule.tagline[locale]}
                    </p>
                    <p className="mt-3.5 text-[15.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                      {selectedModule.description[locale]}
                    </p>

                    <div className="mt-8 border-t border-black/[0.07] pt-7 dark:border-white/[0.08]">
                      <h3 className="text-[12.5px] font-semibold text-[#6e6e73] dark:text-[#b4b4bd]">
                        {isFa ? 'زیربخش‌های این قابلیت' : 'Sub-Sections & Views'}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.9] text-[#1d1d1f] dark:text-[#e4e4e7]">
                        {selectedModule.subSections[locale].join(' · ')}
                      </p>
                    </div>

                    <div className="mt-7 border-t border-black/[0.07] pt-7 dark:border-white/[0.08]">
                      <h3 className="text-[12.5px] font-semibold text-[#6e6e73] dark:text-[#b4b4bd]">
                        {isFa ? 'امکانات کلیدی' : 'Key Capabilities'}
                      </h3>
                      <ul className="mt-4 space-y-3 text-[14.5px] leading-[1.7] text-[#1d1d1f] dark:text-[#e4e4e7]">
                        {selectedModule.capabilities[locale].map((cap) => (
                          <li key={cap} className="flex items-start gap-2.5">
                            <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {selectedModule.screenshot && (
                      <div className="mt-9">
                        <ProductFrame screenshotKey={selectedModule.screenshot} locale={locale} />
                      </div>
                    )}

                    {(() => {
                      const dedicatedMap: Partial<Record<string, RouteId>> = {
                        crm: 'module-crm',
                        finance: 'module-accounting',
                        inventory: 'module-inventory',
                        hr: 'module-hr-payroll',
                        storefront: 'module-storefront',
                      };
                      const dedicatedRoute = dedicatedMap[selectedModule.id];
                      if (!dedicatedRoute) return null;
                      return (
                        <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-black/[0.07] pt-6 dark:border-white/[0.08]">
                          <AppLink
                            locale={locale}
                            routeId={dedicatedRoute}
                            onNavigate={onNavigate}
                            className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                          >
                            <span>
                              {isFa
                                ? `مشاهده صفحه تخصصی ${selectedModule.shortName.fa}`
                                : `Explore full ${selectedModule.shortName.en} page`}
                            </span>
                            <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                          </AppLink>
                          {selectedModule.id === 'finance' && (
                            <AppLink
                              locale={locale}
                              routeId={isFa ? 'module-checks-moadian' : 'module-global-invoicing'}
                              onNavigate={onNavigate}
                              className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                            >
                              <span>
                                {isFa
                                  ? 'صفحه تخصصی چک صیادی و سامانه مؤدیان'
                                  : 'Explore PEPPOL & ZATCA E-Invoicing'}
                              </span>
                              <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                            </AppLink>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5 Storefront Themes Spotlight */}
          <section className="bg-[#f5f5f7] py-20 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-24">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                  {isFa ? 'فروشگاه‌ساز داخلی نسخه ابری' : 'Built-In Storefront Builder (Pro Cloud)'}
                </p>
                <h2 className="mt-2.5 text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[36px]">
                  {isFa
                    ? '۵ قالب آماده فروشگاه اینترنتی بدون نیاز به وردپرس و افزونه.'
                    : '5 built-in editorial themes synced live to Inventory.'}
                </h2>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {STOREFRONT_THEMES.map((theme) => (
                  <div key={theme.id} className="rounded-[16px] bg-white p-6 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.08]">
                    <h3 className="text-[15.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                      {theme.name[locale]}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                      {theme.style[locale]}
                    </p>
                    <p className="mt-3 border-t border-black/[0.06] pt-3 text-[12px] leading-relaxed text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#d4d4d8]">
                      {theme.bestFor[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* =====================================================================
          3. PRODUCT AUTOMATION (5 REAL TRIGGERS + 3 ACTIONS)
         ===================================================================== */}
      {routeId === 'product-automation' && (
        <>
          <section className="py-20 sm:py-28">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <div className="max-w-3xl">
                <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                  {isFa ? 'محصول · اتوماسیون و وب‌هوک‌ها' : 'Product · Workflow Automation'}
                </p>
                <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
                  {isFa
                    ? 'کارهای تکراری را به قوانین هوشمند و وب‌هوک‌ها بسپارید.'
                    : 'Automated order workflows paired with 5 real event triggers.'}
                </h1>
                <p className="mt-5 text-[17.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                  {isFa
                    ? 'در برندیار علاوه بر به‌روزرسانی خودکار انبار، پروژه و حسابداری هنگام تأیید سفارش، می‌توانید با ۵ رویداد کلیدی و ۳ اقدام خودکار برای تیم اعلان بفرستید، کار بسازید یا به n8n و پنل پیامکی وب‌هوک ارسال کنید.'
                    : 'Brandyar pairs automatic stock, project, and double-entry updates on order confirmation with configurable event-driven rules featuring 1-click Test Run, Run History, and outbound webhooks to n8n or Zapier.'}
                </p>
              </div>

              {/* 5 Real Triggers */}
              <div className="mt-16">
                <h2 className="text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                  {isFa ? '۵ رویداد کلیدی (Triggers)' : '5 Real Workspace Event Triggers'}
                </h2>
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {AUTOMATION_TRIGGERS.map((trigger) => (
                    <div key={trigger.event} className="rounded-[16px] bg-[#f5f5f7] p-7 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                      <code dir="ltr" className="font-mono-code text-[13px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                        {trigger.event}
                      </code>
                      <h3 className="mt-2.5 text-[19px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                        {trigger.title[locale]}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                        {trigger.description[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3 Real Actions */}
              <div className="mt-16 border-t border-black/[0.08] pt-14 dark:border-white/[0.08]">
                <h2 className="text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                  {isFa ? '۳ اقدام خودکار همراه با تست یک‌کلیک و گزارش اجرا' : '3 Real Actions with 1-Click Test Run & Run Logs'}
                </h2>
                <div className="mt-8 grid gap-6 md:grid-cols-3">
                  {AUTOMATION_ACTIONS.map((act) => (
                    <div key={act.action} className="border-t border-black/[0.08] pt-6 dark:border-white/[0.08]">
                      <code dir="ltr" className="font-mono-code text-[12.5px] text-[#0071e3] dark:text-[#2997ff]">
                        {act.action}
                      </code>
                      <h3 className="mt-2 text-[20px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                        {act.title[locale]}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
                        {act.description[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#f5f5f7] py-20 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11]">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <ProductFrame screenshotKey="projects" locale={locale} />
            </div>
          </section>
        </>
      )}

      {/* =====================================================================
          4. PRODUCT AI & INTELLIGENCE (18 REAL COPILOT TOOLS + 6 MCP TOOLS)
         ===================================================================== */}
      {routeId === 'product-ai' && (
        <>
          <section className="bg-black py-24 text-white dark:border-b dark:border-white/[0.08] dark:bg-[#050507] sm:py-32">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <div className="max-w-3xl">
                <p className="text-[13px] font-medium text-[#2997ff]">
                  {isFa ? 'محصول · دستیار هوشمند و سرور MCP' : 'Product · AI Copilot & MCP Server'}
                </p>
                <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight sm:text-[52px]">
                  {isFa
                    ? 'دستیار هوشمند با ۱۸ ابزار و ۶ ابزار سرور MCP، با رعایت کامل دسترسی‌ها.'
                    : '18 live AI Copilot tools and 6 MCP tools, strictly permission-enforced.'}
                </h1>
                <p className="mt-5 text-[17.5px] leading-[1.7] text-[#a1a1a6]">
                  {isFa
                    ? 'دستیار هوشمند برندیار در نسخه ابری صرفاً یک چت ساده نیست؛ مستقیماً به ۱۸ ابزار گزارش‌گیری و ثبت اطلاعات وصل است و دقیقاً همان مجوزها و حریم مشتریان همان کاربر را رعایت می‌کند.'
                    : 'No toy chatbot wrapper: Brandyar’s Pro Cloud AI Copilot invokes 18 real read and action tools under the exact permissions and sales-rep visibility of the logged-in user, logging every operation to the Audit Trail.'}
                </p>
              </div>

              <div className="mt-14 grid gap-6 lg:grid-cols-3">
                {(isFa
                  ? [
                      {
                        icon: Lock,
                        label: 'حفظ حریم اطلاعات',
                        title: 'رعایت کامل محدوده مشاهده داده ۳ سطحی',
                        body: 'اگر نقش یا کاربری روی «فقط خودش» یا «دپارتمان خودش» تنظیم شده باشد، از طریق دستیار هوشمند هم دقیقاً همان محدودیت ۳ سطحی روی سرور اعمال می‌شود و به اطلاعات سایر دپارتمان‌ها دسترسی نخواهد داشت.',
                      },
                      {
                        icon: Terminal,
                        label: 'نسخه سازمانی',
                        title: 'سرور بومی JSON-RPC MCP',
                        body: 'اتصال استاندارد Claude Desktop، Cursor و ابزارهای هوشمند شرکت به ۶ ابزار زنده فضای کاری با کلیدهای API دارای مجوز محدود.',
                      },
                      {
                        icon: Check,
                        label: 'نسخه دسکتاپ آفلاین',
                        title: 'کاملاً آفلاین و محلی',
                        body: 'در نسخه دسکتاپ آفلاین و شبکه داخلی دفتر هیچ اطلاعاتی به سرورهای هوش مصنوعی ارسال نمی‌شود تا حریم شرکت صددرصد محفوظ بماند.',
                      },
                    ]
                  : [
                      {
                        icon: Lock,
                        label: 'Zero Permission Bypass',
                        title: '3-Level Data Scope Enforcement',
                        body: 'Whether a user is scoped to "Own Records", "Own HR Department", or "All Organization", every conversational AI Copilot query is strictly server-filtered and logged in the Audit Trail.',
                      },
                      {
                        icon: Terminal,
                        label: 'Enterprise Edition',
                        title: 'Native JSON-RPC MCP Server',
                        body: 'Connect Claude Desktop, Cursor, or custom enterprise agents to 6 live workspace tools authenticated via Scoped API Keys.',
                      },
                      {
                        icon: Check,
                        label: 'Offline Desktop Privacy',
                        title: 'Cleanly Gated in Local Editions',
                        body: 'In Offline Desktop and Office LAN modes, zero business records ever leave your local machine for external AI inference.',
                      },
                    ]
                ).map((card) => {
                  const Icon = card.icon;
                  return (
                    <div key={card.title} className="rounded-[16px] bg-[#161617] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                      <Icon className="h-5 w-5 text-[#2997ff]" />
                      <p className="mt-4 text-[12px] font-medium text-[#2997ff]">{card.label}</p>
                      <h2 className="mt-1.5 text-[21px] font-semibold text-white">{card.title}</h2>
                      <p className="mt-3 text-[14.5px] leading-[1.7] text-[#a1a1a6]">{card.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Complete Catalog of 18 AI Copilot Tools + 6 MCP Tools */}
          <section className="bg-white py-20 dark:bg-[#09090b] sm:py-28">
            <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
              <div className="grid gap-12 lg:grid-cols-2">
                <div>
                  <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                    {isFa ? '۱۰ ابزار گزارش‌گیری زنده' : '10 Read & Analytics Tools'}
                  </p>
                  <h2 className="mt-2 text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                    {isFa ? 'پاسخ فوری از روی آمار واقعی شرکت' : 'Live Operational Intelligence'}
                  </h2>
                  <ul className="mt-6 divide-y divide-black/[0.07] border-y border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08]">
                    {readTools.map((tool) => (
                      <li key={tool.name} className="py-3.5">
                        <code dir="ltr" className="font-mono-code text-[13px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                          {tool.name}
                        </code>
                        <p className="mt-1 text-[14px] text-[#6e6e73] dark:text-[#b4b4bd]">{tool.description[locale]}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                    {isFa ? '۸ ابزار ثبت و اقدام (با ثبت در تاریخچه)' : '8 Audited Action Tools'}
                  </p>
                  <h2 className="mt-2 text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                    {isFa ? 'ثبت سریع اطلاعات با دستور ساده' : 'Execute Real Actions Safely'}
                  </h2>
                  <ul className="mt-6 divide-y divide-black/[0.07] border-y border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08]">
                    {actionTools.map((tool) => (
                      <li key={tool.name} className="py-3.5">
                        <code dir="ltr" className="font-mono-code text-[13px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                          {tool.name}
                        </code>
                        <p className="mt-1 text-[14px] text-[#6e6e73] dark:text-[#b4b4bd]">{tool.description[locale]}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 6 Live MCP Tools */}
              <div className="mt-16 rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08] sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                      {isFa ? 'سرور بومی JSON-RPC MCP (نسخه سازمانی)' : 'Native JSON-RPC MCP Server (Enterprise)'}
                    </p>
                    <h2 className="mt-1.5 text-[26px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                      {isFa
                        ? '۶ ابزار آماده برای اتصال Claude Desktop، Cursor و عامل‌های هوشمند'
                        : '6 Live MCP Tools for Claude Desktop, Cursor & Enterprise Agents'}
                    </h2>
                  </div>
                  <AppLink
                    locale={locale}
                    routeId="docs-api"
                    onNavigate={onNavigate}
                    className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                  >
                    <span>{isFa ? 'مشاهده مرجع API و MCP' : 'Read API & MCP Docs'}</span>
                    <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
                  </AppLink>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {MCP_TOOLS.map((tool) => (
                    <div key={tool.name} className="rounded-[18px] bg-white p-5 dark:bg-[#18181c] dark:ring-1 dark:ring-white/[0.08]">
                      <code dir="ltr" className="font-mono-code text-[13px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                        {tool.name}
                      </code>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                        {tool.purpose[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* =====================================================================
          5. PRODUCT INTEGRATIONS (STRICT EN GLOBAL vs FA IRAN SEPARATION)
         ===================================================================== */}
      {routeId === 'product-integrations' && (
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                {isFa ? 'محصول · یکپارچه‌سازی‌ها و استانداردها' : 'Product · Integrations & Standards'}
              </p>
              <h1 className="mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[52px]">
                {isFa
                  ? 'متصل به درگاه زیبال، سامانه مؤدیان، وب‌هوک‌ها و زیرساخت شرکت شما.'
                  : 'Native global gateways, PEPPOL & ZATCA tax compliance, webhooks & MCP.'}
              </h1>
              <p className="mt-5 text-[17px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa
                  ? 'بدون نیاز به افزونه‌های متفرقه؛ درگاه پرداخت آنلاین، سامانه مؤدیان، دفتر چک صیادی و ابزارهای اتصال به نرم‌افزارهای دیگر به‌صورت داخلی در برندیار آماده هستند.'
                  : 'Zero patchwork plugins. Global payment rails, server-side e-invoicing generators, exact-cent FX accounting, and open developer interfaces are built natively into Brandyar.'}
              </p>
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-2">
              {(isFa
                ? [
                    {
                      kicker: 'درگاه پرداخت آنلاین ایران',
                      title: 'درگاه پرداخت زیبال (شتاب) و لینک پرداخت فاکتور',
                      items: [
                        'اتصال مستقیم به درگاه پرداخت آنلاین زیبال با محاسبه دقیق ریالی و تومانی بدون خطای گرد کردن',
                        'ساخت لینک پرداخت آنلاین روی هر فاکتور و ثبت خودکار سند دریافت در خزانه‌داری و دفتر کل',
                        'پرداخت اینترنتی سفارش‌های فروشگاه آنلاین و تسویه فاکتورها توسط مشتری در پنل مشتریان',
                      ],
                    },
                    {
                      kicker: 'مالیات، سامانه مؤدیان و چک صیادی',
                      title: 'شناسه ۲۲ کاراکتری مؤدیان، شاپرک و تقویم شمسی',
                      items: [
                        'ساخت شناسه مالیاتی ۲۲ کاراکتری استاندارد سامانه مؤدیان (الگوریتم Verhoeff) و نگهداری شناسه حافظه مالیاتی',
                        'پیگیری مرحله‌به‌مرحله وضعیت فاکتور الکترونیک (پیش‌نویس، آماده، ارسال‌شده، تأییدشده، ردشده) همراه با کد اقتصادی و شناسه ملی',
                        'دفتر چک صیادی با ۶ وضعیت کامل (ثبت‌شده، در بانک، پاس‌شده، برگشتی، خرج‌شده، ابطال) و تقویم کامل شمسی',
                      ],
                    },
                    {
                      kicker: 'توسعه‌دهندگان، وب‌هوک و MCP',
                      title: 'کلیدهای API، وب‌هوک n8n و ۶ ابزار MCP',
                      items: [
                        'کلیدهای API با سطح دسترسی محدود و قابلیت غیرفعال‌سازی یک‌کلیک در نسخه سازمانی',
                        'سرور بومی JSON-RPC MCP با ۶ ابزار زنده برای اتصال Claude Desktop، Cursor و عامل‌های هوشمند شرکت',
                        '۵ رویداد وب‌هوک برای اتصال به n8n، سرویس‌های پیامکی و نرم‌افزارهای داخلی + فرم عمومی جذب سرنخ',
                      ],
                    },
                    {
                      kicker: 'زیرساخت، فایل‌ها و انتقال اطلاعات',
                      title: 'نصب اختصاصی Docker، فضای S3، دامنه اختصاصی و انتقال ابری/آفلاین',
                      items: [
                        'نصب اختصاصی روی سرور شرکت با Docker و Coolify همراه با کنترل کامل روی زیرساخت خودتان',
                        'نگهداری فایل‌ها روی دیسک محلی یا فضای ابری سازگار با S3 + تنظیم قالب ایمیل‌های اختصاصی شرکت',
                        'اتصال دامنه اختصاصی برای فروشگاه اینترنتی ۵ قالبه و انتقال دوطرفه اطلاعات بین نسخه ابری و آفلاین',
                      ],
                    },
                  ]
                : [
                    {
                      kicker: 'Global Payment Gateways',
                      title: 'Stripe & PayPal Settlement + Multi-Currency FX',
                      items: [
                        'Native Stripe and PayPal gateways supporting USD, EUR, GBP, AED, SAR, TRY, CAD & AUD',
                        'Exact-cent storage with configurable FX rates posting realized FX Gain/Loss journals automatically',
                        'Public online invoice payment links and Customer Portal checkout posting directly to General Ledger',
                      ],
                    },
                    {
                      kicker: 'Regional E-Invoicing & Tax Compliance',
                      title: 'PEPPOL BIS 3.0 UBL XML, EU VAT & ZATCA QR',
                      items: [
                        'Server-side PEPPOL BIS Billing 3.0 (UBL 2.1 XML) export with supplier/buyer VAT IDs and EU Reverse Charge',
                        'Saudi ZATCA Phase 1/2 ready TLV Base64 QR code generator (Seller, VAT, Timestamp, Total, VAT Total)',
                        'Preconfigured country profiles (DE, GB, FR, NL, US, CA, AU, SG, AE, SA, TR, QA, OM) with TRN & tax rules',
                      ],
                    },
                    {
                      kicker: 'Developer, Webhook & Agent Interfaces',
                      title: 'Scoped API Keys, n8n/Zapier Webhooks & 6 MCP Tools',
                      items: [
                        'Scoped API Keys revocable in one click, audited across every programmatic request',
                        'Native 6-tool JSON-RPC MCP Server connecting Claude Desktop, Cursor, and enterprise AI workflows',
                        '5 automation event triggers firing JSON webhooks to n8n, Zapier, or Slack + Public Lead Form API',
                      ],
                    },
                    {
                      kicker: 'Infrastructure, Storage & Sovereignty',
                      title: 'Docker / Coolify, S3 Vault, Custom Domains & Transfers',
                      items: [
                        'Self-hosted Docker / Coolify deployment on private Linux servers with full infrastructure ownership',
                        'Local disk or S3-compatible object storage for the File Vault + custom SMTP notification templates',
                        'Custom domain mapping with dynamic server-injected SEO and bidirectional Cloud ↔ Offline transfers',
                      ],
                    },
                  ]
              ).map((group) => (
                <div key={group.title} className="rounded-[16px] bg-[#f5f5f7] p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                  <p className="text-[12.5px] font-medium text-[#0071e3] dark:text-[#2997ff]">{group.kicker}</p>
                  <h2 className="mt-2 text-[22px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">{group.title}</h2>
                  <ul className="mt-5 space-y-3 text-[14.5px] leading-[1.7] text-[#1d1d1f] dark:text-[#e4e4e7]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <AppLink
                locale={locale}
                routeId="docs-api"
                onNavigate={onNavigate}
                className="emil-press inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0071e3] px-6 text-[14.5px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
              >
                {isFa ? 'مشاهده مرجع API و MCP' : 'Read API & MCP Reference'}
              </AppLink>
              <a
                href={CLOUD_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
              >
                <span>{isFa ? 'شروع ۳۰ روز تست رایگان ابری' : 'Start 30-Day Free Trial'}</span>
                <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
