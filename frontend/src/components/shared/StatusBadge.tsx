import { Badge } from '@/components/ui/Badge'

type Status = 'present' | 'absent' | 'late' | 'open' | 'in_progress' | 'resolved' | 'rejected' | 'upcoming' | 'ongoing' | 'completed' | 'cancelled' | 'pending' | 'approved' | 'active' | 'inactive';

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config: Record<string, { label: string; variant: 'brand' | 'success' | 'warning' | 'danger' | 'accent' | 'ghost' }> = {
    present: { label: 'Present', variant: 'success' },
    absent: { label: 'Absent', variant: 'danger' },
    late: { label: 'Late', variant: 'warning' },
    open: { label: 'Open', variant: 'brand' },
    in_progress: { label: 'In Progress', variant: 'brand' },
    resolved: { label: 'Resolved', variant: 'success' },
    rejected: { label: 'Rejected', variant: 'danger' },
    upcoming: { label: 'Upcoming', variant: 'brand' },
    ongoing: { label: 'Ongoing', variant: 'accent' },
    completed: { label: 'Completed', variant: 'success' },
    cancelled: { label: 'Cancelled', variant: 'danger' },
    pending: { label: 'Pending', variant: 'warning' },
    approved: { label: 'Approved', variant: 'success' },
    active: { label: 'Active', variant: 'success' },
    inactive: { label: 'Inactive', variant: 'danger' },
  };
  const c = config[status] || { label: status, variant: 'ghost' };
  return <Badge variant={c.variant} className={className}>{c.label}</Badge>;
}
