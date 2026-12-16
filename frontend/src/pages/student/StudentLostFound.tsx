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
import { FolderKanban, ArrowRight, Search, Clock } from 'lucide-react'
import { mockService } from '@/services'
import { toast } from 'react-hot-toast'
import { cn } from '@/utils'

const schema = z.object({
  title: z.string().min(3, 'Title is required'),
  description: z.string().min(5, 'Describe the item'),
  location: z.string().min(2, 'Location is required'),
  status: z.enum(['lost', 'found']),
});

type LostFoundForm = z.infer<typeof schema>;

const ITEMS = [
  { id: 1, title: 'Student ID Card', location: 'CSE Department', status: 'found', date: 'Sep 20, 2025', claimed: false },
  { id: 2, title: 'Water Bottle', location: 'Central Library', status: 'lost', date: 'Sep 18, 2025', claimed: false },
  { id: 3, title: 'Calculator', location: 'EEE Lab', status: 'found', date: 'Sep 15, 2025', claimed: true },
];

export function StudentLostFound() {
  const {
    register, handleSubmit, formState: { errors },
  } = useForm<LostFoundForm>({ resolver: zodResolver(schema) });
  const [search, setSearch] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (data: LostFoundForm) => {
    setSubmitting(true);
    try {
      await mockService.createLostFound(data);
      toast.success('Item reported successfully');
    } finally {
      setSubmitting(false);
    }
  };

  const filtered = ITEMS.filter((i) => i.title.toLowerCase().includes(search.toLowerCase()) || i.location.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Lost &amp; Found</h1>
          <p className="text-ink-textMuted">Report or claim lost items on campus.</p>
        </div>
        <Link to="/student/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Report an Item</h2>
              <p className="text-xs text-ink-textMuted">Report something you lost or found.</p>
            </CardHeader>
            <CardBody className="p-6">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="label">Item Title</label>
                  <Input {...register('title')} placeholder="e.g. Student ID, Wallet, Keys" />
                  {errors.title && <p className="text-xs text-danger mt-1">{errors.title.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Type</label>
                    <select
                      {...register('status')}
                      className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
                    >
                      <option value="lost">I lost an item</option>
                      <option value="found">I found an item</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Location</label>
                    <Input {...register('location')} placeholder="Where was it lost/found?" />
                    {errors.location && <p className="text-xs text-danger mt-1">{errors.location.message}</p>}
                  </div>
                </div>
                <div>
                  <label className="label">Description</label>
                  <textarea
                    {...register('description')}
                    rows={3}
                    placeholder="Any identifying details..."
                    className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
                  />
                  {errors.description && <p className="text-xs text-danger mt-1">{errors.description.message}</p>}
                </div>
                <Button type="submit" variant="brand" className="w-full" disabled={submitting}>
                  {submitting ? 'Reporting...' : 'Report Item'}
                </Button>
              </form>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-3 w-4 h-4 text-ink-textMuted" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search items..."
              className="pl-9"
            />
          </div>
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Recent Items</h2>
              <p className="text-xs text-ink-textMuted">{filtered.length} item(s)</p>
            </CardHeader>
            <CardBody className="p-4">
              <div className="space-y-3">
                {filtered.length === 0 ? (
                  <div className="text-center py-6 text-xs text-ink-textMuted">No items found</div>
                ) : (
                  filtered.map((i) => (
                    <div key={i.id} className="p-3 bg-ink-surface rounded-lg border border-ink-border flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-ink-text">{i.title}</p>
                        <p className="text-xs text-ink-textMuted">{i.location}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant={i.status === 'found' ? 'success' : 'brand'}>{i.status}</Badge>
                        {i.claimed && <Badge variant="ghost" className="text-[10px] mt-1">Claimed</Badge>}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardBody>
          </Card>

          <div className="mt-6 p-4 bg-ink-surface rounded-lg border border-ink-border">
            <div className="flex items-start gap-2">
              <Clock className="w-5 h-5 text-accent mt-0.5" />
              <div>
                <p className="text-sm font-medium text-ink-text">How it works</p>
                <p className="text-xs text-ink-textMuted mt-1">
                  Report lost or found items. If someone claims your item, you'll be notified via the portal.
                </p>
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
