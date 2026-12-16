import * as React from 'react';
import { cn } from '@/utils'

interface DashboardCardProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function DashboardCard({ children, header, footer, className, padding = 'md' }: DashboardCardProps) {
  const paddingMap = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };
  return (
    <div className={cn('card', paddingMap[padding], className)}>
      {header && <div className="mb-4">{header}</div>}
      <div>{children}</div>
      {footer && <div className="mt-4">{footer}</div>}
    </div>
  );
}

export interface DataTableColumn<T> {
  key: string;
  label: string;
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  className,
}: {
  columns: DataTableColumn<T>[];
  data: T[];
  className?: string;
}) {
  return (
    <div className={cn('table-container', className)}>
      <table className="table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-border">
          {data.map((row, i) => (
            <tr key={i}>
              {columns.map((col) => (
                <td key={col.key}>
                  {col.render ? col.render(row) : <span className="text-ink-text">{row[col.key]}</span>}
                </td>
              ))}
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="text-center py-8 text-ink-textMuted">
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
