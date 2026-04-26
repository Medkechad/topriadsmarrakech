import { getTranslations, setRequestLocale } from 'next-intl/server';

import { isLocale, type Locale } from '@/i18n/config';

export default async function HomePage({
  params,
}: {
  params: { locale: string };
}) {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'home' });
  const tc = await getTranslations({ locale, namespace: 'common' });

  return (
    <main className="container-page section">
      <p className="heading-eyebrow">{tc('siteName')}</p>
      <h1 className="text-display-1 max-w-3xl">{t('heroTitle')}</h1>
      <p className="mt-4 max-w-2xl text-lg text-dust">{t('heroSubtitle')}</p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <span className="badge-gold">{t('trustBadge')}</span>
        <a className="btn-primary" href="#rooms">
          {tc('viewRooms')}
        </a>
        <a className="btn-whatsapp" href="#whatsapp">
          {tc('whatsappCTA')}
        </a>
      </div>

      <div className="mt-16 rounded-2xl border border-cedar/10 bg-sand p-6">
        <p className="text-sm text-dust">
          {tc('comingSoon')} — Step 1 scaffolding complete. Database schema, full pages,
          AI chatbot, admin dashboard and owner portal will be built in subsequent steps
          per the PRD.
        </p>
      </div>
    </main>
  );
}
