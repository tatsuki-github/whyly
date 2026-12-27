import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/sessions/', '/s/', '/history', '/summary'],
    },
    sitemap: 'https://whyly.dev/sitemap.xml',
  };
}
