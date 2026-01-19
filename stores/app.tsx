'use client';

import { createContext, useContext, useReducer, ReactNode, useCallback } from 'react';
import type { Theme, Locale } from '@/types';

export interface AppState {
  theme: Theme;
  locale: Locale;
  sidebarOpen: boolean;
}

export type AppAction =
  | { type: 'SET_THEME'; payload: Theme }
  | { type: 'SET_LOCALE'; payload: Locale }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'SET_SIDEBAR'; payload: boolean };

const initialState: AppState = {
  theme: 'dark',
  locale: 'en',
  sidebarOpen: true,
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'SET_LOCALE':
      return { ...state, locale: action.payload };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case 'SET_SIDEBAR':
      return { ...state, sidebarOpen: action.payload };
    default:
      return state;
  }
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const useTheme = () => {
  const { state, dispatch } = useApp();
  return {
    theme: state.theme,
    setTheme: useCallback(
      (theme: Theme) => dispatch({ type: 'SET_THEME', payload: theme }),
      [dispatch]
    ),
    toggleTheme: useCallback(
      () => dispatch({ type: 'SET_THEME', payload: state.theme === 'dark' ? 'light' : 'dark' }),
      [dispatch, state.theme]
    ),
  };
};

export const useLocale = () => {
  const { state, dispatch } = useApp();
  return {
    locale: state.locale,
    setLocale: useCallback(
      (locale: Locale) => dispatch({ type: 'SET_LOCALE', payload: locale }),
      [dispatch]
    ),
  };
};

export const useSidebar = () => {
  const { state, dispatch } = useApp();
  return {
    sidebarOpen: state.sidebarOpen,
    toggleSidebar: useCallback(
      () => dispatch({ type: 'TOGGLE_SIDEBAR' }),
      [dispatch]
    ),
    setSidebar: useCallback(
      (open: boolean) => dispatch({ type: 'SET_SIDEBAR', payload: open }),
      [dispatch]
    ),
  };
};
