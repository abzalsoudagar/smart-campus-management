import * as React from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils'

interface ConfirmationDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  children?: React.ReactNode;
}

export function ConfirmationDialog({
  open,
  onClose,
  onConfirm,
  title = 'Confirm action',
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  children,
}: ConfirmationDialogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-ink-card border border-ink-border rounded-2xl soft-shadow-lg text-ink-text w-full max-w-md animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-ink-border">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center mt-0.5 bg-danger/10 text-danger">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">{title}</h3>
              {message && <p className="text-sm text-ink-textMuted mt-1">{message}</p>}
            </div>
          </div>
        </div>
        <div className="px-6 py-4">
          {children}
        </div>
        <div className="px-6 py-4 border-t border-ink-border bg-ink-surface/30 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button variant={destructive ? 'danger' : 'brand'} onClick={(e) => { e.stopPropagation(); onConfirm(); }}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
