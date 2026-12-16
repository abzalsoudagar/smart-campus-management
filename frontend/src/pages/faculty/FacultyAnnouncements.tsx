import { Badge } from '@/components/ui/Badge'
import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Mail, ArrowRight, Clock, Pin } from 'lucide-react'
import { mockService } from '@/services'
import { toast } from 'react-hot-toast'
import { cn } from '@/utils'

const ANNOUNCEMENTS = [
  { id: 1, title: 'Mid-semester schedule released', content: 'Check notice board for timetable.', priority: 'high', pinned: true, date: 'Oct 12' },
  { id: 2, title: 'Guest lecture on ML', content: 'Join us Oct 20 at 4 PM.', priority: 'medium', pinned: false, date: 'Oct 10' },
];

export function FacultyAnnouncements() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState('medium');
  const [creating, setCreating] = useState(false);

  const handleCreate = async () => {
    if (!title || !content) return;
    setCreating(true);
    try {
      await new Promise((r) => setTimeout(r, 500));
      toast.success('Announcement published');
      setTitle(''); setContent(''); setPriority('medium');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Announcements</h1>
          <p className="text-ink-textMuted">Publish notices to students and faculty.</p>
        </div>
        <Link to="/faculty/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Create Announcement</h2>
            </CardHeader>
            <CardBody className="p-6">
              <form onSubmit={(e) => { e.preventDefault(); handleCreate(); }} className="space-y-4">
                <div>
                  <label className="label">Title</label>
                  <Input {...{ value: title, onChange: (e) => setTitle(e.target.value) }} placeholder="e.g. Mid-semester schedule" />
                </div>
                <div>
                  <label className="label">Content</label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={3}
                    placeholder="Write your announcement..."
                    className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="label">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                <Button type="submit" variant="brand" className="w-full flex items-center justify-center gap-2" disabled={creating}>
                  <Mail className="w-4 h-4" /> {creating ? 'Publishing...' : 'Publish Announcement'}
                </Button>
              </form>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Recent</h2>
            </CardHeader>
            <CardBody className="p-4">
              <div className="space-y-3">
                {ANNOUNCEMENTS.map((a) => (
                  <div key={a.id} className="p-3 bg-ink-surface rounded-lg border border-ink-border">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-ink-text">{a.title}</p>
                      <Badge variant={a.priority === 'high' ? 'danger' : a.priority === 'medium' ? 'warning' : 'brand'}>{a.priority}</Badge>
                    </div>
                    <p className="text-xs text-ink-textMuted">{a.content}</p>
                    <p className="text-xs text-ink-textMuted mt-1">{a.date} {a.pinned && <Pin className="w-3 h-3 inline text-brand-300" />}</p>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ArrowRightIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>;
}
