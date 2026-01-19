import type { AppConfig } from '@/types';

export const appConfig: AppConfig = {
  theme: {
    defaultMode: 'dark',
    primaryColor: '#3b82f6',
    neutralColor: '#71717a',
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh-CN'],
  },
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
    timeout: 10000,
  },
};

export const THEME_COLORS = {
  light: {
    bg: '#ffffff',
    bgSecondary: '#f5f5f5',
    border: '#e5e7eb',
    borderSecondary: '#d1d5db',
    text: '#1f2937',
    textSecondary: '#6b7280',
  },
  dark: {
    bg: '#0f172a',
    bgSecondary: '#1e293b',
    border: '#334155',
    borderSecondary: '#475569',
    text: '#f1f5f9',
    textSecondary: '#cbd5e1',
  },
};

export const BREAKPOINTS = {
  xs: 320,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};
