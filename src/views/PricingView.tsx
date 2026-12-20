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
              ? 'قیمت‌گذاری شفاف · ۱۰ کاربر پایه در پرو آفلاین و کلود · ۲ ماه رایگان در پرداخت سالانه'
              : 'Transparent Pricing · 10 Base Seats on Pro (Offline) & Cloud · 2 Months Free Annually'}
          </p>
          <h1 className="mt-3 text-[36px] font-semibold leading-[1.1] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[54px]">
            {isFa
              ? 'تک‌کاربره رایگان شروع کنید؛ با رشد تیم مقیاس‌پذیر شوید.'
              : 'Start free solo offline. Scale to Office LAN or Cloud as you grow.'}
          </h1>
          <p className="mt-5 text-[17px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
            {isFa
              ? '۳ پلن شفاف (رایگان، پرو آفلاین تا ۲۵ کاربر، کلود تا ۵۰۰ کاربر) به همراه محاسبه‌گر سازمانی برای ۱۰ کاربر به بالا و استقرار اختصاصی توافقی.'
              : 'Three transparent tiers—Free (1 seat), Pro Offline (10–25 seats), and Cloud (10–500 seats)—plus an Enterprise calculator and custom Self-Hosted deployment.'}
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
                ? 'چه زمانی تیم‌ها از رایگان به پرو آفلاین یا کلود ارتقا می‌دهند؟'
                : 'Four natural moments when teams upgrade from Free.'}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-[#6e6e73] dark:text-[#b4b4bd]">
              {isFa
                ? 'نسخه رایگان برای استفاده تک‌کاربره هیچ تاریخ انقضایی ندارد. هر زمان تیم شما بزرگ‌تر شد، با لایسنس پرو آفلاین (ماهانه یا سالانه، ۱۰ کاربر پایه تا ۲۵ نفر) در شبکه دفتر کار کنید یا به نسخه کلود منتقل شوید.'
                : 'Free stays free forever for single-PC use. Whenever your team grows, activate a monthly or annual Pro (Offline) license over office Wi-Fi or transfer your entire workspace to Cloud in one click.'}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(isFa
              ? [
                  {
                    step: '۰۱',
                    title: 'اضافه کردن همکاران روی شبکه داخلی دفتر',
                    body: 'وقتی می‌خواهید ۱۰ تا ۲۵ همکار بدون وابستگی به اینترنت با لایسنس ماهانه یا سالانه امضاشده در دفتر هم‌زمان کار کنند.',
                  },
                  {
                    step: '۰۲',
                    title: 'دسترسی خارج از دفتر و فروشگاه آنلاین',
                    body: 'وقتی نیاز به دسترسی موبایل و وب، فروشگاه ۵ قالبه متصل به انبار، پورتال مشتری و لینک پرداخت آنلاین زیبال دارید.',
                  },
                  {
                    step: '۰۳',
                    title: 'گسترش تیم فروش و کنترل شعب',
                    body: 'وقتی مدیر فروش نیاز به محدوده مشاهده داده ۳ سطحی (خودش، دپارتمان، کل سازمان) و محاسبه پورسانت پلکانی دارد.',
                  },
                  {
                    step: '۰۴',
                    title: 'دستیار هوشمند، وب‌هوک و اتصال سامانه‌ها',
                    body: 'وقتی می‌خواهید گزارش‌گیری با دستیار هوشمند (۱۸ ابزار)، اتصال به اتوماسیون و API را برای تیم فعال کنید.',
                  },
                ]
              : [
                  {
                    step: '01',
                    title: 'Adding teammates on Office LAN',
                    body: 'Activate a signed monthly or annual Pro (Offline) license to connect 10 to 25 offline teammates over office Wi-Fi or Ethernet.',
                  },
                  {
                    step: '02',
                    title: 'Remote teams & Online Storefront',
                    body: 'Move to Cloud for anywhere access, 5-theme inventory-synced storefront, Client Portal, and Stripe/PayPal links.',
                  },
                  {
                    step: '03',
                    title: 'Scaling multi-rep sales & branches',
                    body: 'Manage distributed reps with 3-level Row-Level Data Scope (own, department, or all) and automated tiered commission payroll.',
                  },
                  {
                    step: '04',
                    title: 'Activating AI Copilot, Webhooks & API',
                    body: 'Connect the 18-tool permission-aware AI Copilot, n8n/Zapier webhooks, and Scoped API keys across your team.',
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
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[36px]">
              {isFa ? 'مقایسه کامل پلن‌ها و روش‌های استقرار' : 'Compare all plans & deployment modes'}
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
              {isFa
                ? 'تمامی پلن‌ها بر پایه یک هسته واحد طراحی شده‌اند؛ تفاوت فقط در محل نگهداری اطلاعات، شبکه داخلی، تعداد کاربران و امکانات آنلاین است.'
                : 'Every edition runs on the exact same unified platform, differing only in hosting model, LAN sharing, seat capacity, and cloud features.'}
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-[16px] bg-white p-2 dark:bg-[#141417] dark:ring-1 dark:ring-white/[0.08] sm:p-4">
            <table className="w-full min-w-[880px] text-start text-[13.5px]">
              <thead>
                <tr className="border-b border-black/[0.08] text-[#6e6e73] dark:border-white/[0.08] dark:text-[#b4b4bd]">
                  <th className="px-4 py-4 text-start font-medium">{isFa ? 'ویژگی و قابلیت' : 'Capability'}</th>
                  <th className="px-4 py-4 text-start font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {isFa ? 'رایگان (Free)' : 'Free'}
                  </th>
                  <th className="px-4 py-4 text-start font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {isFa ? 'پرو (آفلاین)' : 'Pro (Offline)'}
                  </th>
                  <th className="px-4 py-4 text-start font-semibold text-[#0071e3] dark:text-[#2997ff]">
                    {isFa ? 'کلود (Cloud)' : 'Cloud'}
                  </th>
                  <th className="px-4 py-4 text-start font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {isFa ? 'استقرار اختصاصی (Self-Hosted)' : 'Self-Hosted'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
                {DEPLOYMENT_MATRIX.map((row) => (
                  <tr key={row.id}>
                    <td className="px-4 py-3.5 font-medium text-[#1d1d1f] dark:text-[#fafafa]">{row.attribute[locale]}</td>
                    <td className="px-4 py-3.5 text-[#6e6e73] dark:text-[#b4b4bd]">{row.free[locale]}</td>
                    <td className="px-4 py-3.5 text-[#6e6e73] dark:text-[#b4b4bd]">{row.proLan[locale]}</td>
                    <td className="px-4 py-3.5 font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">{row.cloud[locale]}</td>
                    <td className="px-4 py-3.5 text-[#6e6e73] dark:text-[#b4b4bd]">{row.enterprise[locale]}</td>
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
              {isFa
                ? `${new Intl.NumberFormat('fa-IR').format(FAQ_ITEMS.length)} پرسش و پاسخ واقعی`
                : `${FAQ_ITEMS.length} Authentic Questions & Answers`}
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
