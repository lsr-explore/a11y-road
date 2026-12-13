import type { ReactNode } from 'react';
import type { TutorialPhaseId } from './tutorial-navigation';

export interface PlaybookReference {
  label: string;
  href: string;
  description: string;
}

export interface PlaybookPhase {
  id: TutorialPhaseId;
  tagline?: string;
  goal: ReactNode;
  criteria: ReactNode[];
  workflow: ReactNode[];
  references: PlaybookReference[];
  /** First tutorial page for this phase — target of the card's "Explore" link. */
  exploreHref: string;
}

export const playbookPhaseHrefs: Record<TutorialPhaseId, string> = {
  foundation: '/playbook/what-is-accessibility',
  ideation: '/playbook/user-research',
  design: '/playbook/product-and-design',
  implementation: '/playbook/development',
  'automated-testing': '/playbook/dev-tools',
  'manual-testing': '/playbook/testing',
  feedback: '/playbook/monitoring-and-feedback',
};

export const playbookPhases: PlaybookPhase[] = [
  {
    id: 'foundation',
    tagline: 'Shared understanding',
    goal: 'Everyone shares a baseline: what accessibility is, who it serves, and the standard we are held to.',
    criteria: [
      <>
        Team can name the four <strong>POUR</strong> principles (Perceivable, Operable,
        Understandable, Robust) and knows we target WCAG 2.2 AA.
      </>,
      'Accessibility is treated as a quality attribute, not a checkbox.',
      'The team identifies which accessibility requirements apply to its product. For example, the ADA Title II web rule specifies WCAG 2.1 Level AA for covered state and local government services, while the Revised Section 508 Standards reference WCAG 2.0 Level A and AA for covered technology.',
    ],
    workflow: [
      'Onboard new members with an accessibility + WCAG overview.',
      'Keep the accessibility business case handy when prioritizing features and fixes.',
      "Bookmark the WCAG Quick Reference as the team's shared source of truth.",
    ],
    references: [
      {
        label: 'W3C: Introduction to Web Accessibility',
        href: 'https://www.w3.org/WAI/fundamentals/accessibility-intro/',
        description:
          'An introduction to web accessibility, who it benefits, and how to get started.',
      },
      {
        label: 'WCAG 2.2 Quick Reference',
        href: 'https://www.w3.org/WAI/WCAG22/quickref/',
        description: 'Filter WCAG criteria by conformance level and find relevant techniques.',
      },
      {
        label: 'W3C: Business Case for Digital Accessibility',
        href: 'https://www.w3.org/WAI/business-case/',
        description: 'Connect accessibility work to innovation, market reach, brand, and risk.',
      },
      {
        label: 'U.S. Department of Justice: ADA Title II web rule guide',
        href: 'https://www.ada.gov/resources/small-entity-compliance-guide/',
        description:
          'Practical guidance for U.S. state and local governments covered by the Title II web and mobile app rule.',
      },
      {
        label: 'U.S. Access Board: Revised Section 508 Standards',
        href: 'https://www.access-board.gov/ict/',
        description:
          'Find the Revised Section 508 Standards and related federal accessibility guidance.',
      },
    ],
    exploreHref: playbookPhaseHrefs.foundation,
  },
  {
    id: 'ideation',
    goal: (
      <>
        Include people with disabilities as users from the first idea, so their needs shape{' '}
        <em>what</em> we build — not just validate it later.
      </>
    ),
    criteria: [
      'Personas include assistive-technology users; journey maps include accessibility scenarios (keyboard checkout, 300% zoom).',
      'Every user story\'s acceptance criteria name accessibility explicitly (e.g., "complete the form using only a keyboard; fields labeled for screen readers").',
      "Sprint time is allocated for accessibility — it's part of the feature, not extra.",
    ],
    workflow: [
      'Research early with real AT users (recruit via disability orgs, opt-in from your base, or specialist services); ask about tasks and goals, not their disability.',
      'Fold findings into personas, journey maps, and acceptance criteria.',
      'Treat accessibility bugs like functional bugs.',
    ],
    references: [
      {
        label: 'W3C: Involving Users in Web Accessibility',
        href: 'https://www.w3.org/WAI/planning/involving-users/',
        description:
          'Guidance for involving people with disabilities in design and evaluation throughout a project.',
      },
      {
        label: 'Microsoft Inclusive Design Toolkit',
        href: 'https://inclusive.microsoft.design/',
        description:
          'Methods and practical activities for recognizing exclusion and designing with people who experience it.',
      },
    ],
    exploreHref: playbookPhaseHrefs.ideation,
  },
  {
    id: 'design',
    tagline: 'UX and software design',
    goal: 'Design, development, and testing agree on accessible interactions and document how they should work.',
    criteria: [
      <>
        Check for at least <strong>4.5:1</strong> contrast for regular text and <strong>3:1</strong>{' '}
        for large text and relevant visual cues. Aim for pointer targets at least{' '}
        <strong>24 × 24 CSS pixels</strong> and check the criterion’s spacing and other exceptions.
      </>,
      <>
        Information is never conveyed by color alone (error = icon + color + text); every field has
        a <em>visible</em> label.
      </>,
      'Keyboard interaction is designed: focus order, focus destination on modal open/close and delete, a visible focus indicator.',
      'Design annotations record the agreed heading levels, reading order, link and button semantics, focus behavior, and alt text.',
    ],
    workflow: [
      'Design keyboard-first; specify behavior for modals, menus, tabs, date pickers, and carousels.',
      'Design for screen-reader navigation: heading hierarchy, landmarks, descriptive link/button text.',
      "Build accessibility into the design system — document each component's keyboard behavior and test with AT before adding it.",
    ],
    references: [
      {
        label: 'ARIA Authoring Practices Guide (APG)',
        href: 'https://www.w3.org/WAI/ARIA/apg/',
        description:
          'Patterns and examples for accessible widgets, including keyboard behavior and ARIA semantics.',
      },
      {
        label: 'W3C: Contrast Minimum',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',
        description: 'Check the minimum contrast requirements and exceptions for text.',
      },
      {
        label: 'W3C: Non-text Contrast',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html',
        description:
          'Check contrast requirements for meaningful graphics and visible parts of controls.',
      },
      {
        label: 'W3C: Target Size Minimum',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html',
        description: 'Review minimum pointer target size, spacing, and exceptions.',
      },
      {
        label: 'WebAIM Contrast Checker',
        href: 'https://webaim.org/resources/contrastchecker/',
        description:
          'Calculate a foreground and background color pair’s contrast ratio and compare it with WCAG thresholds.',
      },
      {
        label: 'The A11y Project Checklist',
        href: 'https://www.a11yproject.com/checklist/',
        description: 'Review common accessibility checks for content, design, and interactions.',
      },
    ],
    exploreHref: playbookPhaseHrefs.design,
  },
  {
    id: 'implementation',
    tagline: 'Build it in code',
    goal: 'Fix barriers at the source with semantic HTML, correct ARIA, and sound focus management.',
    criteria: [
      <>
        Native semantic elements used (<code>&lt;button&gt;</code>, <code>&lt;a href&gt;</code>,{' '}
        <code>&lt;input&gt;</code>+<code>&lt;label&gt;</code>, headings, landmarks); one{' '}
        <code>&lt;h1&gt;</code>, no skipped heading levels.
      </>,
      'Every interactive element is reachable and operable by keyboard; focus is never trapped; Tab order matches the visual layout.',
      'ARIA only fills gaps — "no ARIA is better than bad ARIA."',
      'Focus is managed on modal open/close, list-item delete, and dynamic content.',
    ],
    workflow: [
      "Reach for a native element first; use ARIA (labels, live regions, hiding decorative content) only when native isn't enough.",
      'Follow the ARIA APG patterns for custom widgets.',
      <>
        Review PRs for <code>&lt;div&gt;</code>/<code>&lt;span&gt;</code> used where buttons or
        headings belong.
      </>,
    ],
    references: [
      {
        label: 'ARIA Authoring Practices Guide (APG)',
        href: 'https://www.w3.org/WAI/ARIA/apg/',
        description:
          'Patterns and examples for accessible widgets, including keyboard behavior and ARIA semantics.',
      },
      {
        label: 'WebAIM: Keyboard Accessibility',
        href: 'https://webaim.org/techniques/keyboard/',
        description: 'Review keyboard interaction, focus order, and common barriers.',
      },
      {
        label: 'MDN: ARIA',
        href: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA',
        description: 'Look up ARIA roles, states, and properties with practical examples.',
      },
    ],
    exploreHref: playbookPhaseHrefs.implementation,
  },
  {
    id: 'automated-testing',
    tagline: 'Static checks and CI/CD',
    goal: "Let tooling catch structural issues at every layer — editor, component, and end-to-end — so people can spend their time on what tools can't judge.",
    criteria: [
      'Static checks run in the editor and in CI: eslint-plugin-jsx-a11y flags missing labels, alt text, and invalid ARIA before code is rendered.',
      'Component tests include an axe check (vitest-axe); end-to-end flows run Playwright + axe.',
      'If the team uses Storybook, the a11y addon checks every component story.',
      'Automated results are a floor, not a pass — they cannot judge keyboard behavior, focus management, or whether a flow makes sense to a screen reader user.',
    ],
    workflow: [
      'Every PR: lint and the axe checks run; violations are fixed before merge.',
      'Add an axe assertion whenever you add a component or end-to-end test.',
      "Note what the tools didn't cover — keyboard, focus, screen reader behavior — and hand it to manual testing.",
    ],
    references: [
      {
        label: 'W3C: Selecting Web Accessibility Evaluation Tools',
        href: 'https://www.w3.org/WAI/test-evaluate/tools/selecting/',
        description: 'Compare evaluation tools based on what you need to test and how you work.',
      },
      {
        label: 'eslint-plugin-jsx-a11y',
        href: 'https://github.com/jsx-eslint/eslint-plugin-jsx-a11y',
        description:
          'Lint rules that catch common accessibility problems in JSX before the code runs.',
      },
      {
        label: 'Deque axe-core',
        href: 'https://github.com/dequelabs/axe-core',
        description: 'Automated accessibility rules you can run against rendered web content.',
      },
      {
        label: 'vitest-axe',
        href: 'https://github.com/chaance/vitest-axe',
        description: 'Matchers for running axe checks in Vitest component tests.',
      },
      {
        label: 'Playwright Accessibility Testing',
        href: 'https://playwright.dev/docs/accessibility-testing',
        description:
          'Examples of running axe scans against a page or component state in Playwright.',
      },
      {
        label: 'Storybook a11y Addon',
        href: 'https://storybook.js.org/addons/@storybook/addon-a11y',
        description: 'Run accessibility checks against individual component stories.',
      },
    ],
    exploreHref: playbookPhaseHrefs['automated-testing'],
  },
  {
    id: 'manual-testing',
    tagline: 'Can people complete the task?',
    goal: (
      <>
        Verify that people using a keyboard, a screen reader, zoom, or no color can actually{' '}
        <em>complete key tasks</em> — the judgment calls automated tools can't make.
      </>
    ),
    criteria: [
      'Keyboard: every control reachable and operable, visible focus, logical order, focus returns after a modal or delete.',
      'Screen reader: the primary flow makes sense unseen.',
      'Text resizes to 200% without loss of content or functionality. At 320 CSS pixels wide (400% zoom from a 1280 CSS pixel viewport), the layout reflows without page-level horizontal scrolling.',
      'Information is not conveyed by color alone — the page still works in grayscale.',
    ],
    workflow: [
      <>
        <strong>Every PR:</strong> keyboard-test new interactive elements.
      </>,
      <>
        <strong>Every feature:</strong> screen-reader the primary flow; zoom to 200% and 400%; check
        new contrast.
      </>,
      <>
        <strong>Every release:</strong> full keyboard walkthrough + screen-reader key pages +
        browser-extension audit + mobile spot-check.
      </>,
      <>
        <strong>Quick checks</strong> (a few minutes per page):
        <ul>
          <li>Tab through the page — can you reach everything, and is focus always visible?</li>
          <li>
            WAVE Structure/Order — landmarks and headings are logical (H1 → H2 → H3) and the reading
            order matches the visual order.
          </li>
          <li>
            WAVE with Styles off — content still makes sense in source order and nothing important
            is hidden.
          </li>
          <li>
            Grayscale — DevTools Rendering → Emulate vision deficiencies → Achromatopsia (no color).
            Is anything conveyed only by color?
          </li>
          <li>
            Forced colors — DevTools Rendering → Emulate CSS media feature{' '}
            <code>forced-colors: active</code>. Are controls, icons, and focus still visible?
          </li>
          <li>Test one form — are labels connected, and do errors identify the problem?</li>
          <li>Check links — does each link make sense out of context (no "click here")?</li>
        </ul>
      </>,
    ],
    references: [
      {
        label: 'WebAIM: Keyboard Accessibility',
        href: 'https://webaim.org/techniques/keyboard/',
        description: 'Review keyboard interaction, focus order, and common barriers.',
      },
      {
        label: 'WebAIM Screen Reader User Survey',
        href: 'https://webaim.org/projects/screenreadersurvey10/',
        description:
          'Survey results on the screen readers, browsers, and navigation techniques respondents use.',
      },
      {
        label: 'WAVE Help',
        href: 'https://wave.webaim.org/help',
        description:
          'Learn how to interpret WAVE findings and inspect page structure and reading order.',
      },
      {
        label: 'Addy Osmani: Emulate vision deficiencies in DevTools',
        href: 'https://addyosmani.com/blog/emulate-vision-deficiencies-devtools',
        description: 'Walk through simulating color vision differences in Chrome DevTools.',
      },
      {
        label: 'W3C: Reflow',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html',
        description:
          'Learn when content needs to fit a narrow viewport without two-dimensional scrolling.',
      },
      {
        label: 'W3C: Use of Color',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html',
        description: 'Learn when information conveyed by color needs another visible cue.',
      },
    ],
    exploreHref: playbookPhaseHrefs['manual-testing'],
  },
  {
    id: 'feedback',
    tagline: 'Keep it accessible',
    goal: 'Shipping an accessible feature is an achievement; keeping it accessible is a practice. Catch regressions and make barriers easy to report.',
    criteria: [
      'CI treats accessibility violations as blocking build failures — not warnings.',
      'Scheduled production scans with axe flag detectable regressions. If the team tracks Lighthouse scores, a high score can still leave WCAG 2.2 gaps.',
      'An accessible feedback channel exists (footer link, form, or email); reports are triaged at functional-bug priority and acknowledged.',
      'A published accessibility statement lists standards (WCAG 2.2 AA), known limitations, contact, and last-reviewed date.',
    ],
    workflow: [
      'Wire the accessibility test layers into CI as quality gates; handle false positives by suppressing the specific rule with a comment.',
      'After package upgrades, run Playwright tests with axe against staging or production to catch regressions CI may have missed. Schedule production scans and track individual findings over time.',
      'Close the loop on user reports; advocate with metrics to keep investment normal.',
    ],
    references: [
      {
        label: 'W3C: Developing an Accessibility Statement',
        href: 'https://www.w3.org/WAI/planning/statements/',
        description:
          'Guidance for writing an accessibility statement that explains the site’s status and how to report barriers.',
      },
      {
        label: 'Lighthouse CI',
        href: 'https://github.com/GoogleChrome/lighthouse-ci',
        description:
          'Run Lighthouse audits in CI and track their results. A high Lighthouse accessibility score can still leave WCAG 2.2 gaps because the score reflects a limited set of automated checks.',
      },
    ],
    exploreHref: playbookPhaseHrefs.feedback,
  },
];
