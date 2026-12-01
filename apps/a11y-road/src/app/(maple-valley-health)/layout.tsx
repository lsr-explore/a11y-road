import { DemoFooter } from '@/components/layout/app-footer';
import { MapleValleyHealthClientLayout } from './client-layout';

export const metadata = {
  title: 'Maple Valley Health Demo',
  robots: { index: false, follow: true },
};

const MapleValleyHealthLayout = ({ children }: { children: React.ReactNode }) => (
  <MapleValleyHealthClientLayout footer={<DemoFooter />}>{children}</MapleValleyHealthClientLayout>
);

export default MapleValleyHealthLayout;
