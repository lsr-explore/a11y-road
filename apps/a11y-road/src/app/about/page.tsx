import { PlatformHeader } from '@/components/layout/platform-header';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'About the A11y Road project and the people behind it.',
};

const AboutPage = () => {
  return (
    <>
      <PlatformHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-3xl mx-auto px-4 py-16">
        <h1 className="mt-6 text-3xl font-bold text-gray-900 dark:text-gray-100">
          About A11y Road
        </h1>

        <p className="mt-4 text-gray-700 dark:text-gray-200 leading-relaxed">
          A11y Road is an open learning project that teaches web accessibility through hands-on
          examples. It pairs a step-by-step tutorial with an interactive demo site (Maple Valley
          Health) where you can see — and fix — real accessibility issues.
        </p>

        <h2 className="mt-10 text-xl font-semibold text-gray-900 dark:text-gray-100">
          Who built this
        </h2>

        <div className="mt-4 space-y-6 text-gray-700 dark:text-gray-200 leading-relaxed">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              Laurie — Creator &amp; architect
            </h3>
            <p className="mt-1">
              Laurie conceived, designed, and directs the project. She sets the vision, makes
              architectural decisions, reviews all output, and provides the accessibility domain
              expertise that shapes every page.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              Claude by Anthropic — Coding &amp; writing collaborator
            </h3>
            <p className="mt-1">
              Claude is an AI assistant that helped build this project. Its contributions include
              drafting tutorial content, writing application code, configuring tooling, and
              pair-programming on features. All of Claude&rsquo;s work is reviewed and directed by
              Laurie.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              Codex by OpenAI — Coding collaborator
            </h3>
            <p className="mt-1">
              Codex helped Laurie bring the provider directory onto Home, consolidate the sample
              booking flow, and test the keyboard and focus examples learners can try in Maple
              Valley Health.
            </p>
          </div>
        </div>

        <h2 className="mt-10 text-xl font-semibold text-gray-900 dark:text-gray-100">
          How AI was used
        </h2>

        <p className="mt-4 text-gray-700 dark:text-gray-200 leading-relaxed">
          This project was built through a human–AI collaboration. Laurie provides the direction,
          expertise, and quality review. Claude and Codex have contributed code, content drafts, and
          technical implementation. Every commit reflects work that Laurie has reviewed, refined,
          and approved.
        </p>

        <p className="mt-4 text-gray-700 dark:text-gray-200 leading-relaxed">
          We believe in transparency about AI-assisted work. If you have questions about how this
          project was built, feel free to explore the{' '}
          <a
            href="https://github.com"
            className="text-indigo-700 dark:text-indigo-300 underline underline-offset-2 hover:text-indigo-900 dark:hover:text-indigo-100"
            target="_blank"
            rel="noopener noreferrer"
          >
            source code on GitHub
          </a>
          .
        </p>
      </main>
    </>
  );
};
export default AboutPage;
