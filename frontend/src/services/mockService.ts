import type {
  User,
  UserRole,
  Token,
  Department,
  Course,
  Subject,
  Student,
  Faculty,
  Marks,
  Attendance,
  Feedback,
  Event,
  EventRegistration,
  Resource,
  ResourceBooking,
  GeneratedContent,
  CareerProfile,
  Grievance,
  Announcement,
  TimetableEntry,
  Placement,
  LostFoundItem,
  CampusLocation,
  DashboardStats,
  ChatMessage,
  Conversation,
  AttendanceStatus,
} from '../types';
import {
  DEPARTMENTS,
  SEMESTERS,
  EVENT_CATEGORIES,
  FEEDBACK_CATEGORIES,
  computeAttendancePercentage,
  classesNeededForTarget,
} from '../utils';

const DELAY = 600; // simulated network delay

function delay(ms = DELAY) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function clone<T>(data: T): T {
  return JSON.parse(JSON.stringify(data));
}

// ---------- Seed Data ----------

const MOCK_USER: User = {
  id: 1,
  email: 'student01@gmu.edu',
  full_name: 'Arjun Rao',
  role: 'student',
  is_active: true,
  avatar_url: null,
  phone: '+91 98765 43210',
  created_at: '2025-07-01T09:00:00Z',
};

const MOCK_TOKEN: Token = {
  access_token: 'mock-access-token-' + Math.random().toString(36).slice(2),
  token_type: 'Bearer',
  user: MOCK_USER,
};

const DEPARTMENTS_DATA: Department[] = [
  { id: 1, name: 'Computer Science & Engineering', code: 'CSE', description: 'Core computing department', created_at: '2024-01-01T00:00:00Z' },
  { id: 2, name: 'Electronics & Communication Engineering', code: 'ECE', description: 'Electronics and communications', created_at: '2024-01-01T00:00:00Z' },
  { id: 3, name: 'Electrical & Electronics Engineering', code: 'EEE', description: 'Power and electronics', created_at: '2024-01-01T00:00:00Z' },
  { id: 4, name: 'Mechanical Engineering', code: 'ME', description: 'Mechanical systems', created_at: '2024-01-01T00:00:00Z' },
  { id: 5, name: 'Civil Engineering', code: 'CE', description: 'Civil infrastructure', created_at: '2024-01-01T00:00:00Z' },
  { id: 6, name: 'Information Science & Engineering', code: 'ISE', description: 'Information systems', created_at: '2024-01-01T00:00:00Z' },
];

const COURSES_DATA: Course[] = [
  { id: 1, name: 'Bachelor of Technology', code: 'B.Tech', description: '4-year engineering', department_id: 1, duration_years: 4, created_at: '2024-01-01T00:00:00Z', department: DEPARTMENTS_DATA[0] },
  { id: 2, name: 'Bachelor of Technology', code: 'B.Tech', description: '4-year engineering', department_id: 2, duration_years: 4, created_at: '2024-01-01T00:00:00Z', department: DEPARTMENTS_DATA[1] },
  { id: 3, name: 'Bachelor of Technology', code: 'B.Tech', description: '4-year engineering', department_id: 3, duration_years: 4, created_at: '2024-01-01T00:00:00Z', department: DEPARTMENTS_DATA[2] },
];

const SUBJECTS_DATA: Subject[] = [
  { id: 1, name: 'Artificial Intelligence', code: 'CS301', description: 'AI fundamentals', course_id: 1, semester: 5, credits: 4, created_at: '2024-01-01T00:00:00Z' },
  { id: 2, name: 'Database Management Systems', code: 'CS302', description: 'DBMS concepts', course_id: 1, semester: 5, credits: 4, created_at: '2024-01-01T00:00:00Z' },
  { id: 3, name: 'Computer Networks', code: 'CS303', description: 'Networking protocols', course_id: 1, semester: 5, credits: 3, created_at: '2024-01-01T00:00:00Z' },
  { id: 4, name: 'Operating Systems', code: 'CS304', description: 'OS design', course_id: 1, semester: 5, credits: 4, created_at: '2024-01-01T00:00:00Z' },
  { id: 5, name: 'Software Engineering', code: 'CS305', description: 'SDLC', course_id: 1, semester: 5, credits: 3, created_at: '2024-01-01T00:00:00Z' },
];

