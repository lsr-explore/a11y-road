import { CtaSection } from '@/components/landing/cta-section';
import { HeroSection } from '@/components/landing/hero-section';
import { ServicesOverview } from '@/components/landing/services-overview';

const LandingPage = () => {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <CtaSection />
    </>
  );
};
export default LandingPage;
