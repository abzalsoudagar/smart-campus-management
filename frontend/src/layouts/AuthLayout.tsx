import * as React from 'react';
import { cn } from '@/utils'
import { Lock, GraduationCap, Shield, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-ink-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-brand-300/10 border border-brand-300/20 flex items-center justify-center text-brand-300 font-bold text-sm tracking-wider">
            GM
          </div>
          <span className="text-xl font-bold text-ink-text tracking-tight">Smart Campus Management</span>
        </div>

        <div className="bg-ink-card border border-ink-border rounded-2xl soft-shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center mx-auto mb-3 text-brand-300">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-ink-text">{title}</h2>
            <p className="text-ink-textMuted text-sm mt-1">{subtitle}</p>
          </div>
          <div className="space-y-4">{children}</div>
          <div className="mt-8 pt-6 border-t border-ink-border text-center">
            <button
              onClick={() => navigate('/login')}
              className="text-sm text-brand-300 hover:underline font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5 inline mr-1" /> Back to sign in
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-ink-textDim mt-6">
          GM University, Davangere &mdash; AI-Powered University Management Ecosystem
        </p>
      </div>
    </div>
  );
}
