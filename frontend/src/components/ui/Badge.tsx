import * as React from 'react';
import { cn } from '@/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'brand' | 'success' | 'warning' | 'danger' | 'accent' | 'ghost';
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'ghost', ...props }, ref) => {
    const variants = {
      brand: 'bg-brand-500/10 text-brand-300 border border-brand-500/20',
      success: 'bg-success/10 text-success border border-success/20',
      warning: 'bg-warning/10 text-warning border border-warning/20',
      danger: 'bg-danger/10 text-danger border border-danger/20',
      accent: 'bg-accent/10 text-accent border border-accent/20',
      ghost: 'bg-ink-surface text-ink-textMuted border border-ink-border',
    };
    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
          variants[variant],
          className,
        )}
        {...props}
      />
    );
  },
);
Badge.displayName = 'Badge';

export { Badge };
