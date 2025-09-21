'use client';

import { Card } from './ui/Card';
import { ProtocolStep } from '../lib/types';
import { Clock, AlertCircle, CheckCircle2 } from 'lucide-react';

interface ProtocolStepsProps {
  steps: ProtocolStep[];
  daysSinceTreatment: number;
}

export function ProtocolSteps({ steps, daysSinceTreatment }: ProtocolStepsProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-destructive';
      case 'medium': return 'text-orange-500';
      case 'low': return 'text-green-500';
      default: return 'text-textSecondary';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return AlertCircle;
      case 'medium': return Clock;
      case 'low': return CheckCircle2;
      default: return Clock;
    }
  };

  const isStepRelevant = (step: ProtocolStep) => {
    switch (step.category) {
      case 'immediate': return daysSinceTreatment <= 3;
      case 'daily': return true;
      case 'weekly': return daysSinceTreatment >= 7;
      case 'monthly': return daysSinceTreatment >= 30;
      default: return true;
    }
  };

  const categorizeSteps = () => {
    const categories = {
      immediate: steps.filter(s => s.category === 'immediate'),
      daily: steps.filter(s => s.category === 'daily'),
      weekly: steps.filter(s => s.category === 'weekly'),
      monthly: steps.filter(s => s.category === 'monthly'),
    };
    return categories;
  };

  const categorizedSteps = categorizeSteps();

  const renderStepCard = (step: ProtocolStep, index: number) => {
    const PriorityIcon = getPriorityIcon(step.priority);
    const isRelevant = isStepRelevant(step);

    return (
      <Card 
        key={step.id || index} 
        className={`p-4 transition-all duration-200 ${
          isRelevant ? 'border-primary/20 bg-primary/5' : 'opacity-60'
        }`}
      >
        <div className="flex items-start space-x-3">
          <div className={`mt-1 ${getPriorityColor(step.priority)}`}>
            <PriorityIcon className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-textPrimary">{step.title}</h3>
              <span className="text-xs text-textSecondary bg-gray-100 px-2 py-1 rounded">
                {step.timeframe}
              </span>
            </div>
            <p className="text-textSecondary text-sm leading-relaxed">
              {step.description}
            </p>
            {!isRelevant && (
              <p className="text-xs text-orange-500 mt-2 italic">
                This step will be relevant later in your care routine
              </p>
            )}
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="space-y-8">
      {/* Current Priority */}
      {daysSinceTreatment <= 3 && categorizedSteps.immediate.length > 0 && (
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <AlertCircle className="w-5 h-5 text-destructive" />
            <h2 className="text-xl font-bold text-textPrimary">Immediate Care (First 72 Hours)</h2>
          </div>
          <div className="space-y-3">
            {categorizedSteps.immediate.map(renderStepCard)}
          </div>
        </div>
      )}

      {/* Daily Care */}
      {categorizedSteps.daily.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-textPrimary mb-4">Daily Care Routine</h2>
          <div className="space-y-3">
            {categorizedSteps.daily.map(renderStepCard)}
          </div>
        </div>
      )}

      {/* Weekly Care */}
      {categorizedSteps.weekly.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-textPrimary mb-4">Weekly Maintenance</h2>
          <div className="space-y-3">
            {categorizedSteps.weekly.map(renderStepCard)}
          </div>
        </div>
      )}

      {/* Monthly Care */}
      {categorizedSteps.monthly.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-textPrimary mb-4">Monthly Treatments</h2>
          <div className="space-y-3">
            {categorizedSteps.monthly.map(renderStepCard)}
          </div>
        </div>
      )}

      {steps.length === 0 && (
        <Card className="p-8 text-center">
          <p className="text-textSecondary">No protocol steps available. Please regenerate your plan.</p>
        </Card>
      )}
    </div>
  );
}
