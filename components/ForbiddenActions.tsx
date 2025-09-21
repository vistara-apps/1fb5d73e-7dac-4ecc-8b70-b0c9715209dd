'use client';

import { Card } from './ui/Card';
import { ForbiddenAction } from '../lib/types';
import { XCircle, AlertTriangle, Info } from 'lucide-react';

interface ForbiddenActionsProps {
  actions: ForbiddenAction[];
  daysSinceTreatment: number;
}

export function ForbiddenActions({ actions, daysSinceTreatment }: ForbiddenActionsProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-destructive border-destructive bg-destructive/5';
      case 'high': return 'text-orange-500 border-orange-500 bg-orange-500/5';
      case 'medium': return 'text-yellow-500 border-yellow-500 bg-yellow-500/5';
      default: return 'text-textSecondary border-gray-300 bg-gray-50';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return XCircle;
      case 'high': return AlertTriangle;
      case 'medium': return Info;
      default: return Info;
    }
  };

  const isActionStillRelevant = (action: ForbiddenAction) => {
    // Parse duration to check if still applicable
    const duration = action.timeframe.toLowerCase();
    if (duration.includes('week')) {
      const weeks = parseInt(duration.match(/\d+/)?.[0] || '1');
      return daysSinceTreatment <= weeks * 7;
    }
    if (duration.includes('day')) {
      const days = parseInt(duration.match(/\d+/)?.[0] || '1');
      return daysSinceTreatment <= days;
    }
    if (duration.includes('month')) {
      const months = parseInt(duration.match(/\d+/)?.[0] || '1');
      return daysSinceTreatment <= months * 30;
    }
    return true; // Default to relevant if can't parse
  };

  const sortedActions = [...actions].sort((a, b) => {
    const severityOrder = { critical: 3, high: 2, medium: 1 };
    return (severityOrder[b.severity as keyof typeof severityOrder] || 0) - 
           (severityOrder[a.severity as keyof typeof severityOrder] || 0);
  });

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-textPrimary mb-2">Things to Avoid</h2>
        <p className="text-textSecondary">
          Following these guidelines will help protect your treatment and prevent damage.
        </p>
      </div>

      {sortedActions.map((action, index) => {
        const SeverityIcon = getSeverityIcon(action.severity);
        const isRelevant = isActionStillRelevant(action);
        const severityColors = getSeverityColor(action.severity);

        return (
          <Card 
            key={action.id || index}
            className={`p-4 border-l-4 transition-all duration-200 ${severityColors} ${
              !isRelevant ? 'opacity-50' : ''
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className="mt-1">
                <SeverityIcon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-textPrimary">{action.action}</h3>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs px-2 py-1 rounded-full border ${
                      action.severity === 'critical' ? 'bg-destructive/10 border-destructive text-destructive' :
                      action.severity === 'high' ? 'bg-orange-100 border-orange-300 text-orange-700' :
                      'bg-yellow-100 border-yellow-300 text-yellow-700'
                    }`}>
                      {action.severity}
                    </span>
                    <span className="text-xs text-textSecondary">
                      {action.timeframe}
                    </span>
                  </div>
                </div>
                <p className="text-textSecondary text-sm leading-relaxed">
                  {action.reason}
                </p>
                {!isRelevant && (
                  <p className="text-xs text-green-600 mt-2 italic">
                    ✓ This restriction period has passed
                  </p>
                )}
              </div>
            </div>
          </Card>
        );
      })}

      {actions.length === 0 && (
        <Card className="p-8 text-center">
          <XCircle className="w-12 h-12 text-textSecondary mx-auto mb-4" />
          <p className="text-textSecondary">No forbidden actions found. Please regenerate your plan.</p>
        </Card>
      )}

      {/* General Tips */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <div className="flex items-start space-x-3">
          <Info className="w-5 h-5 text-blue-500 mt-1" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">General Guidelines</h3>
            <ul className="text-blue-800 text-sm space-y-1">
              <li>• Always use a wide-tooth comb when hair is wet</li>
              <li>• Sleep on a silk or satin pillowcase</li>
              <li>• Avoid tight hairstyles that can cause tension</li>
              <li>• Use heat protectant before any styling</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
