import * as React from 'react';
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'react-hot-toast'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Mail, Lock, ArrowRight } from 'lucide-react'
import { cn } from '@/utils'

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<'email' | 'reset' | 'done'>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSend = () => {
    if (!email) return;
    toast.success('Password reset link sent to ' + email);
    setStep('done');
  };

  const handleReset = () => {
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    toast.success('Password reset successfully');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-ink-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-brand-300/10 border border-brand-300/20 flex items-center justify-center text-brand-300 font-bold text-xs tracking-wider">
            GM
          </div>
          <span className="text-2xl font-bold text-ink-text tracking-tight">Smart Campus Management</span>
        </div>

        <div className="bg-ink-card border border-ink-border rounded-2xl soft-shadow-lg p-8">
          {step === 'email' && (
            <>
              <div className="text-center mb-8">
                <div className="w-12 h-12 rounded-full bg-brand-500/10 flex items-center justify-center mx-auto mb-3 text-brand-300">
                  <Mail className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-ink-text">Forgot Password</h2>
                <p className="text-ink-textMuted text-sm mt-1">Enter your email to reset your password.</p>
              </div>
              <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 pl-3">
                    <Mail className="w-4 h-4 text-ink-textMuted" />
                    <Input {...{ value: email, onChange: (e) => setEmail(e.target.value) }} type="email" placeholder="name@gmu.edu" className="pl-9" />
                  </div>
                </div>
                <Button type="submit" variant="brand" className="w-full">Send Reset Link</Button>
              </form>
              <p className="mt-6 text-center text-xs text-ink-textMuted">
                Remember your password? <Link to="/login" className="text-brand-300 hover:underline font-medium">Sign in</Link>
              </p>
            </>
          )}
          {step === 'done' && (
            <div className="text-center py-10">
              <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4 text-success">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-ink-text mb-2">Reset link sent</h2>
              <p className="text-ink-textMuted text-sm mb-6">Check your inbox at <span className="text-ink-text font-medium">{email}</span> for instructions.</p>
              <Button variant="brand" className="w-full" onClick={() => navigate('/login')}>Back to Sign In</Button>
            </div>
          )}
        </div>

        <p className="mt-8 text-center text-xs text-ink-textDim">
          GM University, Davangere &mdash; AI-Powered University Management Ecosystem
        </p>
      </div>
    </div>
  );
}

function ArrowRightIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>;
}
