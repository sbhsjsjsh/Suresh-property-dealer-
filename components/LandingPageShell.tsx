'use client';

import { useState } from 'react';
import SiteHeader from '@/components/SiteHeader';
import HeroSection from '@/components/HeroSection';
import SurveyExplorer from '@/components/SurveyExplorer';
import SurveyLightbox from '@/components/SurveyLightbox';
import FloatingContactActions from '@/components/FloatingContactActions';

interface LandingPageShellProps {
  children: React.ReactNode;
}

export default function LandingPageShell({ children }: LandingPageShellProps) {
  const [surveyModalOpen, setSurveyModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection onOpenSurveyModal={() => setSurveyModalOpen(true)} />
        <SurveyExplorer onOpenSurveyModal={() => setSurveyModalOpen(true)} />
        {children}
      </main>
      <FloatingContactActions />
      <SurveyLightbox
        isOpen={surveyModalOpen}
        onClose={() => setSurveyModalOpen(false)}
      />
    </div>
  );
}
