import type { Metadata } from 'next';
import Link from 'next/link';
import { projectGitHubUrl } from '@/lib/project-github';

export const metadata: Metadata = {
  title: 'About',
  description: 'About the A11y Road learning project, how AI was used, and image and font credits.',
};

const linkClassName =
  'text-teal-800 underline underline-offset-2 hover:text-teal-950 dark:text-teal-200 dark:hover:text-teal-100';

const AboutPage = () => {
  return (
    <>
      <h1 className="mt-6 text-3xl font-bold text-gray-900 dark:text-gray-100">About A11y Road</h1>

      <p className="mt-4 text-gray-700 dark:text-gray-200 leading-relaxed">
        A11y Road is an open learning project that teaches web accessibility through hands-on
        examples. Start with the{' '}
        <Link href="/tutorial" className={linkClassName}>
          Accessibility Playbook
        </Link>{' '}
        or explore the{' '}
        <Link href="/maple-valley-health" className={linkClassName}>
          Maple Valley Health demo
        </Link>
        , where you can compare experiences with and without accessibility fixes.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-gray-900 dark:text-gray-100">
        How AI was used
      </h2>
      <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-200">
        Laurie Reynolds directs A11y Road, brings the accessibility expertise, and reviews
        AI-assisted work before it is published.
      </p>
      <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-gray-700 dark:text-gray-200">
        <li>
          <a href="https://claude.com/" className={linkClassName}>
            Claude by Anthropic
          </a>{' '}
          helped draft tutorial content, write code, and set up development tools.
        </li>
        <li>
          <a href="https://openai.com/codex/" className={linkClassName}>
            Codex by OpenAI
          </a>{' '}
          built the challenges and About section, created most of the accessibility examples, and
          helped build the provider directory and sample booking flow. It also helped test keyboard
          and focus behavior.
        </li>
        <li>
          Laurie used{' '}
          <a href="https://gemini.google.com/" className={linkClassName}>
            Google Gemini
          </a>{' '}
          to create the A11y Road homepage hero and logo.
        </li>
      </ul>

      <h2 className="mt-10 text-xl font-semibold text-gray-900 dark:text-gray-100">
        Image credits
      </h2>
      <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-200">
        The Maple Valley Health demo uses photos from{' '}
        <a href="https://unsplash.com/" className={linkClassName}>
          Unsplash
        </a>{' '}
        for its homepage hero and team portraits.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-gray-900 dark:text-gray-100">Typography</h2>
      <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-200">
        A11y Road uses{' '}
        <a href="https://www.brailleinstitute.org/freefont/" className={linkClassName}>
          Atkinson Hyperlegible Next
        </a>
        , a typeface from Braille Institute designed to help readers with low vision distinguish
        similar letters and numbers.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-gray-900 dark:text-gray-100">
        Hosting and source code
      </h2>
      <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-200">
        A11y Road is hosted on{' '}
        <a href="https://vercel.com/" className={linkClassName}>
          Vercel
        </a>
        . To try implementing fixes yourself, download the{' '}
        <a
          href={projectGitHubUrl}
          className={linkClassName}
          target="_blank"
          rel="noopener noreferrer"
        >
          source code on GitHub
        </a>
        .
      </p>
    </>
  );
};
export default AboutPage;
