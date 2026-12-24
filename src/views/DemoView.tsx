import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, Check } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { CLOUD_APP_URL } from '../data/content';
import { pickLocale, type LocalizedRecord, type RouteId, type SupportedLocale } from '../i18n/config';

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

const DEMO_BULLETS_BY_LOCALE: Record<SupportedLocale, string[]> = {
  fa: [
    'فروش هم‌زمان کالا و خدمات با کسر خودکار انبار و ثبت سند حسابداری دوبل',
    'نمایش محدوده مشاهده داده ۳ سطحی (فرد، دپارتمان، کل سازمان)، کارتابل وظایف و محاسبه خودکار پورسانت پلکانی',
    'راهنمای انتقال اطلاعات و جابه‌جایی دوطرفه بین نسخه آفلاین و ابری',
    'تنظیم مالیات ارزش‌افزوده، سامانه مؤدیان، چک صیادی، تقویم شمسی و درگاه زیبال',
  ],
  en: [
    'Hybrid order cascade into Inventory, Projects & Double-Entry Ledger',
    'Live demonstration of 3-level Row-Level Data Scope (own, department, or all) & Central Tasks Calendar',
    'Guidance on data migration and bidirectional Cloud ↔ Offline transfer',
    'Multi-currency FX, EU VAT, UAE TRN, KSA ZATCA & Stripe/PayPal setup',
  ],
  de: [
    'Durchgängiger Ablauf vom Auftrag in Lager, Projekte und doppelte Buchführung',
    'Live-Demo des 3-Stufen-Datenschutzes (Eigene, Abteilung, Gesamt) & Aufgaben-Kalender',
    'Begleitung bei Datenübernahme und beidseitigem Cloud-↔-Desktop-Transfer',
    'Einrichtung von Mehrwährungen, EU-USt, PEPPOL-E-Rechnung und Stripe/PayPal',
  ],
  it: [
    'Flusso ordini integrato verso Magazzino, Progetti e Contabilità in partita doppia',
    'Demo live della visibilità dati a 3 livelli (Propri, Reparto, Azienda) e Calendario Attività',
    'Supporto per migrazione dati e trasferimento bidirezionale Cloud ↔ Desktop',
    'Configurazione multivaluta, IVA UE, PEPPOL e pagamenti Stripe/PayPal',
  ],
  es: [
    'Flujo de pedidos conectado a Inventario, Proyectos y Contabilidad de partida doble',
    'Demostración en vivo de privacidad en 3 niveles (Propios, Departamento, Empresa) y Calendario de Tareas',
    'Guía de migración de datos y transferencia bidireccional Cloud ↔ Desktop',
    'Configuración de multidivisa, IVA UE, PEPPOL y pasarelas Stripe/PayPal',
  ],
};

