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
    title: 'Review an appointment',
    label: 'List challenge',
    description:
      'Organize the final booking step as a description list and make each edit action easy to identify.',
  },
  {
    href: '/challenges/chart',
    title: 'Compare clinic wait times',
    label: 'Chart challenge',
    description:
      'Present a trend in a bar chart, summarize it in text, and provide exact values in a data table.',
  },
  {
    href: '/challenges/team',
    title: 'Find a care team member',
    label: 'Our Team challenge',
    description:
      'Build a provider directory with descriptive headings, readable cards, and a consistent reading order.',
  },
];

export const challengeLinks = [
  { href: '/challenges', label: 'Challenges overview' },
  ...challenges.map(({ href, label }) => ({ href, label })),
];
