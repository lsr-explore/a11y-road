import type { MetadataRoute } from 'next';

const robots = (): MetadataRoute.Robots => ({
  rules: {
    userAgent: '*',
    allow: '/',
    disallow: ['/api/'],
  },
  sitemap: 'https://a11y-road.vercel.app/sitemap.xml',
});

export default robots;
