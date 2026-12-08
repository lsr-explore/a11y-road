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
    route: '/maple-valley-health/book',
    aliases: [
      '/maple-valley-health/book/edit/provider',
      '/maple-valley-health/book/edit/date-and-time',
    ],
  },
  {
    id: 'booking-contact',
    name: 'Booking Contact Details',
    route: '/maple-valley-health/book/contact-details',
    aliases: ['/maple-valley-health/book/edit/contact-details'],
  },
  { id: 'booking-review', name: 'Booking Review', route: '/maple-valley-health/book/review' },
  {
    id: 'booking-confirmation',
    name: 'Booking Confirmation',
    route: '/maple-valley-health/book/confirmation',
  },
  { id: 'test-results', name: 'Test Results', route: '/maple-valley-health/test-results' },
  { id: 'team', name: 'Our Team', route: '/maple-valley-health/team' },
  { id: 'check-in', name: 'Check in for a visit', route: '/maple-valley-health/check-in' },
  {
    id: 'check-in-motion',
    name: 'Motion and flash variations',
    route: '/maple-valley-health/check-in/variations',
  },
  {
    id: 'check-in-media',
    name: 'Audio and video variations',
    route: '/maple-valley-health/check-in/variations/media',
  },
  {
    id: 'booking-time',
    name: 'Appointment time variations',
    route: '/maple-valley-health/book/variations/visit-time',
  },
  {
    id: 'booking-details',
    name: 'Appointment details variations',
    route: '/maple-valley-health/book/variations/details',
  },
  {
    id: 'booking-navigation',
    name: 'Form navigation variations',
    route: '/maple-valley-health/book/variations/navigation',
  },
];

export const getPageById = (id: string): PageMeta | undefined => {
  return pages.find((page) => page.id === id);
};

export const getPageByRoute = (route: string): PageMeta | undefined => {
  return pages.find((page) => page.route === route || page.aliases?.includes(route));
};
