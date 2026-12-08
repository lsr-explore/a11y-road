import type { MetadataRoute } from 'next';
import { sitemapPaths } from '@/data/site-map';
import { siteUrl } from '@/data/site-url';

const sitemap = (): MetadataRoute.Sitemap =>
  sitemapPaths.map((route) => ({ url: new URL(route, siteUrl).href }));

export default sitemap;
