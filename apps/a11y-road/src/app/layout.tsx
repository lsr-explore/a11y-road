import Link from 'next/link';
import localFont from 'next/font/local';
import { AppAnalytics } from '@/components/layout/app-analytics';
import { AppFooter } from '@/components/layout/app-footer';
import { themeScript } from '@/components/layout/theme-preference';
import { siteUrl } from '@/data/site-url';
import './global.css';

const atkinsonHyperlegible = localFont({
  src: [
    { path: './fonts/AtkinsonHyperlegibleNext.woff2', weight: '200 800', style: 'normal' },
    { path: './fonts/AtkinsonHyperlegibleNext-Italic.woff2', weight: '200 800', style: 'italic' },
  ],
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'A11y Road', template: '%s | A11y Road' },
  description: 'Accessibility workflow tutorial and demo site for learning WCAG compliance.',
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`
            .requires-js { display: none !important; }
            .script-free.hidden, .challenge-panel[hidden] { display: block; }
          `}</style>
        </noscript>
      </head>
      <body
        className={`${atkinsonHyperlegible.className} min-h-screen flex flex-col bg-background text-foreground`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-background focus:p-3 focus:text-foreground"
        >
          Skip to main content
        </a>
        <noscript>
          <header className="border-b border-teal-700 bg-teal-50 px-4 py-3 text-gray-900 print:hidden">
            <nav
              aria-label="A11y Road navigation"
              className="mx-auto flex max-w-6xl flex-wrap gap-x-5 gap-y-2 font-semibold text-teal-900 [&_a]:underline"
            >
              <Link href="/">A11y Road home</Link>
              <Link href="/playbook">Playbook</Link>
              <Link href="/challenges">Challenges</Link>
              <Link href="/criteria-map">WCAG criteria</Link>
              <Link href="/about/sitemap">All pages</Link>
            </nav>
            <p className="mx-auto mt-2 max-w-6xl text-sm">
              JavaScript is off. You can read lessons and worked examples. Search, filters and the
              interactive clinic require JavaScript.
            </p>
          </header>
        </noscript>
        {children}
        <AppFooter />
        <AppAnalytics />
      </body>
    </html>
  );
};
export default RootLayout;