const STUDENTS_DATA: Student[] = [
  {
    id: 1, user_id: 1, student_id: 'GMU22CS001', department_id: 1, course_id: 1,
    semester: 5, batch_year: 2022, phone: '+91 98765 43210', address: 'Davangere, Karnataka', date_of_birth: '2004-03-15',
    created_at: '2025-07-01T00:00:00Z', user: MOCK_USER, department: DEPARTMENTS_DATA[0], course: COURSES_DATA[0],
  },
  {
    id: 2, user_id: 2, student_id: 'GMU22CS002', department_id: 1, course_id: 1,
    semester: 5, batch_year: 2022, phone: '+91 98765 43211', address: 'Davangere, Karnataka', date_of_birth: '2004-05-20',
    created_at: '2025-07-01T00:00:00Z', user: { ...MOCK_USER, id: 2, email: 'student02@gmu.edu', full_name: 'Sneha Reddy' }, department: DEPARTMENTS_DATA[0], course: COURSES_DATA[0],
  },
  {
    id: 3, user_id: 3, student_id: 'GMU22CS003', department_id: 1, course_id: 1,
    semester: 5, batch_year: 2022, phone: '+91 98765 43212', address: 'Davangere, Karnataka', date_of_birth: '2004-07-10',
    created_at: '2025-07-01T00:00:00Z', user: { ...MOCK_USER, id: 3, email: 'student03@gmu.edu', full_name: 'Rohan Verma' }, department: DEPARTMENTS_DATA[0], course: COURSES_DATA[0],
  },
  {
    id: 4, user_id: 4, student_id: 'GMU22CS004', department_id: 1, course_id: 1,
    semester: 5, batch_year: 2022, phone: '+91 98765 43213', address: 'Davangere, Karnataka', date_of_birth: '2004-01-25',
    created_at: '2025-07-01T00:00:00Z', user: { ...MOCK_USER, id: 4, email: 'student04@gmu.edu', full_name: 'Ananya Nair' }, department: DEPARTMENTS_DATA[0], course: COURSES_DATA[0],
  },
];

const FACULTY_DATA: Faculty[] = [
  {
    id: 1, user_id: 10, employee_id: 'GMU-FAC001', department_id: 1,
    designation: 'Assistant Professor', phone: '+91 98765 43220', specialization: 'Artificial Intelligence',
    created_at: '2020-08-01T00:00:00Z', user: { ...MOCK_USER, id: 10, email: 'dr.sharma@gmu.edu', full_name: 'Dr. Anita Sharma', role: 'faculty' }, department: DEPARTMENTS_DATA[0],
  },
  {
    id: 2, user_id: 11, employee_id: 'GMU-FAC002', department_id: 1,
    designation: 'Associate Professor', phone: '+91 98765 43221', specialization: 'Database Systems',
    created_at: '2018-06-01T00:00:00Z', user: { ...MOCK_USER, id: 11, email: 'prof.rao@gmu.edu', full_name: 'Prof. K. Rao', role: 'faculty' }, department: DEPARTMENTS_DATA[0],
  },
  {
    id: 3, user_id: 12, employee_id: 'GMU-FAC003', department_id: 2,
    designation: 'Assistant Professor', phone: '+91 98765 43222', specialization: 'VLSI Design',
    created_at: '2019-01-15T00:00:00Z', user: { ...MOCK_USER, id: 12, email: 'dr.nair@gmu.edu', full_name: 'Dr. Meena Nair', role: 'faculty' }, department: DEPARTMENTS_DATA[1],
  },
];

const FACULTY_SUBJECTS: any[] = [
  { id: 1, faculty_id: 1, subject_id: 1, semester: 5, academic_year: '2025-26' },
  { id: 2, faculty_id: 1, subject_id: 3, semester: 5, academic_year: '2025-26' },
  { id: 3, faculty_id: 2, subject_id: 2, semester: 5, academic_year: '2025-26' },
  { id: 4, faculty_id: 2, subject_id: 4, semester: 5, academic_year: '2025-26' },
  { id: 5, faculty_id: 2, subject_id: 5, semester: 5, academic_year: '2025-26' },
];

