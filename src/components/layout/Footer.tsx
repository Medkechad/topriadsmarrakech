import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/routing';
import { siteConfig, whatsappUrl } from '@/lib/env';

export function Footer() {
  const tNav = useTranslations('nav');
  const tFooter = useTranslations('footer');
  const tCommon = useTranslations('common');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-cedar/10 bg-sand/60 mt-16">
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 font-serif text-lg font-semibold">
              <span
                aria-hidden
                className="inline-flex size-8 items-center justify-center rounded-full bg-brand text-page"
              >
                T
              </span>
              {tCommon('siteName')}
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-dust">{tFooter('tagline')}</p>
            <div className="mt-4 flex flex-col gap-1 text-sm text-cedar/80">
              <a className="hover:text-cedar" href={`mailto:${siteConfig.contactEmail}`}>
                {siteConfig.contactEmail}
              </a>
              <a className="hover:text-cedar" href={`tel:${siteConfig.contactPhone.replace(/\s/g, '')}`}>
                {siteConfig.contactPhone}
              </a>
              <a
                className="hover:text-cedar"
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                {tCommon('whatsappCTA')}
              </a>
            </div>
          </div>

          <FooterColumn title={tFooter('discover')}>
            <FooterLink href="/riads">{tNav('rooms')}</FooterLink>
            <FooterLink href="/neighbourhoods">{tNav('neighbourhoods')}</FooterLink>
            <FooterLink href="/experiences">{tNav('experiences')}</FooterLink>
            <FooterLink href="/blog">{tNav('blog')}</FooterLink>
          </FooterColumn>

          <FooterColumn title={tFooter('guests')}>
            <FooterLink href="/about">{tNav('about')}</FooterLink>
            <FooterLink href="/faq">{tNav('faq')}</FooterLink>
            <FooterLink href="/contact">{tNav('contact')}</FooterLink>
          </FooterColumn>

          <FooterColumn title={tFooter('owners')}>
            <FooterLink href="/owners">{tNav('owners')}</FooterLink>
            <FooterLink href="/legal/privacy">{tFooter('privacy')}</FooterLink>
            <FooterLink href="/legal/terms">{tFooter('terms')}</FooterLink>
            <FooterLink href="/legal/cookies">{tFooter('cookies')}</FooterLink>
          </FooterColumn>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-cedar/10 pt-6 text-xs text-dust md:flex-row md:items-center">
          <p>{tFooter('rights', { year })}</p>
          <div className="flex items-center gap-4">
            <span>{tFooter('social')}</span>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cedar"
              aria-label="Instagram"
            >
              Instagram
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cedar"
              aria-label="Facebook"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">{title}</h3>
      <ul className="mt-3 flex flex-col gap-2 text-sm text-cedar/80">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  // Plain `<a>` to keep this server-component-friendly without next-intl Link wrapper limitations.
  return (
    <li>
      <Link href={href as Parameters<typeof Link>[0]['href']} className="hover:text-cedar">
        {children}
      </Link>
    </li>
  );
}
