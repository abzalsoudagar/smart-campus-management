import * as React from 'react';
import { cn } from '@/utils'

interface TableProps extends React.HTMLAttributes<HTMLTableElement> {
  children: React.ReactNode;
}

const Table = React.forwardRef<HTMLTableElement, TableProps>(({ className, ...props }, ref) => (
  <div className="table-container">
    <table ref={ref} className={cn('table', className)} {...props} />
  </div>
));
Table.displayName = 'Table';

const Thead = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <thead ref={ref} className={cn('', className)} {...props} />
  ),
);
Thead.displayName = 'Thead';

const Tbody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <tbody ref={ref} className={cn('divide-y divide-ink-border', className)} {...props} />
  ),
);
Tbody.displayName = 'Tbody';

const Tr = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => (
    <tr ref={ref} className={cn('', className)} {...props} />
  ),
);
Tr.displayName = 'Tr';

const Th = React.forwardRef<HTMLTableCellElement, React.HTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => (
    <th ref={ref} className={cn('', className)} {...props} />
  ),
);
Th.displayName = 'Th';

const Td = React.forwardRef<HTMLTableCellElement, React.HTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => (
    <td ref={ref} className={cn('', className)} {...props} />
  ),
);
Td.displayName = 'Td';

export { Table, Thead, Tbody, Tr, Th, Td };