const MARKS_DATA: Marks[] = [
  { id: 1, student_id: 1, subject_id: 1, faculty_id: 1, exam_type: 'internal', marks_obtained: 38, max_marks: 50, exam_date: '2025-09-15', created_at: '2025-09-16T00:00:00Z', student: STUDENTS_DATA[0], subject: SUBJECTS_DATA[0], faculty: FACULTY_DATA[0] },
  { id: 2, student_id: 1, subject_id: 2, faculty_id: 2, exam_type: 'internal', marks_obtained: 42, max_marks: 50, exam_date: '2025-09-18', created_at: '2025-09-19T00:00:00Z', student: STUDENTS_DATA[0], subject: SUBJECTS_DATA[1], faculty: FACULTY_DATA[1] },
  { id: 3, student_id: 1, subject_id: 3, faculty_id: 1, exam_type: 'internal', marks_obtained: 35, max_marks: 50, exam_date: '2025-09-20', created_at: '2025-09-21T00:00:00Z', student: STUDENTS_DATA[0], subject: SUBJECTS_DATA[2], faculty: FACULTY_DATA[0] },
  { id: 4, student_id: 1, subject_id: 4, faculty_id: 2, exam_type: 'internal', marks_obtained: 40, max_marks: 50, exam_date: '2025-09-22', created_at: '2025-09-23T00:00:00Z', student: STUDENTS_DATA[0], subject: SUBJECTS_DATA[3], faculty: FACULTY_DATA[1] },
  { id: 5, student_id: 1, subject_id: 5, faculty_id: 2, exam_type: 'internal', marks_obtained: 33, max_marks: 50, exam_date: '2025-09-25', created_at: '2025-09-26T00:00:00Z', student: STUDENTS_DATA[0], subject: SUBJECTS_DATA[4], faculty: FACULTY_DATA[1] },
];

const ATTENDANCE_DATA: Attendance[] = [
  { id: 1, student_id: 1, subject_id: 1, faculty_id: 1, date: '2025-09-01', status: 'present', created_at: '2025-09-01T10:00:00Z', student: STUDENTS_DATA[0], subject: SUBJECTS_DATA[0], faculty: FACULTY_DATA[0] },
  { id: 2, student_id: 1, subject_id: 1, faculty_id: 1, date: '2025-09-02', status: 'present', created_at: '2025-09-02T10:00:00Z', student: STUDENTS_DATA[0], subject: SUBJECTS_DATA[0], faculty: FACULTY_DATA[0] },
  { id: 3, student_id: 1, subject_id: 1, faculty_id: 1, date: '2025-09-03', status: 'absent', created_at: '2025-09-03T10:00:00Z', student: STUDENTS_DATA[0], subject: SUBJECTS_DATA[0], faculty: FACULTY_DATA[0] },
  { id: 4, student_id: 1, subject_id: 2, faculty_id: 2, date: '2025-09-01', status: 'present', created_at: '2025-09-01T11:00:00Z', student: STUDENTS_DATA[0], subject: SUBJECTS_DATA[1], faculty: FACULTY_DATA[1] },
  { id: 5, student_id: 1, subject_id: 2, faculty_id: 2, date: '2025-09-02', status: 'absent', created_at: '2025-09-02T11:00:00Z', student: STUDENTS_DATA[0], subject: SUBJECTS_DATA[1], faculty: FACULTY_DATA[1] },
  { id: 6, student_id: 1, subject_id: 3, faculty_id: 1, date: '2025-09-01', status: 'present', created_at: '2025-09-01T12:00:00Z', student: STUDENTS_DATA[0], subject: SUBJECTS_DATA[2], faculty: FACULTY_DATA[0] },
  { id: 7, student_id: 1, subject_id: 3, faculty_id: 1, date: '2025-09-02', status: 'present', created_at: '2025-09-02T12:00:00Z', student: STUDENTS_DATA[0], subject: SUBJECTS_DATA[2], faculty: FACULTY_DATA[0] },
  { id: 8, student_id: 1, subject_id: 4, faculty_id: 2, date: '2025-09-01', status: 'absent', created_at: '2025-09-01T13:00:00Z', student: STUDENTS_DATA[0], subject: SUBJECTS_DATA[3], faculty: FACULTY_DATA[1] },
];

const EVENTS_DATA: Event[] = [
  {
    id: 1, title: 'TechFest 2025 - AI Hackathon', description: '48-hour hackathon on AI-powered solutions.',
    event_date: '2025-10-15', start_time: '09:00', end_time: '18:00', venue: 'Main Auditorium',
    poster_url: 'https://images.unsplash.com/photo-1535377278547-81ab0481b75a?w=800&q=80',
    max_participants: 200, created_by: 10, status: 'upcoming', created_at: '2025-09-01T00:00:00Z', category: 'Technical', organizer: 'CSE Department', registrations_count: 84,
  },
  {
    id: 2, title: 'Annual Cultural Night', description: 'Music, dance and drama performances.',
    event_date: '2025-11-05', start_time: '18:00', end_time: '22:00', venue: 'Open Air Theater',
    poster_url: 'https://images.unsplash.com/photo-1533174072545-7d44671ac05c?w=800&q=80',
    max_participants: 500, created_by: 10, status: 'upcoming', created_at: '2025-09-05T00:00:00Z', category: 'Cultural', organizer: 'Student Council', registrations_count: 120,
  },
  {
    id: 3, title: 'Placement Drive - TechCorp', description: 'On-campus placement drive for final year students.',
    event_date: '2025-10-20', start_time: '09:30', end_time: '17:00', venue: 'Placement Cell',
    poster_url: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80',
    max_participants: 100, created_by: 10, status: 'upcoming', created_at: '2025-09-10T00:00:00Z', category: 'Placement', organizer: 'Placement Office', registrations_count: 45,
  },
  {
    id: 4, title: 'IEEE Student Workshop', description: 'Hands-on workshop on embedded systems.',
    event_date: '2025-09-28', start_time: '10:00', end_time: '16:00', venue: 'EEE Lab Block',
    poster_url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
    max_participants: 60, created_by: 12, status: 'completed', created_at: '2025-09-01T00:00:00Z', category: 'Workshop', organizer: 'IEEE Student Branch', registrations_count: 58,
  },
];

