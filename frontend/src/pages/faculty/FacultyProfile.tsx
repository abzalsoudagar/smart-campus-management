import { Badge } from '@/components/ui/Badge'
import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { User as UserIcon, Mail, Phone, Settings, BookOpen, ShieldCheck, ArrowRight } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'react-hot-toast'
import { cn } from '@/utils'

export function FacultyProfile() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);

  const faculty = {
    name: user?.full_name || 'Dr. Anita Sharma',
    employeeId: 'GMU-FAC001',
    department: 'Computer Science & Engineering',
    designation: 'Assistant Professor',
    specialization: 'Artificial Intelligence',
    email: user?.email || 'dr.sharma@gmu.edu',
    phone: '+91 98765 43220',
  };

  const assignedSubjects = [
    { name: 'Artificial Intelligence', code: 'CS301', semester: 5 },
    { name: 'Computer Networks', code: 'CS303', semester: 5 },
  ];

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Faculty Profile</h1>
          <p className="text-ink-textMuted">Manage your academic profile and assigned courses.</p>
        </div>
        <div className="flex gap-2">
          {editing ? (
            <Button variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>
          ) : (
            <Button variant="brand-outline" onClick={() => setEditing(true)}>Edit Profile</Button>
          )}
          <Link to="/faculty/dashboard">
            <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card className="card-hover">
            <CardBody className="p-6 text-center">
              <div className="w-20 h-20 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mx-auto mb-4 text-brand-300 text-2xl font-bold">
                {faculty.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <h3 className="text-lg font-bold text-ink-text">{faculty.name}</h3>
              <p className="text-xs text-ink-textMuted">{faculty.employeeId}</p>
              <Badge variant="brand" className="mt-2 text-xs">{faculty.designation}</Badge>
              <div className="mt-4 p-3 bg-ink-surface rounded-lg border border-ink-border">
                <p className="text-xs text-ink-textMuted">Department</p>
                <p className="text-sm font-medium text-ink-text">{faculty.department}</p>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">{editing ? 'Edit Details' : 'Profile Information'}</h2>
            </CardHeader>
            <CardBody className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">Full Name</label>
                  <Input value={faculty.name} disabled={!editing} />
                </div>
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">Employee ID</label>
                  <Input value={faculty.employeeId} disabled className="bg-transparent border-none focus:ring-0 text-ink-textMuted" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">Department</label>
                  <Input value={faculty.department} disabled={!editing} />
                </div>
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">Designation</label>
                  <Input value={faculty.designation} disabled={!editing} />
                </div>
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">Specialization</label>
                  <Input value={faculty.specialization} disabled={!editing} />
                </div>
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">Email</label>
                  <Input value={faculty.email} disabled className="bg-transparent border-none focus:ring-0 text-ink-textMuted" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">Phone</label>
                  <Input value={faculty.phone} disabled={!editing} />
                </div>
              </div>
              {editing && (
                <div className="mt-6 flex gap-3">
                  <Button variant="brand" onClick={() => { toast.success('Profile updated'); setEditing(false); }}>Save Changes</Button>
                  <Button variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>
                </div>
              )}
            </CardBody>
          </Card>

          <Card className="card-hover mt-6">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Assigned Subjects</h2>
            </CardHeader>
            <CardBody className="p-4">
              <div className="space-y-3">
                {assignedSubjects.map((s) => (
                  <div key={s.code} className="flex items-center justify-between p-3 bg-ink-surface rounded-lg border border-ink-border">
                    <div>
                      <p className="text-sm font-medium text-ink-text">{s.name}</p>
                      <p className="text-xs text-ink-textMuted">{s.code}</p>
                    </div>
                    <span className="text-xs text-ink-textMuted">Semester {s.semester}</span>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      <div className="mt-6">
        <Card className="card-hover p-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-brand-300" />
            <div>
              <p className="text-sm font-medium text-ink-text">Account Secure</p>
              <p className="text-xs text-ink-textMuted">Faculty account is active and verified.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function ArrowRightIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>;
}
