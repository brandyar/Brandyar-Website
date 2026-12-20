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
import type { RouteId, SupportedLocale } from '../i18n/config';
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

export function DownloadView({
  locale,
  release,
  releaseLoading,
  detectedOS,
  onNavigate,
}: DownloadViewProps) {
  const isFa = locale === 'fa';
  const primaryMeta = PLATFORM_META[detectedOS];
  const primaryUrl = getPlatformInstallerUrl(release, detectedOS);
  const formattedDate = formatReleaseDate(release.pub_date, locale);

  return (
    <div className="bg-white dark:bg-[#09090b]">
      {/* Calm Dark Desktop Release Hero */}
      <section className="bg-black py-24 text-white dark:border-b dark:border-white/[0.08] dark:bg-[#050507] sm:py-32">
        <div className="mx-auto max-w-[920px] px-5 text-center sm:px-8">
          <p className="text-[13px] font-medium text-[#a1a1a6] tabular-nums">
            {isFa ? (
              <>
                <span>نسخه دسکتاپ برندیار</span>
                <span aria-hidden="true"> · </span>
                <span dir="ltr" className="font-mono-code text-white">
                  v{release.version}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{formattedDate}</span>
              </>
            ) : (
              <>
                <span>Brandyar Desktop</span>
                <span aria-hidden="true"> · </span>
                <span className="font-mono-code text-white">v{release.version}</span>
                <span aria-hidden="true"> · </span>
                <span>{formattedDate}</span>
              </>
            )}
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl text-[36px] font-semibold leading-[1.08] tracking-tight sm:text-[54px]">
            {isFa
              ? 'نسخه دسکتاپ سریع و کاملاً آفلاین برای کامپیوتر شما.'
              : 'Fast, 100% Offline Desktop App for Your Computer.'}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-[1.6] text-[#a1a1a6]">
            {isFa
              ? 'نسخه رایگان (Free) برای ۱ کاربر به‌صورت کاملاً آفلاین و بدون نیاز به سرور همیشه رایگان است. برای کار هم‌زمان ۱۰ تا ۲۵ نفر روی شبکه داخلی دفتر می‌توانید لایسنس آفلاین امضاشده پرو (ماهانه یا سالانه) را فعال کنید.'
              : 'Run Free 100% offline for 1 user at zero cost with zero setup. Activate a signed monthly or annual Pro (Offline) license whenever 10 to 25 teammates need real-time Office LAN collaboration.'}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="emil-press inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#0071e3] px-7 py-3 text-[15px] font-medium text-white hover:bg-[#0077ed] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap tabular-nums">
                {isFa
                  ? `دانلود برای ${primaryMeta.name.fa} (v${release.version})`
                  : `Download for ${primaryMeta.name.en} (v${release.version})`}
              </span>
            </a>

            <a
              href={`https://dl.brandyar.com/${release.version}`}
              target="_blank"
              rel="noopener noreferrer"
              className="emil-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#272729] px-6 py-3 text-[14.5px] font-medium text-white hover:bg-[#333336] dark:bg-white/[0.08] dark:ring-1 dark:ring-white/[0.12] dark:hover:bg-white/[0.14]"
            >
              <span>{isFa ? 'آرشیو کامل انتشار' : 'All Release Files'}</span>
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
          </div>

          <p className="mt-4 text-[12.5px] text-[#86868b]">
            {isFa
              ? `تشخیص خودکار سیستم‌عامل: ${primaryMeta.name.fa} (${primaryMeta.ext})`
              : `Auto-detected OS: ${primaryMeta.name.en} (${primaryMeta.ext})`}
          </p>
        </div>
      </section>

      {/* All 4 Official Platform Installers */}
      <section className="bg-[#f5f5f7] py-20 dark:bg-[#09090b] sm:py-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-[28px] font-semibold tracking-tight text-[#1d1d1f] dark:text-[#fafafa] sm:text-[34px]">
                {isFa ? 'تمام سیستم‌عامل‌ها' : 'All Official Platforms'}
              </h2>
              <p className="mt-2 text-[15px] text-[#6e6e73] dark:text-[#b4b4bd]">
                {isFa
                  ? 'فایل‌های نصب رسمی و امضاشده مستقیم از سرور dl.brandyar.com'
                  : 'Direct signed installers fetched live from dl.brandyar.com'}
              </p>
            </div>
            <span dir="ltr" className="font-mono-code text-[12.5px] text-[#86868b] tabular-nums dark:text-[#8e8e98]">
              {releaseLoading ? 'Checking…' : `dl.brandyar.com/${release.version}`}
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
                        {isDetected ? (isFa ? 'سیستم شما' : 'Detected') : meta.ext}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[18px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                      {meta.name[locale]}
                    </h3>
                    <p className="mt-1 text-[13.5px] text-[#6e6e73] dark:text-[#b4b4bd]">{meta.arch[locale]}</p>
                    <p className="mt-3 text-[12px] text-[#86868b] dark:text-[#8e8e98]">{meta.requirement[locale]}</p>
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
                      <span>{isFa ? `دانلود ${meta.ext}` : `Download ${meta.ext}`}</span>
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
                {isFa
                  ? `یادداشت‌های انتشار · نسخه ${release.version}`
                  : `Release Notes · v${release.version}`}
              </p>
              <h3 className="mt-2 text-[22px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'جزئیات این انتشار' : 'What’s in this release'}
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
                {isFa ? 'کار آفلاین و شبکه داخلی دفتر' : 'Offline & Office LAN'}
              </p>
              <h3 className="mt-2 text-[22px] font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {isFa ? 'اجرای کامل روی سیستم شما بدون نیاز به اینترنت' : 'Local-first without compromises'}
              </h3>

              <ul className="mt-5 space-y-4 text-[14.5px] leading-relaxed text-[#1d1d1f] dark:text-[#e4e4e7]">
                <li className="flex items-start gap-3">
                  <HardDrive className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                  <span>
                    {isFa
                      ? 'ذخیره‌سازی سریع و مطمئن روی کامپیوتر خودتان بدون نیاز به نصب هیچ نرم‌افزار یا سرور جانبی.'
                      : 'Built-in local storage on your machine with zero manual setup required.'}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Network className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                  <span>
                    {isFa
                      ? 'همکاری تیمی آفلاین روی وای‌فای یا شبکه داخلی دفتر با لایسنس پرو (آفلاین) — پایه ۱۰ کاربر تا ۲۵ کاربر با پرداخت ماهانه یا سالانه (امضاشده Ed25519).'
                      : 'Offline Office LAN collaboration for 10 to 25 seats with a signed monthly or annual Pro (Offline) license key (Ed25519 / BYL1).'}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
                  <span>
                    {isFa
                      ? 'بکاپ کامل در هر زمان + انتقال ایمن و دوطرفه اطلاعات بین نسخه آفلاین و ابری.'
                      : 'Full local backups anytime plus confirmed Cloud ↔ Offline workspace transfer.'}
                  </span>
                </li>
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-black/[0.06] pt-5 text-[14px] dark:border-white/[0.08]">
                <a
                  href={CLOUD_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0066cc] hover:underline dark:text-[#4aa8ff]"
                >
                  {isFa ? 'شروع ۳۰ روز تست رایگان ابری' : 'Try Pro Cloud Free'}
                </a>
                <AppLink
                  locale={locale}
                  routeId="docs-documentation"
                  onNavigate={onNavigate}
                  className="font-medium text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#b4b4bd] dark:hover:text-[#fafafa]"
                >
                  {isFa ? 'راهنمای اشتراک شبکه دفتر' : 'Read LAN Setup Docs'}
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
