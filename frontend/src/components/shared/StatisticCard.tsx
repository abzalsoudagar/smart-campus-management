import * as React from 'react';
import { cn } from '@/utils'
import { ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react'

interface StatisticCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: { value: number; positive: boolean };
  icon?: React.ElementType;
  className?: string;
}

export function StatisticCard({
  title,
  value,
  subtitle,
  trend,
  icon: IconComponent = Activity,
  className,
}: StatisticCardProps) {
  return (
    <div className={cn('stat-card', className)}>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col">
          <p className="stat-label text-ink-textMuted">{title}</p>
          <p className="text-2xl font-bold text-ink-text mt-1">{value}</p>
          {subtitle && <p className="text-xs text-ink-textMuted mt-1">{subtitle}</p>}
        </div>
        <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-300">
          <IconComponent className="w-5 h-5" />
        </div>
      </div>
      {trend !== undefined && (
        <div className="mt-3 flex items-center gap-1 text-xs">
          <span className={cn('w-1.5 h-1.5 rounded-full', trend.positive ? 'bg-success' : 'bg-danger')} />
          <span className={cn(trend.positive ? 'text-success' : 'text-danger', 'font-medium')}>
            {trend.positive ? '+' : ''}{trend.value}%
          </span>
          <span className="text-ink-textMuted">vs last period</span>
        </div>
      )}
    </div>
  );
}
