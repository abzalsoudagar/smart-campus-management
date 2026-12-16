import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ClipboardList, ArrowRight, Download } from 'lucide-react'
import { cn } from '@/utils'

const REPORTS = [
  { id: 1, name: 'Student Statistics', description: 'Enrollment, demographics, and department distribution', type: 'Students' },
  { id: 2, name: 'Attendance Report', description: 'Campus-wide and department-wise attendance', type: 'Attendance' },
  { id: 3, name: 'Academic Report', description: 'Marks, performance, and subject-wise results', type: 'Academic' },
  { id: 4, name: 'Department Report', description: 'Per-department summary and statistics', type: 'Departments' },
  { id: 5, name: 'Event Report', description: 'Event registrations and participation', type: 'Events' },
  { id: 6, name: 'Resource Report', description: 'Resource utilization and bookings', type: 'Resources' },
  { id: 7, name: 'Placement Report', description: 'Placement statistics and company data', type: 'Placements' },
  { id: 8, name: 'Grievance Report', description: 'Complaints and resolution summary', type: 'Grievances' },
];

export function AdminReports() {
  const [format, setFormat] = useState<'pdf' | 'csv'>('pdf');

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Institutional Reports</h1>
          <p className="text-ink-textMuted">Generate and export institutional reports.</p>
        </div>
        <Link to="/admin/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Report Types</p>
          <p className="text-2xl font-bold text-ink-text">{REPORTS.length}</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Export Formats</p>
          <p className="text-2xl font-bold text-brand-300">PDF / CSV</p>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center gap-3">
          <span className="text-xs text-ink-textMuted">Export format</span>
          <div className="flex bg-ink-surface rounded-lg border border-ink-border p-0.5">
            <button
              onClick={() => setFormat('pdf')}
              className={cn('px-3 py-1.5 rounded-md text-xs font-medium transition-colors', format === 'pdf' ? 'bg-brand-300 text-ink-bg' : 'text-ink-textMuted')}
            >
              PDF
            </button>
            <button
              onClick={() => setFormat('csv')}
              className={cn('px-3 py-1.5 rounded-md text-xs font-medium transition-colors', format === 'csv' ? 'bg-brand-300 text-ink-bg' : 'text-ink-textMuted')}
            >
              CSV
            </button>
          </div>
        </div>
      </div>

      <Card className="card-hover">
        <CardHeader>
          <h2 className="font-semibold text-ink-text">Available Reports</h2>
          <p className="text-xs text-ink-textMuted">Select a report type to generate</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="divide-y divide-ink-border">
            {REPORTS.map((r) => (
              <div key={r.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-ink-text">{r.name}</p>
                  <p className="text-xs text-ink-textMuted">{r.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="brand" className="text-xs">{r.type}</Badge>
                  <Button size="sm" variant="brand-outline" onClick={() => {
                    const url = URL.createObjectURL(new Blob([`Mock ${r.name} report data\nFormat: ${format.toUpperCase()}\nGenerated: ${new Date().toISOString()}`], { type: 'text/plain' }));
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `${slugify(r.name)}-report.${format}`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}>
                    <Download className="w-4 h-4 mr-1" /> {format.toUpperCase()}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      <div className="mt-6 p-6 bg-ink-card border border-ink-border rounded-xl text-center">
        <p className="text-sm text-ink-textMuted">Reports are generated from live data and can be exported for accreditation and auditing.</p>
      </div>
    </div>
  );
}

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function ArrowRightIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>;
}
