import * as React from 'react';
import { cn } from '@/utils'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', error = false, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          'flex w-full px-4 py-2.5 text-sm bg-ink-card border rounded-lg placeholder:text-ink-textMuted text-ink-text',
          'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-ink-bg transition-colors duration-200',
          error
            ? 'border-danger focus:ring-danger/50 focus:border-danger/50'
            : 'border-ink-border focus:ring-brand-500/50 focus:border-brand-500/50',
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = 'Input';

export { Input };
