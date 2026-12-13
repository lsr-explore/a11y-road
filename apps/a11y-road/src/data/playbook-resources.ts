import type { PlaybookReference } from './accessibility-playbook';

interface PlaybookResource extends PlaybookReference {
  creator: string;
}

interface ResourceGroup {
  id: string;
  title: string;
  resources: PlaybookResource[];
}

// Add resources to the relevant topic, including resources that are not cited in a lesson.
export const playbookResourceGroups: ResourceGroup[] = [
  {
    id: 'fundamentals',
    title: 'Accessibility fundamentals and disability',
    resources: [
      {
        label: 'Accessibility Tip of the Week',
        href: 'https://accessiblecommunity.org/tips/',
        creator: 'Accessible Community',
        description: 'Get a practical accessibility tip each week by email or RSS.',
      },
      {
        label: 'Accessibility, Usability, and Inclusion',
        href: 'https://www.w3.org/WAI/fundamentals/accessibility-usability-inclusion/',
        description:
          'Learn how accessibility, usability, and inclusion overlap and what each contributes.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Disability and Health',
        href: 'https://www.who.int/news-room/fact-sheets/detail/disability-and-health',
        description: 'Global disability data and an overview of barriers to health equity.',
        creator: 'World Health Organization',
      },
      {
        label: 'Disability Impacts All of Us',
        href: 'https://www.cdc.gov/disability-and-health/articles-documents/disability-impacts-all-of-us.html',
        description: 'U.S. disability prevalence data with age and disability-type breakdowns.',
        creator: 'Centers for Disease Control and Prevention',
      },
      {
        label: 'Diverse Abilities and Barriers',
        href: 'https://www.w3.org/WAI/people-use-web/abilities-barriers/',
        description: 'Examples of how different abilities and conditions affect web use.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'How People with Disabilities Use the Web',
        href: 'https://www.w3.org/WAI/people-use-web/',
        description:
          'Learn how people with disabilities navigate the web and where they encounter barriers.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'The WebAIM Million (annual report)',
        href: 'https://webaim.org/projects/million/',
        description:
          'Annual automated analysis of common accessibility issues on one million home pages.',
        creator: 'WebAIM',
      },
      {
        label: 'Introduction to Web Accessibility',
        href: 'https://www.w3.org/WAI/fundamentals/accessibility-intro/',
        description:
          'An introduction to web accessibility, who it benefits, and how to get started.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Web Accessibility Perspectives (videos)',
        href: 'https://www.w3.org/WAI/perspective-videos/',
        description:
          'Short videos showing how accessibility features help people in everyday situations.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
    ],
  },
  {
    id: 'standards',
    title: 'Standards and WCAG guidance',
    resources: [
      {
        label: 'ARIA Role Conformance Matrices',
        href: 'https://whatsock.com/training/matrices/',
        creator: 'Bryan Garaventa (WhatSock)',
        description:
          'Look up ARIA role relationships and required or optional attributes, with links to the ARIA specification.',
      },
      {
        label: 'Daily A11y',
        href: 'https://daily-a11y.com/',
        creator: 'ChickenCamp',
        description:
          'Study one WCAG 2.2 success criterion each day with a plain-language explanation, a code example, and a short quiz.',
      },
      {
        label: 'ARIA in HTML',
        href: 'https://www.w3.org/TR/html-aria/',
        description:
          'Check which ARIA roles, states, and properties can be used with HTML elements.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Understanding Success Criterion 1.1.1 (Non-text Content)',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-content',
        description: 'Learn when images and other non-text content need a text alternative.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Understanding Success Criterion 2.4.4 (Link Purpose)',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context',
        description: 'Learn how link text and its context communicate the link’s purpose.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Understanding Success Criterion 3.1.1 (Language of Page)',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/language-of-page',
        description:
          'Learn how declaring a page’s language helps assistive technology pronounce its content.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Understanding WCAG 2.2',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/',
        description:
          'Background, examples, and techniques that explain individual WCAG 2.2 criteria.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Contrast Minimum',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',
        description: 'Check the minimum contrast requirements and exceptions for text.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Non-text Contrast',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html',
        description:
          'Check contrast requirements for meaningful graphics and visible parts of controls.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Reflow',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html',
        description:
          'Learn when content needs to fit a narrow viewport without two-dimensional scrolling.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Target Size Minimum',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html',
        description: 'Review minimum pointer target size, spacing, and exceptions.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Use of Color',
        href: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html',
        description: 'Learn when information conveyed by color needs another visible cue.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'WAI-ARIA',
        href: 'https://www.w3.org/TR/wai-aria/',
        description: 'Reference the specification for accessible roles, states, and properties.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'WCAG 2.2 Map (CC BY-SA 4.0)',
        href: 'https://intopia.digital/wp-content/uploads/2023/12/Intopia-WCAG-2.2-Map-Landscape-version.pdf',
        description: 'Printable visual map that groups WCAG 2.2 criteria by principle and level.',
        creator: 'Intopia',
      },
      {
        label: 'WCAG 2.2 Quick Reference',
        href: 'https://www.w3.org/WAI/WCAG22/quickref/',
        description: 'Filter WCAG criteria by conformance level and find relevant techniques.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Web Content Accessibility Guidelines (WCAG) 2.2',
        href: 'https://www.w3.org/TR/WCAG22/',
        description:
          'The W3C standard with success criteria and conformance requirements for Levels A, AA, and AAA.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: "What's New in WCAG 2.2",
        href: 'https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/',
        description:
          'Review the criteria added in WCAG 2.2 and examples of the barriers they address.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
    ],
  },
  {
    id: 'policy',
    title: 'Business case, law, and policy',
    resources: [
      {
        label: '2024 Web Accessibility Rule',
        href: 'https://www.ada.gov/resources/2024-03-08-web-rule/',
        description:
          'Overview of the U.S. Title II web and mobile app accessibility rule for state and local governments.',
        creator: 'U.S. Department of Justice',
      },
      {
        label: 'Annual Report',
        href: 'https://www.rod-group.com/',
        description: 'Research on disability as a market and the economic case for inclusion.',
        creator: 'The Return on Disability Group',
      },
      {
        label: 'European Accessibility Act',
        href: 'https://ec.europa.eu/social/main.jsp?catId=1202',
        description:
          'European Commission overview of the products and services covered by the European Accessibility Act.',
        creator: 'European Commission',
      },
      {
        label: 'IT Accessibility Laws and Policies',
        href: 'https://www.section508.gov/manage/laws-and-policies/',
        description:
          'Find the laws and policies governing U.S. federal information and communication technology accessibility.',
        creator: 'U.S. General Services Administration',
      },
      {
        label: 'The Billion Dollar Impact of Accessible Design',
        href: 'https://www.forrester.com/report/the-billion-dollar-impact-of-accessible-design/',
        description: 'Research on how accessible design can affect business outcomes.',
        creator: 'Forrester Research',
      },
      {
        label: 'Revised Section 508 Standards',
        href: 'https://www.access-board.gov/ict/',
        description:
          'Find the Revised Section 508 Standards and related federal accessibility guidance.',
        creator: 'U.S. Access Board',
      },
      {
        label: 'ADA Title II web rule guide',
        href: 'https://www.ada.gov/resources/small-entity-compliance-guide/',
        description:
          'Practical guidance for U.S. state and local governments covered by the Title II web and mobile app rule.',
        creator: 'U.S. Department of Justice',
      },
      {
        label: 'Business Case for Digital Accessibility',
        href: 'https://www.w3.org/WAI/business-case/',
        description: 'Connect accessibility work to innovation, market reach, brand, and risk.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'WCAG 2.2 ISO Standard Announcement',
        href: 'https://www.w3.org/WAI/news/2025-10-21/wcag22-iso/',
        description:
          'W3C announcement of the publication of WCAG 2.2 as an international standard.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Web Accessibility Laws and Policies',
        href: 'https://www.w3.org/WAI/policies/',
        description: 'Find accessibility laws and policies by country or region.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
    ],
  },
  {
    id: 'design',
    title: 'Research and inclusive design',
    resources: [
      {
        label: 'Figma Accessibility Plugin',
        href: 'https://www.getstark.co/',
        description:
          'Explore tools for reviewing accessibility in design files, including contrast checks.',
        creator: 'Stark',
      },
      {
        label: 'Inclusive Design Principles',
        href: 'https://inclusivedesignprinciples.info/',
        description:
          'Design principles for accommodating different people, contexts, and ways of interacting.',
        creator: 'Henny Swan, Ian Pouncey, Heydon Pickering, and Léonie Watson',
      },
      {
        label: 'Inclusive Design Research Centre',
        href: 'https://idrc.ocadu.ca/',
        description: 'Research and tools for designing for human diversity.',
        creator: 'Inclusive Design Research Centre at OCAD University',
      },
      {
        label: 'Microsoft Inclusive Design Toolkit',
        href: 'https://inclusive.microsoft.design/',
        description:
          'Methods and practical activities for recognizing exclusion and designing with people who experience it.',
        creator: 'Microsoft',
      },
      {
        label: 'The A11y Project Checklist',
        href: 'https://www.a11yproject.com/checklist/',
        description: 'Review common accessibility checks for content, design, and interactions.',
        creator: 'The A11y Project contributors',
      },
      {
        label: 'Involving Users in Web Accessibility',
        href: 'https://www.w3.org/WAI/planning/involving-users/',
        description:
          'Guidance for involving people with disabilities in design and evaluation throughout a project.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'WebAIM Contrast Checker',
        href: 'https://webaim.org/resources/contrastchecker/',
        description:
          'Calculate a foreground and background color pair’s contrast ratio and compare it with WCAG thresholds.',
        creator: 'WebAIM',
      },
    ],
  },
  {
    id: 'implementation',
    title: 'Implementation and content',
    resources: [
      {
        label: 'Accessible Component Patterns',
        href: 'https://www.scottohara.me/',
        description: 'Articles and examples on accessible HTML and custom component behavior.',
        creator: 'Scott O’Hara',
      },
      {
        label: 'ARIA Authoring Practices Guide (APG)',
        href: 'https://www.w3.org/WAI/ARIA/apg/',
        description:
          'Patterns and examples for accessible widgets, including keyboard behavior and ARIA semantics.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'ARIA Examples',
        href: 'https://dequeuniversity.com/library/',
        description: 'Explore code examples for accessible components and content patterns.',
        creator: 'Deque Systems',
      },
      {
        label: 'Captions and transcripts video example',
        href: 'https://www.youtube.com/watch?v=FWvRs9nqGt0',
        description: 'Compare captions and transcripts with the spoken content.',
        creator: 'Creator unverified',
      },
      {
        label: 'Complex Images',
        href: 'https://www.w3.org/WAI/tutorials/images/complex/',
        description:
          'Provide short and detailed text equivalents for charts and other complex images.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Content Structure',
        href: 'https://www.w3.org/WAI/tutorials/page-structure/content/',
        description: 'Use semantic HTML for lists, paragraphs, and other page content.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'ARIA',
        href: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA',
        description: 'Look up ARIA roles, states, and properties with practical examples.',
        creator: 'MDN contributors',
      },
      {
        label: 'Semantic Structure',
        href: 'https://webaim.org/techniques/semanticstructure/',
        description:
          'Use headings, lists, and other semantic elements to communicate page structure.',
        creator: 'WebAIM',
      },
      {
        label: 'Sign-language interpretation video example',
        href: 'https://www.youtube.com/watch?v=MRy2-eheMGw',
        description: 'Check which parts of the spoken content the interpretation covers.',
        creator: 'Creator unverified',
      },
      {
        label: 'Tables with Two Headers',
        href: 'https://www.w3.org/WAI/tutorials/tables/two-headers/',
        description: 'Associate data cells with their row and column headers.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Writing Good Alt Text',
        href: 'https://www.deque.com/blog/great-alt-text-introduction/',
        description: 'Examples of choosing useful alternative text for different kinds of images.',
        creator: 'Deque Systems',
      },
    ],
  },
  {
    id: 'automated',
    title: 'Automated testing and developer tools',
    resources: [
      {
        label: 'axe DevTools Extension',
        href: 'https://www.deque.com/axe/devtools/',
        description:
          'Browser extension for scanning rendered pages for common accessibility issues.',
        creator: 'Deque Systems',
      },
      {
        label: 'Deque axe-core',
        href: 'https://github.com/dequelabs/axe-core',
        description: 'Automated accessibility rules you can run against rendered web content.',
        creator: 'Deque Systems',
      },
      {
        label: 'eslint-plugin-jsx-a11y',
        href: 'https://github.com/jsx-eslint/eslint-plugin-jsx-a11y',
        description:
          'Lint rules that catch common accessibility problems in JSX before the code runs.',
        creator: 'jsx-eslint contributors',
      },
      {
        label: 'Intopia Web Accessibility Skill',
        href: 'https://github.com/Intopia/intopia-web-accessibility-skill/',
        description: 'Guidance for coding agents that build and review accessible web interfaces.',
        creator: 'Intopia',
      },
      {
        label: 'Playwright Accessibility Testing',
        href: 'https://playwright.dev/docs/accessibility-testing',
        description:
          'Examples of running axe scans against a page or component state in Playwright.',
        creator: 'Microsoft and Playwright contributors',
      },
      {
        label: 'Storybook a11y Addon',
        href: 'https://storybook.js.org/addons/@storybook/addon-a11y',
        description: 'Run accessibility checks against individual component stories.',
        creator: 'Storybook contributors',
      },
      {
        label: 'Vercel React Best Practices',
        href: 'https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices',
        description: 'Implementation and performance guidance for React and Next.js projects.',
        creator: 'Vercel',
      },
      {
        label: 'Vercel Web Design Guidelines',
        href: 'https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines',
        description: 'A UI review skill that covers accessibility and interaction design.',
        creator: 'Vercel',
      },
      {
        label: 'vitest-axe',
        href: 'https://github.com/chaance/vitest-axe',
        description: 'Matchers for running axe checks in Vitest component tests.',
        creator: 'Chance Strickland and vitest-axe contributors',
      },
      {
        label: 'Selecting Web Accessibility Evaluation Tools',
        href: 'https://www.w3.org/WAI/test-evaluate/tools/selecting/',
        description: 'Compare evaluation tools based on what you need to test and how you work.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
    ],
  },
  {
    id: 'manual',
    title: 'Manual testing and assistive technology',
    resources: [
      {
        label: 'JavaScript Bookmarklets for Accessibility Testing',
        href: 'https://pauljadam.com/bookmarklets/',
        creator: 'Paul J. Adam',
        description:
          'Inspect headings, forms, tables, ARIA, and other accessibility features on the page using browser bookmarklets.',
      },
      {
        label: 'Ta11y',
        href: 'https://www.ta11y.org/en/',
        creator: 'Accessible Community and volunteers',
        description:
          'Use step-by-step evaluations and learning guides for websites, social media, events, facilities, and organizational practices.',
      },
      {
        label: 'Emulate vision deficiencies in DevTools',
        href: 'https://addyosmani.com/blog/emulate-vision-deficiencies-devtools',
        description: 'Walk through simulating color vision differences in Chrome DevTools.',
        creator: 'Addy Osmani',
      },
      {
        label: 'ANDI',
        href: 'https://www.ssa.gov/accessibility/andi/help/install.html',
        description: 'Install ANDI to inspect accessibility information on a web page.',
        creator: 'U.S. Social Security Administration',
      },
      {
        label: 'NVDA Screen Reader',
        href: 'https://www.nvaccess.org/',
        description: 'Download NVDA and find learning resources for the Windows screen reader.',
        creator: 'NV Access',
      },
      {
        label: 'Screen Reader Keyboard Shortcuts and Gestures',
        href: 'https://dequeuniversity.com/screenreaders/',
        description:
          'Look up common keyboard shortcuts and gestures for desktop and mobile screen readers.',
        creator: 'Deque Systems',
      },
      {
        label: 'VoiceOver User Guide',
        href: 'https://support.apple.com/guide/voiceover/welcome/mac',
        description: 'Learn VoiceOver commands and navigation on macOS.',
        creator: 'Apple',
      },
      {
        label: 'WAVE',
        href: 'https://wave.webaim.org/',
        description: 'Visual evaluation tool that highlights accessibility findings on a web page.',
        creator: 'WebAIM',
      },
      {
        label: 'WAVE Help',
        href: 'https://wave.webaim.org/help',
        description:
          'Learn how to interpret WAVE findings and inspect page structure and reading order.',
        creator: 'WebAIM',
      },
      {
        label: 'WebAIM Screen Reader User Survey',
        href: 'https://webaim.org/projects/screenreadersurvey10/',
        description:
          'Survey results on the screen readers, browsers, and navigation techniques respondents use.',
        creator: 'WebAIM',
      },
      {
        label: 'Keyboard Accessibility',
        href: 'https://webaim.org/techniques/keyboard/',
        description: 'Review keyboard interaction, focus order, and common barriers.',
        creator: 'WebAIM',
      },
    ],
  },
  {
    id: 'monitoring',
    title: 'Feedback and monitoring',
    resources: [
      {
        label: 'Open Source Accessibility Framework',
        href: 'https://github.com/open-source-accessibility/Open-Source-Accessibility-Framework',
        creator: 'GitHub and open source contributors',
        description:
          'Adopt accessibility practices in open source projects through phased actions for documentation, workflows, testing, and community participation.',
      },
      {
        label: 'Lighthouse CI',
        href: 'https://github.com/GoogleChrome/lighthouse-ci',
        description:
          'Run Lighthouse audits in CI and track their results. A high Lighthouse accessibility score can still leave WCAG 2.2 gaps because the score reflects a limited set of automated checks.',
        creator: 'Google Chrome and Lighthouse CI contributors',
      },
      {
        label: 'Planning and Managing Web Accessibility',
        href: 'https://www.w3.org/WAI/planning-and-managing/',
        description:
          'Activities for planning, implementing, and sustaining accessibility work across an organization.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
      {
        label: 'Developing an Accessibility Statement',
        href: 'https://www.w3.org/WAI/planning/statements/',
        description:
          'Guidance for writing an accessibility statement that explains the site’s status and how to report barriers.',
        creator: 'W3C Web Accessibility Initiative (WAI)',
      },
    ],
  },
  {
    id: 'professional-development',
    title: 'Professional development and certifications',
    resources: [
      {
        label: 'International Association of Accessibility Professionals (IAAP)',
        href: 'https://www.accessibilityassociation.org/',
        description:
          'Explore professional development, networking, and certification for accessibility practitioners.',
        creator: 'IAAP (a division of G3ict)',
      },
      {
        label: 'IAAP Certification Overview',
        href: 'https://www.accessibilityassociation.org/certification-overview',
        description: 'Compare credentials by focus, experience, and eligibility.',
        creator: 'IAAP',
      },
      {
        label: 'Certified Professional in Accessibility Core Competencies (CPACC)',
        href: 'https://www.accessibilityassociation.org/cpacc',
        description:
          'A foundational credential covering disability, universal design, accessibility standards, and organizational practices.',
        creator: 'IAAP',
      },
      {
        label: 'Web Accessibility Specialist (WAS)',
        href: 'https://www.accessibilityassociation.org/was-exam',
        description:
          'A technical certification for professionals who evaluate, develop, or remediate web accessibility.',
        creator: 'IAAP',
      },
      {
        label: 'Certified Professional in Web Accessibility (CPWA)',
        href: 'https://www.accessibilityassociation.org/cpwa',
        description:
          'A combined credential for professionals who earn both CPACC and WAS while the first credential is still valid.',
        creator: 'IAAP',
      },
      {
        label: 'Accessible Document Specialist (ADS)',
        href: 'https://www.accessibilityassociation.org/ads-exam',
        description:
          'A technical certification for professionals who create and remediate accessible electronic documents.',
        creator: 'IAAP',
      },
    ],
  },
];
