'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';

import { Button, Card, CardBody, Input, Textarea } from '@/components/ui';

export function ContactForm() {
  const t = useTranslations('contact');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);

    // The API route is implemented in Step 10. Until then, simulate success
    // so the UI can be exercised end-to-end. We still validate required
    // fields client-side via the `required` attribute.
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmitting(false);
    setStatus('success');
    event.currentTarget.reset();
  };

  return (
    <Card elevation="elevated">
      <CardBody>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label={t('form.name')} name="name" required autoComplete="name" />
          <Input
            label={t('form.email')}
            name="email"
            type="email"
            required
            autoComplete="email"
          />
          <Input
            label={t('form.phone')}
            name="phone"
            type="tel"
            autoComplete="tel"
          />
          <Textarea label={t('form.message')} name="message" required rows={5} />
          <Button type="submit" variant="primary" size="lg" loading={submitting} fullWidth>
            {t('form.submit')}
          </Button>

          {status === 'success' ? (
            <p
              role="status"
              className="rounded-lg bg-teal/10 p-3 text-sm text-teal-dark"
            >
              {t('form.success')}
            </p>
          ) : null}
          {status === 'error' ? (
            <p
              role="status"
              className="rounded-lg bg-brand/10 p-3 text-sm text-brand"
            >
              {t('form.error')}
            </p>
          ) : null}
        </form>
      </CardBody>
    </Card>
  );
}
