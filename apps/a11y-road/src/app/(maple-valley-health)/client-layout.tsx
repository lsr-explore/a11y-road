'use client';

import { usePathname } from 'next/navigation';
import { A11yNamesOverlay } from '@/components/a11y-names/a11y-names-overlay';
import { DemoBanner } from '@/components/layout/demo-banner';
import { SiteHeader } from '@/components/layout/site-header';
import { A11yExportBridge } from '@/components/providers/a11y-export-bridge';
import { A11yModeProvider } from '@/components/providers/a11y-mode-provider';
import { A11yNamesProvider } from '@/components/providers/a11y-names-provider';
import { ElementRegistryProvider } from '@/components/providers/element-registry-provider';
import { SidePanelProvider } from '@/components/providers/side-panel-provider';
import { SidePanel } from '@/components/side-panel/side-panel';

const showDemoTools = process.env.NEXT_PUBLIC_SHOW_A11Y_TOOLS !== 'false';
const enableManifestExport = process.env.NEXT_PUBLIC_ENABLE_MANIFEST_EXPORT === 'true';

export const MapleValleyHealthClientLayout = ({ children }: { children: React.ReactNode }) => {
  const isGuidePage = usePathname().startsWith('/maple-valley-health/getting-started');
  const showTools = showDemoTools && !isGuidePage;

  return (
    <A11yModeProvider>
      <ElementRegistryProvider>
        {enableManifestExport && <A11yExportBridge />}
        <A11yNamesProvider>
          <SidePanelProvider>
            <div className="sticky top-0 z-30">
              {showTools && <DemoBanner />}
              <SiteHeader />
            </div>
            <div className="flex-1 flex flex-col lg:flex-row">
              <main id="main-content" tabIndex={-1} className="flex-1 min-w-0">
                {children}
              </main>
              {showTools ? <SidePanel /> : <A11yNamesOverlay />}
            </div>
          </SidePanelProvider>
        </A11yNamesProvider>
      </ElementRegistryProvider>
    </A11yModeProvider>
  );
};
