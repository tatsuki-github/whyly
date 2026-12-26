import type { MetadataRoute } from 'next';

const SITE_URL = 'https://whyly.dev';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/practice`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/ask`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];
}
