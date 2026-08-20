import { Helmet } from 'react-helmet-async';

import { canonicalUrl } from '@utils/seo';

import type { SEOMeta } from '@/types/index';

interface SEOProps extends Partial<SEOMeta> {
  title: string;
}

const SITE_NAME = 'Rashmi Uprety';

/**
 * SEO component — wraps React Helmet Async.
 * Place at the top of every page component.
 *
 * @example
 * <SEO title="Filmography" description="Explore Rashmi Uprety's film work." />
 */
export default function SEO({
  title,
  description,
  image = '/og-image.jpg',
  url,
  type = 'website',
  noIndex = false,
}: SEOProps) {
  const fullTitle = `${title} — ${SITE_NAME}`;
  const canonical = url ? canonicalUrl(url) : undefined;

  return (
    <Helmet>
      {/* Primary */}
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {canonical && <link rel="canonical" href={canonical} />}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content={type} />
      {canonical && <meta property="og:url" content={canonical} />}
      {image && <meta property="og:image" content={image} />}
      <meta property="og:site_name" content={SITE_NAME} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      {image && <meta name="twitter:image" content={image} />}
    </Helmet>
  );
}
