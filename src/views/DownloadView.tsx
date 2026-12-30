import {
  Download,
  ExternalLink,
  HardDrive,
  Laptop,
  Network,
  ShieldCheck,
} from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { CLOUD_APP_URL, PLATFORM_META } from '../data/content';
import {
  formatReleaseDate,
  getPlatformInstallerUrl,
} from '../hooks/useBrandyarData';
import {
  pickLocale,
  type LocalizedRecord,
  type RouteId,
  type SupportedLocale,
} from '../i18n/config';
import type { PlatformKey, ReleaseManifest } from '../types/brandyar';

interface DownloadViewProps {
  locale: SupportedLocale;
  release: ReleaseManifest;
  releaseLoading: boolean;
  detectedOS: PlatformKey;
  onNavigate: (routeId: RouteId, hash?: string, targetLocale?: SupportedLocale) => void;
}

const ALL_PLATFORMS: PlatformKey[] = [
  'windows-x86_64',
  'darwin-aarch64',
  'darwin-x86_64',
  'linux-x86_64',
];

const DL = {
  brandDesk: {
    fa: 'نسخه دسکتاپ برندیار',
    en: 'Brandyar Desktop',
    de: 'Brandyar Desktop',
    it: 'Brandyar Desktop',
    es: 'Brandyar Escritorio',
  },
  h1: {
    fa: 'نسخه دسکتاپ سریع و آفلاین برای کامپیوتر شما.',
    en: 'Fast, offline desktop app for your computer.',
    de: 'Schnelle Offline-Desktop-App für Ihren Computer.',
    it: 'App desktop veloce e offline per il tuo computer.',
    es: 'App de escritorio rápida y offline para tu ordenador.',
  },
  sub: {
    fa: 'پلن شروع برای ۱ کاربر روی یک سیستم همیشه رایگان است. وقتی تیم شما به ۱۰ تا ۲۵ نفر رسید، با خرید لایسنس دائمی پرو LAN روی شبکه دفتر هم‌زمان کار کنید.',
    en: 'Start is free forever for 1 user on one computer. When your team needs Office LAN sharing, buy a one-time perpetual Pro (LAN) license for 10 to 25 seats.',
    de: 'Start ist dauerhaft kostenlos für 1 Benutzer auf einem Computer. Für Teams von 10 bis 25 Personen im Büronetzwerk gibt es die dauerhafte Pro (LAN)-Lizenz als Einmalzahlung.',
    it: 'Start è gratis per sempre per 1 utente su un computer. Quando il team cresce fino a 25 persone in ufficio, acquista la licenza perpetua Pro (LAN).',
    es: 'Start es gratis para siempre para 1 usuario en un ordenador. Cuando tu equipo crezca de 10 a 25 personas en oficina, compra la licencia perpetua Pro (LAN).',
  },
  allFiles: {
    fa: 'آرشیو کامل انتشار',
    en: 'All Release Files',
    de: 'Alle Release-Dateien',
    it: 'Tutti i file del rilascio',
    es: 'Todos los archivos',
  },
  allPlatforms: {
    fa: 'تمام سیستم‌عامل‌ها',
    en: 'All Official Platforms',
    de: 'Alle offiziellen Plattformen',
    it: 'Tutte le piattaforme ufficiali',
    es: 'Todas las plataformas oficiales',
  },
  allPlatformsSub: {
    fa: 'فایل‌های نصب رسمی و امضاشده مستقیم از سرور dl.brandyar.com',
    en: 'Direct signed installers fetched live from dl.brandyar.com',
    de: 'Signierte Original-Installer direkt von dl.brandyar.com',
    it: 'Installer ufficiali firmati direttamente da dl.brandyar.com',
    es: 'Instaladores oficiales firmados directamente desde dl.brandyar.com',
  },
  checking: {
    fa: 'در حال بررسی…',
    en: 'Checking…',
    de: 'Wird geprüft…',
    it: 'Verifica…',
    es: 'Comprobando…',
  },
  detected: { fa: 'سیستم شما', en: 'Detected', de: 'Erkannt', it: 'Rilevato', es: 'Detectado' },
  downloadWord: { fa: 'دانلود', en: 'Download', de: 'Herunterladen', it: 'Scarica', es: 'Descargar' },
  notesTitle: {
    fa: 'جزئیات این انتشار',
    en: 'What’s in this release',
    de: 'Neu in dieser Version',
    it: 'Novità di questo rilascio',
    es: 'Novedades de esta versión',
  },
  lanEyebrow: {
    fa: 'کار محلی و شبکه داخلی دفتر',
    en: 'Desktop & Office LAN',
    de: 'Desktop & Büronetzwerk (LAN)',
    it: 'Desktop e Rete d’ufficio (LAN)',
    es: 'Escritorio y Red de Oficina (LAN)',
  },
  lanTitle: {
    fa: 'اجرای کامل روی سیستم شما بدون نیاز به اینترنت',
    en: 'Runs right on your machine',
    de: 'Läuft direkt auf Ihrem Computer',
    it: 'Funziona direttamente sul tuo computer',
    es: 'Funciona directamente en tu equipo',
  },
  pt1: {
    fa: 'ذخیره‌سازی مستقیم روی کامپیوتر خودتان بدون نیاز به نصب سرور جداگانه.',
    en: 'Stores data directly on your computer—no separate server to install.',
    de: 'Speichert Daten lokal auf Ihrem Computer – ohne separate Server-Installation.',
    it: 'Salva i dati direttamente sul tuo computer, senza alcun server da installare.',
    es: 'Guarda los datos en tu ordenador sin necesidad de instalar un servidor aparte.',
  },
  pt2: {
    fa: 'همکاری هم‌زمان ۱۰ تا ۲۵ نفر روی شبکه دفتر با لایسنس دائمی یک‌بار پرداخت پرو LAN (۱ سال آپدیت رایگان، تمدید اختیاری ۲۵٪).',
    en: 'Collaborate over office Wi-Fi or LAN for 10 to 25 seats with a perpetual one-time Pro (LAN) license (1 yr free updates, optional 25% renewal).',
    de: 'Arbeiten Sie mit 10 bis 25 Kollegen live über Büro-WLAN oder LAN mit einer dauerhaften Pro (LAN)-Lizenz (1 Jahr Updates inkl., optional 25 %).',
    it: 'Collabora con 10–25 colleghi su Wi-Fi o rete LAN con una licenza perpetua Pro (LAN) (1 anno di aggiornamenti incl., rinnovo opzionale 25%).',
    es: 'Colabora con 10 a 25 compañeros en red LAN con una licencia perpetua Pro (LAN) (1 año de actualizaciones incl., opcional 25 %).',
  },
  pt3: {
    fa: 'پشتیبان‌گیری در هر زمان و انتقال کامل اطلاعات بین دسکتاپ و کلود.',
    en: 'Local backups anytime, plus full workspace transfer between Desktop and Cloud.',
    de: 'Lokale Backups jederzeit sowie vollständiger Transfer zwischen Desktop und Cloud.',
    it: 'Backup locali in qualsiasi momento e trasferimento completo tra Desktop e Cloud.',
    es: 'Copias de seguridad locales cuando quieras y transferencia completa entre Escritorio y Cloud.',
  },
  tryCloud: {
    fa: 'شروع ۳۰ روز تست رایگان ابری',
    en: 'Try Pro Cloud Free',
    de: 'Cloud 30 Tage kostenlos testen',
    it: 'Prova Cloud gratis 30 giorni',
    es: 'Probar Cloud gratis 30 días',
  },
  lanDocs: {
    fa: 'راهنمای اشتراک شبکه دفتر',
    en: 'Read LAN Setup Docs',
    de: 'LAN-Anleitung lesen',
    it: 'Guida configurazione LAN',
    es: 'Ver guía de red LAN',
  },
};

