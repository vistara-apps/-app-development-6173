import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, DollarSign, Users, Activity, Award, Settings } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';

export default function CreatorDashboard({ variant = 'insights' }) {
  const { state } = useAppContext();
  const [timeRange, setTimeRange] = useState('7d');

  // Mock analytics data
  const revenueData = [
    { date: '2024-01-01', revenue: 12.50, participants: 15 },
    { date: '2024-01-02', revenue: 18.75, participants: 23 },
    { date: '2024-01-03', revenue: 25.00, participants: 31 },
    { date: '2024-01-04', revenue: 32.25, participants: 42 },
    { date: '2024-01-05', revenue: 28.50, participants: 38 },
    { date: '2024-01-06', revenue: 41.75, participants: 54 },
    { date: '2024-01-07', revenue: 35.00, participants: 47 },
  ];

  const marketPerformance = state.markets.map(market => ({
    question: market.question.substring(0, 30) + '...',
    pool: market.poolAmount,
    participants: market.participantCount || 0,
    revenue: market.poolAmount * (market.creatorCutPercentage / 100),
  }));

  if (variant === 'markets') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-textPrimary">Your Markets</h2>
          <div className="flex items-center space-x-2">
            <select className="input-field w-auto">
              <option value="all">All Markets</option>
              <option value="active">Active</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4">
          {state.markets.length === 0 ? (
            <div className="card text-center py-12">
              <Activity className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-textPrimary mb-2">No markets yet</h3>
              <p className="text-textSecondary">Create your first prediction market to start engaging your audience!</p>
            </div>
          ) : (
            state.markets.map(market => (
              <div key={market.marketId} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-textPrimary mb-2">{market.question}</h3>
                    <div className="flex items-center space-x-4 text-sm text-textSecondary">
                      <span>Pool: ${market.poolAmount.toFixed(2)}</span>
                      <span>Participants: {market.participantCount || 0}</span>
                      <span>Revenue: ${(market.poolAmount * (market.creatorCutPercentage / 100)).toFixed(2)}</span>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    market.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {market.status}
                  </div>
                </div>

                {market.status === 'active' && (
                  <div className="flex space-x-2">
                    <button className="btn-secondary text-sm px-4 py-2">
                      Resolve Market
                    </button>
                    <button className="text-sm px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
                      Edit
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <h2 className="text-2xl font-bold text-textPrimary">Analytics Dashboard</h2>
        <div className="flex items-center space-x-2">
          <select 
            value={timeRange} 
            onChange={(e) => setTimeRange(e.target.value)}
            className="input-field w-auto"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-md">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-textSecondary">Total Revenue</p>
              <p className="text-xl font-bold text-textPrimary">${state.analytics.totalRevenue.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/10 rounded-md">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-textSecondary">Total Participants</p>
              <p className="text-xl font-bold text-textPrimary">{state.analytics.totalParticipants}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-md">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-textSecondary">Active Markets</p>
              <p className="text-xl font-bold text-textPrimary">{state.analytics.activeMarkets}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-md">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-textSecondary">Avg Engagement</p>
              <p className="text-xl font-bold text-textPrimary">{state.analytics.avgEngagement.toFixed(1)}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Revenue Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString()} />
            <YAxis />
            <Tooltip 
              labelFormatter={(date) => new Date(date).toLocaleDateString()}
              formatter={(value, name) => [`$${value}`, name === 'revenue' ? 'Revenue' : 'Participants']}
            />
            <Line type="monotone" dataKey="revenue" stroke="hsl(240, 80%, 50%)" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Market Performance */}
      <div className="card">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Market Performance</h3>
        {marketPerformance.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={marketPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="question" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="pool" fill="hsl(180, 100%, 40%)" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center py-8">
            <Activity className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-textSecondary">No market data available yet</p>
          </div>
        )}
      </div>

      {/* Achievements */}
      <div className="card">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Recent Achievements</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-md">
            <Award className="w-6 h-6 text-yellow-600" />
            <div>
              <p className="font-medium text-textPrimary">First Market Creator</p>
              <p className="text-sm text-textSecondary">Created your first prediction market</p>
            </div>
          </div>
          
          {state.analytics.totalRevenue > 50 && (
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-md">
              <Award className="w-6 h-6 text-green-600" />
              <div>
                <p className="font-medium text-textPrimary">Revenue Milestone</p>
                <p className="text-sm text-textSecondary">Earned over $50 in total revenue</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}