import * as React from 'react';
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { cn } from '@/utils'

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchBar({ value, onChange, placeholder = 'Search...', className }: SearchBarProps) {
  return (
    <div className={cn('relative w-full max-w-md', className)}>
      <div className="absolute left-3 top-3.5 text-ink-textMuted">
        <Search className="w-4 h-4" />
      </div>
      <Input
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-10"
      />
    </div>
  );
}
