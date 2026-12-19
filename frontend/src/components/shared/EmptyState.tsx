import * as React from 'react';
import { Inbox, ClipboardList, AlertCircle, Calendar, Users, BookOpen, Bell, Ticket } from 'lucide-react';
import { cn } from '@/utils';

type EmptyIcon = 'inbox' | 'list' | 'alert' | 'calendar' | 'users' | 'book' | 'bell' | 'ticket';

const ICONS: Record<EmptyIcon, React.ElementType> = {
  inbox: Inbox,
  list: ClipboardList,
  alert: AlertCircle,
  calendar: Calendar,
  users: Users,
  book: BookOpen,
  bell: Bell,
  ticket: Ticket,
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
    <div className={cn('empty-state', className)}>
      <div className="empty-state-icon">
        <Icon className="w-8 h-8 text-ink-textMuted" />
      </div>
      <h3 className="empty-state-title">{title}</h3>
      {description && <p className="empty-state-description">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}