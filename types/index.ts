/**
 * Global type definitions
 */

export type Theme = 'light' | 'dark';
export type Locale = 'en' | 'zh-CN';

export interface AppConfig {
  theme: {
    defaultMode: Theme;
    primaryColor: string;
    neutralColor: string;
  };
  i18n: {
    defaultLocale: Locale;
    locales: Locale[];
  };
  api: {
    baseUrl: string;
    timeout: number;
  };
}

export interface CustomToken {
  primaryColor: string;
  neutralColor: string;
  colorBgContainerSecondary: string;
  colorBorderSecondary: string;
  colorTextSecondary: string;
  [key: string]: string;
}

export interface CustomStylish {
  blur: string;
  blurStrong: string;
  shadow: string;
  disabled: string;
  [key: string]: string;
}

// Model types
export * from './models';

// API types
export * from './api';


