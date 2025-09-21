'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/minikit';
import { AppShell } from '../components/AppShell';
import { OnboardingFlow } from '../components/OnboardingFlow';
import { HairCareDashboard } from '../components/HairCareDashboard';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

export default function HomePage() {
  const { user, isConnected } = useMiniKit();
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user has completed onboarding
    const checkOnboardingStatus = () => {
      if (typeof window !== 'undefined') {
        const onboardingComplete = localStorage.getItem('hairsavvy_onboarded');
        setIsOnboarded(!!onboardingComplete);
      }
      setIsLoading(false);
    };

    checkOnboardingStatus();
  }, []);

  const handleOnboardingComplete = () => {
    setIsOnboarded(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('hairsavvy_onboarded', 'true');
    }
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
