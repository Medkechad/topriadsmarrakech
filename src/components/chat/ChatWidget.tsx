'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import { cn } from '@/lib/utils';

/**
 * Minimal chat widget shell. The full RAG-backed chat is wired up in Step 6;
 * this component reserves the floating UI slot, accepts the panel state and
 * shows a localized "coming soon" message so the layout is testable now.
 */
export function ChatWidget() {
  const t = useTranslations('chat');
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={t('buttonLabel')}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'fixed bottom-5 end-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-brand text-white shadow-elevated',
          'hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-page',
          !open && 'animate-pulse-soft',
          'print:hidden',
        )}
      >
        {open ? (
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
            <path
              d="M3 3l12 12M15 3L3 15"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden fill="currentColor">
            <path d="M12 3C6.48 3 2 6.94 2 11.8c0 1.85.65 3.57 1.76 5.01L3 21l4.43-1.16A11.6 11.6 0 0012 20.6c5.52 0 10-3.94 10-8.8S17.52 3 12 3z" />
          </svg>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={t('title')}
          className="fixed bottom-24 end-5 z-40 flex h-[520px] w-[380px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-cedar/10 bg-white shadow-elevated animate-fade-in md:bottom-24"
        >
          <div className="flex items-center justify-between gap-3 bg-brand px-4 py-3 text-white">
            <div>
              <p className="text-sm font-semibold">{t('title')}</p>
              <p className="text-xs opacity-90">{t('subtitle')}</p>
            </div>
            <button
              type="button"
              aria-label={t('close')}
              onClick={() => setOpen(false)}
              className="inline-flex size-8 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                <path
                  d="M2 2l8 8M10 2L2 10"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div className="flex flex-1 flex-col gap-3 overflow-y-auto bg-page p-4 text-sm">
            <div className="self-start max-w-[80%] rounded-2xl rounded-bl-sm bg-sand px-3 py-2 text-cedar">
              {t('greeting')}
            </div>
            <div className="self-start max-w-[80%] rounded-2xl rounded-bl-sm bg-sand px-3 py-2 text-dust">
              {t('disclaimer')}
            </div>
          </div>

          <div className="border-t border-cedar/10 bg-white p-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder={t('placeholder')}
                disabled
                className="flex-1 rounded-full border border-cedar/15 bg-sand/40 px-3 py-2 text-sm text-cedar placeholder:text-dust"
              />
              <button
                type="button"
                disabled
                className="inline-flex size-9 items-center justify-center rounded-full bg-brand text-white opacity-60"
                aria-label={t('send')}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden fill="currentColor">
                  <path d="M1 7l12-6-3.5 6L13 13z" />
                </svg>
              </button>
            </div>
            <p className="mt-2 text-[10px] uppercase tracking-wider text-dust">
              {t('disclaimer')}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
