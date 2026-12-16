import * as React from 'react';
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Briefcase, ArrowRight, Download, Users } from 'lucide-react'
import { cn } from '@/utils'

const PLACEMENTS = [
  { id: 1, company: 'TechCorp Solutions', role: 'Software Engineer', package: '8.5 LPA', cgpa: 7.0, branches: 'CSE, ISE, ECE', applyBy: 'Oct 5', status: 'open' as const },
  { id: 2, company: 'GlobalBiz Systems', role: 'Associate Engineer', package: '6.0 LPA', cgpa: 6.5, branches: 'CSE, EEE, ME, CE', applyBy: 'Oct 12', status: 'open' as const },
  { id: 3, company: 'CloudNative Inc', role: 'DevOps Trainee', package: '7.2 LPA', cgpa: 7.5, branches: 'CSE, ISE', applyBy: 'Oct 20', status: 'upcoming' as const },
];

export function AdminPlacements() {
  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Placement Management</h1>
          <p className="text-ink-textMuted">Manage company profiles, job opportunities, and placements.</p>
        </div>
        <Link to="/admin/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Companies</p>
          <p className="text-2xl font-bold text-ink-text">{PLACEMENTS.length}</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Open Drives</p>
          <p className="text-2xl font-bold text-brand-300">2</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Placed (2025)</p>
          <p className="text-2xl font-bold text-ink-text">24</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Highest Package</p>
          <p className="text-2xl font-bold text-ink-text">18 LPA</p>
        </div>
      </div>

      <Card className="card-hover">
        <CardHeader>
          <h2 className="font-semibold text-ink-text">Job Opportunities</h2>
          <p className="text-xs text-ink-textMuted">On-campus placement drives</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Company</Th>
                  <Th className="text-center">Role</Th>
                  <Th className="text-center">Package</Th>
                  <Th className="text-center">Min CGPA</Th>
                  <Th className="text-center">Eligible Branches</Th>
                  <Th className="text-center">Apply By</Th>
                  <Th className="text-center">Status</Th>
                </tr>
              </thead>
              <Tbody>
                {PLACEMENTS.map((p) => (
                  <Tr key={p.id}>
                    <Td className="font-medium text-ink-text">{p.company}</Td>
                    <Td className="text-center">{p.role}</Td>
                    <Td className="text-center">{p.package}</Td>
                    <Td className="text-center">{p.cgpa}</Td>
                    <Td className="text-center text-xs text-ink-textMuted">{p.branches}</Td>
                    <Td className="text-center">{p.applyBy}</Td>
                    <Td className="text-center"><Badge variant={p.status === 'open' ? 'success' : 'brand'}>{p.status}</Badge></Td>
                  </Tr>
                ))}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <div className="mt-6">
        <Card className="card-hover">
          <CardBody className="p-6 text-center">
            <p className="text-sm text-ink-textMuted">Track applications, internships, and placement statistics.</p>
            <div className="mt-4 flex gap-2 justify-center">
              <Button variant="brand-outline" size="sm"><Download className="w-4 h-4 mr-1" /> Export Report</Button>
              <Button variant="brand-outline" size="sm"><Users className="w-4 h-4 mr-1" /> View Applications</Button>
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
