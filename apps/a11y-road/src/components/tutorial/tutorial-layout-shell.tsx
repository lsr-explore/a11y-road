'use client';

import { useRef } from 'react';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@a11y-road/a11y-ui';

import { TutorialPageContents } from './tutorial-page-contents';

interface TutorialLayoutShellProps {
  sidebar: React.ReactNode;
  header: React.ReactNode;
  children: React.ReactNode;
}

export const TutorialLayoutShell = ({ sidebar, header, children }: TutorialLayoutShellProps) => {
  const articleRef = useRef<HTMLElement>(null);

  return (
    <>
      {header}
      <SidebarProvider>
        <div className="requires-js contents">{sidebar}</div>
        <SidebarInset className="min-w-0 print:block" id="main-content" tabIndex={-1}>
          <div className="requires-js md:hidden px-4 pt-2 print:hidden">
            <SidebarTrigger />
          </div>
          <div className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 xl:grid xl:max-w-7xl xl:grid-cols-[minmax(0,56rem)_auto] xl:justify-center xl:gap-8 print:block print:max-w-none print:p-0">
            <TutorialPageContents articleRef={articleRef} />
            <article
              ref={articleRef}
              className="playbook-content prose prose-gray dark:prose-invert min-w-0 max-w-none [overflow-wrap:anywhere] xl:col-start-1 xl:row-start-1 [&_h2]:scroll-mt-32 [&_h3]:scroll-mt-32"
              data-pagefind-body
            >
              {children}
            </article>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
};
