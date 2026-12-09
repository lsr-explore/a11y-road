import type { PlaybookPhase } from '@/data/accessibility-playbook';

export const mockPlaybookPhase: PlaybookPhase = {
  id: 'manual-testing',
  tagline: 'Can people complete the task?',
  goal: 'Verify that people can complete key tasks.',
  criteria: ['Every control is reachable by keyboard.', 'The primary flow makes sense unseen.'],
  workflow: ['Tab through the page.', 'Check WAVE Structure/Order.'],
  references: [
    {
      label: 'WAVE Help',
      href: 'https://wave.webaim.org/help',
      description: 'Learn how to interpret WAVE findings.',
    },
    {
      label: 'W3C: Reflow',
      href: 'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html',
      description: 'Learn how content should fit at narrow widths.',
    },
  ],
  exploreHref: '/tutorial/testing',
};
