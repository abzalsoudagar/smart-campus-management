import { SearchBar } from '@/components/shared'
import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Pagination } from '@/components/shared/Pagination'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Users, ArrowRight, Plus, User as UserIcon, Trash2, Edit3 } from 'lucide-react'
import { mockService } from '@/services'
import { toast } from 'react-hot-toast'
import { cn } from '@/utils'
import { z } from 'zod'

const DEPARTMENTS = [
  { id: 1, name: 'Computer Science & Engineering', code: 'CSE' },
  { id: 2, name: 'Electronics & Communication Engineering', code: 'ECE' },
  { id: 3, name: 'Electrical & Electronics Engineering', code: 'EEE' },
  { id: 4, name: 'Mechanical Engineering', code: 'ME' },
];

const STUDENTS = [
  { id: 1, name: 'Arjun Rao', student_id: 'GMU22CS001', department: 'CSE', semester: 5, batch: 2022, status: 'active' as const },
  { id: 2, name: 'Sneha Reddy', student_id: 'GMU22CS002', department: 'CSE', semester: 5, batch: 2022, status: 'active' as const },
  { id: 3, name: 'Rohan Verma', student_id: 'GMU22CS003', department: 'ECE', semester: 4, batch: 2022, status: 'active' as const },
  { id: 4, name: 'Ananya Nair', student_id: 'GMU22CS004', department: 'CSE', semester: 5, batch: 2022, status: 'inactive' as const },
];

const schema = z.object({
  student_id: z.string().min(2),
  department_id: z.coerce.number(),
  semester: z.coerce.number().min(1).max(8),
  batch_year: z.coerce.number(),
});

export function AdminStudents() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [form, setForm] = React.useState(() => ({ student_id: '', department_id: '', semester: '', batch_year: '' }));
  const [submitting, setSubmitting] = useState(false);

  const filtered = STUDENTS.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) || s.student_id.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => { setEditing(false); setSelected(null); setForm({ student_id: '', department_id: '', semester: '', batch_year: '' }); setOpen(true); };
  const handleEdit = (s: any) => { setEditing(true); setSelected(s); setForm({ student_id: s.student_id, department_id: String(s.department_id || 1), semester: String(s.semester), batch_year: String(s.batch_year) }); setOpen(true); };
  const handleDelete = async (id: number) => {
    if (!window.confirm('Deactivate this student account?')) return;
    await mockService.deleteStudent(id);
    toast.success('Student deactivated');
  };
  const handleSave = async () => {
    setSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 500));
      toast.success(editing ? 'Student updated' : 'Student added');
      setOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Student Administration</h1>
          <p className="text-ink-textMuted">Manage student records and accounts.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => {}}><LinkIcon /> Back</Button>
          <Button variant="brand" size="sm" onClick={handleAdd}><Plus className="w-4 h-4 mr-1" /> Add Student</Button>
        </div>
      </div>

      <div className="mb-6 flex gap-4">
        <div className="flex-1 max-w-lg">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by name or USN..." />
        </div>
        <Button variant="ghost" size="sm" onClick={() => toast.success('CSV import simulated')}>
          <UserIcon className="w-4 h-4 mr-1" /> Import CSV
        </Button>
      </div>

      <Card className="card-hover">
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Student</Th>
                  <Th className="text-center">USN</Th>
                  <Th className="text-center">Department</Th>
                  <Th className="text-center">Semester</Th>
                  <Th className="text-center">Batch</Th>
                  <Th className="text-center">Status</Th>
                  <Th className="text-right">Action</Th>
                </tr>
              </thead>
              <Tbody>
                {filtered.slice((page - 1) * 10, page * 10).map((s) => (
                  <Tr key={s.id} className="hover:bg-ink-surface/30 transition-colors">
                    <Td className="font-medium text-ink-text">{s.name}</Td>
                    <Td className="text-center text-xs font-mono text-ink-textMuted">{s.student_id}</Td>
                    <Td className="text-center">{s.department}</Td>
                    <Td className="text-center">{s.semester}</Td>
                    <Td className="text-center">{s.batch}</Td>
                    <Td className="text-center"><StatusBadge status={s.status} /></Td>
                    <Td className="text-right">
                      <Button size="sm" variant="ghost" onClick={() => handleEdit(s)} className="w-8 h-8 p-0"><Edit3 className="w-4 h-4" /></Button>
                      <Button size="sm" variant="danger" onClick={() => handleDelete(s.id)} className="w-8 h-8 p-0"><Trash2 className="w-4 h-4" /></Button>
                    </Td>
                  </Tr>
                ))}
                {filtered.length === 0 && (
                  <Tr>
                    <Td colSpan={7} className="text-center py-8 text-ink-textMuted">No students found</Td>
                  </Tr>
                )}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <Pagination page={page} pageSize={10} total={filtered.length} onChange={setPage} />

      <div
        className={cn('fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm', open ? '' : 'hidden')}
        onClick={() => setOpen(false)}
      >
        <div className="bg-ink-card border border-ink-border rounded-2xl soft-shadow-lg text-ink-text w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">{editing ? 'Edit Student' : 'Add Student'}</h3>
            <button onClick={() => setOpen(false)} className="text-ink-textMuted hover:text-ink-text"><XIcon /></button>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-4">
            <div>
              <label className="label">Student ID (USN)</label>
              <Input value={form.student_id} onChange={(e) => setForm({ ...form, student_id: e.target.value })} />
            </div>
            <div>
              <label className="label">Department</label>
              <select
                value={form.department_id}
                onChange={(e) => setForm({ ...form, department_id: e.target.value })}
                className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Semester</label>
                <Input type="number" value={form.semester} onChange={(e) => setForm({ ...form, semester: e.target.value })} />
              </div>
              <div>
                <label className="label">Batch Year</label>
                <Input type="number" value={form.batch_year} onChange={(e) => setForm({ ...form, batch_year: e.target.value })} />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="brand" type="submit" disabled={submitting}>{submitting ? 'Saving...' : 'Save Student'}</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function LinkIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>;
}
function XIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>;
}

function Th(props: any) { return <th {...props} />; }
function Td(props: any) { return <td {...props} />; }
function Tr(props: any) { return <tr {...props} />; }
function Tbody(props: any) { return <tbody {...props} />; }
function Thead(props: any) { return <thead {...props} />; }
