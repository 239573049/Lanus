'use client';

import { useTheme, useLocale } from '@/stores';
import { useTranslation } from '@/i18n';
import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react';

export const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale } = useLocale();
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <h1 className="text-lg font-semibold">Lanus</h1>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            title={t('theme.light')}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocale(locale === 'en' ? 'zh-CN' : 'en')}
          >
            {locale === 'en' ? 'EN' : '中'}
          </Button>
        </div>
      </div>
    </header>
  );
};
