import { useEffect, useRef, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { BRANDYAR_SCREENSHOTS } from '../data/screenshots';
import { pickLocale, type SupportedLocale } from '../i18n/config';
import type { ScreenshotKey } from '../types/brandyar';

interface ProductFrameProps {
  screenshotKey: ScreenshotKey;
  locale: SupportedLocale;
  tone?: 'light' | 'dark';
  allowZoom?: boolean;
  priority?: boolean;
  className?: string;
}

export function ProductFrame({
  screenshotKey,
  locale,
  tone = 'light',
  allowZoom = true,
  priority = false,
  className = '',
}: ProductFrameProps) {
  const asset = BRANDYAR_SCREENSHOTS[screenshotKey];
  const [imgError, setImgError] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const isDark = tone === 'dark';

  useEffect(() => {
    setImgError(false);
  }, [screenshotKey]);

  useEffect(() => {
    if (!zoomOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [zoomOpen]);

  return (
    <>
      <div
        className={`group relative overflow-hidden rounded-[16px] ${
          isDark
            ? 'bg-[#1d1d1f] ring-1 ring-white/12 shadow-[0_1px_2px_rgba(0,0,0,0.4),0_14px_32px_rgba(0,0,0,0.38)]'
            : 'bg-white ring-1 ring-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_12px_28px_rgba(0,0,0,0.06)] dark:bg-[#111114] dark:ring-white/[0.12] dark:shadow-[0_1px_2px_rgba(0,0,0,0.5),0_14px_32px_rgba(0,0,0,0.42)]'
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
              aria-label={pickLocale(asset.title, locale)}
            >
              <img
                key={screenshotKey}
                src={asset.src}
                alt={pickLocale(asset.alt, locale)}
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={priority ? 'high' : undefined}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="emil-swap block h-auto w-full object-cover"
              />
            </button>
          ) : (
            <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-[#f5f5f7] p-8 text-center dark:bg-[#111114]">
              <p className="text-base font-semibold text-[#1d1d1f] dark:text-[#fafafa]">
                {pickLocale(asset.title, locale)}
              </p>
              <p className="font-mono-code mt-1 text-xs text-[#6e6e73] dark:text-[#b4b4bd]">
                {asset.pathLabel}
              </p>
            </div>
          )}

          {allowZoom && !imgError && (
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label={pickLocale(
                {
                  fa: 'بزرگ‌نمایی تصویر',
                  en: 'Inspect full resolution',
                  de: 'In voller Auflösung ansehen',
                  it: 'Visualizza a piena risoluzione',
                  es: 'Ver en resolución completa',
                },
                locale,
              )}
              className="emil-hover-reveal emil-press-sm absolute bottom-3.5 end-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md hover:bg-black/80"
            >
              <Expand className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Centered Lightbox Modal (transform-origin: center, scale 0.96 -> 1) */}
      {zoomOpen && !imgError && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={pickLocale(asset.title, locale)}
          onClick={() => setZoomOpen(false)}
          className="emil-modal-backdrop fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-black/85 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="emil-modal-surface relative max-h-[92vh] w-full max-w-[1380px] overflow-hidden rounded-[16px] bg-[#161617] ring-1 ring-white/15 shadow-[0_2px_4px_rgba(0,0,0,0.4),0_20px_48px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3 text-white">
              <p className="min-w-0 truncate text-sm font-medium">{pickLocale(asset.title, locale)}</p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label={pickLocale(
                  {
                    fa: 'بستن',
                    en: 'Close',
                    de: 'Schließen',
                    it: 'Chiudi',
                    es: 'Cerrar',
                  },
                  locale,
                )}
                className="emil-press-sm inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[calc(92vh-64px)] overflow-auto overscroll-contain bg-white dark:bg-[#09090b]">
              <img
                src={asset.src}
                alt={pickLocale(asset.alt, locale)}
                decoding="async"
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
