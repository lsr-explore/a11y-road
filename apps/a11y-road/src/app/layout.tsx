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
        {children}
        <AppFooter />
        <AppAnalytics />
      </body>
    </html>
  );
};
export default RootLayout;
