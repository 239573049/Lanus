import type { CustomToken } from '@/types';

export const generateCustomToken = (isDarkMode: boolean): CustomToken => {
  return {
    primaryColor: '#3b82f6',
    neutralColor: '#71717a',
    colorBgContainerSecondary: isDarkMode ? '#1e293b' : '#f8fafc',
    colorBorderSecondary: isDarkMode ? '#334155' : '#e2e8f0',
    colorTextSecondary: isDarkMode ? '#cbd5e1' : '#64748b',
    colorBgLayout: isDarkMode ? '#0f172a' : '#ffffff',
    colorBgContainer: isDarkMode ? '#1e293b' : '#f8fafc',
    colorBorder: isDarkMode ? '#475569' : '#cbd5e1',
    colorText: isDarkMode ? '#f1f5f9' : '#1e293b',
    colorFill: isDarkMode ? '#334155' : '#e2e8f0',
    colorFillSecondary: isDarkMode ? '#475569' : '#cbd5e1',
    colorFillTertiary: isDarkMode ? '#64748b' : '#e2e8f0',
  };
};

export const baseToken = {
  fontSize: 14,
  fontSizeHeading1: 38,
  fontSizeHeading2: 30,
  fontSizeHeading3: 24,
  fontSizeHeading4: 20,
  fontSizeHeading5: 16,
  lineHeight: 1.5,
  lineHeightHeading1: 1.2,
  lineHeightHeading2: 1.35,
  borderRadius: 6,
  borderRadiusLG: 8,
  borderRadiusSM: 4,
  borderRadiusXS: 2,
};
