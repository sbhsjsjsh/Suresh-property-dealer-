import LandingPageShell from '@/components/LandingPageShell';
import ConnectivitySection from '@/components/ConnectivitySection';
import DevelopmentPotential from '@/components/DevelopmentPotential';
import InquirySection from '@/components/InquirySection';
import SiteFooter from '@/components/SiteFooter';

export default function HomePage() {
  return (
    <LandingPageShell>
      <ConnectivitySection />
      <DevelopmentPotential />
      <InquirySection />
      <SiteFooter />
    </LandingPageShell>
  );
}
