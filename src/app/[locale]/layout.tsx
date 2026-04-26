import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display, Cairo } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { ChatWidget } from '@/components/chat';
import { Footer, Header } from '@/components/layout';
import { WhatsAppCTA } from '@/components/marketing';
import { JsonLd, organizationSchema } from '@/components/seo';
import { getDirection, isLocale, locales, type Locale } from '@/i18n/config';
import { getSiteUrl } from '@/lib/utils';

import '@/styles/globals.css';

const fontSans = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const fontSerif = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-serif',
});

const fontArabic = Cairo({
  subsets: ['arabic', 'latin'],
  display: 'swap',
  variable: '--font-arabic',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#C1392B',
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const META_TITLES: Record<Locale, string> = {
  fr: "Top Riads Marrakech — Riads d'exception, gérés professionnellement",
  en: 'Top Riads Marrakech — Exceptional riads, professionally managed',
  ar: 'توب رياض مراكش — رياضات استثنائية بإدارة احترافية',
  es: 'Top Riads Marrakech — Riads excepcionales, gestionados profesionalmente',
};

const META_DESCRIPTIONS: Record<Locale, string> = {
  fr: "Top Riads Marrakech opère un portefeuille de riads sélectionnés avec soin. Réservez directement avec l'hôte.",
  en: 'Top Riads Marrakech operates a hand-picked portfolio of riads. Book directly with the host.',
  ar: 'توب رياض مراكش تدير مجموعة مختارة من الرياضات المميزة. احجز مباشرة مع المضيف.',
  es: 'Top Riads Marrakech opera una cartera cuidadosamente seleccionada de riads. Reserve directamente con el anfitrión.',
};

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';

  return {
    metadataBase: new URL(getSiteUrl()),
    title: { default: META_TITLES[locale], template: '%s · Top Riads Marrakech' },
    description: META_DESCRIPTIONS[locale],
    alternates: {
      canonical: locale === 'fr' ? '/' : `/${locale}`,
      languages: {
        fr: '/',
        en: '/en',
        ar: '/ar',
        es: '/es',
        'x-default': '/',
      },
    },
    openGraph: {
      type: 'website',
      locale,
      siteName: 'Top Riads Marrakech',
      title: META_TITLES[locale],
      description: META_DESCRIPTIONS[locale],
    },
    twitter: {
      card: 'summary_large_image',
      title: META_TITLES[locale],
      description: META_DESCRIPTIONS[locale],
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale: Locale = params.locale;

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = getDirection(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${fontSans.variable} ${fontSerif.variable} ${fontArabic.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
          <WhatsAppCTA />
          <ChatWidget />
        </NextIntlClientProvider>
        <JsonLd data={organizationSchema(locale)} id="ld-organization" />
      </body>
    </html>
  );
}
