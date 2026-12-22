import type { MetadataRoute } from 'next';
import { readDb } from '@/lib/cms/db';

export const dynamic = 'force-dynamic';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.smartopticals.ca').replace(
  /\/+$/,
  '',
);

export default function sitemap(): MetadataRoute.Sitemap {
  const db = readDb();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/book-appointment`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/gallery`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  const pageEntries: MetadataRoute.Sitemap = db.pages
    .filter((p) => p.status === 'published' && !p.seo?.robots?.includes('noindex'))
    .map((p) => ({
      url: `${SITE_URL}/${p.slug.replace(/^\/+/, '')}`,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : now,
      changeFrequency: 'monthly' as const,
      priority: p.category === 'eye-exams' || p.category === 'eyewear' ? 0.85 : 0.75,
    }));

  const blogEntries: MetadataRoute.Sitemap = db.blogPosts
    .filter((b) => b.status === 'published' && !b.seo?.robots?.includes('noindex'))
    .map((b) => ({
      url: `${SITE_URL}/blog/${b.slug.replace(/^\/+/, '')}`,
      lastModified: b.updatedAt ? new Date(b.updatedAt) : new Date(b.publishedAt || now),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

  return [...staticEntries, ...pageEntries, ...blogEntries];
}
