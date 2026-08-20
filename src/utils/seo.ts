import type { SEOMeta } from '@/types/index';

const SITE_NAME = 'Rashmi Uprety';
const DEFAULT_DESCRIPTION =
  'Official website of Rashmi Uprety — Actor, Theatre Artist, and Creative Force. Explore her work, plays, and journey.';
const DEFAULT_IMAGE = '/og-image.jpg';
const SITE_URL = import.meta.env.VITE_APP_URL ?? 'https://rashmiuprety.com.np';

/**
 * Build a complete SEO meta object, merging page-level with defaults.
 */
export function buildSEOMeta(partial: Partial<SEOMeta> & { title: string }): SEOMeta {
  return {
    type: 'website',
    description: DEFAULT_DESCRIPTION,
    image: DEFAULT_IMAGE,
    url: SITE_URL,
    noIndex: false,
    ...partial,
    title: partial.title ? `${partial.title} — ${SITE_NAME}` : SITE_NAME,
  };
}

/**
 * Generate JSON-LD structured data for a Person (the actor).
 */
export function generatePersonStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Rashmi Uprety',
    url: SITE_URL,
    jobTitle: 'Actor',
    sameAs: [
      import.meta.env.VITE_INSTAGRAM_URL,
      import.meta.env.VITE_IMDB_URL,
      import.meta.env.VITE_TWITTER_URL,
    ].filter(Boolean),
  };
}

/**
 * Generate canonical URL for a given path.
 */
export function canonicalUrl(path: string): string {
  const base = SITE_URL.replace(/\/$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}
