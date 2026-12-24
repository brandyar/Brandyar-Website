import { useState } from 'react';
import { ArrowLeft, ArrowRight, Calculator, Check, ChevronDown } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { CommissionCalculator } from '../components/tools/CommissionCalculator';
import { InvoiceVatCalculator } from '../components/tools/InvoiceVatCalculator';
import { StackSavingsCalculator } from '../components/tools/StackSavingsCalculator';
import { CLOUD_APP_URL } from '../data/content';
import { getToolPageCopy, getToolsHubCards } from '../data/toolsContent';
import {
  pickLocale,
  type LocalizedRecord,
  type RouteId,
  type SupportedLocale,
  type ToolRouteId,
} from '../i18n/config';
import type { PublicPlan } from '../types/brandyar';

interface ToolsViewProps {
  locale: SupportedLocale;
  routeId: ToolRouteId;
  plans: PublicPlan[];
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

const TOOL_SUBNAV: { routeId: ToolRouteId; label: LocalizedRecord<string> }[] = [
  {
    routeId: 'tools',
    label: {
      en: 'All Free Tools',
      fa: 'همه ابزارها',
      de: 'Alle Rechner',
      it: 'Tutti gli strumenti',
      es: 'Todas las herramientas',
    },
  },
  {
    routeId: 'tool-commission',
    label: {
      en: 'Sales Commission',
      fa: 'پورسانت پلکانی فروش',
      de: 'Vertriebsprovision',
      it: 'Provvigioni vendite',
      es: 'Comisiones de ventas',
    },
  },
  {
    routeId: 'tool-invoice-vat',
    label: {
      en: 'Invoice & VAT',
      fa: 'فاکتور و ارزش‌افزوده',
      de: 'Rechnung & MwSt',
      it: 'Fattura e IVA',
      es: 'Factura e IVA',
    },
  },
  {
    routeId: 'tool-stack-savings',
    label: {
      en: 'SaaS Savings',
      fa: 'صرفه‌جویی هزینه',
      de: 'SaaS-Ersparnis',
      it: 'Risparmio SaaS',
      es: 'Ahorro SaaS',
    },
  },
];

export function ToolsView({ locale, routeId, plans, onNavigate }: ToolsViewProps) {
  const isFa = locale === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);
  const copy = getToolPageCopy(routeId, locale);
  const hubCards = getToolsHubCards(locale);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <div className="bg-white dark:bg-[#09090b]">
      {/* Quiet Sub-Navigation Bar */}
      <div className="border-b border-black/[0.06] bg-[#f5f5f7]/75 dark:border-white/[0.08] dark:bg-[#0f0f11]/90">
        <div className="mx-auto flex max-w-[1120px] items-center gap-6 overflow-x-auto px-5 py-3 sm:px-8">
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[12.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
            <Calculator className="h-3.5 w-3.5 text-[#0071e3] dark:text-[#2997ff]" />
            <span>
              {t({
                fa: 'ابزارهای رایگان',
                en: 'Free Tools',
                de: 'Kostenlose Tools',
                it: 'Strumenti gratuiti',
                es: 'Herramientas gratis',
              })}
            </span>
          </span>
          <span className="h-3.5 w-px shrink-0 bg-black/15 dark:bg-white/15" aria-hidden="true" />
          <nav
            aria-label={t({
              fa: 'ابزارهای آنلاین رایگان',
              en: 'Free online calculators',
              de: 'Kostenlose Online-Rechner',
              it: 'Calcolatori online gratuiti',
              es: 'Calculadoras online gratuitas',
            })}
            className="flex items-center gap-6"
          >
            {TOOL_SUBNAV.map((item) => (
              <AppLink
                key={item.routeId}
                locale={locale}
                routeId={item.routeId}
                onNavigate={onNavigate}
                className={`shrink-0 whitespace-nowrap text-[13px] transition-colors ${
                  routeId === item.routeId
                    ? 'font-semibold text-[#0071e3] dark:text-[#2997ff]'
                    : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
                }`}
              >
                {t(item.label)}
              </AppLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Hero Header */}
      <section className="pt-14 pb-10 sm:pt-20 sm:pb-12">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">{copy.kicker}</p>
            <h1 className="mt-3 text-[32px] font-semibold leading-[1.15] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[46px]">
              {copy.h1}
            </h1>
            <p className="mt-4 text-[17px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">{copy.lead}</p>
          </div>
        </div>
      </section>

      {/* Main Interactive Workspace or Hub Cards */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          {routeId === 'tools' && (
            <div className="grid gap-6 lg:grid-cols-3">
              {hubCards.map((card) => (
                <article
                  key={card.routeId}
                  className="flex flex-col justify-between rounded-[16px] border border-black/[0.08] bg-[#f5f5f7] p-7 sm:p-8 dark:border-white/[0.08] dark:bg-[#111114]"
                >
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#0071e3] dark:text-[#2997ff]">{card.kicker}</p>
                    <h2 className="mt-2.5 text-[22px] font-semibold leading-snug tracking-tight text-[#1d1d1f] dark:text-[#fafafa]">
                      {card.title}
                    </h2>
                    <p className="mt-3 text-[14.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
                      {card.description}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-black/[0.07] pt-5 text-[13.5px] text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#e4e4e7]">
                      {card.highlights.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <AppLink
                      locale={locale}
                      routeId={card.routeId}
                      onNavigate={onNavigate}
                      className="emil-press inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1d1d1f] px-5 text-[14px] font-medium text-white hover:bg-[#333336] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                    >
                      <span>{card.cta}</span>
                      <ArrowIcon className="h-4 w-4" />
                    </AppLink>
                  </div>
                </article>
              ))}
            </div>
          )}

          {routeId === 'tool-commission' && <CommissionCalculator locale={locale} />}
          {routeId === 'tool-invoice-vat' && <InvoiceVatCalculator locale={locale} />}
          {routeId === 'tool-stack-savings' && (
            <StackSavingsCalculator locale={locale} plans={plans} />
          )}

          {/* Contextual Internal Links Strip (Hub & Spoke SEO Rule) */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[16px] border border-black/[0.07] bg-[#f5f5f7] px-6 py-5 dark:border-white/[0.08] dark:bg-[#111114]">
            <AppLink
              locale={locale}
              routeId={copy.relatedModuleRoute}
              onNavigate={onNavigate}
              className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
            >
              <span>{copy.relatedModuleLabel}</span>
              <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
            </AppLink>
            <AppLink
              locale={locale}
              routeId={copy.relatedFreeRoute}
              onNavigate={onNavigate}
              className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
            >
              <span>{copy.relatedFreeLabel}</span>
              <ArrowIcon className="emil-arrow emil-arrow-end h-4 w-4" />
            </AppLink>
          </div>
        </div>
      </section>

      {/* FAQ Section matching FAQPage JSON-LD */}
      <section className="border-t border-black/[0.06] bg-[#f5f5f7] py-20 sm:py-24 dark:border-white/[0.06] dark:bg-[#0f0f11]">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <h2 className="text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[34px]">
            {t({
              fa: 'پرسش‌های متداول درباره این ابزار',
              en: 'Frequently Asked Questions',
              de: 'Häufige Fragen zu diesem Rechner',
              it: 'Domande frequenti su questo strumento',
              es: 'Preguntas frecuentes sobre esta herramienta',
            })}
          </h2>
          <div className="mt-8 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
            {copy.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-start"
                  >
                    <span className="text-[16px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#6e6e73] transition-transform duration-[180ms] ease-[var(--ease-out)] dark:text-[#b4b4bd] ${
                        isOpen ? 'rotate-180 text-[#0071e3] dark:text-[#2997ff]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="emil-swap mt-3 text-[15px] leading-[1.72] text-[#6e6e73] dark:text-[#b4b4bd]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiet Dark Conversion Finish */}
      <section className="bg-black py-20 text-white sm:py-24 dark:border-t dark:border-white/[0.08] dark:bg-[#050507]">
        <div className="mx-auto max-w-[820px] px-5 text-center sm:px-8">
          <h2 className="text-[30px] font-semibold leading-tight tracking-tight sm:text-[42px]">
            {copy.ctaHeading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16.5px] leading-[1.7] text-[#a1a1a6]">
            {copy.ctaBody}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={CLOUD_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="emil-press inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#0071e3] px-6 text-[15px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
            >
              {t({
                fa: 'شروع ۳۰ روز تست رایگان ابری',
                en: 'Start 30-Day Free Cloud Trial',
                de: '30 Tage kostenlos in der Cloud testen',
                it: 'Prova Cloud gratis per 30 giorni',
                es: 'Prueba Cloud gratis 30 días',
              })}
            </a>
            <AppLink
              locale={locale}
              routeId="download"
              onNavigate={onNavigate}
              className="emil-press inline-flex min-h-[46px] items-center justify-center rounded-full bg-white/10 px-6 text-[15px] font-medium text-white ring-1 ring-white/[0.12] hover:bg-white/15"
            >
              {t({
                fa: 'دانلود دسکتاپ شروع',
                en: 'Download Start (Free)',
                de: 'Start (Kostenlos) laden',
                it: 'Scarica Start (Gratis)',
                es: 'Descargar Start (Gratis)',
              })}
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
