/**
 * Content shapes used by the public site. Mirrors the Prisma models from
 * `prisma/schema.prisma` but kept dependency-free so server components can
 * import these without pulling in the Prisma client at build time.
 *
 * Each content table has 4-language columns (_fr/_en/_ar/_es) — see PRD §11.
 * The `LocalizedField` helper expresses that the same logical field exists in
 * all four locales.
 */

import type { Locale } from '@/i18n/config';

export type LocalizedField = Record<Locale, string>;

export interface NeighbourhoodSeed {
  slug: string;
  name: LocalizedField;
  description: LocalizedField;
  seoTitle: LocalizedField;
  seoDescription: LocalizedField;
  lat: number;
  lng: number;
  heroImage: string;
}

export type ServiceTier = 'essential' | 'full' | 'premium';

export interface RiadSeed {
  slug: string;
  ownerId: string;
  neighbourhoodSlug: string;
  address: string;
  lat: number;
  lng: number;
  stars: number;
  tier: ServiceTier;
  heroImage: string;
  images: string[];
  amenities: string[];
  name: LocalizedField;
  tagline: LocalizedField;
  description: LocalizedField;
}

export interface RoomSeed {
  slug: string;
  riadSlug: string;
  name: LocalizedField;
  description: LocalizedField;
  basePricePerNight: number; // EUR
  capacity: number;
  bedConfiguration: string;
  sizeSqm: number;
  amenities: string[];
  images: string[];
}

export interface ReviewSeed {
  riadSlug: string;
  guestName: string;
  rating: number; // 1–5
  comment: string;
  language: Locale;
  approved: boolean;
  createdAt: string; // ISO date
}

export interface BlogPostFaqEntry {
  question: LocalizedField;
  answer: LocalizedField;
}

export interface BlogPostSeed {
  slug: LocalizedField;
  title: LocalizedField;
  excerpt: LocalizedField;
  body: LocalizedField;
  metaDescription: LocalizedField;
  heroImage: string;
  publishedAt: string; // ISO date
  tags: string[];
  category: string;
  authorName: string;
  faq?: BlogPostFaqEntry[];
}

export interface ExperienceSeed {
  slug: string;
  name: LocalizedField;
  description: LocalizedField;
  category: 'wellness' | 'tour' | 'transfer' | 'food';
  price: number; // EUR
  durationMin: number;
  heroImage: string;
}

/* ============================================================
 * Localised projections — what pages actually consume.
 * ============================================================ */

export interface NeighbourhoodView {
  slug: string;
  name: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  lat: number;
  lng: number;
  heroImage: string;
}

export interface RiadView {
  slug: string;
  neighbourhoodSlug: string;
  neighbourhoodName: string;
  address: string;
  lat: number;
  lng: number;
  stars: number;
  tier: ServiceTier;
  heroImage: string;
  images: string[];
  amenities: string[];
  name: string;
  tagline: string;
  description: string;
}

export interface RoomView {
  slug: string;
  riadSlug: string;
  riadName: string;
  riadHeroImage: string;
  neighbourhoodSlug: string;
  neighbourhoodName: string;
  name: string;
  description: string;
  basePricePerNight: number;
  capacity: number;
  bedConfiguration: string;
  sizeSqm: number;
  amenities: string[];
  images: string[];
}

export interface ReviewView {
  guestName: string;
  rating: number;
  comment: string;
  language: Locale;
  riadSlug: string;
  riadName: string;
  createdAt: string;
}

export interface BlogPostView {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  metaDescription: string;
  heroImage: string;
  publishedAt: string;
  tags: string[];
  category: string;
  authorName: string;
  faq?: { question: string; answer: string }[];
}

export interface ExperienceView {
  slug: string;
  name: string;
  description: string;
  category: ExperienceSeed['category'];
  price: number;
  durationMin: number;
  heroImage: string;
}
