'use client';

import { createContext, useContext, ReactNode } from 'react';
import type { Locale } from '@/types';

export type TranslationKey = string;

export interface I18nContextValue {
  locale: Locale;
  t: (key: TranslationKey, defaultValue?: string) => string;
}

const defaultI18nValue: I18nContextValue = {
  locale: 'en',
  t: (key: TranslationKey, defaultValue?: string) => defaultValue || key,
};

export const I18nContext = createContext<I18nContextValue>(defaultI18nValue);

export interface I18nProviderProps {
  children: ReactNode;
  locale: Locale;
  resources: Record<Locale, Record<TranslationKey, string>>;
}

export const I18nProvider = ({ children, locale, resources }: I18nProviderProps) => {
  const value: I18nContextValue = {
    locale,
    t: (key: TranslationKey, defaultValue?: string) => {
      return resources[locale]?.[key] || defaultValue || key;
    },
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return context;
};

export const useTranslation = () => {
  const { t } = useI18n();
  return { t };
};
