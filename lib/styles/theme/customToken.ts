import type { CustomToken } from '@/types';
import { THEME_COLORS } from '@/lib/config';

export const generateCustomToken = (isDarkMode: boolean): CustomToken => {
  const colors = isDarkMode ? THEME_COLORS.dark : THEME_COLORS.light;

  return {
    primaryColor: '#3b82f6',
    neutralColor: '#71717a',
    colorBgContainerSecondary: colors.bgSecondary,
    colorBorderSecondary: colors.borderSecondary,
    colorTextSecondary: colors.textSecondary,
    colorBg: colors.bg,
    colorBorder: colors.border,
    colorText: colors.text,
  };
};
