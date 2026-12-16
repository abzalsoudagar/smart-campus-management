import * as React from 'react';
import { cn } from '@/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'brand' | 'brand-outline' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'default' | 'lg';
  asChild?: boolean;
}

const VARIANTS: Record<string, string> = {
  brand: 'bg-brand-300 text-ink-bg hover:bg-brand-200 focus:ring-brand-400/50 active:scale-[0.98]',
  'brand-outline':
    'border border-brand-500/30 text-brand-300 hover:bg-brand-500/10 focus:ring-brand-500/20',
  ghost: 'text-ink-textMuted hover:bg-ink-surface hover:text-ink-text focus:ring-ink-border/30',
  danger: 'bg-danger text-white hover:bg-danger/90 focus:ring-danger/30',
  success: 'bg-success text-white hover:bg-success/90 focus:ring-success/30',
};

const SIZES: Record<string, string> = {
  sm: 'px-3 py-1.5 text-xs',
  default: 'px-4 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', asChild = false, ...props }, ref) => {
    const base = 'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-ink-bg disabled:opacity-50 disabled:pointer-events-none';
    if (asChild) {
      const child = React.Children.only(props.children as React.ReactNode);
      return React.cloneElement(child as React.ReactElement, {
        ...(props as any),
        ref,
        className: cn(base, VARIANTS[variant], SIZES[size], className, (child as React.ReactElement).props.className),
      });
    }
    return (
      <button
        ref={ref}
        className={cn(base, VARIANTS[variant], SIZES[size], className)}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export { Button };
