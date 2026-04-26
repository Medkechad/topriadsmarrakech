import { Link } from '@/i18n/routing';
import { JsonLd, breadcrumbSchema, type BreadcrumbItem } from '@/components/seo';

export interface BreadcrumbProps {
  /** Ordered items, including the page itself as the last entry. */
  items: BreadcrumbItem[];
  /** When true, omits JSON-LD output (use when a parent already emits it). */
  noJsonLd?: boolean;
}

/**
 * Visible breadcrumb plus matching JSON-LD `BreadcrumbList`. The last item is
 * rendered as static text (current page) and is NOT linked.
 */
export function Breadcrumb({ items, noJsonLd }: BreadcrumbProps) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="text-sm text-dust">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.url}-${index}`} className="flex items-center gap-1.5">
              {isLast ? (
                <span aria-current="page" className="text-cedar">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.url as Parameters<typeof Link>[0]['href']}
                  className="hover:text-cedar"
                >
                  {item.name}
                </Link>
              )}
              {!isLast && (
                <span aria-hidden className="text-cedar/30">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>

      {!noJsonLd && <JsonLd data={breadcrumbSchema(items)} />}
    </nav>
  );
}
