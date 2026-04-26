import type { Locale } from '@/i18n/config';
import {
  blogPosts,
  experiences,
  neighbourhoods,
  reviews,
  riads,
  rooms,
} from './data';
import type {
  BlogPostSeed,
  BlogPostView,
  ExperienceView,
  NeighbourhoodView,
  ReviewView,
  RiadView,
  RoomView,
} from './types';

/**
 * Locale-aware repository over the content fixtures. Provides the read API
 * pages need (lists, lookups by slug, simple filters/sort). Designed to be
 * swapped 1:1 for a Prisma-backed implementation in Step 10 — every method
 * is async and accepts plain primitives.
 */

/* ============================================================
 * Helpers
 * ============================================================ */

function projectNeighbourhood(
  n: (typeof neighbourhoods)[number],
  locale: Locale,
): NeighbourhoodView {
  return {
    slug: n.slug,
    name: n.name[locale],
    description: n.description[locale],
    seoTitle: n.seoTitle[locale],
    seoDescription: n.seoDescription[locale],
    lat: n.lat,
    lng: n.lng,
    heroImage: n.heroImage,
  };
}

function projectRiad(r: (typeof riads)[number], locale: Locale): RiadView {
  const n = neighbourhoods.find((x) => x.slug === r.neighbourhoodSlug);
  return {
    slug: r.slug,
    neighbourhoodSlug: r.neighbourhoodSlug,
    neighbourhoodName: n ? n.name[locale] : r.neighbourhoodSlug,
    address: r.address,
    lat: r.lat,
    lng: r.lng,
    stars: r.stars,
    tier: r.tier,
    heroImage: r.heroImage,
    images: r.images,
    amenities: r.amenities,
    name: r.name[locale],
    tagline: r.tagline[locale],
    description: r.description[locale],
  };
}

function projectRoom(room: (typeof rooms)[number], locale: Locale): RoomView {
  const riad = riads.find((r) => r.slug === room.riadSlug);
  const neighbourhood = riad
    ? neighbourhoods.find((n) => n.slug === riad.neighbourhoodSlug)
    : undefined;
  return {
    slug: room.slug,
    riadSlug: room.riadSlug,
    riadName: riad ? riad.name[locale] : room.riadSlug,
    riadHeroImage: riad ? riad.heroImage : room.images[0] ?? '',
    neighbourhoodSlug: riad?.neighbourhoodSlug ?? '',
    neighbourhoodName: neighbourhood ? neighbourhood.name[locale] : '',
    name: room.name[locale],
    description: room.description[locale],
    basePricePerNight: room.basePricePerNight,
    capacity: room.capacity,
    bedConfiguration: room.bedConfiguration,
    sizeSqm: room.sizeSqm,
    amenities: room.amenities,
    images: room.images,
  };
}

function projectReview(rev: (typeof reviews)[number], locale: Locale): ReviewView {
  const riad = riads.find((r) => r.slug === rev.riadSlug);
  return {
    guestName: rev.guestName,
    rating: rev.rating,
    comment: rev.comment,
    language: rev.language,
    riadSlug: rev.riadSlug,
    riadName: riad ? riad.name[locale] : rev.riadSlug,
    createdAt: rev.createdAt,
  };
}

function projectBlogPost(post: BlogPostSeed, locale: Locale): BlogPostView {
  return {
    slug: post.slug[locale],
    title: post.title[locale],
    excerpt: post.excerpt[locale],
    body: post.body[locale],
    metaDescription: post.metaDescription[locale],
    heroImage: post.heroImage,
    publishedAt: post.publishedAt,
    tags: post.tags,
    category: post.category,
    authorName: post.authorName,
    faq: post.faq?.map((entry) => ({
      question: entry.question[locale],
      answer: entry.answer[locale],
    })),
  };
}

function projectExperience(
  exp: (typeof experiences)[number],
  locale: Locale,
): ExperienceView {
  return {
    slug: exp.slug,
    name: exp.name[locale],
    description: exp.description[locale],
    category: exp.category,
    price: exp.price,
    durationMin: exp.durationMin,
    heroImage: exp.heroImage,
  };
}

/* ============================================================
 * Neighbourhoods
 * ============================================================ */

export async function listNeighbourhoods(locale: Locale): Promise<NeighbourhoodView[]> {
  return neighbourhoods.map((n) => projectNeighbourhood(n, locale));
}

export async function getNeighbourhood(
  slug: string,
  locale: Locale,
): Promise<NeighbourhoodView | null> {
  const n = neighbourhoods.find((x) => x.slug === slug);
  return n ? projectNeighbourhood(n, locale) : null;
}

export function listNeighbourhoodSlugs(): string[] {
  return neighbourhoods.map((n) => n.slug);
}

/* ============================================================
 * Riads & rooms
 * ============================================================ */

export async function listRiads(locale: Locale): Promise<RiadView[]> {
  return riads.map((r) => projectRiad(r, locale));
}

export async function getRiad(slug: string, locale: Locale): Promise<RiadView | null> {
  const r = riads.find((x) => x.slug === slug);
  return r ? projectRiad(r, locale) : null;
}

