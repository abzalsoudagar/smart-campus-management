import * as React from 'react';
import { Filter, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils'

interface FilterOption {
  label: string;
  value: string;
}

interface FilterPanelProps {
  open: boolean;
  onClose: () => void;
  onApply: (filters: Record<string, string>) => void;
  filters: Record<string, { label: string; options: FilterOption[] }>;
  currentFilters: Record<string, string>;
}

export function FilterPanel({ open, onClose, onApply, filters, currentFilters }: FilterPanelProps) {
  const [values, setValues] = React.useState<Record<string, string>>(currentFilters);

  const handleApply = () => {
    onApply(values);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-ink-card border border-ink-border rounded-2xl soft-shadow-lg text-ink-text w-full max-w-md animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <div className="px-6 py-4 border-b border-ink-border flex items-center justify-between">
          <h3 className="font-semibold text-ink-text">Filters</h3>
          <button onClick={onClose} className="text-ink-textMuted hover:text-ink-text">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="px-6 py-4 space-y-4">
          {Object.entries(filters).map(([key, field]) => (
            <div key={key} className="space-y-2">
              <label className="text-sm font-medium text-ink-text">{field.label}</label>
              <Select
                value={values[key] || ''}
                onValueChange={(v) => setValues({ ...values, [key]: v })}
                options={field.options}
              />
            </div>
          ))}
        </div>
        <div className="px-6 py-4 border-t border-ink-border bg-ink-surface/30 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>Reset</Button>
          <Button variant="brand" onClick={handleApply}>Apply filters</Button>
        </div>
      </div>
    </div>
  );
}

export function FilterButton({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  return (
    <Button variant="ghost" size="sm" onClick={onOpen} className="flex items-center gap-2">
      <Filter className="w-4 h-4" />
      <span className="text-xs font-medium">{open ? 'Hide filters' : 'Filters'}</span>
    </Button>
  );
}

// Minimal Select component
interface SelectProps {
  value: string;
  onValueChange: (value: string) => void;
  options: FilterOption[];
}

function Select({ value, onValueChange, options }: SelectProps) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative" onClick={(e) => e.stopPropagation()}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-3 py-2 text-sm text-ink-text bg-ink-card border border-ink-border rounded-lg justify-between items-center flex hover:bg-ink-surface transition-colors"
      >
        {options.find((o) => o.value === value)?.label || 'Select'}
        <span className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
        </span>
      </button>
      {open && (
        <div className="absolute z-50 mt-1 w-full bg-ink-card border border-ink-border rounded-lg soft-shadow-lg max-h-60 overflow-y-auto py-1">
          {options.map((o) => (
            <button
              key={o.value}
              onClick={() => { onValueChange(o.value); setOpen(false); }}
              className={`w-full text-left px-3 py-2 text-sm ${o.value === value ? 'bg-brand-500/10 text-brand-300' : 'text-ink-textMuted hover:bg-ink-surface hover:text-ink-text'}`}
            >
              {o.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
