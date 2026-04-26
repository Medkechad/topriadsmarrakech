import { getTranslations, setRequestLocale } from 'next-intl/server';

import { Link } from '@/i18n/routing';
import { Badge, Button, Card, CardBody } from '@/components/ui';
import { isLocale, type Locale } from '@/i18n/config';

/**
 * Step 4 home: exercises the design system + i18n. The full marketing
 * homepage (hero search, featured rooms, neighbourhood cards, testimonials,
 * trust section) is built in Step 5.
 */
export default async function HomePage({
  params,
}: {
  params: { locale: string };
}) {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  setRequestLocale(locale);
  const tHome = await getTranslations({ locale, namespace: 'home' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  return (
    <main className="container-page section">
      <section className="max-w-3xl">
        <p className="heading-eyebrow">{tHome('heroEyebrow')}</p>
        <h1 className="text-display-1">{tHome('heroTitle')}</h1>
        <p className="mt-4 text-lg text-dust">{tHome('heroSubtitle')}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Badge tone="gold">{tHome('trustBadge')}</Badge>
          <Link href="/riads">
            <Button variant="primary">{tCommon('viewRooms')}</Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline">{tCommon('contactUs')}</Button>
          </Link>
        </div>
      </section>

      <section className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {(['host', 'sla', 'quality', 'direct'] as const).map((key) => (
          <Card key={key}>
            <CardBody>
              <h3 className="text-base font-semibold text-cedar">
                {tHome(`trustSection.items.${key}.title`)}
              </h3>
              <p className="mt-2 text-sm text-dust">
                {tHome(`trustSection.items.${key}.desc`)}
              </p>
            </CardBody>
          </Card>
        ))}
      </section>
    </main>
  );
}