const RESOURCES_DATA: Resource[] = [
  { id: 1, name: 'Lecture Hall 101', resource_type: 'classroom', location: 'Block A', capacity: 120, description: 'Smart classroom with projector', is_available: true, created_at: '2024-01-01T00:00:00Z' },
  { id: 2, name: 'Computer Lab 1', resource_type: 'laboratory', location: 'Block B', capacity: 40, description: '50 workstations', is_available: true, created_at: '2024-01-01T00:00:00Z' },
  { id: 3, name: 'Seminar Hall', resource_type: 'seminar_hall', location: 'Admin Block', capacity: 200, description: 'AC auditorium', is_available: true, created_at: '2024-01-01T00:00:00Z' },
  { id: 4, name: 'Projector Kit', resource_type: 'equipment', location: 'Store Room', capacity: 1, description: 'Portable projector', is_available: true, created_at: '2024-01-01T00:00:00Z' },
];

const GRIEVANCES_DATA: Grievance[] = [
  { id: 1, student_id: 1, title: 'Hostel water supply issue', description: 'No hot water in hostel block B since 3 days.', category: 'infrastructure', status: 'open', priority: 'high', department_id: 1, created_at: '2025-09-10T00:00:00Z', student: STUDENTS_DATA[0], attachments: [] },
  { id: 2, student_id: 1, title: 'Library book renewal', description: 'Unable to renew book online.', category: 'campus_facilities', status: 'resolved', priority: 'low', department_id: 1, created_at: '2025-09-05T00:00:00Z', student: STUDENTS_DATA[0], attachments: [] },
];

const ANNOUNCEMENTS_DATA: Announcement[] = [
  { id: 1, title: 'Mid-semester examinations schedule released', content: 'Please check the notice board for the detailed timetable.', priority: 'high', target_roles: ['student'], target_departments: [1], created_by: 10, created_at: '2025-09-12T00:00:00Z', is_pinned: true },
  { id: 2, title: 'Guest lecture on Machine Learning', content: 'Join us on Sept 20 at 4 PM in Seminar Hall.', priority: 'medium', target_roles: ['student', 'faculty'], target_departments: [1], created_by: 10, created_at: '2025-09-10T00:00:00Z', is_pinned: false },
];

const TIMETABLE_DATA: TimetableEntry[] = [
  { id: 1, day: 'Monday', subject: 'Artificial Intelligence', subject_code: 'CS301', faculty: 'Dr. Anita Sharma', classroom: 'Room 101', start_time: '09:00', end_time: '10:30', semester: 5, section: 'A' },
  { id: 2, day: 'Monday', subject: 'Database Management Systems', subject_code: 'CS302', faculty: 'Prof. K. Rao', classroom: 'Room 102', start_time: '11:00', end_time: '12:30', semester: 5, section: 'A' },
  { id: 3, day: 'Tuesday', subject: 'Computer Networks', subject_code: 'CS303', faculty: 'Dr. Anita Sharma', classroom: 'Room 101', start_time: '09:00', end_time: '10:30', semester: 5, section: 'A' },
  { id: 4, day: 'Tuesday', subject: 'Operating Systems', subject_code: 'CS304', faculty: 'Prof. K. Rao', classroom: 'Room 103', start_time: '11:00', end_time: '12:30', semester: 5, section: 'A' },
  { id: 5, day: 'Wednesday', subject: 'Software Engineering', subject_code: 'CS305', faculty: 'Prof. K. Rao', classroom: 'Room 102', start_time: '09:00', end_time: '10:30', semester: 5, section: 'A' },
  { id: 6, day: 'Thursday', subject: 'Artificial Intelligence', subject_code: 'CS301', faculty: 'Dr. Anita Sharma', classroom: 'Room 101', start_time: '11:00', end_time: '12:30', semester: 5, section: 'A' },
  { id: 7, day: 'Friday', subject: 'Database Management Systems', subject_code: 'CS302', faculty: 'Prof. K. Rao', classroom: 'Room 102', start_time: '09:00', end_time: '10:30', semester: 5, section: 'A' },
];

