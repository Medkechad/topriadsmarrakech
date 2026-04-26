import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { BlogCard } from '@/components/cards';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Markdown } from '@/components/content/Markdown';
import {
  JsonLd,
  articleSchema,
  breadcrumbSchema,
  faqPageSchema,
} from '@/components/seo';
import { isLocale, locales, type Locale } from '@/i18n/config';
import { getBlogPost, listBlogPostSlugs, listRelatedBlogPosts } from '@/lib/content/repository';
import { siteConfig } from '@/lib/env';
import {
  estimateReadingMinutes,
  formatDateForLocale,
  localePath,
} from '@/lib/format';

interface PageProps {
  params: { locale: string; slug: string };
}

export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return [];
  return listBlogPostSlugs(params.locale).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  const post = await getBlogPost(params.slug, locale);
  if (!post) return {};
  return {
    title: post.title,
    description: post.metaDescription,
    alternates: { canonical: localePath(locale, `/blog/${post.slug}`) },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.metaDescription,
      images: post.heroImage ? [post.heroImage] : undefined,
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  // We intentionally do not call `setRequestLocale` here for posts because
  // the slug itself depends on the locale; the layout has already done it.
  setRequestLocale(locale);

  const post = await getBlogPost(params.slug, locale);
  if (!post) notFound();

  const [tBlog, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'blog' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);

  const related = await listRelatedBlogPosts(post, locale, 2);

  const url = `${siteConfig.url}${localePath(locale, `/blog/${post.slug}`)}`;
  const breadcrumb = breadcrumbSchema([
    { name: tCommon('siteName'), url: localePath(locale, '/') },
    { name: tBlog('listingTitle'), url: localePath(locale, '/blog') },
    { name: post.title, url: localePath(locale, `/blog/${post.slug}`) },
  ]);
  const article = articleSchema({
    headline: post.title,
    description: post.metaDescription,
    url,
    image: post.heroImage,
    authorName: post.authorName,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    locale,
  });
  const schemas: object[] = [breadcrumb, article];
  if (post.faq && post.faq.length > 0) {
    schemas.push(faqPageSchema(post.faq.map((f) => ({ question: f.question, answer: f.answer }))));
  }

  // Suppress unused locales warning
  void locales;

  return (
    <main>
      <article>
        <header className="bg-sand">
          <div className="container-page py-10">
            <Breadcrumb
              items={[
                { name: tCommon('siteName'), url: '/' },
                { name: tBlog('listingTitle'), url: '/blog' },
                { name: post.title, url: `/blog/${post.slug}` },
              ]}
              noJsonLd
            />
            <h1 className="mt-6 max-w-3xl text-display-1">{post.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-dust">
              <span>{tBlog('publishedOn', { date: formatDateForLocale(post.publishedAt, locale) })}</span>
              <span>•</span>
              <span>{tBlog('by', { author: post.authorName })}</span>
              <span>•</span>
              <span>
                {tBlog('minutesRead', { minutes: estimateReadingMinutes(post.body) })}
              </span>
            </div>
          </div>
          {post.heroImage ? (
            <div className="relative mx-auto aspect-[16/8] max-w-6xl overflow-hidden bg-page md:rounded-2xl">
              <Image
                src={post.heroImage}
                alt={post.title}
                fill
                priority
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover"
              />
            </div>
          ) : null}
        </header>

        <div className="container-page section grid gap-12 lg:grid-cols-[1fr_280px]">
          <div className="max-w-2xl">
            <p className="text-lg text-dust">{post.excerpt}</p>
            <div className="mt-8">
              <Markdown>{post.body}</Markdown>
            </div>

            {post.faq && post.faq.length > 0 ? (
              <section className="mt-12">
                <h2 className="text-display-3">FAQ</h2>
                <div className="mt-4 space-y-4">
                  {post.faq.map((entry, i) => (
                    <details
                      key={i}
                      className="group rounded-2xl bg-sand p-5"
                    >
                      <summary className="cursor-pointer list-none font-semibold text-cedar">
                        {entry.question}
                      </summary>
                      <p className="mt-2 text-cedar/80">{entry.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-2xl bg-white p-5 shadow-soft">
              <p className="text-xs uppercase tracking-wide text-dust">
                {post.category}
              </p>
              <p className="mt-3 text-sm text-cedar">
                {tBlog('shareArticle')}
              </p>
              <div className="mt-3 flex gap-2 text-sm text-dust">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-sand px-2.5 py-1">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="bg-sand">
            <div className="container-page section">
              <h2 className="text-display-2">{tBlog('relatedArticles')}</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {related.map((p) => (
                  <BlogCard key={p.slug} post={p} locale={locale} />
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </article>

      <JsonLd data={schemas} id="ld-blog-detail" />
    </main>
  );
}
