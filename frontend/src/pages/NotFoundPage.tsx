import { Link } from 'lucide-react'
import * as React from 'react';
import { Button } from '@/components/ui/Button'

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-ink-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-ink-card border border-ink-border rounded-2xl soft-shadow-lg p-10 text-center">
          <div className="text-6xl font-mono text-brand-300 mb-4">404</div>
          <h2 className="text-xl font-bold text-ink-text mb-2">Page Not Found</h2>
          <p className="text-ink-textMuted text-sm mb-6">
            The page you're looking for doesn't exist.
          </p>
          <Button variant="brand" asChild>
            <Link to="/dashboard">Go to Dashboard</Link>
          </Button>
        </div>
        <p className="mt-8 text-center text-xs text-ink-textDim">
          GM University, Davangere &mdash; AI-Powered University Management Ecosystem
        </p>
      </div>
    </div>
  );
}
