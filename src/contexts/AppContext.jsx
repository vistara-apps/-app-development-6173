import React, { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

const initialState = {
  user: {
    id: null,
    farcasterId: null,
    walletAddress: null,
    points: 0,
    badges: [],
    streak: 0
  },
  markets: [],
  participants: [],
  bets: [],
  analytics: {
    totalRevenue: 0,
    totalParticipants: 0,
    activeMarkets: 0,
    avgEngagement: 0
  }
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: { ...state.user, ...action.payload } };
    
    case 'ADD_MARKET':
      return { 
        ...state, 
        markets: [...state.markets, action.payload],
        analytics: {
          ...state.analytics,
          activeMarkets: state.analytics.activeMarkets + 1
        }
      };
    
    case 'UPDATE_MARKET':
      return {
        ...state,
        markets: state.markets.map(market => 
          market.marketId === action.payload.marketId 
            ? { ...market, ...action.payload } 
            : market
        )
      };
    
    case 'PLACE_BET':
      return {
        ...state,
        bets: [...state.bets, action.payload],
        user: {
          ...state.user,
          points: state.user.points + 10 // Gamification points
        }
      };
    
    case 'RESOLVE_MARKET':
      const resolvedMarket = action.payload;
      const winningBets = state.bets.filter(bet => 
        bet.marketId === resolvedMarket.marketId && 
        bet.outcomeId === resolvedMarket.winningOutcomeId
      );
      
      return {
        ...state,
        markets: state.markets.map(market => 
          market.marketId === resolvedMarket.marketId 
            ? { ...market, status: 'resolved', winningOutcomeId: resolvedMarket.winningOutcomeId }
            : market
        ),
        user: {
          ...state.user,
          points: state.user.points + (winningBets.length > 0 ? 50 : 0) // Bonus for winning
        },
        analytics: {
          ...state.analytics,
          activeMarkets: state.analytics.activeMarkets - 1,
          totalRevenue: state.analytics.totalRevenue + (resolvedMarket.poolAmount * 0.05) // 5% creator cut
        }
      };
    
    case 'UPDATE_ANALYTICS':
      return { ...state, analytics: { ...state.analytics, ...action.payload } };
    
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}