import { PlatformHeader } from '@/components/layout/platform-header';

export default function ChallengesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PlatformHeader />
      {children}
    </>
  );
}
