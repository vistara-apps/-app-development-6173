import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { TrendingUp, Zap } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';

export default function Header() {
  const { state } = useAppContext();

  return (
    <header className="bg-surface border-b border-gray-200 sticky top-0 z-50">
      <div className="container-app">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-textPrimary">PredictaStream</span>
            </div>
            
            {state.user.walletAddress && (
              <div className="hidden sm:flex items-center space-x-4 ml-8">
                <div className="flex items-center space-x-1 bg-accent/10 px-3 py-1 rounded-full">
                  <Zap className="w-4 h-4 text-accent" />
                  <span className="text-sm font-semibold text-accent">{state.user.points}</span>
                </div>
                <div className="text-sm text-textSecondary">
                  Streak: {state.user.streak}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
}