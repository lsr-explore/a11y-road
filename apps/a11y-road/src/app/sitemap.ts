import type { MetadataRoute } from 'next';
import maps from '@/data/criterion-maps.json';
import { siteUrl } from '@/data/site-url';
import { tutorialPages } from '@/data/tutorial-navigation';

const routes = [
  '/',
  '/about',
  '/tutorial',
  ...tutorialPages.flatMap(({ slug, children = [] }) => [
    `/tutorial/${slug}`,
    ...children.map((child) => `/tutorial/${slug}/${child.slug}`),
  ]),
  '/criteria-map',
  ...maps.map(({ id }) => `/criteria-map/${id}`),
];

const sitemap = (): MetadataRoute.Sitemap =>
  routes.map((route) => ({
    url: new URL(route, siteUrl).href,
  }));

export default sitemap;
