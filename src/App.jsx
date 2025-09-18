import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { Plus, BarChart3, Trophy, Home } from 'lucide-react';
import { AppProvider, useAppContext } from './contexts/AppContext';
import Header from './components/Header';
import MarketCard from './components/MarketCard';
import CreateMarketModal from './components/CreateMarketModal';
import CreatorDashboard from './components/CreatorDashboard';
import Leaderboard from './components/Leaderboard';
import { useAccount } from 'wagmi';

function AppContent() {
  const [activeTab, setActiveTab] = useState('markets');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [dashboardView, setDashboardView] = useState('insights');
  const { state, dispatch } = useAppContext();
  const { address } = useAccount();

  // Update user when wallet connects
  useEffect(() => {
    if (address) {
      dispatch({
        type: 'SET_USER',
        payload: {
          walletAddress: address,
          farcasterId: `fc-${address.slice(-6)}`,
          id: `user-${address.slice(-6)}`
        }
      });
    }
  }, [address, dispatch]);

  // Sample data initialization
  useEffect(() => {
    const sampleMarkets = [
      {
        marketId: 'market-1',
        creatorId: 'creator-1',
        question: 'Will this live stream reach 10,000 viewers by the end?',
        outcomes: [
          { id: 'outcome-1', text: 'Yes', pool: 125.50 },
          { id: 'outcome-2', text: 'No', pool: 87.25 }
        ],
        status: 'active',
        creationTimestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
        resolutionTimestamp: null,
        winningOutcomeId: null,
        poolAmount: 212.75,
        creatorCutPercentage: 5,
        participantCount: 23
      },
      {
        marketId: 'market-2',
        creatorId: 'creator-2',
        question: 'What will be the next game played on stream?',
        outcomes: [
          { id: 'outcome-3', text: 'Fortnite', pool: 45.00 },
          { id: 'outcome-4', text: 'Valorant', pool: 62.25 },
          { id: 'outcome-5', text: 'Minecraft', pool: 38.50 }
        ],
        status: 'active',
        creationTimestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
        resolutionTimestamp: null,
        winningOutcomeId: null,
        poolAmount: 145.75,
        creatorCutPercentage: 10,
        participantCount: 18
      },
      {
        marketId: 'market-3',
        creatorId: 'creator-1',
        question: 'Will the streamer complete the challenge in under 30 minutes?',
        outcomes: [
          { id: 'outcome-6', text: 'Yes', pool: 95.00 },
          { id: 'outcome-7', text: 'No', pool: 156.50 }
        ],
        status: 'resolved',
        creationTimestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
        resolutionTimestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        winningOutcomeId: 'outcome-7',
        poolAmount: 251.50,
        creatorCutPercentage: 5,
        participantCount: 31
      }
    ];

    // Only initialize if no markets exist
    if (state.markets.length === 0) {
      sampleMarkets.forEach(market => {
        dispatch({ type: 'ADD_MARKET', payload: market });
      });

      // Update analytics
      dispatch({
        type: 'UPDATE_ANALYTICS',
        payload: {
          totalParticipants: 72,
          avgEngagement: 84.2
        }
      });
    }
  }, [state.markets.length, dispatch]);

  const activeMarkets = state.markets.filter(market => market.status === 'active');
  const resolvedMarkets = state.markets.filter(market => market.status === 'resolved');

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <main className="container-app py-6">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('markets')}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'markets'
                  ? 'bg-primary text-white'
                  : 'bg-surface text-textSecondary hover:text-textPrimary'
              }`}
            >
              <Home className="w-4 h-4 inline mr-2" />
              Markets
            </button>
            
            {address && (
              <>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-4 py-2 rounded-md font-medium transition-colors ${
                    activeTab === 'dashboard'
                      ? 'bg-primary text-white'
                      : 'bg-surface text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  <BarChart3 className="w-4 h-4 inline mr-2" />
                  Dashboard
                </button>
                
                <button
                  onClick={() => setActiveTab('leaderboard')}
                  className={`px-4 py-2 rounded-md font-medium transition-colors ${
                    activeTab === 'leaderboard'
                      ? 'bg-primary text-white'
                      : 'bg-surface text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  <Trophy className="w-4 h-4 inline mr-2" />
                  Leaderboard
                </button>
              </>
            )}
          </div>

          {address && (
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="btn-primary"
            >
              <Plus className="w-4 h-4 inline mr-2" />
              Create Market
            </button>
          )}
        </div>

        {/* Dashboard Sub-navigation */}
        {activeTab === 'dashboard' && (
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setDashboardView('insights')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                dashboardView === 'insights'
                  ? 'bg-accent text-white'
                  : 'bg-surface text-textSecondary hover:text-textPrimary'
              }`}
            >
              Insights
            </button>
            <button
              onClick={() => setDashboardView('markets')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                dashboardView === 'markets'
                  ? 'bg-accent text-white'
                  : 'bg-surface text-textSecondary hover:text-textPrimary'
              }`}
            >
              My Markets
            </button>
          </div>
        )}

        {/* Content */}
        {activeTab === 'markets' && (
          <div className="space-y-8">
            {!address && (
              <div className="card text-center py-12">
                <h2 className="text-xl font-semibold text-textPrimary mb-4">
                  Welcome to PredictaStream
                </h2>
                <p className="text-textSecondary mb-6">
                  Connect your wallet to start creating markets and placing bets on live streams
                </p>
              </div>
            )}

            {/* Active Markets */}
            <section>
              <h2 className="text-xl font-semibold text-textPrimary mb-4">
                Active Markets ({activeMarkets.length})
              </h2>
              {activeMarkets.length === 0 ? (
                <div className="card text-center py-12">
                  <h3 className="text-lg font-semibold text-textPrimary mb-2">No active markets</h3>
                  <p className="text-textSecondary">
                    {address ? 'Create the first market to get started!' : 'Connect your wallet to see available markets'}
                  </p>
                </div>
              ) : (
                <div className="grid gap-6">
                  {activeMarkets.map(market => (
                    <MarketCard key={market.marketId} market={market} variant="active" />
                  ))}
                </div>
              )}
            </section>

            {/* Resolved Markets */}
            {resolvedMarkets.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold text-textPrimary mb-4">
                  Recently Resolved ({resolvedMarkets.length})
                </h2>
                <div className="grid gap-6">
                  {resolvedMarkets.slice(0, 3).map(market => (
                    <MarketCard key={market.marketId} market={market} variant="resolved" />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && address && (
          <CreatorDashboard variant={dashboardView} />
        )}

        {activeTab === 'leaderboard' && (
          <Leaderboard />
        )}

        {!address && activeTab !== 'markets' && (
          <div className="card text-center py-12">
            <h3 className="text-lg font-semibold text-textPrimary mb-2">Connect Wallet Required</h3>
            <p className="text-textSecondary">Please connect your wallet to access this feature</p>
          </div>
        )}
      </main>

      <CreateMarketModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
      />

      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'hsl(var(--surface))',
            color: 'hsl(var(--text-primary))',
            border: '1px solid hsl(230, 20%, 85%)',
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}