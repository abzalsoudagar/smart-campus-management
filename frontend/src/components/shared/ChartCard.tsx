import * as React from 'react';
import { cn } from '@/utils'

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  subtitle?: string;
  className?: string;
  footer?: React.ReactNode;
}

export function ChartCard({ title, children, subtitle, className, footer }: ChartCardProps) {
  return (
    <div className={cn('stat-card', className)}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-ink-textMuted">{title}</p>
          {subtitle && <p className="text-xs text-ink-textMuted mt-0.5">{subtitle}</p>}
        </div>
      </div>
      <div className="h-64 w-full">{children}</div>
      {footer && <div className="mt-4">{footer}</div>}
    </div>
  );
}
