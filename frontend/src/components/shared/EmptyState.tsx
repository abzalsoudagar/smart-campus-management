import * as React from 'react';
import { Inbox, ClipboardList, AlertCircle, Calendar, Users } from 'lucide-react'
import { cn } from '@/utils'

type EmptyIcon = 'inbox' | 'list' | 'alert' | 'calendar' | 'users';

const ICONS: Record<EmptyIcon, React.ElementType> = {
  inbox: Inbox,
  list: ClipboardList,
  alert: AlertCircle,
  calendar: Calendar,
  users: Users,
};

interface EmptyStateProps {
  icon?: EmptyIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon: IconName = 'inbox', title, description, action, className }: EmptyStateProps) {
  const Icon = ICONS[IconName];
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 text-center', className)}>
      <div className="w-16 h-16 rounded-xl bg-ink-surface border border-ink-border flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-ink-textMuted" />
      </div>
      <h3 className="text-lg font-semibold text-ink-text">{title}</h3>
      {description && <p className="text-ink-textMuted mt-2 max-w-xs">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
