'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/minikit';
import { AppShell } from '../components/AppShell';
import { OnboardingFlow } from '../components/OnboardingFlow';
import { HairCareDashboard } from '../components/HairCareDashboard';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

export default function Home() {
  const { context } = useMiniKit();
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user has completed onboarding
    const onboardingStatus = localStorage.getItem('hairsavvy-onboarded');
    setIsOnboarded(!!onboardingStatus);
    setIsLoading(false);
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('hairsavvy-onboarded', 'true');
    setIsOnboarded(true);
  };

  if (isLoading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-screen">
          <LoadingSpinner />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      {!isOnboarded ? (
        <OnboardingFlow onComplete={handleOnboardingComplete} />
      ) : (
        <HairCareDashboard />
      )}
    </AppShell>
  );
}
