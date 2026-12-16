import { Badge } from '@/components/ui/Badge'
import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Moon, Bell, Zap, Lock, ArrowRight } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'react-hot-toast'
import { cn } from '@/utils'

const schema = z.object({
  current_password: z.string().min(6),
  new_password: z.string().min(6),
  confirm_password: z.string(),
}).refine((d) => d.new_password === d.confirm_password, {
  message: "Passwords don't match",
  path: ['confirm_password'],
});

type PasswordForm = z.infer<typeof schema>;

export function StudentSettings() {
  const { user, logout, switchRole } = useAuth();
  const {
    register, handleSubmit, formState: { errors },
  } = useForm<PasswordForm>({ resolver: zodResolver(schema) });
  const [dark, setDark] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const onPasswordSubmit = async (data: PasswordForm) => {
    setSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
      toast.success('Password changed successfully');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Settings</h1>
          <p className="text-ink-textMuted">Manage your account and preferences.</p>
        </div>
        <Link to="/student/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="max-w-2xl">
        {/* Preferences */}
        <Card className="card-hover mb-6">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Preferences</h2>
            <p className="text-xs text-ink-textMuted">Customize your experience</p>
          </CardHeader>
          <CardBody className="p-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-ink-text">Dark Mode</p>
                  <p className="text-xs text-ink-textMuted">Use dark theme across the portal</p>
                </div>
                <button
                  onClick={() => setDark(!dark)}
                  className={cn('relative w-12 h-6 rounded-full bg-ink-border transition-colors duration-300 focus:outline-none', dark ? 'bg-brand-300' : '')}
                  aria-label="Toggle dark mode"
                >
                  <span className={cn('block w-4 h-4 rounded-full bg-white shadow-md absolute top-1 transition-transform duration-300', dark ? 'translate-x-6' : 'translate-x-1')} />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-ink-text">Email Notifications</p>
                  <p className="text-xs text-ink-textMuted">Receive email updates about events and results</p>
                </div>
                <button
                  onClick={() => setEmailNotifs(!emailNotifs)}
                  className={cn('relative w-12 h-6 rounded-full bg-ink-border transition-colors duration-300 focus:outline-none', emailNotifs ? 'bg-brand-300' : '')}
                  aria-label="Toggle email notifications"
                >
                  <span className={cn('block w-4 h-4 rounded-full bg-white shadow-md absolute top-1 transition-transform duration-300', emailNotifs ? 'translate-x-6' : 'translate-x-1')} />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-ink-text">Push Notifications</p>
                  <p className="text-xs text-ink-textMuted">Receive real-time alerts on the portal</p>
                </div>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={cn('relative w-12 h-6 rounded-full bg-ink-border transition-colors duration-300 focus:outline-none', notifications ? 'bg-brand-300' : '')}
                  aria-label="Toggle push notifications"
                >
                  <span className={cn('block w-4 h-4 rounded-full bg-white shadow-md absolute top-1 transition-transform duration-300', notifications ? 'translate-x-6' : 'translate-x-1')} />
                </button>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Password */}
        <Card className="card-hover mb-6">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Change Password</h2>
            <p className="text-xs text-ink-textMuted">Update your account password</p>
          </CardHeader>
          <CardBody className="p-6">
            <form onSubmit={handleSubmit(onPasswordSubmit)} className="space-y-4">
              <div>
                <label className="label">Current Password</label>
                <Input {...register('current_password')} type="password" />
                {errors.current_password && <p className="text-xs text-danger mt-1">{errors.current_password.message}</p>}
              </div>
              <div>
                <label className="label">New Password</label>
                <Input {...register('new_password')} type="password" />
                {errors.new_password && <p className="text-xs text-danger mt-1">{errors.new_password.message}</p>}
              </div>
              <div>
                <label className="label">Confirm New Password</label>
                <Input {...register('confirm_password')} type="password" />
                {errors.confirm_password && <p className="text-xs text-danger mt-1">{errors.confirm_password.message}</p>}
              </div>
              <Button type="submit" variant="brand" className="w-full" disabled={submitting}>
                {submitting ? 'Updating...' : 'Change Password'}
              </Button>
            </form>
          </CardBody>
        </Card>

        {/* Danger zone */}
        <Card className="card-hover border border-danger/20 bg-danger/5">
          <CardBody className="p-6">
            <h3 className="text-sm font-medium text-danger mb-4">Danger Zone</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-ink-text">Delete Account</p>
                  <p className="text-xs text-ink-textMuted">Permanently delete your account and data</p>
                </div>
                <Button variant="danger" size="sm" onClick={() => { toast.error('Delete disabled in demo'); }}>Delete Account</Button>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Dev tools */}
        <Card className="card-hover mt-6 border border-brand-500/20 bg-brand-500/5">
          <CardBody className="p-6">
            <h3 className="text-sm font-medium text-brand-300 mb-3">Development Tools</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-ink-textMuted">Switch role (dev)</span>
                <Button size="sm" variant="ghost" onClick={() => switchRole(user?.role || 'student')}>
                  Re-apply Role
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-ink-textMuted">User</span>
                <span className="text-xs text-ink-text">{user?.full_name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-ink-textMuted">Role</span>
                <Badge variant="brand">{user?.role}</Badge>
              </div>
            </div>
            <div className="mt-4">
              <Button variant="danger" size="sm" className="w-full" onClick={logout}>Log Out</Button>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

function ArrowRightIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>;
}
