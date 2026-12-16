import { SearchBar } from '@/components/shared'
import { Badge } from '@/components/ui/Badge'
import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Pagination } from '@/components/shared/Pagination'
import { Users, Plus, Trash2, Edit3 } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { cn } from '@/utils'

const DEPARTMENTS = [
  { id: 1, name: 'Computer Science & Engineering', code: 'CSE' },
  { id: 2, name: 'Electronics & Communication Engineering', code: 'ECE' },
  { id: 3, name: 'Electrical & Electronics Engineering', code: 'EEE' },
];

const FACULTY = [
  { id: 1, name: 'Dr. Anita Sharma', employee_id: 'GMU-FAC001', department: 'CSE', designation: 'Assistant Professor', status: 'active' as const },
  { id: 2, name: 'Prof. K. Rao', employee_id: 'GMU-FAC002', department: 'CSE', designation: 'Associate Professor', status: 'active' as const },
  { id: 3, name: 'Dr. Meena Nair', employee_id: 'GMU-FAC003', department: 'ECE', designation: 'Assistant Professor', status: 'inactive' as const },
];

export function AdminFaculty() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [form, setForm] = React.useState({ employee_id: '', department_id: '', designation: '' });

  const filtered = FACULTY.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()) || f.employee_id.toLowerCase().includes(search.toLowerCase()));

  const handleAdd = () => { setForm({ employee_id: '', department_id: '', designation: '' }); setOpen(true); };
  const handleEdit = (f: any) => { setForm({ employee_id: f.employee_id, department_id: String(f.department_id || 1), designation: f.designation }); setOpen(true); };
  const handleDelete = (id: number) => { if (window.confirm('Deactivate faculty?')) { toast.success('Faculty deactivated'); } };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Faculty Administration</h1>
          <p className="text-ink-textMuted">Manage faculty profiles, departments, and subjects.</p>
        </div>
        <Button variant="brand" size="sm" onClick={handleAdd}><Plus className="w-4 h-4 mr-1" /> Add Faculty</Button>
      </div>

      <div className="mb-6 flex-1 max-w-lg">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or employee ID..." />
      </div>

      <Card className="card-hover">
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Faculty</Th>
                  <Th className="text-center">Employee ID</Th>
                  <Th className="text-center">Department</Th>
                  <Th className="text-center">Designation</Th>
                  <Th className="text-center">Status</Th>
                  <Th className="text-right">Action</Th>
                </tr>
              </thead>
              <Tbody>
                {filtered.slice((page - 1) * 10, page * 10).map((f) => (
                  <Tr key={f.id}>
                    <Td className="font-medium text-ink-text">{f.name}</Td>
                    <Td className="text-center text-xs font-mono text-ink-textMuted">{f.employee_id}</Td>
                    <Td className="text-center">{f.department}</Td>
                    <Td className="text-center">{f.designation}</Td>
                    <Td className="text-center"><StatusBadgeAdmin status={f.status} /></Td>
                    <Td className="text-right">
                      <Button size="sm" variant="ghost" onClick={() => handleEdit(f)} className="w-8 h-8 p-0"><Edit3 className="w-4 h-4" /></Button>
                      <Button size="sm" variant="danger" onClick={() => handleDelete(f.id)} className="w-8 h-8 p-0"><Trash2 className="w-4 h-4" /></Button>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <Pagination page={page} pageSize={10} total={filtered.length} onChange={setPage} />

      <div className={cn('fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm', open ? '' : 'hidden')}>
        <div className="bg-ink-card border border-ink-border rounded-2xl soft-shadow-lg text-ink-text w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
          <h3 className="text-lg font-bold mb-6">Faculty Details</h3>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); toast.success('Faculty saved'); setOpen(false); }}>
            <div>
              <label className="label">Employee ID</label>
              <Input value={form.employee_id} onChange={(e) => setForm({ ...form, employee_id: e.target.value })} />
            </div>
            <div>
              <label className="label">Department</label>
              <select value={form.department_id} onChange={(e) => setForm({ ...form, department_id: e.target.value })} className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500">
                {DEPARTMENTS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Designation</label>
              <Input value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="brand" type="submit">Save Faculty</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function StatusBadgeAdmin({ status }: { status: string }) {
  const variant = status === 'active' ? 'success' : 'danger';
  return <Badge variant={variant}>{status}</Badge>;
}

function Th(props: any) { return <th {...props} />; }
function Td(props: any) { return <td {...props} />; }
function Tr(props: any) { return <tr {...props} />; }
function Tbody(props: any) { return <tbody {...props} />; }
function Thead(props: any) { return <thead {...props} />; }
