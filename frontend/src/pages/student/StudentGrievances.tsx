import { FileUploader } from '@/components/shared'
import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ShieldAlert, ArrowRight, Upload, Clock } from 'lucide-react'
import { mockService } from '@/services'
import { toast } from 'react-hot-toast'
import { cn } from '@/utils'

const schema = z.object({
  title: z.string().min(3, 'Title is required'),
  description: z.string().min(10, 'Please describe your grievance'),
  category: z.string().min(1, 'Select a category'),
  priority: z.enum(['low', 'medium', 'high']),
});

type GrievanceForm = z.infer<typeof schema>;

const CATEGORIES = [
  { value: 'academic', label: 'Academic' },
  { value: 'faculty', label: 'Faculty' },
  { value: 'infrastructure', label: 'Infrastructure' },
  { value: 'hostel', label: 'Hostel' },
  { value: 'campus_facilities', label: 'Campus Facilities' },
  { value: 'other', label: 'Other' },
];

const MY_GRIEVANCES = [
  { id: 1, title: 'Hostel water supply issue', category: 'infrastructure', status: 'open', priority: 'high', date: 'Sep 10, 2025' },
  { id: 2, title: 'Library book renewal issue', category: 'campus_facilities', status: 'resolved', priority: 'low', date: 'Sep 5, 2025' },
];

export function StudentGrievances() {
  const {
    register, handleSubmit, formState: { errors },
  } = useForm<GrievanceForm>({ resolver: zodResolver(schema) });
  const [files, setFiles] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (data: GrievanceForm) => {
    setSubmitting(true);
    try {
      await mockService.createGrievance({ ...data, attachments: files.map((f) => f.name) });
      toast.success('Grievance submitted successfully');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Grievances</h1>
          <p className="text-ink-textMuted">Submit and track complaints &amp; grievances.</p>
        </div>
        <Link to="/student/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Submit a Grievance</h2>
              <p className="text-xs text-ink-textMuted">Raise a concern and track its resolution.</p>
            </CardHeader>
            <CardBody className="p-6">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Title</label>
                    <Input {...register('title')} placeholder="Brief summary of issue" />
                    {errors.title && <p className="text-xs text-danger mt-1">{errors.title.message}</p>}
                  </div>
                  <div>
                    <label className="label">Category</label>
                    <select
                      {...register('category')}
                      className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
                    >
                      <option value="">Select category</option>
                      {CATEGORIES.map((c) => (
                        <option key={c.value} value={c.value}>{c.label}</option>
                      ))}
                    </select>
                    {errors.category && <p className="text-xs text-danger mt-1">{errors.category.message}</p>}
                  </div>
                </div>
                <div>
                  <label className="label">Priority</label>
                  <select
                    {...register('priority')}
                    className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
                  >
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div>
                  <label className="label">Description</label>
                  <textarea
                    {...register('description')}
                    rows={4}
                    placeholder="Describe the issue in detail..."
                    className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
                  />
                  {errors.description && <p className="text-xs text-danger mt-1">{errors.description.message}</p>}
                </div>
                <div>
                  <label className="label">Supporting Documents (optional)</label>
                  <FileUploader value={files} onChange={setFiles} accept=".pdf,.doc,.docx,.jpg,.png" />
                </div>
                <Button type="submit" variant="brand" className="w-full" disabled={submitting}>
                  {submitting ? 'Submitting...' : 'Submit Grievance'}
                </Button>
              </form>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">My Grievances</h2>
              <p className="text-xs text-ink-textMuted">Track complaint status</p>
            </CardHeader>
            <CardBody className="p-4">
              <div className="space-y-3">
                {MY_GRIEVANCES.map((g) => (
                  <div key={g.id} className="p-3 bg-ink-surface rounded-lg border border-ink-border">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-ink-text">{g.title}</p>
                      <Badge variant={g.status === 'open' ? 'brand' : 'success'}>{g.status}</Badge>
                    </div>
                    <p className="text-xs text-ink-textMuted">{g.category} &bull; {g.priority} priority &bull; {g.date}</p>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          <div className="mt-6 p-4 bg-ink-surface rounded-lg border border-ink-border">
            <div className="flex items-start gap-2">
              <ShieldAlert className="w-5 h-5 text-brand-300 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-ink-text">Resolution timeline</p>
                <p className="text-xs text-ink-textMuted">Most grievances are resolved within 7-10 working days.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArrowRightIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>;
}
