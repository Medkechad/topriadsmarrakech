import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Card, CardBody } from '@/components/ui';
import { isLocale, type Locale } from '@/i18n/config';
import { siteConfig, whatsappUrl } from '@/lib/env';
import { localePath } from '@/lib/format';

import { ContactForm } from './contact-form';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  const t = await getTranslations({ locale, namespace: 'contact' });
  return {
    title: t('title'),
    description: t('subtitle'),
    alternates: { canonical: localePath(locale, '/contact') },
  };
}

export default async function ContactPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  setRequestLocale(locale);

  const [t, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'contact' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);

  const channels: { label: string; value: string; href: string }[] = [
    {
      label: t('whatsapp'),
      value: siteConfig.whatsappNumber,
      href: whatsappUrl(),
    },
    {
      label: t('email'),
      value: siteConfig.contactEmail,
      href: `mailto:${siteConfig.contactEmail}`,
    },
    {
      label: t('phone'),
      value: siteConfig.contactPhone,
      href: `tel:${siteConfig.contactPhone.replace(/\s/g, '')}`,
    },
  ];

  return (
    <main className="container-page section">
      <Breadcrumb
        items={[
          { name: tCommon('siteName'), url: '/' },
          { name: t('title'), url: '/contact' },
        ]}
      />
      <header className="mt-6 max-w-3xl">
        <h1 className="text-display-1">{t('title')}</h1>
        <p className="mt-3 text-lg text-dust">{t('subtitle')}</p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
        <section className="space-y-4">
          {channels.map((c) => (
            <Card key={c.label}>
              <CardBody className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wide text-dust">
                    {c.label}
                  </p>
                  <a
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="mt-1 block text-base font-semibold text-cedar hover:text-brand"
                  >
                    {c.value}
                  </a>
                </div>
              </CardBody>
            </Card>
          ))}

          <Card>
            <CardBody className="space-y-3">
              <p className="text-xs uppercase tracking-wide text-dust">
                {t('address')}
              </p>
              <p className="text-cedar">{siteConfig.officeAddress}</p>
              <p className="text-xs uppercase tracking-wide text-dust">
                {t('hours')}
              </p>
              <p className="text-sm text-cedar">{t('hoursValue')}</p>
            </CardBody>
          </Card>

          <div className="overflow-hidden rounded-2xl border border-cedar/10">
            <iframe
              title="Marrakech map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-7.99%2C31.62%2C-7.97%2C31.64&layer=mapnik&marker=31.6295%2C-7.9811"
              className="h-72 w-full"
              loading="lazy"
            />
          </div>
        </section>

        <ContactForm />
      </div>
    </main>
  );
}
