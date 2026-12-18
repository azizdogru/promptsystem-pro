import { MetadataRoute } from 'next';
import { ALL_ROLES } from '@/data/roles';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || 'https://promptsystem-pro.vercel.app';

  const roleUrls: MetadataRoute.Sitemap = ALL_ROLES.map((role) => ({
    url: `${baseUrl}/${role.slug}`,
    lastModified: new Date('2026-12-18T00:00:00.000Z'),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/about`,
      lastModified: new Date('2026-12-18T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date('2026-12-18T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: new Date('2026-12-18T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date('2026-12-18T00:00:00.000Z'),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    ...roleUrls,
    ...staticRoutes,
  ];
}
