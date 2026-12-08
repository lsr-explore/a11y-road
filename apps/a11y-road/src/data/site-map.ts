import { aboutLinks } from '@/components/layout/about-links';
import criteriaMaps from './criterion-maps.json';
import { tutorialPages } from './tutorial-navigation';

interface SitemapLink {
  href: string;
  label: string;
  children?: SitemapLink[];
}

interface SitemapSection {
  title: string;
  links: SitemapLink[];
  noIndex?: boolean;
}

export const sitemapSections: SitemapSection[] = [
  { title: 'A11y Road', links: [{ href: '/', label: 'Home' }, ...aboutLinks] },
  {
    title: 'Accessibility Playbook',
    links: [
      { href: '/tutorial', label: 'Playbook overview' },
      ...tutorialPages.map(({ slug, title, children }) => ({
        href: `/tutorial/${slug}`,
        label: title,
        children: children?.map((child) => ({
          href: `/tutorial/${slug}/${child.slug}`,
          label: child.title,
        })),
      })),
    ],
  },
  {
    title: 'Maple Valley Health demo',
    noIndex: true,
    links: [
      { href: '/maple-valley-health', label: 'Demo home' },
      { href: '/maple-valley-health/team', label: 'Our Team' },
      {
        href: '/maple-valley-health/book',
        label: 'Book an appointment',
        children: [
          { href: '/maple-valley-health/book/variations/visit-time', label: 'Choose a visit time' },
          {
            href: '/maple-valley-health/book/variations/details',
            label: 'Enter and update your details',
          },
          {
            href: '/maple-valley-health/book/variations/navigation',
            label: 'Navigate the booking form',
          },
        ],
      },
      {
        href: '/maple-valley-health/check-in',
        label: 'Check in for a visit',
        children: [
          { href: '/maple-valley-health/check-in/variations', label: 'Check-in variations' },
        ],
      },
      { href: '/maple-valley-health/test-results', label: 'Test results' },
      { href: '/maple-valley-health/a11y-summary', label: 'Accessibility summary' },
    ],
  },
  {
    title: 'Challenges',
    links: [
      { href: '/challenges', label: 'Challenges overview' },
      { href: '/challenges/booking', label: 'Booking challenge' },
    ],
  },
  {
    title: 'WCAG 2.2 Criteria Map',
    links: [
      { href: '/criteria-map', label: 'Criteria map overview' },
      ...criteriaMaps.map(({ id, title }) => ({
        href: `/criteria-map/${id}`,
        label: title,
      })),
    ],
  },
];

export const sitemapPaths = sitemapSections.flatMap(({ links, noIndex }) =>
  noIndex
    ? []
    : links.flatMap(({ href, children = [] }) => [href, ...children.map((link) => link.href)]),
);
