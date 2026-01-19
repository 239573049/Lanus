'use client';

import { ReactNode } from 'react';
import { ThemeProvider } from 'next-themes';
import { AuthProvider } from './AuthProvider';

interface GlobalProviderProps {
  children: ReactNode;
}

/**
 * Global Provider Component
 *
 * Wraps the entire application with necessary providers:
 * - ThemeProvider: Handles dark/light mode
 * - AuthProvider: Manages authentication state
 *
 * Architecture: Based on LobeChat's provider pattern
 */
export const GlobalProvider: React.FC<GlobalProviderProps> = ({ children }) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <AuthProvider>
        {children}
      </AuthProvider>
    </ThemeProvider>
  );
};