export interface RoomFilters {
  neighbourhood?: string;
  minPrice?: number;
  maxPrice?: number;
  minCapacity?: number;
  amenities?: string[];
  sort?: 'price_asc' | 'price_desc' | 'capacity_desc';
}

export async function listRooms(
  locale: Locale,
  filters: RoomFilters = {},
): Promise<RoomView[]> {
  let result = rooms.map((r) => projectRoom(r, locale));
  if (filters.neighbourhood) {
    result = result.filter((r) => r.neighbourhoodSlug === filters.neighbourhood);
  }
  if (typeof filters.minPrice === 'number') {
    result = result.filter((r) => r.basePricePerNight >= filters.minPrice!);
  }
  if (typeof filters.maxPrice === 'number') {
    result = result.filter((r) => r.basePricePerNight <= filters.maxPrice!);
  }
  if (typeof filters.minCapacity === 'number') {
    result = result.filter((r) => r.capacity >= filters.minCapacity!);
  }
  if (filters.amenities && filters.amenities.length > 0) {
    result = result.filter((r) => filters.amenities!.every((a) => r.amenities.includes(a)));
  }
  switch (filters.sort) {
    case 'price_asc':
      result.sort((a, b) => a.basePricePerNight - b.basePricePerNight);
      break;
    case 'price_desc':
      result.sort((a, b) => b.basePricePerNight - a.basePricePerNight);
      break;
    case 'capacity_desc':
      result.sort((a, b) => b.capacity - a.capacity);
      break;
    default:
      break;
  }
  return result;
}

export async function getRoom(slug: string, locale: Locale): Promise<RoomView | null> {
  const r = rooms.find((x) => x.slug === slug);
  return r ? projectRoom(r, locale) : null;
}

export async function listRoomsByRiad(
  riadSlug: string,
  locale: Locale,
): Promise<RoomView[]> {
  return rooms.filter((r) => r.riadSlug === riadSlug).map((r) => projectRoom(r, locale));
}

export async function listRoomsByNeighbourhood(
  neighbourhoodSlug: string,
  locale: Locale,
): Promise<RoomView[]> {
  const riadSlugs = riads
    .filter((r) => r.neighbourhoodSlug === neighbourhoodSlug)
    .map((r) => r.slug);
  return rooms
    .filter((r) => riadSlugs.includes(r.riadSlug))
    .map((r) => projectRoom(r, locale));
}

export function listRoomSlugs(): string[] {
  return rooms.map((r) => r.slug);
}

export function listRiadSlugs(): string[] {
  return riads.map((r) => r.slug);
}

export function listAllAmenities(): string[] {
  const set = new Set<string>();
  rooms.forEach((r) => r.amenities.forEach((a) => set.add(a)));
  riads.forEach((r) => r.amenities.forEach((a) => set.add(a)));
  return Array.from(set).sort();
}

/* ============================================================
 * Reviews
 * ============================================================ */

export async function listReviews(
  locale: Locale,
  options: { riadSlug?: string; approvedOnly?: boolean; limit?: number } = {},
): Promise<ReviewView[]> {
  let result = reviews.slice();
  if (options.approvedOnly !== false) {
    result = result.filter((r) => r.approved);
  }
  if (options.riadSlug) {
    result = result.filter((r) => r.riadSlug === options.riadSlug);
  }
  result.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  if (typeof options.limit === 'number') {
    result = result.slice(0, options.limit);
  }
  return result.map((r) => projectReview(r, locale));
}

export async function getAggregateRating(
  riadSlug: string,
): Promise<{ ratingValue: number; reviewCount: number } | null> {
  const list = reviews.filter((r) => r.riadSlug === riadSlug && r.approved);
  if (list.length === 0) return null;
  const sum = list.reduce((acc, r) => acc + r.rating, 0);
  return {
    ratingValue: Math.round((sum / list.length) * 10) / 10,
    reviewCount: list.length,
  };
}

/* ============================================================
 * Blog
 * ============================================================ */

export async function listBlogPosts(locale: Locale): Promise<BlogPostView[]> {
  return blogPosts
    .slice()
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
    .map((p) => projectBlogPost(p, locale));
}

export async function getBlogPost(
  slug: string,
  locale: Locale,
): Promise<BlogPostView | null> {
  const p = blogPosts.find((post) => post.slug[locale] === slug);
  return p ? projectBlogPost(p, locale) : null;
}

export function listBlogPostSlugs(locale: Locale): string[] {
  return blogPosts.map((p) => p.slug[locale]);
}

export async function listRelatedBlogPosts(
  current: BlogPostView,
  locale: Locale,
  limit = 2,
): Promise<BlogPostView[]> {
  const all = await listBlogPosts(locale);
  return all
    .filter((p) => p.slug !== current.slug)
    .filter((p) => p.tags.some((t) => current.tags.includes(t)) || p.category === current.category)
    .slice(0, limit);
}

/* ============================================================
 * Experiences
 * ============================================================ */

export async function listExperiences(locale: Locale): Promise<ExperienceView[]> {
  return experiences.map((e) => projectExperience(e, locale));
}

export async function getExperience(
  slug: string,
  locale: Locale,
): Promise<ExperienceView | null> {
  const e = experiences.find((x) => x.slug === slug);
  return e ? projectExperience(e, locale) : null;
}
