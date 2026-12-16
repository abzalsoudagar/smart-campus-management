import * as React from 'react';
import { X } from 'lucide-react'
import { cn } from '@/utils'
import { AnimatePresence, motion } from 'framer-motion'

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
}

export function Modal({ open, onClose, title, description, children }: ModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-ink-card border border-ink-border rounded-2xl soft-shadow-lg text-ink-text animate-scale-in"
          >
            <div className="px-6 py-5 border-b border-ink-border">
              {title && (
                <h3 className="text-lg font-semibold text-ink-text">{title}</h3>
              )}
              {description && (
                <p className="text-sm text-ink-textMuted mt-1">{description}</p>
              )}
            </div>
            <div className="px-6 py-5 max-h-[60vh] overflow-y-auto">{children}</div>
            <div className="px-6 py-4 border-t border-ink-border bg-ink-surface/30 flex justify-end gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-ink-textMuted hover:bg-ink-surface rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-ink-textMuted hover:text-brand-300 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
