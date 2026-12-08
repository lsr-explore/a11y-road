import type { Metadata } from 'next';
import Link from 'next/link';
import { sitemapSections } from '@/data/site-map';

export const metadata: Metadata = {
  title: 'Sitemap | A11y Road',
  description:
    'Browse pages in A11y Road, the Accessibility Playbook, and the Maple Valley Health demo.',
};

const SitemapLinks = ({ links }: { links: (typeof sitemapSections)[number]['links'] }) => {
  return (
    <ul className="space-y-2 pl-5 marker:text-teal-700 dark:marker:text-teal-300 list-disc">
      {links.map(({ href, label, children }) => (
        <li key={href}>
          <Link
            href={href}
            aria-current={href === '/about/sitemap' ? 'page' : undefined}
            className="rounded-sm text-teal-800 underline underline-offset-4 hover:text-teal-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-teal-200 dark:hover:text-teal-100 dark:focus-visible:outline-teal-300"
          >
            {label}
          </Link>
          {children?.length ? (
            <div className="mt-2">
              <SitemapLinks links={children} />
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
};

export default function SitemapPage() {
  return (
    <>
      <h1 id="sitemap-heading" className="mt-6 text-3xl font-bold text-gray-900 dark:text-gray-100">
        Sitemap
      </h1>
      <nav aria-labelledby="sitemap-heading" className="mt-6 space-y-6">
        {sitemapSections.map(({ title, links }) => (
          <section
            key={title}
            className="rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-6 dark:border-gray-700 dark:bg-gray-900"
          >
            <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-gray-100">{title}</h2>
            <SitemapLinks links={links} />
          </section>
        ))}
      </nav>
    </>
  );
}
