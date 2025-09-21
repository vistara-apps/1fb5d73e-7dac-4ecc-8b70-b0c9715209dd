'use client';

import { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { OnboardingData } from '../lib/types';
import { Calendar, AlertCircle, Scissors, Package } from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: () => void;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Partial<OnboardingData>>({
    concerns: [],
    previousTreatments: [],
    currentProducts: [],
  });

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Save onboarding data and complete
      if (typeof window !== 'undefined') {
        localStorage.setItem('hairsavvy_onboarding_data', JSON.stringify(data));
      }
      onComplete();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const updateData = (field: keyof OnboardingData, value: any) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: keyof OnboardingData, item: string) => {
    const currentArray = (data[field] as string[]) || [];
    const newArray = currentArray.includes(item)
      ? currentArray.filter(i => i !== item)
      : [...currentArray, item];
    updateData(field, newArray);
  };

  return (
    <div className="max-w-md mx-auto animate-fade-in">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-semibold text-textPrimary mb-2">
          Welcome to HairSavvy AI
        </h2>
        <p className="text-textSecondary">
          Let's create your personalized hair care plan
        </p>
        <div className="flex justify-center mt-4">
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i <= step ? 'bg-primary' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <Card className="p-6">
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center">
              <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Treatment Details</h3>
              <p className="text-textSecondary">When did you get your hair straightened?</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Treatment Date
                </label>
                <input
                  type="date"
                  className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  value={data.treatmentDate || ''}
                  onChange={(e) => updateData('treatmentDate', e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Hair Length
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['short', 'medium', 'long'].map((length) => (
                    <button
                      key={length}
                      type="button"
                      className={`p-3 rounded-lg border text-sm font-medium capitalize ${
                        data.hairLength === length
                          ? 'bg-primary text-white border-primary'
                          : 'bg-white text-textPrimary border-gray-200 hover:border-primary'
                      }`}
                      onClick={() => updateData('hairLength', length)}
                    >
                      {length}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center">
              <AlertCircle className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Current Concerns</h3>
              <p className="text-textSecondary">What issues are you experiencing?</p>
            </div>
            
            <div className="space-y-3">
              {[
                'Hair flattening (压头发了)',
                'Dryness and brittleness',
                'Loss of shine',
                'Frizz returning',
                'Split ends',
                'Color fading',
                'Scalp irritation',
                'No specific concerns'
              ].map((concern) => (
                <button
                  key={concern}
                  type="button"
                  className={`w-full p-3 rounded-lg border text-left text-sm ${
                    data.concerns?.includes(concern)
                      ? 'bg-accent/10 text-accent border-accent'
                      : 'bg-white text-textPrimary border-gray-200 hover:border-accent'
                  }`}
                  onClick={() => toggleArrayItem('concerns', concern)}
                >
                  {concern}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center">
              <Scissors className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Treatment History</h3>
              <p className="text-textSecondary">What treatments have you had before?</p>
            </div>
            
            <div className="space-y-3">
              {[
                'Chemical straightening',
                'Keratin treatment',
                'Japanese straightening',
                'Brazilian blowout',
                'Heat straightening',
                'Relaxer',
                'First time treatment'
              ].map((treatment) => (
                <button
                  key={treatment}
                  type="button"
                  className={`w-full p-3 rounded-lg border text-left text-sm ${
                    data.previousTreatments?.includes(treatment)
                      ? 'bg-primary/10 text-primary border-primary'
                      : 'bg-white text-textPrimary border-gray-200 hover:border-primary'
                  }`}
                  onClick={() => toggleArrayItem('previousTreatments', treatment)}
                >
                  {treatment}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div className="text-center">
              <Package className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Current Products</h3>
              <p className="text-textSecondary">What hair products do you currently use?</p>
            </div>
            
            <div className="space-y-3">
              {[
                'Sulfate-free shampoo',
                'Regular shampoo',
                'Deep conditioner',
                'Leave-in conditioner',
                'Hair oil/serum',
                'Heat protectant',
                'Styling cream',
                'No specific products'
              ].map((product) => (
                <button
                  key={product}
                  type="button"
                  className={`w-full p-3 rounded-lg border text-left text-sm ${
                    data.currentProducts?.includes(product)
                      ? 'bg-accent/10 text-accent border-accent'
                      : 'bg-white text-textPrimary border-gray-200 hover:border-accent'
                  }`}
                  onClick={() => toggleArrayItem('currentProducts', product)}
                >
                  {product}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between mt-8">
          <Button
            variant="secondary"
            onClick={handleBack}
            disabled={step === 1}
          >
            Back
          </Button>
          <Button
            variant="primary"
            onClick={handleNext}
            disabled={step === 1 && !data.treatmentDate}
          >
            {step === 4 ? 'Create My Plan' : 'Next'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
