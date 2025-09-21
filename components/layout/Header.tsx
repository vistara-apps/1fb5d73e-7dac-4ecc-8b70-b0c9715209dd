'use client';

import { useMiniKit } from '@coinbase/minikit';
import { Button } from '../ui/Button';
import { Sparkles } from 'lucide-react';

export function Header() {
  const { user, isConnected } = useMiniKit();

  return (
    <header className="bg-surface border-b border-gray-100 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-textPrimary">HairSavvy AI</h1>
            <p className="text-sm text-textSecondary">Your Hair Care Guide</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {isConnected && user ? (
            <div className="text-right">
              <p className="text-sm font-medium text-textPrimary">
                {user.displayName || 'User'}
              </p>
              <p className="text-xs text-textSecondary">Connected</p>
            </div>
          ) : (
            <Button variant="secondary" size="sm">
              Connect Wallet
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
