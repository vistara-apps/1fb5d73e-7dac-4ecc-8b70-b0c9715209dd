'use client';

import { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface AppShellProps {
  children: ReactNode;
  className?: string;
}

export function AppShell({ children, className }: AppShellProps) {
  return (
    <div className={cn(
      'min-h-screen bg-background',
      'flex flex-col',
      className
    )}>
      <header className="bg-surface shadow-sm border-b border-gray-100">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">H</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-textPrimary">HairSavvy AI</h1>
                <p className="text-sm text-textSecondary">Your Hair Care Guide</p>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <main className="flex-1 px-6 py-8">
        {children}
      </main>
    </div>
  );
}
