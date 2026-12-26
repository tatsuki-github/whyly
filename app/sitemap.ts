import { SAMPLE_PROBLEMS_SEED } from '@/features/curriculum/data/samples.seed';
import type { MetadataRoute } from 'next';

const SITE_URL = 'https://whyly.dev';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = [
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

  const problemEntries: MetadataRoute.Sitemap = SAMPLE_PROBLEMS_SEED.map((sample) => ({
    url: `${SITE_URL}/p/${sample.id}`,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticEntries, ...problemEntries];
}
