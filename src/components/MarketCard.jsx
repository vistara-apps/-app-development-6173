import React, { useState } from 'react';
import { Clock, Users, DollarSign, Trophy } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useAppContext } from '../contexts/AppContext';
import toast from 'react-hot-toast';

export default function MarketCard({ market, variant = 'active' }) {
  const [selectedOutcome, setSelectedOutcome] = useState(null);
  const [betAmount, setBetAmount] = useState('');
  const [isPlacingBet, setIsPlacingBet] = useState(false);
  const { createSession, isConnected } = usePaymentContext();
  const { dispatch } = useAppContext();

  const totalPool = market.outcomes?.reduce((sum, outcome) => sum + (outcome.pool || 0), 0) || 0;
  
  const getOdds = (outcomePool) => {
    if (totalPool === 0) return 1.5;
    return totalPool / (outcomePool || 1);
  };

  const handlePlaceBet = async () => {
    if (!isConnected) {
      toast.error('Please connect your wallet first');
      return;
    }

    if (!selectedOutcome || !betAmount) {
      toast.error('Please select an outcome and enter bet amount');
      return;
    }

    setIsPlacingBet(true);
    
    try {
      await createSession(`$${betAmount}`);
      
      // Simulate bet placement
      const bet = {
        betId: Date.now().toString(),
        marketId: market.marketId,
        participantId: 'user-1',
        outcomeId: selectedOutcome,
        betAmount: parseFloat(betAmount),
        betTimestamp: new Date().toISOString(),
        status: 'pending'
      };

      dispatch({ type: 'PLACE_BET', payload: bet });
      
      // Update market pool
      const updatedMarket = {
        ...market,
        outcomes: market.outcomes.map(outcome => 
          outcome.id === selectedOutcome 
            ? { ...outcome, pool: (outcome.pool || 0) + parseFloat(betAmount) }
            : outcome
        ),
        poolAmount: market.poolAmount + parseFloat(betAmount)
      };

      dispatch({ type: 'UPDATE_MARKET', payload: updatedMarket });
      
      toast.success('Bet placed successfully!');
      setSelectedOutcome(null);
      setBetAmount('');
    } catch (error) {
      toast.error(error.message || 'Failed to place bet');
    } finally {
      setIsPlacingBet(false);
    }
  };

  const isResolved = variant === 'resolved' || market.status === 'resolved';
  const isActive = variant === 'active' && market.status === 'active';

  return (
    <div className={`card animate-fade-in ${isResolved ? 'opacity-75' : ''}`}>
      <div className="flex flex-col space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-textPrimary mb-2">
              {market.question}
            </h3>
            <div className="flex flex-wrap items-center gap-4 text-sm text-textSecondary">
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>
                  {isResolved 
                    ? `Resolved ${new Date(market.resolutionTimestamp).toLocaleDateString()}`
                    : `Created ${new Date(market.creationTimestamp).toLocaleDateString()}`
                  }
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <DollarSign className="w-4 h-4" />
                <span>${totalPool.toFixed(2)} pool</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{market.participantCount || 0} participants</span>
              </div>
            </div>
          </div>
          
          {isResolved && market.winningOutcomeId && (
            <div className="flex items-center space-x-1 bg-green-100 text-green-800 px-3 py-1 rounded-full">
              <Trophy className="w-4 h-4" />
              <span className="text-sm font-semibold">Resolved</span>
            </div>
          )}
        </div>

        {/* Outcomes */}
        <div className="space-y-3">
          {market.outcomes?.map((outcome) => {
            const odds = getOdds(outcome.pool);
            const isWinning = isResolved && outcome.id === market.winningOutcomeId;
            const isSelected = selectedOutcome === outcome.id;
            
            return (
              <div
                key={outcome.id}
                className={`
                  p-4 rounded-md border-2 transition-all cursor-pointer
                  ${isWinning 
                    ? 'border-green-400 bg-green-50' 
                    : isSelected 
                      ? 'border-accent bg-accent/5' 
                      : 'border-gray-200 hover:border-gray-300'
                  }
                  ${!isActive ? 'cursor-default' : ''}
                `}
                onClick={() => isActive && setSelectedOutcome(outcome.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="font-medium text-textPrimary">
                      {outcome.text}
                      {isWinning && (
                        <span className="ml-2 text-green-600 font-semibold">✓ Winner</span>
                      )}
                    </div>
                    <div className="text-sm text-textSecondary mt-1">
                      ${(outcome.pool || 0).toFixed(2)} pool • {odds.toFixed(2)}x odds
                    </div>
                  </div>
                  
                  {!isResolved && (
                    <div className="ml-4">
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary">
                          {((outcome.pool || 0) / totalPool * 100 || 0).toFixed(0)}%
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Betting Interface */}
        {isActive && selectedOutcome && (
          <div className="border-t pt-4 space-y-3">
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                Bet Amount (USD)
              </label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={betAmount}
                onChange={(e) => setBetAmount(e.target.value)}
                placeholder="0.00"
                className="input-field"
              />
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={handlePlaceBet}
                disabled={isPlacingBet || !betAmount}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPlacingBet ? 'Placing Bet...' : `Place Bet - $${betAmount || '0.00'}`}
              </button>
              <button
                onClick={() => {
                  setSelectedOutcome(null);
                  setBetAmount('');
                }}
                className="px-4 py-2 border border-gray-300 rounded-md text-textSecondary hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}