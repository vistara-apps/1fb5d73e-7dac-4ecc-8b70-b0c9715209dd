'use client';

import { useState } from 'react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { OnboardingData } from '../lib/types';
import { generateUserId } from '../lib/utils';

interface OnboardingFlowProps {
  onComplete: () => void;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Partial<OnboardingData>>({});

  const steps = [
    'Welcome',
    'Hair Type',
    'Treatment Type',
    'Treatment Date',
    'Concerns',
    'Preferences'
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      // Save onboarding data and complete
      const userId = generateUserId();
      const completeData: OnboardingData = {
        hairType: data.hairType || 'medium',
        treatmentType: data.treatmentType || 'chemical',
        treatmentDate: data.treatmentDate || new Date().toISOString().split('T')[0],
        concerns: data.concerns || [],
        budgetRange: data.budgetRange || 'medium',
        timeCommitment: data.timeCommitment || 'moderate',
      };
      
      localStorage.setItem('hairsavvy-user-data', JSON.stringify({
        userId,
        ...completeData
      }));
      
      onComplete();
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 0:
        return (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-primary rounded-full mx-auto flex items-center justify-center">
              <span className="text-3xl text-white">✨</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-textPrimary mb-2">
                Welcome to HairSavvy AI
              </h2>
              <p className="text-textSecondary">
                Get personalized advice for your post-treatment hair care journey. 
                We'll help you maintain your results and avoid common mistakes.
              </p>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-textPrimary">What's your hair type?</h2>
            <div className="grid grid-cols-1 gap-3">
              {[
                { value: 'fine', label: 'Fine Hair', desc: 'Thin strands, gets oily quickly' },
                { value: 'medium', label: 'Medium Hair', desc: 'Normal thickness, balanced' },
                { value: 'thick', label: 'Thick Hair', desc: 'Dense, takes longer to dry' },
                { value: 'curly', label: 'Curly Hair', desc: 'Natural curls or waves' },
                { value: 'coily', label: 'Coily Hair', desc: 'Tight curls, very textured' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setData({ ...data, hairType: option.value as any })}
                  className={`p-4 text-left border rounded-lg transition-all duration-200 ${
                    data.hairType === option.value
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-medium text-textPrimary">{option.label}</div>
                  <div className="text-sm text-textSecondary">{option.desc}</div>
                </button>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-textPrimary">What treatment did you get?</h2>
            <div className="grid grid-cols-1 gap-3">
              {[
                { value: 'chemical', label: 'Chemical Relaxer', desc: 'Permanent chemical straightening' },
                { value: 'keratin', label: 'Keratin Treatment', desc: 'Semi-permanent smoothing' },
                { value: 'japanese', label: 'Japanese Straightening', desc: 'Thermal reconditioning' },
                { value: 'brazilian', label: 'Brazilian Blowout', desc: 'Formaldehyde-based smoothing' },
                { value: 'heat', label: 'Heat Styling', desc: 'Flat iron or blow dry styling' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setData({ ...data, treatmentType: option.value as any })}
                  className={`p-4 text-left border rounded-lg transition-all duration-200 ${
                    data.treatmentType === option.value
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-medium text-textPrimary">{option.label}</div>
                  <div className="text-sm text-textSecondary">{option.desc}</div>
                </button>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-textPrimary">When did you get the treatment?</h2>
            <input
              type="date"
              value={data.treatmentDate || ''}
              onChange={(e) => setData({ ...data, treatmentDate: e.target.value })}
              className="w-full p-4 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
              max={new Date().toISOString().split('T')[0]}
            />
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-textPrimary">Any current concerns?</h2>
            <div className="grid grid-cols-1 gap-3">
              {[
                'Hair feels flat (压头发了)',
                'Dryness or brittleness',
                'Frizz returning',
                'Scalp irritation',
                'Color fading',
                'Breakage',
                'Oily roots',
                'No concerns'
              ].map((concern) => (
                <button
                  key={concern}
                  onClick={() => {
                    const concerns = data.concerns || [];
                    const newConcerns = concerns.includes(concern)
                      ? concerns.filter(c => c !== concern)
                      : [...concerns, concern];
                    setData({ ...data, concerns: newConcerns });
                  }}
                  className={`p-4 text-left border rounded-lg transition-all duration-200 ${
                    data.concerns?.includes(concern)
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-medium text-textPrimary">{concern}</div>
                </button>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-textPrimary">Your preferences</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-textPrimary mb-3">Budget for hair products</h3>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: 'low', label: 'Budget', desc: 'Under $50/month' },
                    { value: 'medium', label: 'Moderate', desc: '$50-150/month' },
                    { value: 'high', label: 'Premium', desc: '$150+/month' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setData({ ...data, budgetRange: option.value as any })}
                      className={`p-3 text-center border rounded-lg transition-all duration-200 ${
                        data.budgetRange === option.value
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-medium text-sm text-textPrimary">{option.label}</div>
                      <div className="text-xs text-textSecondary">{option.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-medium text-textPrimary mb-3">Time commitment</h3>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: 'minimal', label: 'Minimal', desc: '5-10 min/day' },
                    { value: 'moderate', label: 'Moderate', desc: '15-30 min/day' },
                    { value: 'extensive', label: 'Extensive', desc: '30+ min/day' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setData({ ...data, timeCommitment: option.value as any })}
                      className={`p-3 text-center border rounded-lg transition-all duration-200 ${
                        data.timeCommitment === option.value
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-medium text-sm text-textPrimary">{option.label}</div>
                      <div className="text-xs text-textSecondary">{option.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-textSecondary">
            Step {step + 1} of {steps.length}
          </span>
          <span className="text-sm text-textSecondary">
            {Math.round(((step + 1) / steps.length) * 100)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <Card className="p-8">
        <div className="animate-fade-in">
          {renderStepContent()}
        </div>

        <div className="flex justify-between mt-8">
          <Button
            variant="secondary"
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
          >
            Back
          </Button>
          <Button
            variant="primary"
            onClick={handleNext}
            disabled={
              (step === 1 && !data.hairType) ||
              (step === 2 && !data.treatmentType) ||
              (step === 3 && !data.treatmentDate) ||
              (step === 5 && (!data.budgetRange || !data.timeCommitment))
            }
          >
            {step === steps.length - 1 ? 'Get My Plan' : 'Continue'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
