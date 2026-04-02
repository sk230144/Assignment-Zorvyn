import { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import { mockTransactions, getInsights, getMonthlyData, getCategoryBreakdown, getBalanceTrend } from '../data/mockData';

// ===== Initial State =====
const STORAGE_KEY = 'finvue-state';

function loadFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        transactions: parsed.transactions || mockTransactions,
        role: parsed.role || 'admin',
        theme: parsed.theme || 'dark'
      };
    }
  } catch(e) { /* ignore */ }
  return null;
}

function getInitialState() {
  const stored = loadFromStorage();
  const transactions = stored?.transactions || mockTransactions;

  return {
    transactions,
    role: stored?.role || 'admin', // 'admin' or 'viewer'
    theme: stored?.theme || 'dark', // 'dark' or 'light'
    activeView: 'dashboard', // 'dashboard', 'transactions', 'insights'
    
    // Filters
    filters: {
      search: '',
      category: 'all',
      type: 'all',
      status: 'all',
      dateRange: 'all', // 'all', '7d', '30d', '90d'
      sortBy: 'date',
      sortOrder: 'desc'
    },
    
    // Modal state
    modalOpen: false,
    editingTransaction: null,
    
    // Derived data (calculated below)
    insights: null,
    monthlyData: [],
    categoryBreakdown: [],
    balanceTrend: []
  };
}

function computeDerived(state) {
  const insights = getInsights(state.transactions);
  const monthlyData = getMonthlyData(state.transactions);
  const categoryBreakdown = getCategoryBreakdown(state.transactions);
  const balanceTrend = getBalanceTrend(state.transactions);
  return { ...state, insights, monthlyData, categoryBreakdown, balanceTrend };
}

// ===== Reducer =====
function appReducer(state, action) {
  let newState;
  
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, activeView: action.payload };
    
    case 'SET_ROLE':
      newState = { ...state, role: action.payload };
      break;

    case 'SET_THEME':
      newState = { ...state, theme: action.payload };
      break;

    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    
    case 'RESET_FILTERS':
      return {
        ...state,
        filters: {
          search: '',
          category: 'all',
          type: 'all',
          status: 'all',
          dateRange: 'all',
          sortBy: 'date',
          sortOrder: 'desc'
        }
      };
    
    case 'ADD_TRANSACTION':
      newState = {
        ...state,
        transactions: [action.payload, ...state.transactions],
        modalOpen: false,
        editingTransaction: null
      };
      return computeDerived(newState);
    
    case 'UPDATE_TRANSACTION':
      newState = {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
        modalOpen: false,
        editingTransaction: null
      };
      return computeDerived(newState);
    
    case 'DELETE_TRANSACTION':
      newState = {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload)
      };
      return computeDerived(newState);
    
    case 'OPEN_MODAL':
      return { ...state, modalOpen: true, editingTransaction: action.payload || null };
    
    case 'CLOSE_MODAL':
      return { ...state, modalOpen: false, editingTransaction: null };
    
    default:
      return state;
  }

  return newState;
}

// ===== Context =====
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, null, () => computeDerived(getInitialState()));

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        transactions: state.transactions,
        role: state.role,
        theme: state.theme
      }));
    } catch(e) { /* ignore */ }
  }, [state.transactions, state.role]);

  // Filtered & sorted transactions
  const getFilteredTransactions = useCallback(() => {
    let filtered = [...state.transactions];
    const { search, category, type, status, dateRange, sortBy, sortOrder } = state.filters;

    // Search
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(t =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.amount.toString().includes(q)
      );
    }

    // Category
    if (category !== 'all') {
      filtered = filtered.filter(t => t.category === category);
    }

    // Type
    if (type !== 'all') {
      filtered = filtered.filter(t => t.type === type);
    }

    // Status
    if (status !== 'all') {
      filtered = filtered.filter(t => t.status === status);
    }

    // Date range
    if (dateRange !== 'all') {
      const now = new Date('2025-12-31');
      let cutoff;
      switch (dateRange) {
        case '7d': cutoff = new Date(now - 7 * 86400000); break;
        case '30d': cutoff = new Date(now - 30 * 86400000); break;
        case '90d': cutoff = new Date(now - 90 * 86400000); break;
        default: cutoff = null;
      }
      if (cutoff) {
        filtered = filtered.filter(t => new Date(t.date) >= cutoff);
      }
    }

    // Sort
    filtered.sort((a, b) => {
      let cmp = 0;
      switch (sortBy) {
        case 'date': cmp = new Date(a.date) - new Date(b.date); break;
        case 'amount': cmp = a.amount - b.amount; break;
        case 'category': cmp = a.category.localeCompare(b.category); break;
        case 'description': cmp = a.description.localeCompare(b.description); break;
        default: cmp = 0;
      }
      return sortOrder === 'desc' ? -cmp : cmp;
    });

    return filtered;
  }, [state.transactions, state.filters]);

  const value = {
    state,
    dispatch,
    getFilteredTransactions,
    isAdmin: state.role === 'admin'
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
