import Link from 'next/link';
import { Suspense } from 'react';
import { SearchPageContent } from './search-page-content';

export const metadata = {
  title: 'Search Playbook',
  robots: { index: false, follow: true },
  description: 'Search the Accessibility Playbook.',
};

const SearchPage = () => {
  return (
    <div>
      <h1>Search Playbook</h1>
      <noscript>
        <p>
          Search requires JavaScript. <Link href="/about/sitemap">Browse all Playbook lessons</Link>{' '}
          instead.
        </p>
      </noscript>
      <Suspense fallback={<p className="requires-js">Loading search...</p>}>
        <SearchPageContent />
      </Suspense>
    </div>
  );
};

export default SearchPage;
