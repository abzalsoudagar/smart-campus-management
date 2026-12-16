import * as React from 'react';
import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'react-hot-toast'
import { Card, CardHeader, CardBody, CardFooter } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/Table'
import { StatisticCard, EmptyState, LoadingSkeleton } from '@/components/shared'
import { BookOpen, Download, ArrowRight, AlertTriangle, GraduationCap, Users } from 'lucide-react'
import { formatNumber, DEPARTMENTS } from '@/utils'
import { mockService } from '@/services'
import { cn } from '@/utils'

const SUBJECTS = [
  { code: 'CS301', name: 'Artificial Intelligence', faculty: 'Dr. Anita Sharma', credits: 4, internal: 38, maxInternal: 50, external: null, maxExternal: null, grade: 'A' },
  { code: 'CS302', name: 'Database Management Systems', faculty: 'Prof. K. Rao', credits: 4, internal: 42, maxInternal: 50, external: null, maxExternal: null, grade: 'A+' },
  { code: 'CS303', name: 'Computer Networks', faculty: 'Dr. Anita Sharma', credits: 3, internal: 35, maxInternal: 50, external: null, maxExternal: null, grade: 'B+' },
  { code: 'CS304', name: 'Operating Systems', faculty: 'Prof. K. Rao', credits: 4, internal: 40, maxInternal: 50, external: null, maxExternal: null, grade: 'A' },
  { code: 'CS305', name: 'Software Engineering', faculty: 'Prof. K. Rao', credits: 3, internal: 33, maxInternal: 50, external: null, maxExternal: null, grade: 'B' },
];

export function StudentAcademics() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [subjects, setSubjects] = useState(SUBJECTS);

  useEffect(() => {
    mockService.getDashboardStats('student').then(() => setLoading(false));
  }, []);

  const overallInternal = subjects.reduce((acc, s) => acc + s.internal, 0) / subjects.length;
  const totalCredits = subjects.reduce((acc, s) => acc + s.credits, 0);

  const gradeColor = (g: string) => {
    switch (g) {
      case 'A+': return 'text-success';
      case 'A': return 'text-brand-300';
      case 'B+': return 'text-warning';
      case 'B': return 'text-accent';
      default: return 'text-ink-textMuted';
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {[1,2,3,4].map((i) => <LoadingSkeleton key={i} height={110} />)}
        </div>
        <LoadingSkeletonCard />
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">My Academics</h1>
          <p className="text-ink-textMuted">Your enrolled subjects, marks, and academic progress.</p>
        </div>
        <Button variant="brand-outline" onClick={() => toast.success('Academic report download started (demo)')}>
          <Download className="w-4 h-4 mr-2" /> Download Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <StatisticCard title="Enrolled Subjects" value={subjects.length} icon={BookOpen} />
        <StatisticCard title="Total Credits" value={totalCredits} subtitle="Total credits" icon={GraduationCap} />
        <StatisticCard title="Avg. Internal" value={overallInternal.toFixed(1)} subtitle="out of 50" icon={BookOpen} />
        <StatisticCard title="Department" value="CSE" subtitle="Computer Science" icon={Users} />
      </div>

      <Card className="card-hover">
        <CardHeader className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-ink-text">Enrolled Subjects</h2>
            <p className="text-xs text-ink-textMuted">Semester 5 &bull; B.Tech Computer Science</p>
          </div>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Subject Code</Th>
                  <Th>Subject Name</Th>
                  <Th>Faculty</Th>
                  <Th>Credits</Th>
                  <Th>Internal Marks</Th>
                  <Th>Grade</Th>
                  <Th className="text-right">Action</Th>
                </tr>
              </thead>
              <Tbody>
                {subjects.map((s) => (
                  <Tr key={s.code} className="hover:bg-ink-surface/30 transition-colors">
                    <Td><span className="text-xs font-mono text-brand-300">{s.code}</span></Td>
                    <Td className="font-medium text-ink-text">{s.name}</Td>
                    <Td className="text-ink-textMuted text-sm">{s.faculty}</Td>
                    <Td className="text-center text-ink-textMuted">{s.credits}</Td>
                    <Td className="text-ink-text">{s.internal}/{s.maxInternal}</Td>
                    <Td><Badge variant="brand" className={cn('text-xs', gradeColor(s.grade))}>{s.grade}</Badge></Td>
                    <Td className="text-right">
                      <Button size="sm" variant="ghost" onClick={() => navigate(`/student/performance?subject=${s.code}`)} className="w-8 h-8 p-0">
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </table>
          </div>
        </CardBody>
        <CardFooter className="flex justify-between items-center">
          <div className="text-xs text-ink-textMuted">Internal assessment marks shown. External marks will appear after semester exams.</div>
          <div className="flex items-center gap-2 text-xs text-ink-textMuted">
            <AlertTriangle className="w-3 h-3 mr-1" /> Grades are indicative
          </div>
        </CardFooter>
      </Card>

      <div className="mt-6">
        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Academic Progress</h2>
            <p className="text-xs text-ink-textMuted">Overall completion of current semester</p>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {subjects.map((s) => {
                const pct = Math.round((s.internal / s.maxInternal) * 100);
                return (
                  <div key={s.code} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-textMuted">{s.name}</span>
                      <span className="font-medium text-ink-text">{pct}%</span>
                    </div>
                    <div className="w-full bg-ink-border h-2 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${gradeColor(s.grade)}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

function LoadingSkeletonCard() {
  return (
    <div className="space-y-6">
      <div className="h-24 bg-ink-card rounded-xl animate-pulse" />
      <div className="grid grid-cols-4 gap-4">
        {[0,1,2,3].map((i) => <div key={i} className="h-24 bg-ink-card rounded-xl animate-pulse" />)}
      </div>
      <div className="h-64 bg-ink-card rounded-xl animate-pulse" />
    </div>
  );
}


