import * as React from 'react';
import { Upload, FileText, Image as ImageIcon } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils'

interface FileUploaderProps {
  value: File[];
  onChange: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  className?: string;
}

export function FileUploader({ value, onChange, accept, multiple = true, className }: FileUploaderProps) {
  const [drag, setDrag] = React.useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDrag(false);
    const files = Array.from(e.dataTransfer.files);
    onChange([...value, ...files]);
  };

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    onChange([...value, ...files]);
  };

  const removeFile = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  return (
    <div className={cn('relative', className)}>
      <div
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={handleDrop}
        className={cn(
          'border-2 border-dashed border-ink-border rounded-xl p-6 text-center transition-colors duration-200',
          drag ? 'border-brand-500 bg-brand-500/5' : 'hover:bg-ink-surface/30',
        )}
      >
        <input type="file" accept={accept} multiple={multiple} onChange={handleSelect} className="hidden" />
        <div className="flex flex-col items-center justify-center gap-2">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-ink-surface border border-ink-border">
            {accept?.includes('image') ? <ImageIcon className="w-5 h-5 text-ink-textMuted" /> : <Upload className="w-5 h-5 text-ink-textMuted" />}
          </div>
          <p className="text-sm text-ink-textMuted">
            Drag & drop files here or {multiple ? 'browse' : 'select'} file
          </p>
          <p className="text-xs text-ink-textDim">PDF, DOC, DOCX, images allowed</p>
        </div>
      </div>
      {value.length > 0 && (
        <div className="mt-4 space-y-2">
          {value.map((file, i) => (
            <div key={i} className="flex items-center justify-between px-3 py-2 bg-ink-surface rounded-lg border border-ink-border text-xs">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-ink-textMuted" />
                <span className="truncate max-w-xs">{file.name}</span>
              </div>
              <button
                onClick={() => removeFile(i)}
                className="text-ink-textMuted hover:text-danger"
              >
                Remove
              </button>
            </div>
          ))}
          <p className="text-xs text-ink-textDim">{value.length} file(s) selected</p>
        </div>
      )}
    </div>
  );
}
