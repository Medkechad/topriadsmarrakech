import type { ReactElement } from 'react';

import { siteConfig } from '@/lib/env';

/**
 * Reusable JSON-LD emitter. Pass a single schema object or an array of them.
 *
 * Usage:
 *   <JsonLd data={organizationSchema()} />
 *   <JsonLd data={[breadcrumbSchema(...), articleSchema(...)]} />
 */

export interface JsonLdProps {
  data: object | object[];
  /**
   * Optional id used for the script tag. Useful when you want to render the
   * same schema type in multiple places without duplicating inline scripts.
   */
  id?: string;
}

export function JsonLd({ data, id }: JsonLdProps): ReactElement {
  const json = Array.isArray(data) ? data : [data];
  return (
    <script
      type="application/ld+json"
      id={id}
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json.length === 1 ? json[0] : json) }}
    />
  );
}

/* ============================================================
 * Schema builders
 * ============================================================ */

export function organizationSchema(locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteConfig.url}#organization`,
    name: 'Top Riads Marrakech',
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    description:
      'Professional host operating a portfolio of riads in Marrakech, Morocco.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Rue Bab Doukkala, Médina',
      addressLocality: 'Marrakech',
      postalCode: '40000',
      addressCountry: 'MA',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: siteConfig.contactPhone,
        email: siteConfig.contactEmail,
        availableLanguage: ['French', 'English', 'Arabic', 'Spanish'],
      },
    ],
    sameAs: [siteConfig.social.instagram, siteConfig.social.facebook],
    inLanguage: locale,
  } as const;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${siteConfig.url}${item.url}`,
    })),
  } as const;
}

export interface LodgingBusinessInput {
  name: string;
  description: string;
  url: string;
  image: string[];
  priceRange: string;
  address: { street: string; locality: string; postal: string; country: string };
  geo: { lat: number; lng: number };
  ratingValue?: number;
  reviewCount?: number;
  amenities?: string[];
  starRating?: number;
}

export function lodgingBusinessSchema(input: LodgingBusinessInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: input.name,
    description: input.description,
    url: input.url,
    image: input.image,
    priceRange: input.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: input.address.street,
      addressLocality: input.address.locality,
      postalCode: input.address.postal,
      addressCountry: input.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: input.geo.lat,
      longitude: input.geo.lng,
    },
    ...(input.starRating && {
      starRating: { '@type': 'Rating', ratingValue: input.starRating },
    }),
    ...(input.ratingValue &&
      input.reviewCount && {
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: input.ratingValue,
          reviewCount: input.reviewCount,
        },
      }),
    ...(input.amenities && {
      amenityFeature: input.amenities.map((name) => ({
        '@type': 'LocationFeatureSpecification',
        name,
      })),
    }),
    isPartOf: { '@id': `${siteConfig.url}#organization` },
  } as const;
}

export interface ArticleSchemaInput {
  headline: string;
  description: string;
  url: string;
  image: string;
  authorName: string;
  datePublished: string;
  dateModified: string;
  locale: string;
}

export function articleSchema(input: ArticleSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    image: [input.image],
    mainEntityOfPage: input.url,
    inLanguage: input.locale,
    author: { '@type': 'Person', name: input.authorName },
    publisher: {
      '@type': 'Organization',
      name: 'Top Riads Marrakech',
      logo: { '@type': 'ImageObject', url: `${siteConfig.url}/logo.png` },
    },
    datePublished: input.datePublished,
    dateModified: input.dateModified,
  } as const;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function faqPageSchema(entries: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entries.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: { '@type': 'Answer', text: entry.answer },
    })),
  } as const;
}

export function professionalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Top Riads Marrakech — Co-hosting',
    url: `${siteConfig.url}/owners`,
    description:
      'Professional co-hosting and management for riad owners in Marrakech: pricing, photography, guest relations, quality control and accounting.',
    areaServed: { '@type': 'City', name: 'Marrakech' },
    provider: { '@id': `${siteConfig.url}#organization` },
  } as const;
}
