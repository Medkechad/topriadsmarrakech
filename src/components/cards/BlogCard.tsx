import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { Badge } from '@/components/ui';
import { Link } from '@/i18n/routing';
import type { Locale } from '@/i18n/config';
import { estimateReadingMinutes, formatDateForLocale } from '@/lib/format';
import type { BlogPostView } from '@/lib/content/types';

export interface BlogCardProps {
  post: BlogPostView;
  locale: Locale;
}

export function BlogCard({ post, locale }: BlogCardProps) {
  const t = useTranslations();
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-soft transition-shadow hover:shadow-elevated">
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-[16/9] overflow-hidden bg-sand"
      >
        {post.heroImage ? (
          <Image
            src={post.heroImage}
            alt={post.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-dust">
          <Badge tone="gold">{post.category}</Badge>
          <span>•</span>
          <time dateTime={post.publishedAt}>
            {formatDateForLocale(post.publishedAt, locale)}
          </time>
          <span>•</span>
          <span>
            {t('blog.minutesRead', { minutes: estimateReadingMinutes(post.body) })}
          </span>
        </div>
        <h3 className="text-lg text-cedar">
          <Link href={`/blog/${post.slug}`} className="hover:text-brand">
            {post.title}
          </Link>
        </h3>
        <p className="line-clamp-3 text-sm text-dust">{post.excerpt}</p>
        <p className="mt-auto text-sm font-medium text-brand">
          {t('common.readMore')} →
        </p>
      </div>
    </article>
  );
}
