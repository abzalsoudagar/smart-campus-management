import { FileUploader } from '@/components/shared'
import * as React from 'react';
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { User as UserIcon, Mail, Phone, MapPin, GraduationCap, ShieldCheck, ArrowRight } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { mockService } from '@/services'
import { toast } from 'react-hot-toast'
import { cn } from '@/utils'

export function StudentProfile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [photo, setPhoto] = useState<File[]>([]);
  const [editing, setEditing] = useState(false);

  const student = {
    name: user?.full_name || 'Arjun Rao',
    usn: 'GMU22CS001',
    department: 'Computer Science & Engineering',
    semester: 5,
    batch: '2022-2026',
    email: user?.email || 'student01@gmu.edu',
    phone: '+91 98765 43210',
    address: 'Davangere, Karnataka',
    dob: '2004-03-15',
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">My Profile</h1>
          <p className="text-ink-textMuted">Manage your personal and academic details.</p>
        </div>
        <div className="flex gap-2">
          {editing ? (
            <Button variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>
          ) : (
            <Button variant="brand-outline" onClick={() => setEditing(true)}>Edit Profile</Button>
          )}
          <Link to="/student/dashboard">
            <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card className="card-hover">
            <CardBody className="p-6 text-center">
              <div className="w-24 h-24 rounded-full bg-ink-surface border border-ink-border flex items-center justify-center mx-auto mb-4 overflow-hidden relative">
                {photo.length > 0 ? (
                  <img src={URL.createObjectURL(photo[0])} className="w-full h-full object-cover" alt="Profile" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-brand-300 text-3xl">
                    {user?.full_name ? user.full_name.split(' ').map((n) => n[0]).join('') : 'AR'}
                  </div>
                )}
                <div className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-brand-300 flex items-center justify-center border-2 border-ink-bg">
                  <UserIcon className="w-4 h-4 text-ink-bg" />
                </div>
              </div>
              {!editing && (
                <FileUploader value={photo} onChange={setPhoto} accept=".jpg,.jpeg,.png" />
              )}
              <h3 className="text-lg font-bold text-ink-text">{student.name}</h3>
              <p className="text-xs text-ink-textMuted">{student.usn}</p>
              <Badge variant="brand" className="mt-2 text-xs">Semester {student.semester}</Badge>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">{editing ? 'Edit Details' : 'Personal Information'}</h2>
            </CardHeader>
            <CardBody className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">Full Name</label>
                  <Input
                    value={student.name}
                    onChange={() => {}}
                    disabled={!editing}
                    className="bg-transparent border-none focus:ring-0"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">USN</label>
                  <Input value={student.usn} disabled className="bg-transparent border-none focus:ring-0 text-ink-textMuted" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">Department</label>
                  <Input value={student.department} disabled className="bg-transparent border-none focus:ring-0 text-ink-textMuted" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">Semester</label>
                  <Input value={String(student.semester)} disabled className="bg-transparent border-none focus:ring-0 text-ink-textMuted" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">Batch Year</label>
                  <Input value={student.batch} disabled className="bg-transparent border-none focus:ring-0 text-ink-textMuted" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">Email</label>
                  <Input value={student.email} disabled className="bg-transparent border-none focus:ring-0 text-ink-textMuted" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">Phone</label>
                  <Input value={student.phone} disabled={!editing} />
                </div>
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">Address</label>
                  <Input value={student.address} disabled={!editing} />
                </div>
                <div className="space-y-3">
                  <label className="text-xs text-ink-textMuted">Date of Birth</label>
                  <Input type="date" value={student.dob} disabled={!editing} />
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
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="card-hover p-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-brand-300" />
            <div>
              <p className="text-sm font-medium text-ink-text">Account Secure</p>
              <p className="text-xs text-ink-textMuted">Your account is protected.</p>
            </div>
          </div>
        </Card>
        <Card className="card-hover p-4">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-ink-textMuted" />
            <div>
              <p className="text-sm font-medium text-ink-text">Email Verified</p>
              <p className="text-xs text-ink-textMuted">{student.email}</p>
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
