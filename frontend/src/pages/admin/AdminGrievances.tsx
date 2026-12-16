import * as React from 'react';
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ShieldAlert, ArrowRight, Clock, Download } from 'lucide-react'
import { cn } from '@/utils'

const GRIEVANCES = [
  { id: 1, title: 'Hostel water supply issue', student: 'Arjun Rao', department: 'CSE', status: 'open', priority: 'high', date: 'Sep 10' },
  { id: 2, title: 'Library book renewal issue', student: 'Sneha Reddy', department: 'CSE', status: 'resolved', priority: 'low', date: 'Sep 5' },
  { id: 3, title: 'Cafeteria pricing concern', student: 'Rohan Verma', department: 'ECE', status: 'in_progress', priority: 'medium', date: 'Sep 20' },
];

export function AdminGrievances() {
  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Grievance Management</h1>
          <p className="text-ink-textMuted">View, assign, and resolve student grievances.</p>
        </div>
        <Link to="/admin/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Total Grievances</p>
          <p className="text-2xl font-bold text-ink-text">{GRIEVANCES.length}</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Open</p>
          <p className="text-2xl font-bold text-ink-text">1</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">In Progress</p>
          <p className="text-2xl font-bold text-ink-text">1</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Resolved</p>
          <p className="text-2xl font-bold text-ink-text">1</p>
        </div>
      </div>

      <Card className="card-hover">
        <CardHeader>
          <h2 className="font-semibold text-ink-text">Grievance List</h2>
          <p className="text-xs text-ink-textMuted">Student complaints and resolution status</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Title</Th>
                  <Th className="text-center">Student</Th>
                  <Th className="text-center">Department</Th>
                  <Th className="text-center">Priority</Th>
                  <Th className="text-center">Status</Th>
                  <Th className="text-center">Date</Th>
                  <Th className="text-right">Action</Th>
                </tr>
              </thead>
              <Tbody>
                {GRIEVANCES.map((g) => (
                  <Tr key={g.id}>
                    <Td className="font-medium text-ink-text">{g.title}</Td>
                    <Td className="text-center">{g.student}</Td>
                    <Td className="text-center">{g.department}</Td>
                    <Td className="text-center"><Badge variant={g.priority === 'high' ? 'danger' : g.priority === 'medium' ? 'warning' : 'brand'}>{g.priority}</Badge></Td>
                    <Td className="text-center"><Badge variant={g.status === 'open' ? 'brand' : g.status === 'resolved' ? 'success' : 'warning'}>{g.status}</Badge></Td>
                    <Td className="text-center">{g.date}</Td>
                    <Td className="text-right">
                      <Button size="sm" variant="ghost" onClick={() => {}} className="w-8 h-8 p-0"><Clock className="w-4 h-4" /></Button>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <div className="mt-6 p-6 bg-ink-card border border-ink-border rounded-xl text-center">
        <p className="text-sm text-ink-textMuted">Track resolution time and generate grievance reports.</p>
        <div className="mt-4 flex gap-2 justify-center">
          <Button variant="brand-outline" size="sm"><Download className="w-4 h-4 mr-1" /> Export Report</Button>
          <Button variant="brand-outline" size="sm">Assign Department</Button>
        </div>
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
