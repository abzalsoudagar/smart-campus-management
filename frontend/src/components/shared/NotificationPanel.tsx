import * as React from 'react';
import { Bell, Clock, X } from 'lucide-react'
import { cn } from '@/utils'

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'danger';
}

const MOCK_NOTIFICATIONS: Notification[] = [
  { id: '1', title: 'Assignment submitted', message: 'Database Management assignment has been submitted successfully.', time: '10m ago', read: false, type: 'success' },
  { id: '2', title: 'Upcoming examination', message: 'AI mid-semester exam scheduled for Oct 15.', time: '2h ago', read: false, type: 'warning' },
  { id: '3', title: 'New event', message: 'TechFest 2025 registration is now open.', time: '5h ago', read: true, type: 'info' },
  { id: '4', title: 'Grade published', message: 'Operating Systems internal marks published.', time: '1d ago', read: true, type: 'info' },
];

interface NotificationPanelProps {
  className?: string;
}

export function NotificationPanel({ className }: NotificationPanelProps) {
  const [open, setOpen] = React.useState(false);
  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.read).length;
  const typeColors: Record<string, string> = {
    info: 'text-brand-300',
    success: 'text-success',
    warning: 'text-warning',
    danger: 'text-danger',
  };
  return (
    <div className={cn('relative', className)}>
      <button
        onClick={() => setOpen(true)}
        className="relative p-2 text-ink-textMuted hover:text-brand-300 transition-colors"
        aria-label="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-danger rounded-full border-2 border-ink-bg"></span>
        )}
      </button>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md bg-ink-card border border-ink-border rounded-2xl soft-shadow-lg text-ink-text flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-ink-border flex items-center justify-between">
              <h3 className="font-semibold text-ink-text">Notifications</h3>
              <button
                onClick={() => setOpen(false)}
                className="text-ink-textMuted hover:text-ink-text"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto py-2 space-y-2">
              {MOCK_NOTIFICATIONS.map((n) => (
                <div key={n.id} className="px-4 py-3 border-b border-ink-border/50 flex gap-3 items-start">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium ${n.type === 'success' ? 'bg-success/10 text-success' : n.type === 'warning' ? 'bg-warning/10 text-warning' : n.type === 'danger' ? 'bg-danger/10 text-danger' : 'bg-brand-500/10 text-brand-300'}`}>
                    {n.type === 'info' ? <Bell className="w-4 h-4" /> : n.type === 'success' ? <Clock className="w-4 h-4" /> : <AlertIcon />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-ink-text">{n.title}</p>
                    <p className="text-xs text-ink-textMuted mt-0.5">{n.message}</p>
                    <p className="text-xs text-ink-textDim mt-1">{n.time}</p>
                  </div>
                </div>
              ))}
              <div className="px-4 py-3 border-t border-ink-border/50">
                <button className="w-full text-xs text-brand-300 hover:underline">View all notifications</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AlertIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3" />
    </svg>
  );
}
