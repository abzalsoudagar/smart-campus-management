import * as React from 'react';
import { Link } from 'react-router-dom'
import { ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-ink-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-ink-card border border-ink-border rounded-2xl soft-shadow-lg p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-danger/10 flex items-center justify-center mx-auto mb-6 text-danger">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-ink-text mb-2">Unauthorized</h2>
          <p className="text-ink-textMuted text-sm mb-6">
            You don't have permission to access this page.
          </p>
          <div className="flex gap-2 justify-center">
            <Button variant="brand" asChild>
              <Link to="/dashboard">Go to Dashboard</Link>
            </Button>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-ink-textDim">
          GM University, Davangere &mdash; AI-Powered University Management Ecosystem
        </p>
      </div>
    </div>
  );
}
