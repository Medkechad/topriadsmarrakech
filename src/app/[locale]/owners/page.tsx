import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Badge, Button, Card, CardBody } from '@/components/ui';
import { JsonLd, professionalServiceSchema } from '@/components/seo';
import { isLocale, type Locale } from '@/i18n/config';
import { whatsappUrl } from '@/lib/env';
import { localePath } from '@/lib/format';

const TIER_KEYS = ['essential', 'full', 'premium'] as const;
type TierKey = (typeof TIER_KEYS)[number];

const COMPARISON_ROWS: { key: string; essential: boolean; full: boolean; premium: boolean }[] = [
  { key: 'listing', essential: true, full: true, premium: true },
  { key: 'pricing', essential: true, full: true, premium: true },
  { key: 'availability', essential: true, full: true, premium: true },
  { key: 'guestComms', essential: false, full: true, premium: true },
  { key: 'reviews', essential: false, full: true, premium: true },
  { key: 'monthlyReporting', essential: false, full: true, premium: true },
  { key: 'photography', essential: false, full: false, premium: true },
  { key: 'priorityPlacement', essential: false, full: false, premium: true },
];

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  const t = await getTranslations({ locale, namespace: 'owners' });
  return {
    title: t('title'),
    description: t('subtitle'),
    alternates: { canonical: localePath(locale, '/owners') },
  };
}

export default async function OwnersPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  setRequestLocale(locale);

  const [t, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'owners' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);

  const message = t('ctaTitle');
  const ctaHref = whatsappUrl(message);

  return (
    <main>
      <section className="bg-sand">
        <div className="container-page py-12">
          <Breadcrumb
            items={[
              { name: tCommon('siteName'), url: '/' },
              { name: t('title'), url: '/owners' },
            ]}
            noJsonLd
          />
          <header className="mt-6 max-w-3xl">
            <h1 className="text-display-1">{t('title')}</h1>
            <p className="mt-4 text-lg text-dust">{t('subtitle')}</p>
          </header>
        </div>
      </section>

      <section className="container-page section">
        <h2 className="text-display-2 max-w-2xl">{t('tiersTitle')}</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {TIER_KEYS.map((tier) => {
            const items = t.raw(`tiers.${tier}.items`) as string[];
            const elevated = tier === 'full';
            return (
              <Card
                key={tier}
                elevation={elevated ? 'elevated' : 'soft'}
                className={elevated ? 'border-2 border-brand/40' : undefined}
              >
                <CardBody className="space-y-4">
                  {elevated ? (
                    <Badge tone="brand">{t(`tiers.${tier}.best`)}</Badge>
                  ) : (
                    <p className="text-xs uppercase tracking-wide text-dust">
                      {t(`tiers.${tier}.best`)}
                    </p>
                  )}
                  <h3 className="text-2xl text-cedar">{t(`tiers.${tier}.name`)}</h3>
                  <p className="text-sm font-semibold text-brand">
                    {t(`tiers.${tier}.commission`)}
                  </p>
                  <p className="text-sm text-dust">{t(`tiers.${tier}.owner`)}</p>
                  <ul className="mt-3 space-y-2 text-sm text-cedar">
                    {items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span aria-hidden className="mt-1 text-brand">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardBody>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="bg-sand">
        <div className="container-page section">
          <h2 className="text-display-2">{t('comparison.title')}</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-soft">
            <table className="w-full text-start text-sm">
              <thead className="border-b border-cedar/10 text-cedar">
                <tr>
                  <th className="p-4 text-start">{t('comparison.feature')}</th>
                  <th className="p-4">{t('comparison.essential')}</th>
                  <th className="p-4">{t('comparison.full')}</th>
                  <th className="p-4">{t('comparison.premium')}</th>
                </tr>
              </thead>
              <tbody className="text-cedar/90">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.key} className="border-b border-cedar/5 last:border-none">
                    <td className="p-4 text-start">
                      {ownerComparisonLabel(row.key, locale)}
                    </td>
                    {(['essential', 'full', 'premium'] as TierKey[]).map((tier) => (
                      <td key={tier} className="p-4 text-center">
                        {row[tier] ? <span className="text-brand">✓</span> : <span className="text-cedar/30">—</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="container-page section">
        <Card elevation="elevated">
          <CardBody className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-display-3">{t('ctaTitle')}</h2>
              <p className="mt-3 text-dust">{t('ctaSub')}</p>
            </div>
            <a href={ctaHref} target="_blank" rel="noopener noreferrer">
              <Button variant="whatsapp" size="lg">
                {t('ctaAction')}
              </Button>
            </a>
          </CardBody>
        </Card>
      </section>

      <JsonLd data={professionalServiceSchema()} id="ld-professional-service" />
    </main>
  );
}

function ownerComparisonLabel(key: string, locale: Locale): string {
  const labels: Record<Locale, Record<string, string>> = {
    fr: {
      listing: "Création de l'annonce",
      pricing: 'Optimisation tarifaire',
      availability: 'Synchronisation des disponibilités',
      guestComms: 'Communication WhatsApp avec les invités',
      reviews: 'Gestion des avis',
      monthlyReporting: 'Reporting mensuel',
      photography: 'Photographie professionnelle',
      priorityPlacement: 'Mise en avant prioritaire',
    },
    en: {
      listing: 'Listing creation',
      pricing: 'Pricing optimisation',
      availability: 'Availability sync',
      guestComms: 'WhatsApp guest communication',
      reviews: 'Review management',
      monthlyReporting: 'Monthly reporting',
      photography: 'Professional photography',
      priorityPlacement: 'Priority placement',
    },
    ar: {
      listing: 'إنشاء الإعلان',
      pricing: 'تحسين الأسعار',
      availability: 'مزامنة التوفر',
      guestComms: 'التواصل مع الضيوف عبر واتساب',
      reviews: 'إدارة التقييمات',
      monthlyReporting: 'تقرير شهري',
      photography: 'تصوير احترافي',
      priorityPlacement: 'إبراز الأولوية',
    },
    es: {
      listing: 'Creación del anuncio',
      pricing: 'Optimización de precios',
      availability: 'Sincronización de disponibilidad',
      guestComms: 'Comunicación con huéspedes por WhatsApp',
      reviews: 'Gestión de reseñas',
      monthlyReporting: 'Informe mensual',
      photography: 'Fotografía profesional',
      priorityPlacement: 'Destacado prioritario',
    },
  };
  return labels[locale][key] ?? key;
}
