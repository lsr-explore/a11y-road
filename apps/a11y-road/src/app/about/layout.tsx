import type { ReactNode } from 'react';
import { AboutNavigation } from './about-navigation';
import { PrintPageButton } from './print-page-button';
import { PrintReferences } from './print-references';
import { PlatformHeader } from '@/components/layout/platform-header';

export default function AboutLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PlatformHeader />
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 print:max-w-none print:bg-white print:p-0 print:[&_*]:!text-black print:[&_*]:!bg-transparent"
      >
        <p className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-100">
          This site is under construction. <time dateTime="2026-12">December 2026</time>
        </p>
        <AboutNavigation />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Last updated <time dateTime="2026-12-07">December 7, 2026</time>
          </p>
          <PrintPageButton />
        </div>
        <div id="about-page-content">{children}</div>
        <PrintReferences contentId="about-page-content" />
      </main>
    </>
  );
}
