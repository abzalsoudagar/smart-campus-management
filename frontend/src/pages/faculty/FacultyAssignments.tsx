import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/Table'
import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { FileText, ArrowRight, Download, Clock } from 'lucide-react'
import { mockService } from '@/services'
import { toast } from 'react-hot-toast'
import { cn } from '@/utils'

const ASSIGNMENTS = [
  { id: 1, title: 'Database Lab Report', subject: 'DBMS', due: 'Oct 10, 2025', submissions: 12, evaluated: 8 },
  { id: 2, title: 'AI Quiz 2', subject: 'AI', due: 'Oct 12, 2025', submissions: 8, evaluated: 8 },
  { id: 3, title: 'OS Case Study', subject: 'OS', due: 'Oct 15, 2025', submissions: 5, evaluated: 2 },
];

export function FacultyAssignments() {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [due, setDue] = useState('');
  const [creating, setCreating] = useState(false);

  const handleCreate = async () => {
    if (!title || !subject || !due) return;
    setCreating(true);
    try {
      await new Promise((r) => setTimeout(r, 500));
      toast.success('Assignment created');
      setTitle(''); setSubject(''); setDue('');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Assignment Management</h1>
          <p className="text-ink-textMuted">Create, track, and evaluate student assignments.</p>
        </div>
        <Link to="/faculty/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Create Assignment</h2>
            </CardHeader>
            <CardBody className="p-6">
              <form onSubmit={(e) => { e.preventDefault(); handleCreate(); }} className="space-y-4">
                <div>
                  <label className="label">Assignment Title</label>
                  <Input {...{ value: title, onChange: (e) => setTitle(e.target.value) }} placeholder="e.g. Database Lab Report" />
                </div>
                <div>
                  <label className="label">Subject</label>
                  <Input {...{ value: subject, onChange: (e) => setSubject(e.target.value) }} placeholder="e.g. DBMS" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Deadline</label>
                    <Input type="date" {...{ value: due, onChange: (e) => setDue(e.target.value) }} />
                  </div>
                  <div>
                    <label className="label">&nbsp;</label>
                    <div className="h-8"></div>
                    <Button variant="brand" className="w-full" disabled={creating} onClick={(e) => { e.preventDefault(); handleCreate(); }}>
                      {creating ? 'Creating...' : 'Create Assignment'}
                    </Button>
                  </div>
                </div>
                <p className="text-xs text-ink-textMuted">Optionally upload reference materials (PDF, notes).</p>
              </form>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Quick Stats</h2>
            </CardHeader>
            <CardBody className="p-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-ink-textMuted">Total Assignments</span>
                  <span className="text-sm font-bold text-ink-text">{ASSIGNMENTS.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-ink-textMuted">Pending Evaluation</span>
                  <span className="text-sm font-bold text-warning">4</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-ink-textMuted">Submitted Today</span>
                  <span className="text-sm font-bold text-brand-300">2</span>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      <Card className="card-hover">
        <CardHeader>
          <h2 className="font-semibold text-ink-text">Assignments &amp; Submissions</h2>
          <p className="text-xs text-ink-textMuted">Track submissions and evaluation status</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Title</Th>
                  <Th className="text-center">Subject</Th>
                  <Th className="text-center">Due Date</Th>
                  <Th className="text-center">Submissions</Th>
                  <Th className="text-center">Evaluated</Th>
                  <Th className="text-right">Action</Th>
                </tr>
              </thead>
              <Tbody>
                {ASSIGNMENTS.map((a) => (
                  <Tr key={a.id} className="hover:bg-ink-surface/30 transition-colors">
                    <Td className="font-medium text-ink-text">{a.title}</Td>
                    <Td className="text-center">{a.subject}</Td>
                    <Td className="text-center text-xs text-ink-textMuted">{a.due}</Td>
                    <Td className="text-center">{a.submissions}</Td>
                    <Td className="text-center">
                      <Badge variant={a.evaluated === a.submissions ? 'success' : 'brand'}>{a.evaluated}/{a.submissions}</Badge>
                    </Td>
                    <Td className="text-right">
                      <Button size="sm" variant="ghost" onClick={() => toast.success('Opening submissions')}>
                        <Download className="w-4 h-4 mr-1" /> Submissions
                      </Button>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

function ArrowRightIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>;
}


