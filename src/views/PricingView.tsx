import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PricingSection } from '../components/PricingSection';
import { DEPLOYMENT_MATRIX, FAQ_ITEMS } from '../data/content';
import type { RouteId, SupportedLocale } from '../i18n/config';
import type { PublicPlan } from '../types/brandyar';

interface PricingViewProps {
  locale: SupportedLocale;
  plans: PublicPlan[];
  plansLoading: boolean;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

export function PricingView({
  locale,
  plans,
  plansLoading,
  onNavigate,
}: PricingViewProps) {
  const isFa = locale === 'fa';
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);

  return (
    <div className="bg-white dark:bg-[#09090b]">
      {/* Pricing Header & Interactive Calculator */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto mb-12 max-w-[780px] px-5 text-center sm:px-8">
          <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
            {isFa
              ? 'قیمت‌گذاری شفاف تومانی · ۲ ماه رایگان در خرید سالانه · ۳۰ روز تست ابری'
              : 'Transparent Pricing · 2 Months Free Annually · 30-Day Cloud Trial'}
          </p>
          <h1 className="mt-3 text-[36px] font-semibold leading-[1.1] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[54px]">
            {isFa
              ? 'با دسکتاپ رایگان یا ۳۰ روز تست ابری شروع کنید.'
              : 'Start free on Desktop or try Pro Cloud free for 30 days.'}
          </h1>
          <p className="mt-5 text-[17px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
            {isFa
              ? 'مدل قیمت‌گذاری شفاف «پایه + کاربر اضافه»: دوره ماهانه یا سالانه (با حدود ۱۶.۷٪ صرفه‌جویی) و تعداد کاربران فعال تیم را انتخاب کنید تا جمع دقیق تومانی بلافاصله محاسبه شود.'
              : 'Simple Base Plan + Extra Seats formula: pick your currency (USD or EUR), monthly or annual billing (~16.7% savings), and active team seats to see exact pricing instantly.'}
          </p>
        </div>

        <PricingSection
          locale={locale}
          plans={plans}
          plansLoading={plansLoading}
          onNavigate={onNavigate}
          surface="white"
        />
      </section>

      {/* Natural PLG Upgrade Triggers */}
      <section className="border-t border-black/[0.06] bg-white py-20 dark:border-white/[0.08] dark:bg-[#09090b] sm:py-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {isFa ? 'مسیر رشد طبیعی بدون اجبار به اشتراک' : 'Zero-Friction Upgrade Path'}
            </p>
            <h2 className="mt-2.5 text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[36px]">
              {isFa
                ? 'چه زمانی تیم‌ها به‌صورت طبیعی از نسخه رایگان به ابری ارتقا می‌دهند؟'
                : 'Four natural moments when teams upgrade from Free Desktop.'}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
              {isFa
                ? 'نسخه دسکتاپ تا ۳ کاربر هیچ تاریخ انقضایی ندارد. اما وقتی کسب‌وکار رشد می‌کند، کل داده‌های شما با یک کلیک به نسخه ابری منتقل می‌شود.'
                : 'Brandyar Desktop stays free forever up to 3 seats. When your team hits any of these four milestones, transfer your entire workspace to Cloud in one click.'}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(isFa
              ? [
                  {
                    step: '۰۱',
                    title: 'رسیدن تیم به نفر چهارم یا دورکاری',
                    body: 'وقتی تعداد همکاران از ۳ نفر بیشتر می‌شود یا نیاز به دسترسی از موبایل و خارج از دفتر دارید.',
                  },
                  {
                    step: '۰۲',
                    title: 'راه‌اندازی فروشگاه آنلاین و پنل مشتری',
                    body: 'وقتی می‌خواهید فروشگاه ۵ قالبه متصل به انبار و لینک پرداخت آنلاین زیبال را روی دامنه خودتان فعال کنید.',
                  },
                  {
                    step: '۰۳',
                    title: 'گسترش تیم فروش و کنترل شعب',
                    body: 'وقتی مدیر فروش نیاز به تفکیک اطلاعات چند کارشناس فروش در شعب مختلف و محاسبه پورسانت پلکانی دارد.',
                  },
                  {
                    step: '۰۴',
                    title: 'دستیار هوشمند، وب‌هوک و سرور MCP',
                    body: 'وقتی می‌خواهید گزارش‌گیری با دستیار هوشمند، اتصال به n8n و ابزارهای MCP را برای تیم فعال کنید.',
                  },
                ]
              : [
                  {
                    step: '01',
                    title: 'Hiring seat #4 or working remotely',
                    body: 'When your team grows beyond 3 office users or teammates need browser access outside the local LAN.',
                  },
                  {
                    step: '02',
                    title: 'Launching Storefront & Client Portal',
                    body: 'When you publish your 5-theme inventory-synced storefront on a custom domain with Stripe/PayPal checkout.',
                  },
                  {
                    step: '03',
                    title: 'Scaling multi-rep sales & branches',
                    body: 'When sales leaders manage distributed reps with 3-level Row-Level Data Scope (own, department, or all) and automated tiered commission payroll.',
                  },
                  {
                    step: '04',
                    title: 'Activating AI Copilot, Webhooks & MCP',
                    body: 'When your operations team connects permission-aware AI Copilot, n8n/Zapier webhooks, and native MCP tools.',
                  },
                ]
            ).map((trigger) => (
              <div key={trigger.step} className="rounded-[16px] bg-[#f5f5f7] p-6 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08]">
                <span className="text-[12.5px] font-semibold text-[#0071e3] tabular-nums dark:text-[#2997ff]">
                  {trigger.step}
                </span>
                <h3 className="mt-2.5 text-[16px] font-semibold leading-snug text-[#1d1d1f] dark:text-[#fafafa]">
                  {trigger.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">{trigger.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Deployment & Plan Matrix */}
      <section className="bg-[#f5f5f7] py-20 dark:border-y dark:border-white/[0.06] dark:bg-[#0f0f11] sm:py-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[36px]">
              {isFa ? 'مقایسه کامل پلن‌ها و روش‌های استفاده' : 'Compare editions & deployment modes'}
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
              {isFa
                ? 'هر سه نسخه دقیقاً همان امکانات یکپارچه و هسته حسابداری دوبل را دارند؛ تفاوت فقط در محل نگهداری اطلاعات، تعداد کاربران و امکانات آنلاین است.'
                : 'All three editions share the exact same unified platform and 14 toggleable features, differing only in hosting model, seat capacity, and cloud features.'}
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-[16px] bg-white p-2 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.08] sm:p-4">
            <table className="w-full min-w-[700px] text-start text-[14px]">
              <thead>
                <tr className="border-b border-black/[0.08] text-[#6e6e73] dark:border-white/[0.08] dark:text-[#b4b4bd]">
                  <th className="px-4 py-4 text-start font-medium">{isFa ? 'ویژگی و قابلیت' : 'Capability'}</th>
                  <th className="px-4 py-4 text-start font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {isFa ? 'دسکتاپ آفلاین و شبکه دفتر' : 'Free Desktop + LAN'}
                  </th>
                  <th className="px-4 py-4 text-start font-semibold text-[#0071e3] dark:text-[#2997ff]">
                    {isFa ? 'نسخه ابری حرفه‌ای (Pro)' : 'Pro Cloud'}
                  </th>
                  <th className="px-4 py-4 text-start font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {isFa ? 'سازمانی (Enterprise)' : 'Enterprise'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
                {DEPLOYMENT_MATRIX.map((row) => (
                  <tr key={row.id}>
                    <td className="px-4 py-4 font-medium text-[#1d1d1f] dark:text-[#fafafa]">{row.attribute[locale]}</td>
                    <td className="px-4 py-4 text-[#6e6e73] dark:text-[#b4b4bd]">{row.desktop[locale]}</td>
                    <td className="px-4 py-4 font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">{row.cloud[locale]}</td>
                    <td className="px-4 py-4 text-[#6e6e73] dark:text-[#b4b4bd]">{row.enterprise[locale]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* All 12 Authentic FAQs */}
      <section className="bg-white py-20 dark:bg-[#09090b] sm:py-28">
        <div className="mx-auto max-w-[840px] px-5 sm:px-8">
          <div className="text-center">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {isFa ? '۱۲ پرسش و پاسخ واقعی' : '12 Authentic Questions & Answers'}
            </p>
            <h2 className="mt-2 text-[30px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[38px]">
              {isFa ? 'سوالات متداول درباره تعرفه و امکانات' : 'Frequently Asked Questions'}
            </h2>
          </div>

          <div className="mt-12 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex w-full items-center justify-between gap-4 text-start"
                  >
                    <span className="text-[16.5px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                      {item.question[locale]}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#6e6e73] transition-transform duration-[200ms] ease-[var(--ease-out)] dark:text-[#b4b4bd] ${
                        isOpen ? 'rotate-180 text-[#0071e3] dark:text-[#2997ff]' : ''
                      }`}
                    />
                  </button>
                  <div className="emil-accordion" data-open={isOpen}>
                    <div className="emil-accordion-inner">
                      <p className="pt-3.5 text-[15px] leading-[1.72] text-[#6e6e73] dark:text-[#b4b4bd]">
                        {item.answer[locale]}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
