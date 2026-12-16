import * as React from 'react';
import { Input } from '@/components/ui/Input'
import { cn } from '@/utils'

interface FormInputProps {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  helper?: string;
  required?: boolean;
}

export function FormInput({ label, id, type = 'text', value, onChange, error, helper, required }: FormInputProps) {
  return (
    <div className="form-group">
      <label htmlFor={id} className="label">
        {label}{required && <span className="text-danger ml-1">*</span>}
      </label>
      <Input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} error={!!error} />
      {error && <p className="form-error">{error}</p>}
      {helper && !error && <p className="form-hint">{helper}</p>}
    </div>
  );
}
