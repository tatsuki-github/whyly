import { SAMPLE_PROBLEMS_SEED } from '@/features/curriculum/data/samples.seed';
import { UNITS_SEED } from '@/features/curriculum/data/units.seed';
import type { MetadataRoute } from 'next';

const SITE_URL = 'https://whyly.dev';
const SITEMAP_LAST_MODIFIED = '2026-12-27';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: SITEMAP_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/practice`,
      lastModified: SITEMAP_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/ask`,
      lastModified: SITEMAP_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/pricing`,
      lastModified: SITEMAP_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/tokutei`,
      lastModified: SITEMAP_LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: SITEMAP_LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: SITEMAP_LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: SITEMAP_LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];

  // Include only units that have at least one active public sample problem (168 junior-high hubs).
  const activeUnitIds = new Set(SAMPLE_PROBLEMS_SEED.map((sample) => sample.unitId));
  const unitEntries: MetadataRoute.Sitemap = UNITS_SEED.filter((unit) =>
    activeUnitIds.has(unit.id),
  ).map((unit) => ({
    url: `${SITE_URL}/u/${unit.id}`,
    lastModified: SITEMAP_LAST_MODIFIED,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const problemEntries: MetadataRoute.Sitemap = SAMPLE_PROBLEMS_SEED.map((sample) => ({
    url: `${SITE_URL}/p/${sample.id}`,
    lastModified: SITEMAP_LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticEntries, ...unitEntries, ...problemEntries];
}
