/**
 * Public site configuration values that are safe to read on both server and
 * client. Centralised here so components don't sprinkle `process.env` calls.
 *
 * All values are read from `NEXT_PUBLIC_*` env vars (see `.env.example`) and
 * fall back to sensible defaults so the marketing UI still renders during
 * local development without secrets configured.
 */

export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '+212600000000',
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'hello@topriadsmarrakech.com',
  contactPhone:
    process.env.NEXT_PUBLIC_CONTACT_PHONE ?? '+212 6 00 00 00 00',
  officeAddress:
    process.env.NEXT_PUBLIC_OFFICE_ADDRESS ??
    'Rue Bab Doukkala, Médina, 40000 Marrakech, Maroc',
  social: {
    instagram:
      process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM ??
      'https://instagram.com/topriadsmarrakech',
    facebook:
      process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK ??
      'https://facebook.com/topriadsmarrakech',
  },
} as const;

/**
 * Build a wa.me URL with an optional pre-filled message.
 * The phone number must be in international form, no `+`/spaces — wa.me
 * accepts only digits.
 */
export function whatsappUrl(message?: string): string {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '');
  const base = `https://wa.me/${digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
