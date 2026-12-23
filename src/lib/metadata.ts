import type { Metadata } from 'next';
import { siteConfig } from '@/lib/constants';

interface PageMetadataOptions {
  /** Page name only. The root layout's template appends the site name. */
  title: string;
  description: string;
  /** Path from the site root, for example "/projects". */
  path: string;
  image?: string;
}

const defaultImage = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Kevin Adu-Poku - Growth Solutions Engineer',
};

/** Gives a page its own canonical URL and share preview. */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: PageMetadataOptions): Metadata {
  const images = [image ?? defaultImage];
  const socialTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images,
    },
  };
}
