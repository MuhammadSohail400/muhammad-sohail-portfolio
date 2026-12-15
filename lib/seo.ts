import type { Metadata } from 'next';
import { site } from '@/lib/site';

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

function getSiteUrl(): URL | undefined {
  if (!site.url) return undefined;
  try {
    const url = new URL(site.url);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url : undefined;
  } catch {
    return undefined;
  }
}

export function createPageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const base = getSiteUrl();
  return {
    title,
    description,
    ...(base ? { alternates: { canonical: path } } : {}),
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: `${site.name} — Portfolio`,
      ...(base ? { url: new URL(path, base).toString() } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export function getCanonicalSiteUrl(): URL | undefined {
  return getSiteUrl();
}
