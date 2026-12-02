import { useState, useEffect } from 'react';
import { Download, FileText, Filter, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { attendanceApi, reportsApi } from '../services/api';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Input';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Badge, StatusBadge } from '../components/ui/Badge';
import { Table } from '../components/ui/Table';
import { formatDate, cn } from '../utils/helpers';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

interface AttendanceSummary {
  student_id: number;
  student_name: string;
  student_id_str: string;
  department: string;
  semester: number;
  total_classes: number;
  classes_attended: number;
  percentage: number;
  status: string;
}

export function AttendancePage() {
  const { user, hasRole } = useAuth();
  const [summaryData, setSummaryData] = useState<AttendanceSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    department_id: '',
    course_id: '',
    semester: '',
    subject_id: '',
    threshold: 75,
  });
  const [lowAttendanceStudents, setLowAttendanceStudents] = useState<any[]>([]);
  const [showLowAttendance, setShowLowAttendance] = useState(false);

  useEffect(() => {
    fetchSummaryData();
    fetchLowAttendance();
  }, [filters]);

  const fetchSummaryData = async () => {
    setLoading(true);
    try {
      // In real implementation, call API with filters
      // For now using mock data
      setTimeout(() => {
        setSummaryData(mockAttendanceData);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Failed to fetch attendance:', error);
      setLoading(false);
    }
  };

  const fetchLowAttendance = async () => {
    try {
      setLowAttendanceStudents(mockLowAttendanceData);
    } catch (error) {
      console.error('Failed to fetch low attendance:', error);
    }
  };

  const handleExport = async (format: 'csv' | 'pdf') => {
    try {
      const response = await reportsApi.getAttendanceReport({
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
      a.download = `attendance-report-${Date.now()}.${format}`;
      a.click();
      window.URL.revokeObjectURL(url);
      toast.success(`Report exported as ${format.toUpperCase()}`);
    } catch (error) {
      toast.error('Failed to export report');
    }
  };

  const mockAttendanceData: AttendanceSummary[] = [
    { student_id: 1, student_name: 'John Doe', student_id_str: 'GMU24ECE001', department: 'ECE', semester: 3, total_classes: 48, classes_attended: 42, percentage: 87.5, status: 'Good' },
    { student_id: 2, student_name: 'Jane Smith', student_id_str: 'GMU24ECE002', department: 'ECE', semester: 3, total_classes: 48, classes_attended: 36, percentage: 75.0, status: 'Good' },
    { student_id: 3, student_name: 'Bob Wilson', student_id_str: 'GMU24ECE003', department: 'ECE', semester: 3, total_classes: 48, classes_attended: 30, percentage: 62.5, status: 'Low' },
    { student_id: 4, student_name: 'Alice Brown', student_id_str: 'GMU24ECE004', department: 'ECE', semester: 3, total_classes: 48, classes_attended: 24, percentage: 50.0, status: 'Low' },
    { student_id: 5, student_name: 'Charlie Davis', student_id_str: 'GMU24ECE005', department: 'ECE', semester: 3, total_classes: 48, classes_attended: 45, percentage: 93.75, status: 'Good' },
    { student_id: 6, student_name: 'Diana Miller', student_id_str: 'GMU24ECE006', department: 'ECE', semester: 3, total_classes: 48, classes_attended: 28, percentage: 58.3, status: 'Low' },
  ];

  const mockLowAttendanceData = [
    { student_id: 4, student_name: 'Alice Brown', student_id_str: 'GMU24ECE004', department: 'ECE', semester: 3, total_classes: 48, classes_attended: 24, percentage: 50.0 },
    { student_id: 6, student_name: 'Diana Miller', student_id_str: 'GMU24ECE006', department: 'ECE', semester: 3, total_classes: 48, classes_attended: 28, percentage: 58.3 },
    { student_id: 3, student_name: 'Bob Wilson', student_id_str: 'GMU24ECE003', department: 'ECE', semester: 3, total_classes: 48, classes_attended: 30, percentage: 62.5 },
  ];

  const columns = [
    { key: 'student_id_str', header: 'Student ID' },
    { key: 'student_name', header: 'Student Name' },
    { key: 'department', header: 'Department' },
    { key: 'semester', header: 'Sem' },
    { key: 'total_classes', header: 'Total Classes' },
    { key: 'classes_attended', header: 'Attended' },
    { key: 'percentage', header: 'Percentage', render: (row: AttendanceSummary) => (
      <span className={cn('font-medium', row.percentage >= 75 ? 'text-emerald-600' : row.percentage >= 60 ? 'text-amber-600' : 'text-red-600')}>
        {row.percentage.toFixed(1)}%
      </span>
    )},
    { key: 'status', header: 'Status', render: (row: AttendanceSummary) => (
      <StatusBadge status={row.status.toLowerCase()} />
    )},
  ];

  const overallAvg = summaryData.length > 0 
    ? (summaryData.reduce((a, b) => a + b.percentage, 0) / summaryData.length).toFixed(1) 
    : '0';
  const lowCount = summaryData.filter(s => s.percentage < 75).length;
  const goodCount = summaryData.filter(s => s.percentage >= 75).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Attendance Analysis</h1>
          <p className="text-slate-500 mt-1">Monitor and analyze student attendance</p>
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

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
              <Clock className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Overall Attendance</p>
              <p className="text-2xl font-bold text-slate-900">{overallAvg}%</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Above Threshold</p>
              <p className="text-2xl font-bold text-slate-900">{goodCount}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Below Threshold</p>
              <p className="text-2xl font-bold text-slate-900">{lowCount}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Threshold</p>
              <p className="text-2xl font-bold text-slate-900">{filters.threshold}%</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardBody className="pt-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <Select
              label="Department"
              options={[{ value: '', label: 'All Departments' }, { value: '1', label: 'ECE' }, { value: '2', label: 'CSE' }]}
              placeholder="All Departments"
              value={filters.department_id}
              onChange={(e) => setFilters(prev => ({ ...prev, department_id: e.target.value }))}
            />
            <Select
              label="Course"
              options={[{ value: '', label: 'All Courses' }, { value: '1', label: 'B.Tech ECE' }]}
              placeholder="All Courses"
              value={filters.course_id}
              onChange={(e) => setFilters(prev => ({ ...prev, course_id: e.target.value }))}
            />
            <Select
              label="Semester"
              options={[{ value: '', label: 'All Semesters' }, { value: '1', label: '1' }, { value: '2', label: '2' }, { value: '3', label: '3' }, { value: '4', label: '4' }]}
              placeholder="All Semesters"
              value={filters.semester}
              onChange={(e) => setFilters(prev => ({ ...prev, semester: e.target.value }))}
            />
            <Select
              label="Threshold %"
              options={[{ value: '75', label: '75%' }, { value: '70', label: '70%' }, { value: '60', label: '60%' }]}
              placeholder="75%"
              value={String(filters.threshold)}
              onChange={(e) => setFilters(prev => ({ ...prev, threshold: parseInt(e.target.value) }))}
            />
            <div className="flex items-end">
              <Button variant="outline" onClick={() => setShowLowAttendance(!showLowAttendance)} className="w-full">
                {showLowAttendance ? 'Hide Low Attendance' : 'Show Low Attendance'}
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Low Attendance Alert */}
      {showLowAttendance && lowAttendanceStudents.length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardHeader className="bg-red-50">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <h2 className="text-lg font-semibold text-red-900">Students Below {filters.threshold}% Attendance</h2>
            </div>
          </CardHeader>
          <CardBody className="p-0">
            <Table
              columns={columns}
              data={mockLowAttendanceData}
              keyExtractor={(row) => String(row.student_id)}
            />
          </CardBody>
        </Card>
      )}

      {/* Attendance Table */}
      <Card>
        <CardBody className="pt-0">
          {loading ? (
            <Table columns={columns} data={[]} keyExtractor={(row) => String(row.student_id)} loading />
          ) : summaryData.length === 0 ? (
            <div className="text-center py-12">
              <Clock className="w-12 h-12 mx-auto text-slate-300 mb-2" />
              <p className="text-slate-500">No attendance data found</p>
            </div>
          ) : (
            <Table
              columns={columns}
              data={mockAttendanceData}
              keyExtractor={(row) => String(row.student_id)}
            />
          )}
        </CardBody>
      </Card>
    </div>
  );
}