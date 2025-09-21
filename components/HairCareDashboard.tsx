'use client';

import { useState, useEffect } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { LoadingSpinner } from './ui/LoadingSpinner';
import { RichTextDisplay } from './ui/RichTextDisplay';
import { ProductCard } from './ui/ProductCard';
import { AIService } from '../lib/ai-service';
import { OnboardingData, HairCarePlan, AIResponse } from '../lib/types';
import { generatePlanId, formatDate } from '../lib/utils';
import { Shield, AlertTriangle, ShoppingBag, Scissors, Sparkles } from 'lucide-react';

export function HairCareDashboard() {
  const [plan, setPlan] = useState<HairCarePlan | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'protocol' | 'forbidden' | 'products' | 'trim'>('protocol');

  useEffect(() => {
    loadHairCarePlan();
  }, []);

  const loadHairCarePlan = async () => {
    try {
      setIsLoading(true);
      
      // Get onboarding data from localStorage
      const onboardingDataStr = localStorage.getItem('hairsavvy_onboarding_data');
      if (!onboardingDataStr) {
        throw new Error('No onboarding data found');
      }

      const onboardingData: OnboardingData = JSON.parse(onboardingDataStr);
      
      // Check if we already have a plan
      const existingPlanStr = localStorage.getItem('hairsavvy_plan');
      if (existingPlanStr) {
        setPlan(JSON.parse(existingPlanStr));
        setIsLoading(false);
        return;
      }

      // Generate new plan using AI
      const aiResponse: AIResponse = await AIService.generateHairCarePlan(onboardingData);
      
      const newPlan: HairCarePlan = {
        planId: generatePlanId(),
        userId: 'current_user', // In real app, get from auth
        protocolSteps: aiResponse.protocolSteps,
        forbiddenList: aiResponse.forbiddenList,
        productRecs: aiResponse.productRecommendations,
        trimAdvice: aiResponse.trimAdvice,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      // Save plan to localStorage
      localStorage.setItem('hairsavvy_plan', JSON.stringify(newPlan));
      setPlan(newPlan);
    } catch (error) {
      console.error('Error loading hair care plan:', error);
      // Set a fallback plan
      setPlan(getFallbackPlan());
    } finally {
      setIsLoading(false);
    }
  };

  const getFallbackPlan = (): HairCarePlan => {
    return {
      planId: generatePlanId(),
      userId: 'current_user',
      protocolSteps: [
        {
          id: '1',
          title: 'Avoid Water for 72 Hours',
          description: 'Keep your hair completely dry for the first 3 days after treatment to allow the straightening to set properly.',
          timeframe: 'First 3 days',
          priority: 'high',
          category: 'immediate'
        },
        {
          id: '2',
          title: 'Sleep with Silk Pillowcase',
          description: 'Use silk or satin pillowcases to reduce friction and prevent hair flattening (压头发了).',
          timeframe: 'Ongoing',
          priority: 'high',
          category: 'daily'
        }
      ],
      forbiddenList: [
        {
          id: '1',
          action: 'Washing hair within 72 hours',
          reason: 'Can disrupt the chemical bonds and cause the treatment to fail',
          severity: 'critical',
          timeframe: 'First 3 days'
        },
        {
          id: '2',
          action: 'Using hair ties or clips',
          reason: 'Can create dents and cause hair flattening (压头发了)',
          severity: 'high',
          timeframe: 'First week'
        }
      ],
      productRecs: [],
      trimAdvice: {
        recommendedDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
        reason: 'Regular trims help maintain the straightened look',
        signs: ['Split ends', 'Uneven lengths']
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <LoadingSpinner />
        <span className="ml-3 text-textSecondary">Generating your personalized plan...</span>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="text-center py-12">
        <p className="text-textSecondary mb-4">Unable to load your hair care plan.</p>
        <Button onClick={loadHairCarePlan} variant="primary">
          Try Again
        </Button>
      </div>
    );
  }

  const tabs = [
    { id: 'protocol', label: 'Care Protocol', icon: Shield, count: plan.protocolSteps.length },
    { id: 'forbidden', label: 'Forbidden Actions', icon: AlertTriangle, count: plan.forbiddenList.length },
    { id: 'products', label: 'Products', icon: ShoppingBag, count: plan.productRecs.length },
    { id: 'trim', label: 'Trim Advice', icon: Scissors, count: 1 },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-semibold text-textPrimary">Your Hair Care Plan</h1>
        </div>
        <p className="text-textSecondary">
          Created on {formatDate(plan.createdAt)} • Personalized for your treatment
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex overflow-x-auto gap-2 pb-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg whitespace-nowrap text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-surface text-textSecondary hover:bg-gray-50 hover:text-textPrimary'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
              {tab.count > 0 && (
                <span className={`px-2 py-1 rounded-full text-xs ${
                  activeTab === tab.id
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-100 text-textSecondary'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'protocol' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-textPrimary mb-4">Damage Control Protocol</h2>
            {plan.protocolSteps.map((step) => (
              <Card key={step.id} className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`w-3 h-3 rounded-full mt-2 ${
                    step.priority === 'high' ? 'bg-destructive' :
                    step.priority === 'medium' ? 'bg-accent' : 'bg-gray-300'
                  }`} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-textPrimary">{step.title}</h3>
                      <span className="px-2 py-1 bg-gray-100 text-xs text-textSecondary rounded-full">
                        {step.timeframe}
                      </span>
                    </div>
                    <p className="text-textSecondary leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'forbidden' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-textPrimary mb-4">Forbidden Actions</h2>
            {plan.forbiddenList.map((item) => (
              <Card key={item.id} className="p-6 border-l-4 border-l-destructive">
                <div className="flex items-start gap-4">
                  <AlertTriangle className={`w-6 h-6 mt-1 ${
                    item.severity === 'critical' ? 'text-destructive' :
                    item.severity === 'high' ? 'text-orange-500' : 'text-yellow-500'
                  }`} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-textPrimary">{item.action}</h3>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        item.severity === 'critical' ? 'bg-destructive/10 text-destructive' :
                        item.severity === 'high' ? 'bg-orange-100 text-orange-600' :
                        'bg-yellow-100 text-yellow-600'
                      }`}>
                        {item.severity}
                      </span>
                    </div>
                    <p className="text-textSecondary mb-2">{item.reason}</p>
                    <p className="text-sm text-textSecondary">
                      <strong>Timeframe:</strong> {item.timeframe}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-textPrimary">Product Recommendations</h2>
              <Button variant="primary" size="sm">
                <Sparkles className="w-4 h-4 mr-2" />
                Get Premium Recs ($0.50)
              </Button>
            </div>
            
            {plan.productRecs.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {plan.productRecs.map((rec) => (
                  <ProductCard key={rec.product.productId} recommendation={rec} />
                ))}
              </div>
            ) : (
              <Card className="p-8 text-center">
                <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-textPrimary mb-2">
                  Unlock Personalized Product Recommendations
                </h3>
                <p className="text-textSecondary mb-4">
                  Get AI-curated product suggestions tailored to your specific treatment and concerns.
                </p>
                <Button variant="primary">
                  Get Recommendations ($0.50)
                </Button>
              </Card>
            )}
          </div>
        )}

        {activeTab === 'trim' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-textPrimary mb-4">Trim Advice</h2>
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <Scissors className="w-8 h-8 text-primary mt-1" />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-textPrimary mb-2">
                    Recommended Trim Date
                  </h3>
                  <p className="text-2xl font-bold text-primary mb-4">
                    {formatDate(plan.trimAdvice.recommendedDate)}
                  </p>
                  <p className="text-textSecondary mb-4">{plan.trimAdvice.reason}</p>
                  
                  <div>
                    <h4 className="font-semibold text-textPrimary mb-2">Watch for these signs:</h4>
                    <ul className="space-y-1">
                      {plan.trimAdvice.signs.map((sign, index) => (
                        <li key={index} className="flex items-center gap-2 text-textSecondary">
                          <div className="w-2 h-2 bg-accent rounded-full" />
                          {sign}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Premium Features CTA */}
      <Card className="p-6 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
        <div className="text-center">
          <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-textPrimary mb-2">
            Unlock Premium Features
          </h3>
          <p className="text-textSecondary mb-4">
            Get personalized AI plans, expert Q&A sessions, and detailed product recommendations.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="primary">
              AI Personalized Plan ($1/month)
            </Button>
            <Button variant="secondary">
              Expert Q&A Session ($2)
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
