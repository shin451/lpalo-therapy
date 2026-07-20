import type { Metadata } from 'next';
import { SITE_URL, SITE_NAME } from './constants';

interface SEOProps {
  title: string;
  description: string;
  path?: string;
}

export function buildMetadata({ title, description, path = '' }: SEOProps): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    metadataBase: new URL(SITE_URL),
    openGraph: { title, description, url },
    twitter: { card: 'summary_large_image', title, description },
    alternates: { canonical: url },
  };
}
