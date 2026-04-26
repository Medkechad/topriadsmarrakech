'use client';

import { useTranslations } from 'next-intl';

import { whatsappUrl } from '@/lib/env';

/**
 * Persistent floating WhatsApp link, bottom-start so it never collides with
 * the chat widget (which sits bottom-end). Hidden in print.
 */
export function WhatsAppCTA() {
  const t = useTranslations('common');
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('whatsappCTA')}
      className="fixed bottom-5 start-5 z-30 inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-sm font-medium text-white shadow-elevated hover:bg-whatsapp-dark print:hidden"
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="currentColor"
        className="shrink-0"
      >
        <path d="M20.52 3.48A11.88 11.88 0 0012.05 0C5.5 0 .19 5.32.19 11.86c0 2.09.55 4.13 1.6 5.93L0 24l6.36-1.66a11.86 11.86 0 005.69 1.45h.01c6.55 0 11.87-5.32 11.87-11.86 0-3.17-1.23-6.15-3.41-8.45zM12.05 21.6h-.01a9.75 9.75 0 01-4.97-1.36l-.36-.21-3.78.99 1.01-3.68-.23-.38a9.71 9.71 0 01-1.49-5.1c0-5.38 4.39-9.76 9.83-9.76a9.74 9.74 0 016.94 2.87 9.71 9.71 0 012.86 6.92c0 5.38-4.39 9.76-9.8 9.71zm5.36-7.31c-.29-.15-1.74-.86-2.01-.96-.27-.1-.46-.15-.66.15-.2.29-.76.96-.93 1.16-.17.2-.34.22-.63.07-.29-.15-1.23-.45-2.34-1.45-.86-.77-1.45-1.71-1.62-2-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.51-.07-.15-.66-1.59-.91-2.18-.24-.58-.49-.5-.66-.51l-.57-.01c-.2 0-.51.07-.78.37-.27.29-1.02 1-1.02 2.43s1.04 2.83 1.19 3.02c.15.2 2.05 3.13 4.97 4.39.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.12.55-.08 1.7-.69 1.94-1.36.24-.68.24-1.26.17-1.36-.07-.1-.27-.17-.56-.32z" />
      </svg>
      <span className="hidden sm:inline">{t('whatsappCTA')}</span>
    </a>
  );
}