export function DemoView({ locale, onNavigate }: DemoViewProps) {
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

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
  const [invalidField, setInvalidField] = useState<'name' | 'email' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setInvalidField(null);

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();

    const toLatinDigits = (value: string) =>
      value
        .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
        .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));

    const normalizedEmail = toLatinDigits(trimmedEmail);
    const normalizedPhone = form.phone.trim() ? toLatinDigits(form.phone.trim()) : undefined;

    if (trimmedName.length < 2) {
      setInvalidField('name');
      setError(
        t({
          fa: 'نام و نام خانوادگی خود را (حداقل ۲ حرف) وارد کنید تا بتوانیم زمان جلسه را هماهنگ کنیم.',
          en: 'Enter your full name (at least 2 characters) so we can address your walkthrough invite.',
          de: 'Bitte geben Sie Ihren vollständigen Namen ein (mindestens 2 Zeichen), damit wir Ihren Termin zuordnen können.',
          it: 'Inserisci il tuo nome completo (almeno 2 caratteri) per poter preparare l’invito alla demo.',
          es: 'Introduce tu nombre completo (al menos 2 caracteres) para coordinar tu demostración.',
        }),
      );
      nameRef.current?.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setInvalidField('email');
      setError(
        t({
          fa: 'نشانی ایمیل معتبر نیست. یک ایمیل کاری مانند name@company.com وارد کنید.',
          en: 'Enter a valid work email address such as name@company.com so we can send your invite.',
          de: 'Bitte geben Sie eine gültige geschäftliche E-Mail-Adresse ein (z. B. name@firma.de).',
          it: 'Inserisci un indirizzo email aziendale valido, ad esempio nome@azienda.it.',
          es: 'Introduce un correo corporativo válido, como nombre@empresa.es.',
        }),
      );
      emailRef.current?.focus();
      return;
    }

    const deploymentLabel =
      form.deployment === 'cloud'
        ? 'Pro Cloud'
        : form.deployment === 'desktop-lan'
          ? 'Desktop Offline / Office LAN'
          : 'Enterprise (Self-Hosted / Custom)';

    const composedNotes = [
      `Locale: ${locale.toUpperCase()}`,
      `Deployment preference: ${deploymentLabel}`,
      form.notes.trim(),
    ]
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
          email: normalizedEmail,
          phone: normalizedPhone,
          city: form.city.trim() || undefined,
          notes: composedNotes,
        }),
      });

      if (!res.ok) {
        setError(
          t({
            fa: 'ثبت درخواست انجام نشد. اطلاعات واردشده را بررسی کنید و دوباره دکمه ارسال را بزنید.',
            en: 'Your request could not be saved. Review your email and try submitting again.',
            de: 'Ihre Anfrage konnte nicht gespeichert werden. Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut.',
            it: 'Impossibile salvare la richiesta. Controlla l’email e riprova.',
            es: 'No se pudo guardar tu solicitud. Revisa el correo e inténtalo de nuevo.',
          }),
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setError(
        t({
          fa: 'اتصال به سرور برقرار نشد. اتصال اینترنت خود را بررسی کرده و دوباره تلاش کنید.',
          en: 'Could not reach the server. Check your internet connection and try submitting again.',
          de: 'Server nicht erreichbar. Bitte prüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.',
          it: 'Impossibile contattare il server. Controlla la connessione internet e riprova.',
          es: 'No se pudo conectar con el servidor. Comprueba tu conexión a internet e inténtalo de nuevo.',
        }),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'mt-1.5 w-full rounded-[10px] border border-[#d2d2d7] bg-[#f5f5f7]/70 px-3.5 py-2.5 text-[16px] sm:text-[14.5px] text-[#1d1d1f] placeholder:text-[#6e6e73] focus:border-[#0071e3] focus:bg-white focus:outline-none dark:border-white/[0.14] dark:bg-[#18181c] dark:text-[#fafafa] dark:placeholder:text-[#8e8e98] dark:focus:border-[#2997ff] dark:focus:bg-[#1d1d22]';

  return (
    <section className="bg-[#f5f5f7] py-20 dark:bg-[#09090b] sm:py-28">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Context Column */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff]">
              {t({
                fa: 'جلسه معرفی زنده و مشاوره راه‌اندازی',
                en: 'Live Demo & Enterprise Consultation',
                de: 'Live-Demo & Enterprise-Beratung',
                it: 'Demo dal vivo e consulenza Enterprise',
                es: 'Demo en vivo y consultoría Enterprise',
              })}
            </p>
            <h1 className="mt-3 text-[34px] font-semibold leading-[1.12] tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[44px]">
              {t({
                fa: 'برندیار را دقیقاً مطابق روند کاری تیم خودتان ببینید.',
                en: 'See Brandyar mapped directly to your workflow.',
                de: 'Erleben Sie Brandyar direkt anhand Ihrer eigenen Abläufe.',
                it: 'Scopri Brandyar configurato sui flussi reali del tuo team.',
                es: 'Ve Brandyar adaptado directamente al flujo de trabajo de tu equipo.',
              })}
            </h1>
            <p className="mt-4 text-[16px] leading-[1.68] text-[#6e6e73] dark:text-[#b4b4bd]">
              {t({
                fa: 'چه قصد شروع با نسخه ابری را داشته باشید، چه کار آفلاین روی شبکه داخلی دفتر یا نصب اختصاصی روی سرور شرکت، جلسه معرفی دقیقاً بر اساس نیاز تیم شما برگزار می‌شود.',
                en: 'Whether launching Pro Cloud, setting up Office LAN, or planning a custom Enterprise deployment, we tailor the walkthrough to your team.',
                de: 'Ob Pro Cloud, Büronetzwerk (LAN) oder individueller Self-Hosted-Betrieb: wir richten die Live-Demo genau nach den Anforderungen Ihres Teams aus.',
                it: 'Che tu voglia avviare Pro Cloud, la Rete d’ufficio (LAN) o una soluzione Enterprise Self-Hosted, personalizziamo la demo sulle esigenze del tuo team.',
                es: 'Tanto si buscas Pro Cloud, Red de oficina (LAN) o un despliegue Self-Hosted a medida, adaptamos la demostración a tu equipo.',
              })}
            </p>

            <ul className="mt-8 space-y-3 border-t border-black/[0.08] pt-7 text-[14.5px] leading-relaxed text-[#1d1d1f] dark:border-white/[0.08] dark:text-[#e4e4e7]">
              {DEMO_BULLETS_BY_LOCALE[locale].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" aria-hidden="true" />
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
                {t({
                  fa: 'دانلود دسکتاپ رایگان',
                  en: 'Download Free Desktop',
                  de: 'Desktop kostenlos laden',
                  it: 'Scarica Desktop gratis',
                  es: 'Descargar Desktop gratis',
                })}
              </AppLink>
              <a
                href={CLOUD_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]"
              >
                {t({
                  fa: 'ورود به نسخه ابری',
                  en: 'Open Pro Cloud',
                  de: 'Pro Cloud öffnen',
                  it: 'Apri Pro Cloud',
                  es: 'Abrir Pro Cloud',
                })}
              </a>
            </div>
          </div>

          {/* Right Form Surface */}
          <div className="lg:col-span-7">
            <div className="rounded-[16px] border border-black/[0.08] bg-white p-8 dark:border-white/[0.08] dark:bg-[#111114] sm:p-10">
              {submitted ? (
                <div className="py-10 text-center" role="status" aria-live="polite">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0071e3]/10 text-[#0071e3] dark:bg-[#2997ff]/15 dark:text-[#2997ff]">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 text-[26px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                    {t({
                      fa: 'درخواست شما ثبت شد',
                      en: 'Your request is confirmed',
                      de: 'Ihre Anfrage ist eingegangen',
                      it: 'Richiesta confermata',
                      es: 'Solicitud confirmada',
                    })}
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#6e6e73] dark:text-[#b4b4bd]">
                    {t({
                      fa: 'تیم برندیار جزئیات درخواست شما را بررسی می‌کند و برای هماهنگی زمان جلسه با شما تماس می‌گیرد.',
                      en: 'The Brandyar team will review your requirements and reach out to schedule your live walkthrough.',
                      de: 'Unser Team prüft Ihre Angaben und meldet sich zeitnah zur Terminabstimmung bei Ihnen.',
                      it: 'Il team Brandyar esaminerà le tue esigenze e ti contatterà per fissare la demo dal vivo.',
                      es: 'El equipo de Brandyar revisará tus requisitos y se pondrá en contacto contigo para agendar la demostración.',
                    })}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <AppLink
                      locale={locale}
                      routeId="home"
                      onNavigate={onNavigate}
                      className="rounded-full bg-[#0071e3] px-6 py-2.5 text-[14px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                    >
                      {t({
                        fa: 'بازگشت به خانه',
                        en: 'Back to Home',
                        de: 'Zur Startseite',
                        it: 'Torna alla home',
                        es: 'Volver al inicio',
                      })}
                    </AppLink>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="text-[22px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                      {t({
                        fa: 'ثبت درخواست دمو',
                        en: 'Schedule a Walkthrough',
                        de: 'Live-Demo vereinbaren',
                        it: 'Prenota una demo guidata',
                        es: 'Agendar una demostración',
                      })}
                    </h2>
                    <p className="mt-1 text-[13.5px] text-[#6e6e73] dark:text-[#b4b4bd]">
                      {t({
                        fa: 'فیلدهای ستاره‌دار الزامی هستند.',
                        en: 'Fields marked with * are required.',
                        de: 'Felder mit * sind Pflichtfelder.',
                        it: 'I campi contrassegnati con * sono obbligatori.',
                        es: 'Los campos marcados con * son obligatorios.',
                      })}
                    </p>
                  </div>

                  <div>
                    <span className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                      {t({
                        fa: 'روش استفاده مورد نظر',
                        en: 'Preferred Deployment',
                        de: 'Gewünschtes Betriebsmodell',
                        it: 'Modalità preferita',
                        es: 'Modalidad preferida',
                      })}
                    </span>
                    <div className="mt-2 inline-flex w-full rounded-[10px] bg-[#e8e8ed]/85 p-1 dark:bg-white/[0.06] dark:ring-1 dark:ring-white/[0.08]">
                      {(
                        [
                          {
                            id: 'cloud',
                            label: t({
                              fa: 'نسخه ابری',
                              en: 'Pro Cloud',
                              de: 'Pro Cloud',
                              it: 'Pro Cloud',
                              es: 'Pro Cloud',
                            }),
                          },
                          {
                            id: 'desktop-lan',
                            label: t({
                              fa: 'دسکتاپ / شبکه دفتر',
                              en: 'Desktop / LAN',
                              de: 'Desktop / LAN',
                              it: 'Desktop / LAN',
                              es: 'Desktop / LAN',
                            }),
                          },
                          {
                            id: 'self-hosted',
                            label: t({
                              fa: 'سرور اختصاصی',
                              en: 'Self-Hosted',
                              de: 'Self-Hosted',
                              it: 'Self-Hosted',
                              es: 'Self-Hosted',
                            }),
                          },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, deployment: opt.id }))}
                          className={`emil-segment flex-1 whitespace-nowrap rounded-[7px] px-3 py-2 text-[13px] font-medium ${
                            form.deployment === opt.id
                              ? 'bg-white text-[#1d1d1f] shadow-xs dark:bg-white/[0.15] dark:text-[#fafafa]'
                              : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]'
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
                        {t({
                          fa: 'نام و نام خانوادگی *',
                          en: 'Full Name *',
                          de: 'Vollständiger Name *',
                          it: 'Nome e cognome *',
                          es: 'Nombre completo *',
                        })}
                      </label>
                      <input
                        ref={nameRef}
                        id="demo-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        aria-invalid={invalidField === 'name'}
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (invalidField === 'name') setInvalidField(null);
                        }}
                        placeholder={t({
                          fa: 'مثال: سارا رضایی…',
                          en: 'Alex Morgan…',
                          de: 'Anna Weber…',
                          it: 'Marco Bianchi…',
                          es: 'Lucía Fernández…',
                        })}
                        className={`${inputBase} ${invalidField === 'name' ? 'border-red-500 dark:border-red-400' : ''}`}
                      />
                    </div>

                    <div>
                      <label htmlFor="demo-company" className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                        {t({
                          fa: 'نام شرکت',
                          en: 'Company',
                          de: 'Unternehmen',
                          it: 'Azienda',
                          es: 'Empresa',
                        })}
                      </label>
                      <input
                        id="demo-company"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        value={form.company}
                        onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                        placeholder={t({
                          fa: 'مثال: سپهر نوین…',
                          en: 'Nordic House Studio…',
                          de: 'Alpenwerk GmbH…',
                          it: 'Studio Milano S.r.l.…',
                          es: 'Estudio Norte S.L.…',
                        })}
                        className={inputBase}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="demo-email" className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                        {t({
                          fa: 'ایمیل کاری *',
                          en: 'Work Email *',
                          de: 'Geschäftliche E-Mail *',
                          it: 'Email aziendale *',
                          es: 'Correo corporativo *',
                        })}
                      </label>
                      <input
                        ref={emailRef}
                        id="demo-email"
                        name="email"
                        type="email"
                        dir="ltr"
                        autoComplete="email"
                        spellCheck={false}
                        required
                        aria-invalid={invalidField === 'email'}
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (invalidField === 'email') setInvalidField(null);
                        }}
                        placeholder={t({
                          fa: 'name@company.com…',
                          en: 'name@company.com…',
                          de: 'name@firma.de…',
                          it: 'nome@azienda.it…',
                          es: 'nombre@empresa.es…',
                        })}
                        className={`${inputBase} ${invalidField === 'email' ? 'border-red-500 dark:border-red-400' : ''}`}
                      />
                    </div>

                    <div>
                      <label htmlFor="demo-phone" className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                        {t({
                          fa: 'شماره تماس',
                          en: 'Phone',
                          de: 'Telefon',
                          it: 'Telefono',
                          es: 'Teléfono',
                        })}
                      </label>
                      <input
                        id="demo-phone"
                        name="tel"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        dir="ltr"
                        value={form.phone}
                        onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                        placeholder={t({
                          fa: '0912…',
                          en: '+1 / +44 / +971…',
                          de: '+49 / +43 / +41…',
                          it: '+39…',
                          es: '+34 / +52…',
                        })}
                        className={inputBase}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="demo-city" className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                      {t({
                        fa: 'شهر',
                        en: 'City / Country',
                        de: 'Stadt / Land',
                        it: 'Città / Paese',
                        es: 'Ciudad / País',
                      })}
                    </label>
                    <input
                      id="demo-city"
                      name="city"
                      type="text"
                      autoComplete="address-level2"
                      value={form.city}
                      onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                      placeholder={t({
                        fa: 'تهران، اصفهان، مشهد…',
                        en: 'London, Berlin, Dubai…',
                        de: 'München, Berlin, Zürich…',
                        it: 'Milano, Roma, Torino…',
                        es: 'Madrid, Barcelona, Valencia…',
                      })}
                      className={inputBase}
                    />
                  </div>

                  <div>
                    <label htmlFor="demo-notes" className="block text-[13px] font-medium text-[#1d1d1f] dark:text-[#e4e4e7]">
                      {t({
                        fa: 'توضیحات یا تعداد کاربران',
                        en: 'Team size & notes',
                        de: 'Teamgröße & Hinweise',
                        it: 'Dimensione team e note',
                        es: 'Tamaño del equipo y notas',
                      })}
                    </label>
                    <textarea
                      id="demo-notes"
                      name="notes"
                      rows={4}
                      value={form.notes}
                      onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                      className="mt-1.5 w-full rounded-[10px] border border-[#d2d2d7] bg-[#f5f5f7]/70 px-3.5 py-2.5 text-[16px] sm:text-[14.5px] text-[#1d1d1f] placeholder:text-[#6e6e73] focus:border-[#0071e3] focus:bg-white focus:outline-none dark:border-white/[0.14] dark:bg-[#18181c] dark:text-[#fafafa] dark:placeholder:text-[#8e8e98] dark:focus:border-[#2997ff] dark:focus:bg-[#1d1d22]"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      aria-live="polite"
                      className="flex items-start gap-2.5 rounded-[10px] border border-red-300 bg-red-50 px-4 py-3 text-[13.5px] font-medium text-red-800 dark:border-red-500/35 dark:bg-red-500/10 dark:text-red-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="emil-press flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#0071e3] px-6 text-[15px] font-medium text-white hover:bg-[#0077ed] disabled:opacity-60 dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
                  >
                    {submitting
                      ? t({
                          fa: 'در حال ثبت…',
                          en: 'Submitting…',
                          de: 'Wird gesendet…',
                          it: 'Invio in corso…',
                          es: 'Enviando…',
                        })
                      : t({
                          fa: 'ارسال درخواست دمو',
                          en: 'Submit Request',
                          de: 'Demo anfragen',
                          it: 'Invia richiesta',
                          es: 'Enviar solicitud',
                        })}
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
