export interface PageMeta {
  id: string;
  name: string;
  route: string;
  aliases?: string[];
}

export const pages: PageMeta[] = [
  { id: 'landing', name: 'Home', route: '/maple-valley-health' },
  {
    id: 'booking',
    name: 'Booking',
    route: '/book',
    aliases: ['/book/edit/provider', '/book/edit/date-and-time'],
  },
  {
    id: 'booking-contact',
    name: 'Booking Contact Details',
    route: '/book/contact-details',
    aliases: ['/book/edit/contact-details'],
  },
  { id: 'booking-review', name: 'Booking Review', route: '/book/review' },
  { id: 'booking-confirmation', name: 'Booking Confirmation', route: '/book/confirmation' },
  { id: 'test-results', name: 'Test Results', route: '/maple-valley-health/test-results' },
  { id: 'accessibility', name: 'Accessibility', route: '/accessibility' },
];

export const getPageById = (id: string): PageMeta | undefined => {
  return pages.find((page) => page.id === id);
};

export const getPageByRoute = (route: string): PageMeta | undefined => {
  return pages.find(
    (page) =>
      page.route === route ||
      page.route === `/maple-valley-health${route}` ||
      page.aliases?.includes(route),
  );
};
