import { Badge } from '@/components/ui/Badge'
import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Shield, Lock, ArrowRight, Users, Bell, Clock } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'react-hot-toast'
import { cn } from '@/utils'

export function AdminSettings() {
  const { user, logout } = useAuth();
  const [dark, setDark] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [criticalAlerts, setCriticalAlerts] = useState(true);

  const ROLES = [
    { name: 'Student', permissions: 'View own academics, attendance, events' },
    { name: 'Faculty', permissions: 'Manage attendance, marks, assignments' },
    { name: 'Administrator', permissions: 'Full campus management access' },
  ];

  const toggle = (label: string, checked: boolean, onChange: () => void) => (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-ink-text">{label}</p>
        <p className="text-xs text-ink-textMuted">System preference</p>
      </div>
      <button
        onClick={onChange}
        className={cn('relative w-12 h-6 rounded-full bg-ink-border transition-colors duration-300 focus:outline-none', checked ? 'bg-brand-300' : '')}
        aria-label={`Toggle ${label}`}
      >
        <span className={cn('block w-4 h-4 rounded-full bg-white shadow-md absolute top-1 transition-transform duration-300', checked ? 'translate-x-6' : 'translate-x-1')} />
      </button>
    </div>
  );

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Security &amp; Audit</h1>
          <p className="text-ink-textMuted">Role permissions, account management, and system settings.</p>
        </div>
        <Link to="/admin/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="max-w-3xl">
        {/* General */}
        <Card className="card-hover mb-6">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">System Settings</h2>
            <p className="text-xs text-ink-textMuted">Configure platform behavior</p>
          </CardHeader>
          <CardBody className="p-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-ink-text">Dark Mode</p>
                  <p className="text-xs text-ink-textMuted">Admin portal theme</p>
                </div>
                <button
                  onClick={() => setDark(!dark)}
                  className={cn('relative w-12 h-6 rounded-full bg-ink-border transition-colors duration-300 focus:outline-none', dark ? 'bg-brand-300' : '')}
                >
                  <span className={cn('block w-4 h-4 rounded-full bg-white shadow-md absolute top-1 transition-transform duration-300', dark ? 'translate-x-6' : 'translate-x-1')} />
                </button>
              </div>
              {toggle('Email Alerts', emailAlerts, () => setEmailAlerts(!emailAlerts))}
              {toggle('Critical Alerts', criticalAlerts, () => setCriticalAlerts(!criticalAlerts))}
            </div>
          </CardBody>
        </Card>

        {/* Role Permissions */}
        <Card className="card-hover mb-6">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Role Permissions</h2>
            <p className="text-xs text-ink-textMuted">Role-based access control</p>
          </CardHeader>
          <CardBody className="p-6">
            <div className="space-y-3">
              {ROLES.map((r) => (
                <div key={r.name} className="p-4 bg-ink-surface rounded-lg border border-ink-border flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-ink-text">{r.name}</p>
                    <p className="text-xs text-ink-textMuted">{r.permissions}</p>
                  </div>
                  <Badge variant="brand" className="text-xs">Configure</Badge>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Account */}
        <Card className="card-hover mb-6">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Admin Account</h2>
            <p className="text-xs text-ink-textMuted">Your administrator profile</p>
          </CardHeader>
          <CardBody className="p-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-xs text-ink-textMuted">Name</label>
                <Input value={user?.full_name || 'Admin User'} disabled className="bg-transparent border-none focus:ring-0 text-ink-textMuted" />
              </div>
              <div className="space-y-3">
                <label className="text-xs text-ink-textMuted">Email</label>
                <Input value={user?.email || 'admin@gmu.edu'} disabled className="bg-transparent border-none focus:ring-0 text-ink-textMuted" />
              </div>
              <div className="space-y-3">
                <label className="text-xs text-ink-textMuted">Role</label>
                <Badge variant="brand" className="text-xs">Administrator</Badge>
              </div>
              <div className="space-y-3">
                <label className="text-xs text-ink-textMuted">Status</label>
                <Badge variant="success" className="text-xs">Active</Badge>
              </div>
            </div>
            <Button variant="danger" className="w-full mt-6" onClick={logout}>Log Out</Button>
          </CardBody>
        </Card>

        {/* Audit */}
        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Audit &amp; Security</h2>
            <p className="text-xs text-ink-textMuted">System activity monitoring</p>
          </CardHeader>
          <CardBody className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-ink-surface rounded-lg border border-ink-border">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-brand-300" />
                  <div>
                    <p className="text-sm font-medium text-ink-text">Suspicious Activity Alerts</p>
                    <p className="text-xs text-ink-textMuted">Enabled for admin accounts</p>
                  </div>
                </div>
                <Badge variant="success" className="text-xs">Active</Badge>
              </div>
              <div className="flex items-center justify-between p-4 bg-ink-surface rounded-lg border border-ink-border">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-brand-300" />
                  <div>
                    <p className="text-sm font-medium text-ink-text">Login History</p>
                    <p className="text-xs text-ink-textMuted">Last 30 days retained</p>
                  </div>
                </div>
                <Button size="sm" variant="brand-outline">View Logs</Button>
              </div>
              <div className="flex items-center justify-between p-4 bg-ink-surface rounded-lg border border-ink-border">
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-brand-300" />
                  <div>
                    <p className="text-sm font-medium text-ink-text">Role Permissions Audit</p>
                    <p className="text-xs text-ink-textMuted">Quarterly review scheduled</p>
                  </div>
                </div>
                <Button size="sm" variant="brand-outline">Schedule</Button>
              </div>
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
