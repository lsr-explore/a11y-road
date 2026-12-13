export type TutorialPhaseId =
  | 'foundation'
  | 'ideation'
  | 'design'
  | 'implementation'
  | 'automated-testing'
  | 'manual-testing'
  | 'feedback';

export type FoundationGroup = 'Basics' | 'Standards' | 'Business & Law' | 'Resources';

export interface TutorialSubPage {
  slug: string;
  title: string;
}

export interface TutorialPage {
  /**
   * Path under /playbook. Usually a single segment; may contain a slash when a
   * page is shown in a different phase than its URL suggests (until the URL refactor).
   */
  slug: string;
  title: string;
  phase: TutorialPhaseId;
  /** Sub-group heading within the Foundation phase. */
  group?: FoundationGroup;
  children?: TutorialSubPage[];
}

export interface TutorialPhase {
  id: TutorialPhaseId;
  number: number;
  title: string;
}

export const tutorialPhases: TutorialPhase[] = [
  { id: 'foundation', number: 1, title: 'Foundation' },
  { id: 'ideation', number: 2, title: 'Ideation & Requirements' },
  { id: 'design', number: 3, title: 'Design' },
  { id: 'implementation', number: 4, title: 'Implementation' },
  { id: 'automated-testing', number: 5, title: 'Automated Testing' },
  { id: 'manual-testing', number: 6, title: 'Manual Testing' },
  { id: 'feedback', number: 7, title: 'Feedback & Monitoring' },
];

export const foundationGroups: FoundationGroup[] = [
  'Basics',
  'Standards',
  'Business & Law',
  'Resources',
];

export const tutorialPages: TutorialPage[] = [
  // 1. Foundation
  {
    slug: 'what-is-accessibility',
    title: 'What Is Web Accessibility?',
    phase: 'foundation',
    group: 'Basics',
  },
  {
    slug: 'people-and-devices',
    title: 'People & Assistive Devices',
    phase: 'foundation',
    group: 'Basics',
    children: [
      { slug: 'screen-readers', title: 'Screen Reader Users' },
      { slug: 'keyboard-only', title: 'Keyboard-Only Users' },
      { slug: 'low-vision', title: 'Low Vision Users' },
      { slug: 'color-vision', title: 'Color Vision Differences' },
      { slug: 'cognitive-and-neurological', title: 'Cognitive & Neurological' },
      { slug: 'deaf-and-hard-of-hearing', title: 'Deaf & Hard of Hearing' },
    ],
  },
  { slug: 'try-it-yourself', title: 'Try It Yourself', phase: 'foundation', group: 'Basics' },
  { slug: 'wcag-overview', title: 'Understanding WCAG', phase: 'foundation', group: 'Standards' },
  { slug: 'wcag-by-example', title: 'WCAG by Example', phase: 'foundation', group: 'Standards' },
  { slug: 'wcag-in-practice', title: 'WCAG in Practice', phase: 'foundation', group: 'Standards' },
  {
    slug: 'business-case',
    title: 'The Business Case',
    phase: 'foundation',
    group: 'Business & Law',
  },
  {
    slug: 'legal-landscape',
    title: 'The Legal Landscape',
    phase: 'foundation',
    group: 'Business & Law',
  },

  {
    slug: 'resources',
    title: 'Accessibility Resources',
    phase: 'foundation',
    group: 'Resources',
  },

  // 2. Ideation & Requirements
  {
    slug: 'user-research',
    title: 'User Research',
    phase: 'ideation',
    children: [{ slug: 'book-an-appointment', title: 'Example: Book an appointment' }],
  },

  // 3. Design
  {
    slug: 'product-and-design',
    title: 'Product & Design',
    phase: 'design',
    children: [{ slug: 'book-an-appointment', title: 'Example: Book an appointment' }],
  },

  // 4. Implementation
  {
    slug: 'development',
    title: 'Development',
    phase: 'implementation',
    children: [{ slug: 'book-an-appointment', title: 'Example: Book an appointment' }],
  },

  { slug: 'time-based-media', title: 'Time-based media', phase: 'implementation' },

  // 5. Automated Testing
  {
    slug: 'dev-tools',
    title: 'Developer Tooling',
    phase: 'automated-testing',
    children: [
      { slug: 'eslint-jsx-a11y', title: 'Static Checks: eslint-plugin-jsx-a11y' },
      { slug: 'vitest-axe', title: 'vitest-axe' },
      { slug: 'playwright-axe', title: 'Playwright + axe' },
      { slug: 'storybook-a11y', title: 'Storybook a11y Addon' },
      { slug: 'book-an-appointment', title: 'Example: Book an appointment' },
    ],
  },

  // 6. Manual Testing
  {
    slug: 'testing',
    title: 'Testing',
    phase: 'manual-testing',
    children: [
      { slug: 'screen-reader-testing', title: 'Screen Reader Testing' },
      { slug: 'book-an-appointment', title: 'Example: Book an appointment' },
    ],
  },
  { slug: 'dev-tools/browser-devtools', title: 'Browser DevTools', phase: 'manual-testing' },

  // 7. Feedback & Monitoring
  {
    slug: 'monitoring-and-feedback',
    title: 'Feedback & Monitoring',
    phase: 'feedback',
    children: [{ slug: 'book-an-appointment', title: 'Example: Book an appointment' }],
  },
];
