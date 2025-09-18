import React from 'react';
import { Trophy, Zap, TrendingUp } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';

export default function Leaderboard() {
  const { state } = useAppContext();

  // Mock leaderboard data
  const topPredictors = [
    { id: 1, name: 'CryptoWizard', points: 2450, accuracy: 78.5, streak: 12, avatar: '🧙‍♂️' },
    { id: 2, name: 'StreamOracle', points: 2380, accuracy: 82.1, streak: 8, avatar: '🔮' },
    { id: 3, name: 'PredictionKing', points: 2290, accuracy: 75.3, streak: 15, avatar: '👑' },
    { id: 4, name: 'MarketMaster', points: 2180, accuracy: 80.2, streak: 6, avatar: '🎯' },
    { id: 5, name: 'DataDriven', points: 2050, accuracy: 77.8, streak: 9, avatar: '📊' },
  ];

  const topCreators = [
    { id: 1, name: 'StreamKing', revenue: 1250.50, markets: 45, engagement: 89.2, avatar: '👑' },
    { id: 2, name: 'ContentQueen', revenue: 980.75, markets: 38, engagement: 92.1, avatar: '👸' },
    { id: 3, name: 'GameMaster', revenue: 875.25, markets: 42, engagement: 85.7, avatar: '🎮' },
    { id: 4, name: 'TechGuru', revenue: 650.00, markets: 28, engagement: 87.3, avatar: '💻' },
    { id: 5, name: 'SportsFan', revenue: 545.50, markets: 32, engagement: 83.4, avatar: '⚽' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-textPrimary mb-2">Leaderboards</h2>
        <p className="text-textSecondary">Top performers in the PredictaStream community</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Predictors */}
        <div className="card">
          <div className="flex items-center space-x-2 mb-6">
            <Trophy className="w-6 h-6 text-yellow-600" />
            <h3 className="text-lg font-semibold text-textPrimary">Top Predictors</h3>
          </div>
          
          <div className="space-y-3">
            {topPredictors.map((predictor, index) => (
              <div key={predictor.id} className="flex items-center space-x-4 p-3 rounded-md hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    index === 0 ? 'bg-yellow-100 text-yellow-800' :
                    index === 1 ? 'bg-gray-100 text-gray-800' :
                    index === 2 ? 'bg-orange-100 text-orange-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {index + 1}
                  </div>
                  <span className="text-2xl">{predictor.avatar}</span>
                  <div>
                    <p className="font-medium text-textPrimary">{predictor.name}</p>
                    <p className="text-sm text-textSecondary">{predictor.accuracy}% accuracy</p>
                  </div>
                </div>
                
                <div className="ml-auto text-right">
                  <div className="flex items-center space-x-1 text-accent">
                    <Zap className="w-4 h-4" />
                    <span className="font-semibold">{predictor.points}</span>
                  </div>
                  <div className="text-sm text-textSecondary">
                    {predictor.streak} streak
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Creators */}
        <div className="card">
          <div className="flex items-center space-x-2 mb-6">
            <TrendingUp className="w-6 h-6 text-primary" />
            <h3 className="text-lg font-semibold text-textPrimary">Top Creators</h3>
          </div>
          
          <div className="space-y-3">
            {topCreators.map((creator, index) => (
              <div key={creator.id} className="flex items-center space-x-4 p-3 rounded-md hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    index === 0 ? 'bg-yellow-100 text-yellow-800' :
                    index === 1 ? 'bg-gray-100 text-gray-800' :
                    index === 2 ? 'bg-orange-100 text-orange-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {index + 1}
                  </div>
                  <span className="text-2xl">{creator.avatar}</span>
                  <div>
                    <p className="font-medium text-textPrimary">{creator.name}</p>
                    <p className="text-sm text-textSecondary">{creator.markets} markets • {creator.engagement}% engagement</p>
                  </div>
                </div>
                
                <div className="ml-auto text-right">
                  <div className="font-semibold text-green-600">
                    ${creator.revenue.toFixed(0)}
                  </div>
                  <div className="text-sm text-textSecondary">
                    revenue
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User Position */}
      {state.user.walletAddress && (
        <div className="card bg-accent/5 border-accent/20">
          <h3 className="text-lg font-semibold text-textPrimary mb-4">Your Position</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">{state.user.points}</div>
              <div className="text-sm text-textSecondary">Points</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{state.user.streak}</div>
              <div className="text-sm text-textSecondary">Current Streak</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">#{Math.floor(Math.random() * 100) + 1}</div>
              <div className="text-sm text-textSecondary">Global Rank</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}