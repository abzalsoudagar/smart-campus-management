import * as React from 'react';
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ClipboardList, ArrowRight, Mail, Activity } from 'lucide-react'
import { mockService } from '@/services'
import { cn } from '@/utils'

const FEEDBACK = [
  { id: 1, category: 'Academics', rating: 4, sentiment: 'positive', count: 12 },
  { id: 2, category: 'Faculty', rating: 3, sentiment: 'neutral', count: 8 },
  { id: 3, category: 'Infrastructure', rating: 2, sentiment: 'negative', count: 5 },
  { id: 4, category: 'Campus Facilities', rating: 4, sentiment: 'positive', count: 15 },
];

const SENTIMENT_COLOR: Record<string, string> = {
  positive: 'text-success',
  neutral: 'text-warning',
  negative: 'text-danger',
};

export function FacultyFeedback() {
  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Student Feedback</h1>
          <p className="text-ink-textMuted">View feedback summaries and sentiment analysis.</p>
        </div>
        <Link to="/faculty/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Average Rating</p>
          <p className="text-2xl font-bold text-ink-text">3.6 / 5</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Total Responses</p>
          <p className="text-2xl font-bold text-ink-text">40</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Positive Sentiment</p>
          <p className="text-2xl font-bold text-ink-text">55%</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Negative Sentiment</p>
          <p className="text-2xl font-bold text-ink-text">18%</p>
        </div>
      </div>

      <Card className="card-hover">
        <CardHeader>
          <h2 className="font-semibold text-ink-text">Feedback by Category</h2>
          <p className="text-xs text-ink-textMuted">Student responses grouped by category</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Category</Th>
                  <Th className="text-center">Avg. Rating</Th>
                  <Th className="text-center">Sentiment</Th>
                  <Th className="text-center">Responses</Th>
                </tr>
              </thead>
              <Tbody>
                {FEEDBACK.map((f) => (
                  <Tr key={f.id}>
                    <Td className="font-medium text-ink-text">{f.category}</Td>
                    <Td className="text-center">{f.rating}</Td>
                    <Td className="text-center"><span className={cn('text-xs font-medium', SENTIMENT_COLOR[f.sentiment])}>{f.sentiment}</span></Td>
                    <Td className="text-center">{f.count}</Td>
                  </Tr>
                ))}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <div className="mt-6">
        <Card className="card-hover">
          <CardBody className="p-6">
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-brand-300 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-ink-text">Anonymous feedback protected</p>
                <p className="text-xs text-ink-textMuted mt-1">
                  Individual student identities in feedback are not revealed to faculty. Only aggregated summaries are shown.
                </p>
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

function Th(props: any) { return <th {...props} />; }
function Td(props: any) { return <td {...props} />; }
function Tr(props: any) { return <tr {...props} />; }
function Tbody(props: any) { return <tbody {...props} />; }
function Thead(props: any) { return <thead {...props} />; }
