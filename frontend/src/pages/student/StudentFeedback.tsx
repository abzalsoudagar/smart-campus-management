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
import { ClipboardList, Star, ArrowRight, Mail } from 'lucide-react'
import { mockService } from '@/services'
import { FEEDBACK_CATEGORIES } from '@/utils'
import { cn } from '@/utils'

const schema = z.object({
  category: z.string().min(1, 'Select a category'),
  subject: z.string().optional(),
  rating: z.coerce.number().min(1).max(5),
  comments: z.string().min(10, 'Please share more details'),
  is_anonymous: z.boolean(),
});

type FeedbackForm = z.infer<typeof schema>;

export function StudentFeedback() {
  const {
    register, handleSubmit, setValue, formState: { errors },
  } = useForm<FeedbackForm>({ resolver: zodResolver(schema), defaultValues: { rating: 4, is_anonymous: false } });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data: FeedbackForm) => {
    setSubmitting(true);
    try {
      await mockService.submitFeedback(data);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const [rating, setRating] = useState(4);

  return (
    <div className="p-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Submit Feedback</h1>
          <p className="text-ink-textMuted">Help us improve your university experience.</p>
        </div>
        <Link to="/student/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      {submitted ? (
        <Card className="card-hover">
          <CardBody className="p-10 text-center">
            <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4 text-success">
              <Mail className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-ink-text mb-2">Thank you!</h2>
            <p className="text-ink-textMuted">Your feedback has been submitted successfully.</p>
            <Button variant="brand" className="mt-4" onClick={() => { setSubmitted(false); setValue('comments', ''); }}>Submit another</Button>
          </CardBody>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="card-hover">
              <CardHeader>
                <h2 className="font-semibold text-ink-text">Feedback Form</h2>
                <p className="text-xs text-ink-textMuted">Your input helps improve academics and campus life.</p>
              </CardHeader>
              <CardBody className="p-6">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label">Category</label>
                      <select
                        {...register('category')}
                        className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
                      >
                        <option value="">Select category</option>
                        {FEEDBACK_CATEGORIES.map((c: { value: string; label: string }) => (
                          <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                      </select>
                      {errors.category && <p className="text-xs text-danger mt-1">{errors.category.message}</p>}
                    </div>
                    <div>
                      <label className="label">Subject (optional)</label>
                      <Input {...register('subject')} placeholder="e.g. AI Lab timing" />
                    </div>
                  </div>
                  <div>
                    <label className="label">Rating</label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => { setRating(n); setValue('rating', n); }}
                          className={cn(
                            'w-8 h-8 rounded-lg flex items-center justify-center font-bold transition-colors',
                            n <= rating
                              ? 'bg-warning text-ink-bg'
                              : 'bg-ink-surface text-ink-textMuted border border-ink-border hover:bg-ink-surface/50',
                          )}
                        >
                          <Star className="w-4 h-4" />
                        </button>
                      ))}
                    </div>
                    {errors.rating && <p className="text-xs text-danger mt-1">{errors.rating.message}</p>}
                  </div>
                  <div>
                    <label className="label">Comments</label>
                    <textarea
                      {...register('comments')}
                      rows={4}
                      placeholder="Share your experience..."
                      className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
                    />
                    {errors.comments && <p className="text-xs text-danger mt-1">{errors.comments.message}</p>}
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      id="anonymous"
                      type="checkbox"
                      {...register('is_anonymous')}
                      className="rounded border-ink-border text-brand-300 focus:ring-brand-500"
                    />
                    <label htmlFor="anonymous" className="text-sm text-ink-textMuted cursor-pointer">
                      Submit anonymously
                    </label>
                  </div>
                  <Button type="submit" variant="brand" className="w-full" disabled={submitting}>
                    {submitting ? 'Submitting...' : 'Submit Feedback'}
                  </Button>
                </form>
              </CardBody>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="card-hover">
              <CardHeader>
                <h2 className="font-semibold text-ink-text">Why feedback matters</h2>
                <p className="text-xs text-ink-textMuted">Your voice shapes the campus</p>
              </CardHeader>
              <CardBody className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-warning mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-ink-text">Improve teaching</p>
                      <p className="text-xs text-ink-textMuted">Share insights about faculty and courses.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-warning mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-ink-text">Upgrade facilities</p>
                      <p className="text-xs text-ink-textMuted">Report infrastructure and hostel issues.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-warning mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-ink-text">Shape policies</p>
                      <p className="text-xs text-ink-textMuted">Influence academic and campus decisions.</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-ink-surface rounded-lg border border-ink-border">
                  <p className="text-xs text-ink-textMuted">Feedback can be anonymous. Your identity is protected unless you choose to share it.</p>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

function ArrowRightIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>;
}
