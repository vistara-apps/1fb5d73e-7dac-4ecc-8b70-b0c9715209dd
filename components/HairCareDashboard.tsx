'use client';

import { useState, useEffect } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { LoadingSpinner } from './ui/LoadingSpinner';
import { ProtocolSteps } from './ProtocolSteps';
import { ForbiddenActions } from './ForbiddenActions';
import { ProductRecommendations } from './ProductRecommendations';
import { ChatScreen } from './ChatScreen';
import { generateHairCarePlan } from '../lib/openai';
import { HairCarePlan, OnboardingData } from '../lib/types';
import { calculateDaysSinceTreatment, formatDate } from '../lib/utils';
import { Calendar, AlertTriangle, ShoppingBag, MessageCircle } from 'lucide-react';

export function HairCareDashboard() {
  const [activeTab, setActiveTab] = useState<'protocol' | 'forbidden' | 'products' | 'chat'>('protocol');
  const [hairCarePlan, setHairCarePlan] = useState<HairCarePlan | null>(null);
  const [userData, setUserData] = useState<OnboardingData & { userId: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const storedData = localStorage.getItem('hairsavvy-user-data');
      if (!storedData) {
        setError('No user data found. Please complete onboarding.');
        return;
      }

      const parsedData = JSON.parse(storedData);
      setUserData(parsedData);

      // Check if we already have a generated plan
      const storedPlan = localStorage.getItem('hairsavvy-plan');
      if (storedPlan) {
        setHairCarePlan(JSON.parse(storedPlan));
        setIsLoading(false);
        return;
      }

      // Generate new plan
      const planData = await generateHairCarePlan(parsedData);
      const fullPlan: HairCarePlan = {
        planId: `plan_${Date.now()}`,
        userId: parsedData.userId,
        protocolSteps: planData.protocolSteps || [],
        forbiddenList: planData.forbiddenList || [],
        productRecs: planData.productRecs || [],
        trimAdvice: planData.trimAdvice || {
          recommendedFrequency: '6-8 weeks',
          nextTrimDate: new Date(Date.now() + 6 * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          signs: ['Split ends', 'Dryness at ends', 'Uneven length'],
          tips: ['Book with a stylist experienced in chemically treated hair']
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setHairCarePlan(fullPlan);
      localStorage.setItem('hairsavvy-plan', JSON.stringify(fullPlan));
    } catch (err) {
      setError('Failed to load your hair care plan. Please try again.');
      console.error('Error loading user data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !userData || !hairCarePlan) {
    return (
      <Card className="p-8 text-center">
        <div className="text-destructive mb-4">
          <AlertTriangle className="w-12 h-12 mx-auto mb-2" />
          <h3 className="text-lg font-semibold">Something went wrong</h3>
          <p className="text-textSecondary">{error || 'Unable to load your hair care plan'}</p>
        </div>
        <Button onClick={() => window.location.reload()} variant="primary">
          Try Again
        </Button>
      </Card>
    );
  }

  const daysSinceTreatment = calculateDaysSinceTreatment(userData.treatmentDate);

  const tabs = [
    { id: 'protocol', label: 'Protocol', icon: Calendar },
    { id: 'forbidden', label: 'Don\'ts', icon: AlertTriangle },
    { id: 'products', label: 'Products', icon: ShoppingBag },
    { id: 'chat', label: 'Ask AI', icon: MessageCircle },
  ] as const;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <Card className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-textPrimary mb-2">
              Your Hair Care Plan
            </h2>
            <div className="space-y-1 text-sm text-textSecondary">
              <p>Treatment: {userData.treatmentType} straightening</p>
              <p>Date: {formatDate(userData.treatmentDate)} ({daysSinceTreatment} days ago)</p>
              <p>Hair Type: {userData.hairType}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">{daysSinceTreatment}</div>
            <div className="text-sm text-textSecondary">days post-treatment</div>
          </div>
        </div>
      </Card>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-md transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-surface text-primary shadow-sm'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'protocol' && (
          <ProtocolSteps 
            steps={hairCarePlan.protocolSteps} 
            daysSinceTreatment={daysSinceTreatment}
          />
        )}
        {activeTab === 'forbidden' && (
          <ForbiddenActions 
            actions={hairCarePlan.forbiddenList}
            daysSinceTreatment={daysSinceTreatment}
          />
        )}
        {activeTab === 'products' && (
          <ProductRecommendations 
            recommendations={hairCarePlan.productRecs}
            userBudget={userData.preferences.budgetRange}
          />
        )}
        {activeTab === 'chat' && (
          <ChatScreen 
            hairCarePlan={hairCarePlan}
            userData={userData}
          />
        )}
      </div>
    </div>
  );
}
