import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { CLOUD_APP_URL } from '../data/content';
import type { RouteId, SupportedLocale } from '../i18n/config';

interface DemoViewProps {
  locale: SupportedLocale;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  deployment: 'cloud' | 'desktop-lan' | 'self-hosted';
  notes: string;
}

export function DemoView({ locale, onNavigate }: DemoViewProps) {
  const isFa = locale === 'fa';

  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    city: '',
    deployment: 'cloud',
    notes: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();

    if (trimmedName.length < 2) {
      setError(
        isFa
          ? 'لطفاً نام و نام خانوادگی خود را (حداقل ۲ حرف) وارد کنید.'
          : 'Please enter your full name (at least 2 characters).',
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(
        isFa
          ? 'لطفاً یک نشانی ایمیل معتبر وارد کنید.'
          : 'Please enter a valid work email address.',
      );
      return;
    }

    const deploymentLabel =
      form.deployment === 'cloud'
        ? 'Pro Cloud'
        : form.deployment === 'desktop-lan'
          ? 'Desktop Offline / Office LAN'
          : 'Enterprise Self-Hosted (Docker)';

    const composedNotes = [`Deployment preference: ${deploymentLabel}`, form.notes.trim()]
      .filter(Boolean)
      .join('\n');

    setSubmitting(true);
    try {
      const res = await fetch('/api/demo-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          company: form.company.trim() || undefined,
          email: trimmedEmail,
          phone: form.phone.trim() || undefined,
          city: form.city.trim() || undefined,
          notes: composedNotes,
        }),
      });

      if (!res.ok) {
        setError(
          isFa
            ? 'ارسال درخواست با خطا مواجه شد. لطفاً اطلاعات را بررسی کرده و دوباره تلاش کنید.'
            : 'Could not submit your request. Please check your details and try again.',
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setError(
        isFa
          ? 'ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.'
          : 'Network error while sending request. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-[#f5f5f7] py-20 dark:bg-[#09090b] sm:py-28">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Context Column */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {isFa ? 'جلسه معرفی زنده و مشاوره راه‌اندازی' : 'Live Demo & Enterprise Consultation'}
            </p>
            <h1 className="mt-3 text-[34px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[44px]">
              {isFa
                ? 'برندیار را دقیقاً مطابق روند کاری تیم خودتان ببینید.'
                : 'See Brandyar mapped directly to your workflow.'}
            </h1>
            <p className="mt-4 text-[16px] leading-[1.68] text-[#6e6e73] dark:text-[#a1a1aa]">
              {isFa
                ? 'چه قصد شروع با نسخه ابری را داشته باشید، چه کار آفلاین روی شبکه داخلی دفتر یا نصب اختصاصی روی سرور شرکت، جلسه معرفی دقیقاً بر اساس نیاز تیم شما برگزار می‌شود.'
                : 'Whether launching Pro Cloud, setting up Office LAN, or deploying self-hosted Docker containers, we tailor the walkthrough to your team.'}
            </p>

            <ul className="mt-8 space-y-3 border-t border-black/[0.08] pt-7 text-[14.5px] leading-relaxed text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#e4e4e7]">
              {(isFa
                ? [
                    'فروش هم‌زمان کالا و خدمات با کسر خودکار انبار و ثبت سند حسابداری دوبل',
                    'نمایش تفکیک مشتریان هر کارشناس فروش و محاسبه خودکار پورسانت پلکانی',
                    'راهنمای انتقال اطلاعات و جابه‌جایی دوطرفه بین نسخه آفلاین و ابری',
                    'تنظیم مالیات ارزش‌افزوده، سامانه مؤدیان، چک صیادی، تقویم شمسی و درگاه زیبال',
                  ]
                : [
                    'Hybrid order cascade into Inventory, Projects & Double-Entry Ledger',
                    'Live demonstration of server-enforced "Own Data Only" sales privacy',
                    'Guidance on data migration and bidirectional Cloud ↔ Offline transfer',
                    'Multi-currency FX, EU VAT, UAE TRN, KSA ZATCA & Stripe/PayPal setup',
                  ]
              ).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-black/[0.08] pt-6 text-[14px] dark:border-white/[0.08]">
              <AppLink
                locale={locale}
                routeId="download"
                onNavigate={onNavigate}
                className="font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
              >
                {isFa ? 'دانلود دسکتاپ رایگان' : 'Download Free Desktop'}
              </AppLink>
              <a
                href={CLOUD_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#a1a1aa] dark:hover:text-[#fafafa]"
              >
                {isFa ? 'ورود به نسخه ابری' : 'Open Pro Cloud'}
              </a>
            </div>
          </div>

          {/* Right Form Surface */}
          <div className="lg:col-span-7">
            <div className="rounded-[26px] bg-white p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08] sm:p-10">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0071e3]/10 text-[#0071e3] dark:bg-[#2997ff]/15 dark:text-[#2997ff]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-[26px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {isFa ? 'درخواست شما ثبت شد' : 'Your request is confirmed'}
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1aa]">
                    {isFa
                      ? 'تیم برندیار جزئیات درخواست شما را بررسی می‌کند و برای هماهنگی زمان جلسه با شما تماس می‌گیرد.'
                      : 'The Brandyar team will review your requirements and reach out to schedule your live walkthrough.'}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <AppLink
                      locale={locale}
                      routeId="home"
                      onNavigate={onNavigate}
                      className="rounded-full bg-[#0071e3] px-6 py-2.5 text-[14px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                    >
                      {isFa ? 'بازگشت به خانه' : 'Back to Home'}
                    </AppLink>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="text-[22px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                      {isFa ? 'ثبت درخواست دمو' : 'Schedule a Walkthrough'}
                    </h2>
                    <p className="mt-1 text-[13.5px] text-[#6e6e73] dark:text-[#a1a1aa]">
                      {isFa ? 'فیلدهای ستاره‌دار الزامی هستند.' : 'Fields marked with * are required.'}
                    </p>
                  </div>

                  <div>
                    <span className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                      {isFa ? 'روش استفاده مورد نظر' : 'Preferred Deployment'}
                    </span>
                    <div className="mt-2 inline-flex w-full rounded-full bg-[#e8e8ed]/85 p-1 dark:bg-white/[0.07] dark:ring-1 dark:ring-white/[0.08]">
                      {(
                        [
                          { id: 'cloud', label: isFa ? 'نسخه ابری' : 'Pro Cloud' },
                          { id: 'desktop-lan', label: isFa ? 'دسکتاپ / شبکه دفتر' : 'Desktop / LAN' },
                          { id: 'self-hosted', label: isFa ? 'سرور اختصاصی' : 'Self-Hosted' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, deployment: opt.id }))}
                          className={`emil-segment flex-1 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium ${
                            form.deployment === opt.id
                              ? 'bg-white text-[#1d1d1f] shadow-xs dark:bg-white/[0.15] dark:text-[#fafafa]'
                              : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#a1a1aa] dark:hover:text-[#fafafa]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="demo-name" className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                        {isFa ? 'نام و نام خانوادگی *' : 'Full Name *'}
                      </label>
                      <input
                        id="demo-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder={isFa ? 'مثال: سارا رضایی' : 'e.g. Alex Morgan'}
                        className="mt-1.5 w-full rounded-full border border-[#d2d2d7] bg-[#f5f5f7]/70 px-4 py-2.5 text-[14.5px] text-[#1d1d1f] placeholder:text-[#86868b] focus:border-[#0071e3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20 dark:border-white/[0.12] dark:bg-[#18181c] dark:text-[#fafafa] dark:placeholder:text-[#71717a] dark:focus:border-[#2997ff] dark:focus:bg-[#1d1d22]"
                      />
                    </div>

                    <div>
                      <label htmlFor="demo-company" className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                        {isFa ? 'نام شرکت' : 'Company'}
                      </label>
                      <input
                        id="demo-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                        placeholder={isFa ? 'مثال: سپهر نوین' : 'e.g. Nordic House Studio'}
                        className="mt-1.5 w-full rounded-full border border-[#d2d2d7] bg-[#f5f5f7]/70 px-4 py-2.5 text-[14.5px] text-[#1d1d1f] placeholder:text-[#86868b] focus:border-[#0071e3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20 dark:border-white/[0.12] dark:bg-[#18181c] dark:text-[#fafafa] dark:placeholder:text-[#71717a] dark:focus:border-[#2997ff] dark:focus:bg-[#1d1d22]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="demo-email" className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                        {isFa ? 'ایمیل کاری *' : 'Work Email *'}
                      </label>
                      <input
                        id="demo-email"
                        type="email"
                        dir="ltr"
                        required
                        value={form.email}
                        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-full border border-[#d2d2d7] bg-[#f5f5f7]/70 px-4 py-2.5 text-[14.5px] text-[#1d1d1f] placeholder:text-[#86868b] focus:border-[#0071e3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20 dark:border-white/[0.12] dark:bg-[#18181c] dark:text-[#fafafa] dark:placeholder:text-[#71717a] dark:focus:border-[#2997ff] dark:focus:bg-[#1d1d22]"
                      />
                    </div>

                    <div>
                      <label htmlFor="demo-phone" className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                        {isFa ? 'شماره تماس' : 'Phone'}
                      </label>
                      <input
                        id="demo-phone"
                        type="tel"
                        dir="ltr"
                        value={form.phone}
                        onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                        placeholder={isFa ? '0912...' : '+1 / +44 / +971...'}
                        className="mt-1.5 w-full rounded-full border border-[#d2d2d7] bg-[#f5f5f7]/70 px-4 py-2.5 text-[14.5px] text-[#1d1d1f] placeholder:text-[#86868b] focus:border-[#0071e3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20 dark:border-white/[0.12] dark:bg-[#18181c] dark:text-[#fafafa] dark:placeholder:text-[#71717a] dark:focus:border-[#2997ff] dark:focus:bg-[#1d1d22]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="demo-city" className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                      {isFa ? 'شهر' : 'City / Country'}
                    </label>
                    <input
                      id="demo-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                      placeholder={isFa ? 'تهران، اصفهان، مشهد...' : 'London, Berlin, Dubai...'}
                      className="mt-1.5 w-full rounded-full border border-[#d2d2d7] bg-[#f5f5f7]/70 px-4 py-2.5 text-[14.5px] text-[#1d1d1f] placeholder:text-[#86868b] focus:border-[#0071e3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20 dark:border-white/[0.12] dark:bg-[#18181c] dark:text-[#fafafa] dark:placeholder:text-[#71717a] dark:focus:border-[#2997ff] dark:focus:bg-[#1d1d22]"
                    />
                  </div>

                  <div>
                    <label htmlFor="demo-notes" className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                      {isFa ? 'توضیحات یا تعداد کاربران' : 'Team size & notes'}
                    </label>
                    <textarea
                      id="demo-notes"
                      rows={4}
                      value={form.notes}
                      onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                      className="mt-1.5 w-full rounded-[18px] border border-[#d2d2d7] bg-[#f5f5f7]/70 px-4 py-3 text-[14.5px] text-[#1d1d1f] placeholder:text-[#86868b] focus:border-[#0071e3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20 dark:border-white/[0.12] dark:bg-[#18181c] dark:text-[#fafafa] dark:placeholder:text-[#71717a] dark:focus:border-[#2997ff] dark:focus:bg-[#1d1d22]"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-[14px] border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="emil-press flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#0071e3] px-6 text-[15px] font-medium text-white hover:bg-[#0077ed] disabled:opacity-60 dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                  >
                    {submitting
                      ? isFa
                        ? 'در حال ثبت...'
                        : 'Submitting...'
                      : isFa
                        ? 'ارسال درخواست دمو'
                        : 'Submit Request'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
