'use client';

import { useEffect, ReactNode } from 'react';
import { useTheme } from '@/stores';

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const { theme } = useTheme();

  useEffect(() => {
    // Apply theme to document root
    const root = document.documentElement;

    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return <>{children}</>;
};
