'use client';

import { useAccount } from 'wagmi';
import { Button } from '../ui/Button';
import { Sparkles } from 'lucide-react';

export function Header() {
  const { address, isConnected } = useAccount();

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
          {isConnected && address ? (
            <div className="text-right">
              <p className="text-sm font-medium text-textPrimary">
                {address.slice(0, 6)}...{address.slice(-4)}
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
