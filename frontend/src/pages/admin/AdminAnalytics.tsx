import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ArrowRight, Filter, Download } from 'lucide-react'
import { cn } from '@/utils'

export function AdminAnalytics() {
  const [dateRange, setDateRange] = useState('Last 30 days');
  const [filterOpen, setFilterOpen] = useState(false);

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Analytics &amp; Reports</h1>
          <p className="text-ink-textMuted">University-wide data analytics with interactive filters.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/admin/dashboard"><Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button></Link>
          <Button variant="ghost" size="sm" onClick={() => setFilterOpen(!filterOpen)}><Filter className="w-4 h-4 mr-1" /> Filters</Button>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Total Students</p>
          <p className="text-2xl font-bold text-brand-300">450</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Avg. Attendance</p>
          <p className="text-2xl font-bold text-ink-text">82%</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Avg. Marks</p>
          <p className="text-2xl font-bold text-ink-text">74.2</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Events</p>
          <p className="text-2xl font-bold text-ink-text">12</p>
        </div>
      </div>

      <div className="mb-6">
        <label className="label block mb-2">Date Range</label>
        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="w-full max-w-xs px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
        >
          <option value="Last 30 days">Last 30 days</option>
          <option value="Last 90 days">Last 90 days</option>
          <option value="This Semester">This Semester</option>
          <option value="This Year">This Year</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Student Enrollment Trend</h2>
            <p className="text-xs text-ink-textMuted">Registrations over time</p>
          </CardHeader>
          <CardBody className="p-4">
            <div className="h-64 flex items-end gap-2">
              {[45, 52, 60, 58, 70, 75, 82].map((v, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="w-full bg-ink-border rounded-t-xl" style={{ height: `${(v / 100) * 200}px` }} />
                  <span className="text-xs text-ink-textMuted">M{i + 1}</span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Attendance Compliance</h2>
            <p className="text-xs text-ink-textMuted">Students meeting 75% threshold</p>
          </CardHeader>
          <CardBody className="p-4">
            <div className="h-64 flex items-end gap-2">
              {[70, 74, 78, 72, 80, 85, 82].map((v, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="w-full bg-ink-border rounded-t-xl" style={{ height: `${(v / 100) * 200}px` }} />
                  <span className="text-xs text-ink-textMuted">W{i + 1}</span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">AI-Generated Summary</h2>
            <p className="text-xs text-ink-textMuted">Automated analytical summary</p>
          </CardHeader>
          <CardBody className="p-4">
            <div className="p-4 bg-brand-500/5 border border-brand-500/10 rounded-lg">
              <p className="text-xs text-ink-textMuted mb-2">Summary</p>
              <p className="text-sm text-ink-textMuted">
                CSE department leads in attendance and performance. EEE department shows declining trends requiring academic intervention. Overall campus engagement is stable.
              </p>
              <p className="text-xs text-ink-textDim mt-2">[AI-GENERATED] Review before using for decisions.</p>
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="mt-6">
        <Card className="card-hover">
          <CardBody className="p-6 text-center">
            <p className="text-sm text-ink-textMuted">Export analytics to PDF or CSV for institutional reporting.</p>
            <div className="mt-4 flex gap-2 justify-center">
              <Button variant="brand-outline" size="sm"><Download className="w-4 h-4 mr-1" /> Export PDF</Button>
              <Button variant="brand-outline" size="sm"><Download className="w-4 h-4 mr-1" /> Export CSV</Button>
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