export function DownloadView({
  locale,
  release,
  releaseLoading,
  detectedOS,
  onNavigate,
}: DownloadViewProps) {
  const isFa = locale === 'fa';
  const t = (rec: LocalizedRecord<string>) => pickLocale(rec, locale);
  const primaryMeta = PLATFORM_META[detectedOS];
  const primaryName = t(primaryMeta.name);
  const primaryUrl = getPlatformInstallerUrl(release, detectedOS);
  const formattedDate = formatReleaseDate(release.pub_date, locale);

  const primaryCtaText =
    locale === 'fa'
      ? `دانلود برای ${primaryName} (v${release.version})`
      : locale === 'de'
        ? `Für ${primaryName} laden (v${release.version})`
        : locale === 'it'
          ? `Scarica per ${primaryName} (v${release.version})`
          : locale === 'es'
            ? `Descargar para ${primaryName} (v${release.version})`
            : `Download for ${primaryName} (v${release.version})`;

  const detectedOsText =
    locale === 'fa'
      ? `تشخیص خودکار سیستم‌عامل: ${primaryName} (${primaryMeta.ext})`
      : locale === 'de'
        ? `Automatisch erkanntes System: ${primaryName} (${primaryMeta.ext})`
        : locale === 'it'
          ? `Sistema operativo rilevato: ${primaryName} (${primaryMeta.ext})`
          : locale === 'es'
            ? `Sistema detectado automáticamente: ${primaryName} (${primaryMeta.ext})`
            : `Auto-detected OS: ${primaryName} (${primaryMeta.ext})`;

  const releaseNotesKicker =
    locale === 'fa'
      ? `یادداشت‌های انتشار · نسخه ${release.version}`
      : locale === 'de'
        ? `Versionshinweise · v${release.version}`
        : locale === 'it'
          ? `Note di rilascio · v${release.version}`
          : locale === 'es'
            ? `Notas de la versión · v${release.version}`
            : `Release Notes · v${release.version}`;

  return (
    <div className="bg-white dark:bg-[#09090b]">
      {/* Calm Dark Desktop Release Hero */}
      <section className="bg-black py-24 text-white dark:border-b dark:border-white/[0.08] dark:bg-[#050507] sm:py-32">
        <div className="mx-auto max-w-[920px] px-5 text-center sm:px-8">
          <p className="text-[13px] font-medium text-[#a1a1a6] tabular-nums">
            <span>{t(DL.brandDesk)}</span>
            <span aria-hidden="true"> · </span>
            <span dir="ltr" className="font-mono-code text-white">
              v{release.version}
            </span>
            <span aria-hidden="true"> · </span>
            <span>{formattedDate}</span>
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl text-[36px] font-semibold leading-[1.08] tracking-tight sm:text-[54px]">
            {t(DL.h1)}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-[1.6] text-[#a1a1a6]">
            {t(DL.sub)}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="emil-press inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#0071e3] px-7 py-3 text-[15px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap tabular-nums">{primaryCtaText}</span>
            </a>

            <a
              href={`https://dl.brandyar.com/${release.version}`}
              target="_blank"
              rel="noopener noreferrer"
              className="emil-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#272729] px-6 py-3 text-[14.5px] font-medium text-white hover:bg-[#333336] dark:bg-white/[0.08] dark:ring-1 dark:ring-white/[0.12] dark:hover:bg-white/[0.14]"
            >
              <span>{t(DL.allFiles)}</span>
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
          </div>

          <p className="mt-4 text-[12.5px] text-[#86868b]">{detectedOsText}</p>
        </div>
      </section>

      {/* All 4 Official Platform Installers */}
      <section className="bg-[#f5f5f7] py-20 dark:bg-[#09090b] sm:py-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[34px]">
                {t(DL.allPlatforms)}
              </h2>
              <p className="mt-2 text-[15px] text-[#6e6e73] dark:text-[#b4b4bd]">
                {t(DL.allPlatformsSub)}
              </p>
            </div>
            <span dir="ltr" className="font-mono-code text-[12.5px] text-[#86868b] tabular-nums dark:text-[#8e8e98]">
              {releaseLoading ? t(DL.checking) : `dl.brandyar.com/${release.version}`}
            </span>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_PLATFORMS.map((platformKey) => {
              const meta = PLATFORM_META[platformKey];
              const url = getPlatformInstallerUrl(release, platformKey);
              const isDetected = platformKey === detectedOS;

              return (
                <div
                  key={platformKey}
                  className={`flex flex-col justify-between rounded-[16px] bg-white p-6 dark:bg-[#111114] ${
                    isDetected
                      ? 'ring-2 ring-[#0071e3] dark:ring-1 dark:ring-white/35'
                      : 'dark:ring-1 dark:ring-white/[0.08]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Laptop className="h-5 w-5 text-[#1d1d1f] dark:text-[#fafafa]" />
                      <span
                        className={`text-[12px] font-medium ${
                          isDetected
                            ? 'text-[#0071e3] dark:text-[#2997ff]'
                            : 'text-[#86868b] dark:text-[#8e8e98]'
                        }`}
                      >
                        {isDetected ? t(DL.detected) : meta.ext}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[18px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                      {t(meta.name)}
                    </h3>
                    <p className="mt-1 text-[13.5px] text-[#6e6e73] dark:text-[#b4b4bd]">{t(meta.arch)}</p>
                    <p className="mt-3 text-[12px] text-[#86868b] dark:text-[#8e8e98]">{t(meta.requirement)}</p>
                  </div>

                  <div className="mt-6">
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`emil-press inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full px-4 text-[13.5px] font-medium ${
                        isDetected
                          ? 'bg-[#0071e3] text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]'
                          : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed] dark:bg-white/[0.08] dark:text-[#fafafa] dark:ring-1 dark:ring-white/[0.08] dark:hover:bg-white/[0.14]'
                      }`}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>
                        {isFa ? `${t(DL.downloadWord)} ${meta.ext}` : `${t(DL.downloadWord)} ${meta.ext}`}
                      </span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Release Notes & Office LAN Info */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[16px] bg-white p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08] lg:col-span-6">
              <p className="text-[12.5px] font-semibold text-[#0071e3] tabular-nums dark:text-[#2997ff]">
                {releaseNotesKicker}
              </p>
              <h3 className="mt-2 text-[22px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {t(DL.notesTitle)}
              </h3>
              <div className="mt-4 whitespace-pre-line rounded-[16px] bg-[#f5f5f7] p-5 text-[14.5px] leading-[1.7] text-[#1d1d1f] dark:bg-[#18181c] dark:text-[#e4e4e7] dark:ring-1 dark:ring-white/[0.06]">
                {release.notes.split(/(https?:\/\/[^\s]+)/g).map((part, idx) =>
                  /^https?:\/\//.test(part) ? (
                    <a
                      key={idx}
                      href={part}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="inline-block break-all font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                    >
                      {part}
                    </a>
                  ) : (
                    <span key={idx}>{part.replace(/\*\*/g, '')}</span>
                  ),
                )}
              </div>
            </div>

            <div className="rounded-[16px] bg-white p-8 dark:bg-[#111114] dark:ring-1 dark:ring-white/[0.08] lg:col-span-6">
              <p className="text-[12.5px] font-semibold text-[#6e6e73] dark:text-[#b4b4bd]">
                {t(DL.lanEyebrow)}
              </p>
              <h3 className="mt-2 text-[22px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {t(DL.lanTitle)}
              </h3>

              <ul className="mt-5 space-y-4 text-[14.5px] leading-relaxed text-[#1d1d1f] dark:text-[#e4e4e7]">
                <li className="flex items-start gap-3">
                  <HardDrive className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                  <span>{t(DL.pt1)}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Network className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                  <span>{t(DL.pt2)}</span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                  <span>{t(DL.pt3)}</span>
                </li>
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-black/[0.06] pt-5 text-[14px] dark:border-white/[0.08]">
                <a
                  href={CLOUD_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                >
                  {t(DL.tryCloud)}
                </a>
                <AppLink
                  locale={locale}
                  routeId="docs-documentation"
                  onNavigate={onNavigate}
                  className="font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]"
                >
                  {t(DL.lanDocs)}
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
