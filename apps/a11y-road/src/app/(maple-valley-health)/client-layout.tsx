'use client';

import Link from 'next/link';
import { Suspense, type ReactNode, useLayoutEffect, useRef } from 'react';
import { A11yNamesOverlay } from '@/components/a11y-names/a11y-names-overlay';
import { DemoBanner } from '@/components/layout/demo-banner';
import { PlatformHeader } from '@/components/layout/platform-header';
import { SiteHeader } from '@/components/layout/site-header';
import { A11yExportBridge } from '@/components/providers/a11y-export-bridge';
import { A11yModeProvider } from '@/components/providers/a11y-mode-provider';
import { A11yNamesProvider } from '@/components/providers/a11y-names-provider';
import { ElementRegistryProvider } from '@/components/providers/element-registry-provider';
import { SidePanelProvider } from '@/components/providers/side-panel-provider';
import { SidePanel } from '@/components/side-panel/side-panel';

const showDemoTools = process.env.NEXT_PUBLIC_SHOW_A11Y_TOOLS !== 'false';
const enableManifestExport = process.env.NEXT_PUBLIC_ENABLE_MANIFEST_EXPORT === 'true';

export const MapleValleyHealthClientLayout = ({
  children,
  footer,
}: {
  children: ReactNode;
  footer: ReactNode;
}) => {
  const layoutRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const layout = layoutRef.current;
    const header = headerRef.current;
    if (!layout || !header) return;

    const updateHeaderHeight = () => {
      layout.style.setProperty('--demo-header-height', `${header.offsetHeight}px`);
    };

    updateHeaderHeight();
    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(header, { box: 'border-box' });
    return () => observer.disconnect();
  }, []);

  return (
    <A11yModeProvider>
      <ElementRegistryProvider>
        {enableManifestExport && <A11yExportBridge />}
        <A11yNamesProvider>
          <SidePanelProvider>
            <div ref={layoutRef} className="flex min-h-dvh flex-1 flex-col">
              <div ref={headerRef} className="requires-js relative z-30 lg:sticky lg:top-0">
                {showDemoTools && <DemoBanner />}
                <PlatformHeader />
                <SiteHeader />
              </div>
              <div className="flex flex-1 flex-col lg:flex-row">
                {showDemoTools ? (
                  <Suspense fallback={null}>
                    <SidePanel />
                  </Suspense>
                ) : (
                  <A11yNamesOverlay />
                )}
                <div className="flex min-w-0 flex-1 flex-col lg:order-first">
                  <main id="main-content" tabIndex={-1} className="flex-1">
                    <noscript>
                      <article className="mx-auto max-w-3xl space-y-4 px-5 py-10">
                        <h1 className="text-3xl font-bold">Maple Valley Health demo</h1>
                        <p>
                          The fictional clinic uses JavaScript to switch between Broken and
                          Accessible modes. You can still compare the two experiences here.
                        </p>
                        <h2 className="text-xl font-semibold">
                          What happens when a patient leaves the date blank?
                        </h2>
                        <p>
                          Both versions show “Choose an appointment date before continuing.” In
                          Broken mode, focus stays on Continue and the date field has no connection
                          to the message.
                        </p>
                        <p>
                          In Accessible mode, focus moves to the date field. The field is marked
                          invalid and its accessible description includes the error.
                        </p>
                        <p>
                          <Link
                            className="text-teal-800 underline"
                            href="/challenges/booking#testing"
                          >
                            Read the booking exercise and worked answer
                          </Link>
                        </p>
                        <p>
                          <Link className="text-teal-800 underline" href="/challenges">
                            Explore all challenges
                          </Link>
                        </p>
                      </article>
                    </noscript>
                    <div className="requires-js contents">{children}</div>
                  </main>
                  {footer}
                </div>
              </div>
            </div>
          </SidePanelProvider>
        </A11yNamesProvider>
      </ElementRegistryProvider>
    </A11yModeProvider>
  );
};
