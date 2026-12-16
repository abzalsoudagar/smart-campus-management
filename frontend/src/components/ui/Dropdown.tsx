import * as React from 'react';
import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils'

interface DropdownProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: 'left' | 'right';
}

export function Dropdown({ trigger, children, align = 'right' }: DropdownProps) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative inline-block" onClick={(e) => e.stopPropagation()}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-ink-textMuted bg-ink-card border border-ink-border rounded-lg hover:bg-ink-surface transition-colors"
      >
        {React.cloneElement(trigger as React.ReactElement, { className: 'w-4 h-4' })}
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div
          className={cn(
            'absolute z-50 mt-2 w-48 bg-ink-card border border-ink-border rounded-xl soft-shadow-lg text-ink-text py-2 animate-fade-in',
            align === 'right' ? 'right-0' : 'left-0',
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}

interface DropdownItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  destructive?: boolean;
}

export function DropdownItem({ href, destructive = false, className, ...props }: DropdownItemProps) {
  if (href) {
    return (
      <a
        href={href}
        className={cn(
          'block px-4 py-2 text-sm text-ink-textMuted hover:bg-ink-surface hover:text-brand-300 transition-colors',
          destructive ? 'text-danger hover:text-danger hover:bg-danger/10' : '',
          className,
        )}
      />
    );
  }
  return (
    <button
      className={cn(
        'w-full text-left block px-4 py-2 text-sm text-ink-textMuted hover:bg-ink-surface hover:text-brand-300 transition-colors',
        destructive ? 'text-danger hover:text-danger hover:bg-danger/10' : '',
        className,
      )}
      {...props}
    />
  );
}
