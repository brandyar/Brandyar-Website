import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { BRANDYAR_SCREENSHOTS } from '../data/screenshots';
import type { SupportedLocale } from '../i18n/config';
import type { ScreenshotKey } from '../types/brandyar';

interface ProductFrameProps {
  screenshotKey: ScreenshotKey;
  locale: SupportedLocale;
  tone?: 'light' | 'dark';
  allowZoom?: boolean;
  className?: string;
}

export function ProductFrame({
  screenshotKey,
  locale,
  tone = 'light',
  allowZoom = true,
  className = '',
}: ProductFrameProps) {
  const asset = BRANDYAR_SCREENSHOTS[screenshotKey];
  const [imgError, setImgError] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const isDark = tone === 'dark';

  useEffect(() => {
    setImgError(false);
  }, [screenshotKey]);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  return (
    <>
      <div
        className={`group relative overflow-hidden rounded-[20px] ${
          isDark
            ? 'bg-[#1d1d1f] ring-1 ring-white/12 shadow-[0_32px_80px_rgba(0,0,0,0.55)]'
            : 'bg-white ring-1 ring-black/[0.07] shadow-[0_24px_64px_rgba(0,0,0,0.07)] dark:bg-[#111114] dark:ring-white/[0.12] dark:shadow-[0_32px_90px_rgba(0,0,0,0.75)]'
        } ${className}`}
      >
        {/* Ultra-quiet frameless-feel hardware display with blur-masked crossfade */}
        <div className="relative bg-[#f5f5f7] dark:bg-[#111114]">
          {!imgError ? (
            <button
              type="button"
              onClick={() => allowZoom && setZoomOpen(true)}
              className={`block w-full text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3] dark:focus-visible:outline-[#2997ff] ${
                allowZoom ? 'cursor-zoom-in' : 'cursor-default'
              }`}
              aria-label={asset.title[locale]}
            >
              <img
                key={screenshotKey}
                src={asset.src}
                alt={asset.alt[locale]}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="emil-swap block h-auto w-full object-cover"
              />
            </button>
          ) : (
            <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-[#f5f5f7] p-8 text-center dark:bg-[#111114]">
              <p className="text-base font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {asset.title[locale]}
              </p>
              <p className="font-mono-code mt-1 text-xs text-[#6e6e73] dark:text-[#a1a1aa]">
                {asset.pathLabel}
              </p>
            </div>
          )}

          {allowZoom && !imgError && (
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label={locale === 'fa' ? 'بزرگ‌نمایی تصویر' : 'Inspect full resolution'}
              className="emil-hover-reveal emil-press-sm absolute bottom-3.5 end-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md hover:bg-black/80"
            >
              <Expand className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Centered Lightbox Modal (transform-origin: center, scale 0.96 -> 1) */}
      {zoomOpen && !imgError && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={asset.title[locale]}
          onClick={() => setZoomOpen(false)}
          className="emil-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="emil-modal-surface relative max-h-[92vh] w-full max-w-[1380px] overflow-hidden rounded-[20px] bg-[#161617] ring-1 ring-white/15 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 text-white">
              <p className="truncate text-sm font-medium">{asset.title[locale]}</p>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label={locale === 'fa' ? 'بستن' : 'Close'}
                className="emil-press-sm inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[calc(92vh-56px)] overflow-auto bg-white dark:bg-[#09090b]">
              <img
                src={asset.src}
                alt={asset.alt[locale]}
                referrerPolicy="no-referrer"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
