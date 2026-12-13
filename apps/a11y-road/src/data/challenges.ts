export const challenges = [
  {
    href: '/challenges/booking',
    title: 'Book an appointment',
    label: 'Booking challenge',
    description:
      'Plan accessibility requirements, test color contrast, and compare two versions of a fictional clinic’s booking form.',
  },
  {
    href: '/challenges/list',
    title: 'Prepare for a clinic visit',
    label: 'List challenge',
    description:
      'Organize what to bring and what to do into semantic lists that are easy to navigate.',
  },
  {
    href: '/challenges/chart',
    title: 'Compare clinic wait times',
    label: 'Chart challenge',
    description:
      'Present a trend in a bar chart, summarize it in text, and provide exact values in a data table.',
  },
];

export const challengeLinks = [
  { href: '/challenges', label: 'Challenges overview' },
  ...challenges.map(({ href, label }) => ({ href, label })),
];
