'use client';

import { ReactNode } from 'react';
import { Header } from './layout/Header';
import { cn } from '../lib/utils';

interface AppShellProps {
  children: ReactNode;
  className?: string;
}

export function AppShell({ children, className }: AppShellProps) {
  return (
    <div className={cn('min-h-screen bg-background flex flex-col', className)}>
      <Header />
      <main className="flex-1 px-6 py-8">
        {children}
      </main>
    </div>
  );
}
