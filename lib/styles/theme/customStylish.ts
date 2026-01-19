import type { CustomStylish } from '@/types';

export interface StyleContext {
  isDarkMode: boolean;
  token: Record<string, string>;
}

export const generateCustomStylish = ({ isDarkMode, token }: StyleContext): CustomStylish => {
  return {
    blur: `
      backdrop-filter: saturate(150%) blur(10px);
    `,
    blurStrong: `
      backdrop-filter: saturate(150%) blur(36px);
    `,
    shadow: `
      box-shadow:
        0 1px 0 -1px ${isDarkMode ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.1)'},
        0 1px 2px -0.5px ${isDarkMode ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.1)'},
        0 2px 2px -1px ${isDarkMode ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.1)'},
        0 3px 6px -4px ${isDarkMode ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.1)'};
    `,
    disabled: `
      cursor: not-allowed;
      opacity: 0.5;
    `,
  };
};
