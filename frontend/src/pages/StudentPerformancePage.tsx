import { useState, useEffect } from 'react';
import { Download, FileText, Filter, Eye } from 'lucide-react';
import { marksApi, reportsApi } from '../services/api';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Input';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Table } from '../components/ui/Table';
import { formatDate, cn, getGrade, getGradeClass } from '../utils/helpers';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

interface StudentPerformance {
  student_id: number;
  student_name: string;
  student_id_str: string;
  department: string;
  semester: number;
  overall_average: number;
  subjects: Array<{
    subject_id: number;
    subject_name: string;
    marks: Array<{
      exam_type: string;
      percentage: number;
    }>;
    average: number;
  }>;
}

export function StudentPerformancePage() {
  const { user, hasRole } = useAuth();
  const [data, setData] = useState<StudentPerformance[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    department_id: '',
    course_id: '',
    semester: '',
    subject_id: '',
  });
  const [departments, setDepartments] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
    fetchFilters();
  }, [filters]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await marksApi.getStudentPerformanceSummary(1); // This would be dynamic based on filters
      // For now, using mock data structure
    } catch (error) {
      console.error('Failed to fetch performance data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFilters = async () => {
    try {
      // Fetch departments, courses, subjects for filters
    } catch (error) {
      console.error('Failed to fetch filters:', error);
    }
  };

  const handleExport = async (format: 'csv' | 'pdf') => {
    try {
      const response = await reportsApi.getStudentPerformanceReport({
        department_id: filters.department_id || undefined,
        course_id: filters.course_id || undefined,
        semester: filters.semester || undefined,
        subject_id: filters.subject_id || undefined,
        format,
      });
      
      const blob = await response.data.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `student-performance-report-${Date.now()}.${format}`;
      a.click();
      window.URL.revokeObjectURL(url);
      toast.success(`Report exported as ${format.toUpperCase()}`);
    } catch (error) {
      toast.error('Failed to export report');
    }
  };

  // Mock data for demonstration
  const mockData: StudentPerformance[] = [
    {
      student_id: 1,
      student_name: 'John Doe',
      student_id_str: 'GMU24ECE001',
      department: 'Electronics and Communication Engineering',
      semester: 3,
      overall_average: 82.5,
      subjects: [
        { subject_id: 1, subject_name: 'Analog Electronic Circuits', marks: [{ exam_type: 'internal', percentage: 85 }, { exam_type: 'external', percentage: 80 }], average: 82.5 },
        { subject_id: 2, subject_name: 'Digital Logic Design', marks: [{ exam_type: 'internal', percentage: 90 }, { exam_type: 'external', percentage: 88 }], average: 89 },
        { subject_id: 3, subject_name: 'Signals and Systems', marks: [{ exam_type: 'internal', percentage: 78 }, { exam_type: 'external', percentage: 75 }], average: 76.5 },
      ],
    },
    {
      student_id: 2,
      student_name: 'Jane Smith',
      student_id_str: 'GMU24ECE002',
      department: 'Electronics and Communication Engineering',
      semester: 3,
      overall_average: 75.2,
      subjects: [
        { subject_id: 1, subject_name: 'Analog Electronic Circuits', marks: [{ exam_type: 'internal', percentage: 75 }, { exam_type: 'external', percentage: 70 }], average: 72.5 },
        { subject_id: 2, subject_name: 'Digital Logic Design', marks: [{ exam_type: 'internal', percentage: 80 }, { exam_type: 'external', percentage: 78 }], average: 79 },
        { subject_id: 3, subject_name: 'Signals and Systems', marks: [{ exam_type: 'internal', percentage: 72 }, { exam_type: 'external', percentage: 70 }], average: 71 },
      ],
    },
  ];

  const columns = [
    { key: 'student_id_str', header: 'Student ID' },
    { key: 'student_name', header: 'Name' },
    { key: 'department', header: 'Department' },
    { key: 'semester', header: 'Sem' },
    { key: 'overall_average', header: 'Overall %', render: (row: StudentPerformance) => (
      <span className={cn('font-medium', row.overall_average >= 75 ? 'text-emerald-600' : row.overall_average >= 60 ? 'text-amber-600' : 'text-red-600')}>
        {row.overall_average.toFixed(1)}%
      </span>
    )},
    { key: 'subjects', header: 'Subjects', render: (row: StudentPerformance) => (
      <div className="flex flex-wrap gap-1">
        {row.subjects.map((subj, i) => (
          <Badge key={i} variant={subj.average >= 75 ? 'success' : subj.average >= 60 ? 'warning' : 'danger'} className="text-xs">
            {subj.subject_name}: {subj.average.toFixed(1)}%
          </Badge>
        ))}
      </div>
    )},
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Student Performance</h1>
          <p className="text-slate-500 mt-1">View and analyze academic performance</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleExport('csv')}>
            <FileText className="w-4 h-4" />
            CSV
          </Button>
          <Button variant="outline" onClick={() => handleExport('pdf')}>
            <Download className="w-4 h-4" />
            PDF
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardBody className="pt-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Select
              label="Department"
              options={[{ value: '', label: 'All Departments' }, ...departments.map(d => ({ value: String(d.id), label: d.name }))]}
              placeholder="All Departments"
              value={filters.department_id}
              onChange={(e) => setFilters(prev => ({ ...prev, department_id: e.target.value }))}
            />
            <Select
              label="Course"
              options={[{ value: '', label: 'All Courses' }, ...courses.map(c => ({ value: String(c.id), label: c.name }))]}
              placeholder="All Courses"
              value={filters.course_id}
              onChange={(e) => setFilters(prev => ({ ...prev, course_id: e.target.value }))}
            />
            <Select
              label="Semester"
              options={[{ value: '', label: 'All Semesters' }, { value: '1', label: 'Semester 1' }, { value: '2', label: 'Semester 2' }, { value: '3', label: 'Semester 3' }, { value: '4', label: 'Semester 4' }]}
              placeholder="All Semesters"
              value={filters.semester}
              onChange={(e) => setFilters(prev => ({ ...prev, semester: e.target.value }))}
            />
            <Select
              label="Subject"
              options={[{ value: '', label: 'All Subjects' }, ...subjects.map(s => ({ value: String(s.id), label: s.name }))]}
              placeholder="All Subjects"
              value={filters.subject_id}
              onChange={(e) => setFilters(prev => ({ ...prev, subject_id: e.target.value }))}
            />
          </div>
        </CardBody>
      </Card>

      {/* Performance Table */}
      <Card>
        <CardBody className="pt-0">
          {loading ? (
            <Table columns={columns} data={[]} keyExtractor={(row) => String(row.student_id)} loading />
          ) : data.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 mx-auto text-slate-300 mb-2" />
              <p className="text-slate-500">No performance data found</p>
            </div>
          ) : (
            <Table
              columns={columns}
              data={mockData}
              keyExtractor={(row) => String(row.student_id)}
              onRowClick={(row) => {
                // Navigate to detailed view
              }}
            />
          )}
        </CardBody>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
              <Eye className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Students</p>
              <p className="text-2xl font-bold text-slate-900">{mockData.length}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
              <Eye className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Class Average</p>
              <p className="text-2xl font-bold text-slate-900">
                {mockData.length > 0 ? (mockData.reduce((a, b) => a + b.overall_average, 0) / mockData.length).toFixed(1) : '0'}%
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
              <Eye className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">At Risk Students</p>
              <p className="text-2xl font-bold text-slate-900">
                {mockData.filter(s => s.overall_average < 60).length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
              <Eye className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Top Performers</p>
              <p className="text-2xl font-bold text-slate-900">
                {mockData.filter(s => s.overall_average >= 85).length}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}