const PLACEMENTS_DATA: Placement[] = [
  { id: 1, company_name: 'TechCorp Solutions', role: 'Software Engineer', package_lpa: 8.5, eligibility_cgpa: 7.0, branch_eligibility: ['CSE', 'ISE', 'ECE'], apply_by: '2025-10-05', status: 'open', description: 'Product-based startup hiring freshers', logo_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TechCorp' },
  { id: 2, company_name: 'GlobalBiz Systems', role: 'Associate Engineer', package_lpa: 6.0, eligibility_cgpa: 6.5, branch_eligibility: ['CSE', 'EEE', 'ME', 'CE'], apply_by: '2025-10-12', status: 'open', description: 'Services company on-campus drive', logo_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=GlobalBiz' },
  { id: 3, company_name: 'CloudNative Inc', role: 'DevOps Trainee', package_lpa: 7.2, eligibility_cgpa: 7.5, branch_eligibility: ['CSE', 'ISE'], apply_by: '2025-10-20', status: 'upcoming', description: 'Cloud infrastructure trainee role', logo_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CloudNative' },
];

const CAMPUS_LOCATIONS: CampusLocation[] = [
  { id: 1, name: 'CSE Department', category: 'department', building: 'Block A', floor: '1st Floor', description: 'Computer Science & Engineering department office' },
  { id: 2, name: 'ECE Department', category: 'department', building: 'Block A', floor: '2nd Floor', description: 'Electronics & Communication Engineering department office' },
  { id: 3, name: 'Computer Lab 1', category: 'laboratory', building: 'Block B', floor: 'Ground Floor', description: 'Main computer laboratory with 50 workstations' },
  { id: 4, name: 'Central Library', category: 'library', building: 'Block C', floor: 'All Floors', description: 'University central library with digital resources' },
  { id: 5, name: 'Admin Block', category: 'admin', building: 'Admin Block', floor: 'Ground Floor', description: 'University administration office' },
  { id: 6, name: 'Student Canteen', category: 'canteen', building: 'Block D', floor: 'Ground Floor', description: 'Campus cafeteria' },
];

// ---------- Mock State (mutable for CRUD) ----------

let users = [MOCK_USER];
let students = clone(STUDENTS_DATA);
let faculty = clone(FACULTY_DATA);
let departments = clone(DEPARTMENTS_DATA);
let courses = clone(COURSES_DATA);
let subjects = clone(SUBJECTS_DATA);
let marks = clone(MARKS_DATA);
let attendance = clone(ATTENDANCE_DATA);
let events = clone(EVENTS_DATA);
let resources = clone(RESOURCES_DATA);
let grievances = clone(GRIEVANCES_DATA);
let announcements = clone(ANNOUNCEMENTS_DATA);
let feedbacks: Feedback[] = [];
let eventRegistrations: EventRegistration[] = [];
let bookings: ResourceBooking[] = [];
let generatedContent: GeneratedContent[] = [];
let careerProfiles: CareerProfile[] = [];
let placements = clone(PLACEMENTS_DATA);
let lostFound: LostFoundItem[] = [];
let chatHistory: ChatMessage[] = [];

// ---------- Helpers ----------

function paginate<T>(items: T[], page = 1, pageSize = 10): PaginatedResponse<T> {
  const total = items.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    total,
    page,
    page_size: pageSize,
    total_pages: totalPages,
  };
}

interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

// ---------- Auth ----------

export const mockAuth = {
  login: async (email: string, password: string): Promise<Token> => {
    await delay();
    // Accept any credentials in dev; return student by default
    const role = email.includes('admin') ? 'admin' : email.includes('faculty') || email.includes('dr.') || email.includes('prof.') ? 'faculty' : 'student';
    const user: User = role === 'admin'
      ? { ...MOCK_USER, id: 100, email: 'admin@gmu.edu', full_name: 'Admin User', role: 'admin' }
      : role === 'faculty'
        ? { ...MOCK_USER, id: 10, email: 'dr.sharma@gmu.edu', full_name: 'Dr. Anita Sharma', role: 'faculty' }
        : MOCK_USER;
    return { access_token: 'mock-token-' + Math.random().toString(36).slice(2), token_type: 'Bearer', user };
  },
  register: async (data: { email: string; full_name: string; password: string; role: string }): Promise<User> => {
    await delay();
    return { ...MOCK_USER, id: Date.now(), email: data.email, full_name: data.full_name, role: data.role as UserRole };
  },
  getMe: async (): Promise<User> => {
    await delay(200);
    return MOCK_USER;
  },
  logout: async () => { await delay(100); },
  changePassword: async () => { await delay(400); return { success: true }; },
};

// ---------- Generic CRUD ----------

export const mockService = {
  // Departments
  getDepartments: async (params?: { skip?: number; limit?: number; page?: number }) => {
    await delay();
    return paginate(departments, params?.page || 1, params?.limit || 10);
  },
  createDepartment: async (data: any) => { await delay(); const d = { ...data, id: Date.now(), created_at: new Date().toISOString() }; departments.push(d); return d; },
  updateDepartment: async (id: number, data: any) => { await delay(); const idx = departments.findIndex((d) => d.id === id); if (idx >= 0) departments[idx] = { ...departments[idx], ...data }; return departments[idx]; },
  deleteDepartment: async (id: number) => { await delay(); departments = departments.filter((d) => d.id !== id); return { success: true }; },

  // Courses
  getCourses: async (params?: any) => { await delay(); return paginate(courses, params?.page || 1, params?.limit || 10); },
  createCourse: async (data: any) => { await delay(); const c = { ...data, id: Date.now(), created_at: new Date().toISOString() }; courses.push(c); return c; },
  updateCourse: async (id: number, data: any) => { await delay(); const idx = courses.findIndex((c) => c.id === id); if (idx >= 0) courses[idx] = { ...courses[idx], ...data }; return courses[idx]; },
  deleteCourse: async (id: number) => { await delay(); courses = courses.filter((c) => c.id !== id); return { success: true }; },

  // Subjects
  getSubjects: async (params?: any) => { await delay(); return paginate(subjects, params?.page || 1, params?.limit || 10); },
  createSubject: async (data: any) => { await delay(); const s = { ...data, id: Date.now(), created_at: new Date().toISOString() }; subjects.push(s); return s; },
  updateSubject: async (id: number, data: any) => { await delay(); const idx = subjects.findIndex((s) => s.id === id); if (idx >= 0) subjects[idx] = { ...subjects[idx], ...data }; return subjects[idx]; },
  deleteSubject: async (id: number) => { await delay(); subjects = subjects.filter((s) => s.id !== id); return { success: true }; },

  // Students
  getStudents: async (params?: any) => { await delay(); return paginate(students, params?.page || 1, params?.limit || 10); },
  getStudent: async (id: number) => { await delay(); return students.find((s) => s.id === id)!; },
  createStudent: async (data: any) => { await delay(); const s = { ...data, id: Date.now(), user_id: Date.now(), created_at: new Date().toISOString() }; students.push(s); return s; },
  updateStudent: async (id: number, data: any) => { await delay(); const idx = students.findIndex((s) => s.id === id); if (idx >= 0) students[idx] = { ...students[idx], ...data }; return students[idx]; },
  deleteStudent: async (id: number) => { await delay(); students = students.filter((s) => s.id !== id); return { success: true }; },

  // Faculty
  getFaculty: async (params?: any) => { await delay(); return paginate(faculty, params?.page || 1, params?.limit || 10); },
  getFacultyById: async (id: number) => { await delay(); return faculty.find((f) => f.id === id)!; },
  createFaculty: async (data: any) => { await delay(); const f = { ...data, id: Date.now(), user_id: Date.now(), created_at: new Date().toISOString() }; faculty.push(f); return f; },
  updateFaculty: async (id: number, data: any) => { await delay(); const idx = faculty.findIndex((f) => f.id === id); if (idx >= 0) faculty[idx] = { ...faculty[idx], ...data }; return faculty[idx]; },
  deleteFaculty: async (id: number) => { await delay(); faculty = faculty.filter((f) => f.id !== id); return { success: true }; },

  // Marks
  getMarks: async (params?: any) => { await delay(); let result = marks; if (params?.student_id) result = result.filter((m) => m.student_id === params.student_id); if (params?.subject_id) result = result.filter((m) => m.subject_id === params.subject_id); return paginate(result, params?.page || 1, params?.limit || 10); },
  createMarks: async (data: any) => { await delay(); const m = { ...data, id: Date.now(), created_at: new Date().toISOString() }; marks.push(m); return m; },
  updateMarks: async (id: number, data: any) => { await delay(); const idx = marks.findIndex((m) => m.id === id); if (idx >= 0) marks[idx] = { ...marks[idx], ...data }; return marks[idx]; },
  deleteMarks: async (id: number) => { await delay(); marks = marks.filter((m) => m.id !== id); return { success: true }; },

  // Attendance
  getAttendance: async (params?: any) => { await delay(); let result = attendance; if (params?.student_id) result = result.filter((a) => a.student_id === params.student_id); if (params?.subject_id) result = result.filter((a) => a.subject_id === params.subject_id); if (params?.status) result = result.filter((a) => a.status === params.status); return paginate(result, params?.page || 1, params?.limit || 10); },
  createAttendance: async (data: any) => { await delay(); const a = { ...data, id: Date.now(), created_at: new Date().toISOString() }; attendance.push(a); return a; },
  createBulkAttendance: async (data: any[]) => { await delay(); const created = data.map((d, i) => ({ ...d, id: Date.now() + i, created_at: new Date().toISOString() })); attendance.push(...created); return created; },
  updateAttendance: async (id: number, data: any) => { await delay(); const idx = attendance.findIndex((a) => a.id === id); if (idx >= 0) attendance[idx] = { ...attendance[idx], ...data }; return attendance[idx]; },
  deleteAttendance: async (id: number) => { await delay(); attendance = attendance.filter((a) => a.id !== id); return { success: true }; },

  // Events
  getEvents: async (params?: any) => { await delay(); let result = events; if (params?.status) result = result.filter((e) => e.status === params.status); return paginate(result, params?.page || 1, params?.limit || 10); },
  getEvent: async (id: number) => { await delay(); return events.find((e) => e.id === id)!; },
  createEvent: async (data: any) => { await delay(); const e = { ...data, id: Date.now(), created_by: 10, created_at: new Date().toISOString(), registrations_count: 0 }; events.push(e); return e; },
  updateEvent: async (id: number, data: any) => { await delay(); const idx = events.findIndex((e) => e.id === id); if (idx >= 0) events[idx] = { ...events[idx], ...data }; return events[idx]; },
  deleteEvent: async (id: number) => { await delay(); events = events.filter((e) => e.id !== id); return { success: true }; },
  registerForEvent: async (eventId: number) => { await delay(); const reg: EventRegistration = { id: Date.now(), event_id: eventId, student_id: 1, registration_date: new Date().toISOString(), status: 'confirmed', attended: false }; eventRegistrations.push(reg); return reg; },
  getMyRegistrations: async () => { await delay(); return eventRegistrations.filter((r) => r.student_id === 1); },
  cancelRegistration: async (eventId: number) => { await delay(); eventRegistrations = eventRegistrations.filter((r) => !(r.event_id === eventId && r.student_id === 1)); return { success: true }; },

  // Resources
  getResources: async (params?: any) => { await delay(); return paginate(resources, params?.page || 1, params?.limit || 10); },
  createResource: async (data: any) => { await delay(); const r = { ...data, id: Date.now(), created_at: new Date().toISOString() }; resources.push(r); return r; },
  updateResource: async (id: number, data: any) => { await delay(); const idx = resources.findIndex((r) => r.id === id); if (idx >= 0) resources[idx] = { ...resources[idx], ...data }; return resources[idx]; },
  deleteResource: async (id: number) => { await delay(); resources = resources.filter((r) => r.id !== id); return { success: true }; },
  createBooking: async (data: any) => { await delay(); const b = { ...data, id: Date.now(), user_id: 1, status: 'pending', created_at: new Date().toISOString() }; bookings.push(b); return b; },
  getBookings: async () => { await delay(); return bookings; },

  // Feedback
  submitFeedback: async (data: any) => { await delay(); const f = { ...data, id: Date.now(), student_id: 1, created_at: new Date().toISOString(), sentiment: 'neutral' }; feedbacks.push(f); return f; },
  getFeedback: async () => { await delay(); return feedbacks; },
  getFeedbackStats: async () => { await delay(); return []; },

  // Grievances
  getGrievances: async () => { await delay(); return grievances; },
  createGrievance: async (data: any) => { await delay(); const g = { ...data, id: Date.now(), student_id: 1, status: 'open', priority: 'medium', created_at: new Date().toISOString(), attachments: [] }; grievances.push(g); return g; },
  updateGrievance: async (id: number, data: any) => { await delay(); const idx = grievances.findIndex((g) => g.id === id); if (idx >= 0) grievances[idx] = { ...grievances[idx], ...data }; return grievances[idx]; },

  // Announcements
  getAnnouncements: async () => { await delay(); return announcements; },

  // Resources stats
  getResourceStats: async () => { await delay(); return { total: resources.length, available: resources.filter((r) => r.is_available).length, bookings: bookings.length }; },

  // Career
  getCareerProfile: async () => { await delay(); return careerProfiles.find((p) => p.student_id === 1) || null; },
  createCareerProfile: async (data: any) => { await delay(); const p = { ...data, student_id: 1, id: Date.now(), created_at: new Date().toISOString() }; careerProfiles.push(p); return p; },
  updateCareerProfile: async (data: any) => { await delay(); const idx = careerProfiles.findIndex((p) => p.student_id === 1); if (idx >= 0) careerProfiles[idx] = { ...careerProfiles[idx], ...data }; return careerProfiles[idx]; },
  getCareerGuidance: async () => { await delay(); return { career_recommendations: [], skill_gaps: [], learning_roadmap: [] }; },

  // Placements
  getPlacements: async () => { await delay(); return placements; },

  // Lost & Found
  getLostFound: async () => { await delay(); return lostFound; },
  createLostFound: async (data: any) => { await delay(); const l = { ...data, id: Date.now(), reported_by: 1, reported_at: new Date().toISOString(), claimed: false }; lostFound.push(l); return l; },

  // Campus
  getCampusLocations: async () => { await delay(); return CAMPUS_LOCATIONS; },

  // Timetable
  getTimetable: async () => { await delay(); return TIMETABLE_DATA; },

  // Dashboard stats
  getDashboardStats: async (role: string) => {
    await delay();
    if (role === 'admin') {
      return {
        total_students: students.length,
        total_faculty: faculty.length,
        total_courses: courses.length,
        total_departments: departments.length,
        upcoming_events: events.filter((e) => e.status === 'upcoming').length,
        average_attendance: 87,
      };
    }
    if (role === 'faculty') {
      return {
        total_students: students.length,
        total_faculty: faculty.length,
        total_courses: courses.length,
        total_departments: departments.length,
        upcoming_events: events.filter((e) => e.status === 'upcoming').length,
        average_attendance: 87,
      };
    }
    // student
    const attended = attendance.filter((a) => a.student_id === 1 && a.status === 'present').length;
    const total = attendance.filter((a) => a.student_id === 1).length;
    const pct = computeAttendancePercentage(attended, total);
    const avgMarks = marks.filter((m) => m.student_id === 1).reduce((acc, m) => acc + (m.marks_obtained / m.max_marks) * 100, 0) / Math.max(marks.filter((m) => m.student_id === 1).length, 1);
    return {
      attendance_percentage: pct,
      average_marks: Math.round(avgMarks * 10) / 10,
      upcoming_assignments: 3,
      upcoming_examinations: 2,
      total_subjects: subjects.length,
      low_attendance_warning: pct < 75,
    };
  },

  // AI / chat
  getChatHistory: async () => { await delay(300); return chatHistory; },
  sendChatMessage: async (message: string) => {
    await delay(900);
    const userMsg: ChatMessage = { id: 'u-' + Date.now(), role: 'user', content: message, created_at: new Date().toISOString() };
    chatHistory.push(userMsg);
    const replies = [
      'That is a great question about GM University. Our campus in Davangere offers modern facilities across all departments.',
      'I can help with that. Smart Campus Management provides access to library resources, laboratories, and student support services.',
      'Based on university guidelines, please visit the admin office or check the student portal for official procedures.',
      'Here is the information you requested regarding campus events and services at GM University, Davangere.',
    ];
    const botMsg: ChatMessage = { id: 'a-' + Date.now(), role: 'assistant', content: replies[Math.floor(Math.random() * replies.length)], created_at: new Date().toISOString(), aiGenerated: true };
    chatHistory.push(botMsg);
    return { message: botMsg, aiGenerated: true };
  },
  clearChat: async () => { await delay(100); chatHistory = []; },

  // Academic assistance
  generateAcademicContent: async (data: any) => {
    await delay(1200);
    const content = `AI-Generated Study Material for "${data.topic}"\n\n---\nThis content was generated by AI and should be reviewed by a faculty member before use.\n\nKey Concepts:\n- Introduction to ${data.topic}\n- Core principles and definitions\n- Practical applications\n- Common challenges and solutions\n\nSummary:\n${data.topic} is an important subject area that builds foundational knowledge for your semester.\n\nPractice Questions:\n1. What is ${data.topic}?\n2. Explain the key components of ${data.topic}.\n3. How is ${data.topic} applied in real-world scenarios?\n\n---\n[AI-GENERATED] Review before publishing.`;
    const item: GeneratedContent = { id: Date.now(), user_id: 1, content_type: data.content_type, subject: data.subject_id ? 'Selected Subject' : undefined, topic: data.topic, input_prompt: JSON.stringify(data), generated_content: content, is_saved: false, created_at: new Date().toISOString() };
    generatedContent.push(item);
    return { ...item, aiGenerated: true };
  },
  getSavedContent: async () => { await delay(); return generatedContent.filter((c) => c.is_saved); },
  saveContent: async (id: number) => { await delay(); const idx = generatedContent.findIndex((c) => c.id === id); if (idx >= 0) generatedContent[idx].is_saved = true; return generatedContent[idx]; },
};
