import * as React from 'react';
import { Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className={cn('w-9 h-9 px-0', className)}
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-4 h-4 text-brand-300" />
      ) : (
        <Moon className="w-4 h-4 text-ink-textMuted" />
      )}
    </Button>
  );
}
