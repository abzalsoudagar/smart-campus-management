export type UserRole = 'student' | 'faculty' | 'admin';

export interface User {
  id: number;
  email: string;
  full_name: string;
  role: UserRole;
  is_active: boolean;
  avatar_url?: string | null;
  phone?: string | null;
  created_at: string;
}

export interface Token {
  access_token: string;
  token_type: string;
  user: User;
}

export interface Department {
  id: number;
  name: string;
  code: string;
  description?: string;
  created_at: string;
}

export interface Course {
  id: number;
  name: string;
  code: string;
  description?: string;
  department_id: number;
  duration_years: number;
  created_at: string;
  department?: Department;
}

export interface Subject {
  id: number;
  name: string;
  code: string;
  description?: string;
  course_id: number;
  semester: number;
  credits: number;
  created_at: string;
  course?: Course;
}

export interface Student {
  id: number;
  user_id: number;
  student_id: string;
  department_id: number;
  course_id: number;
  semester: number;
  batch_year: number;
  phone?: string;
  address?: string;
  date_of_birth?: string;
  created_at: string;
  user?: User;
  department?: Department;
  course?: Course;
}

export interface Faculty {
  id: number;
  user_id: number;
  employee_id: string;
  department_id: number;
  designation?: string;
  phone?: string;
  specialization?: string;
  created_at: string;
  user?: User;
  department?: Department;
}

export interface FacultySubject {
  id: number;
  faculty_id: number;
  subject_id: number;
  semester: number;
  academic_year: string;
  faculty?: Faculty;
  subject?: Subject;
}

export type ExamType = 'internal' | 'external' | 'assignment' | 'quiz';

export interface Marks {
  id: number;
  student_id: number;
  subject_id: number;
  faculty_id: number;
  exam_type: ExamType;
  marks_obtained: number;
  max_marks: number;
  exam_date: string;
  created_at: string;
  updated_at?: string;
  student?: Student;
  subject?: Subject;
  faculty?: Faculty;
}

export type AttendanceStatus = 'present' | 'absent' | 'late';

export interface Attendance {
  id: number;
  student_id: number;
  subject_id: number;
  faculty_id: number;
  date: string;
  status: AttendanceStatus;
  created_at: string;
  student?: Student;
  subject?: Subject;
  faculty?: Faculty;
}

export type FeedbackCategory =
  | 'academic'
  | 'faculty'
  | 'infrastructure'
  | 'hostel'
  | 'laboratory'
  | 'campus_facilities';
export type SentimentType = 'positive' | 'neutral' | 'negative';

export interface Feedback {
  id: number;
  student_id: number;
  category: FeedbackCategory;
  subject?: string;
  rating: number;
  comments?: string;
  sentiment?: SentimentType;
  ai_analysis?: string;
  is_anonymous: boolean;
  created_at: string;
  student?: Student;
}

export type EventStatus = 'upcoming' | 'ongoing' | 'completed' | 'cancelled';

export interface Event {
  id: number;
  title: string;
  description?: string;
  event_date: string;
  start_time: string;
  end_time?: string;
  venue?: string;
  poster_url?: string;
  max_participants?: number;
  created_by: number;
  status: EventStatus;
  created_at: string;
  updated_at?: string;
  category?: string;
  organizer?: string;
  registrations_count?: number;
}

export interface EventRegistration {
  id: number;
  event_id: number;
  student_id: number;
  registration_date: string;
  status: string;
  attended: boolean;
  event?: Event;
  student?: Student;
}

export type ResourceType = 'classroom' | 'laboratory' | 'equipment' | 'seminar_hall';
export type BookingStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

export interface Resource {
  id: number;
  name: string;
  resource_type: ResourceType;
  location?: string;
  capacity?: number;
  description?: string;
  is_available: boolean;
  specifications?: string;
  created_at: string;
  updated_at?: string;
}

export interface ResourceBooking {
  id: number;
  resource_id: number;
  user_id: number;
  booking_date: string;
  start_time: string;
  end_time: string;
  purpose?: string;
  status: BookingStatus;
  created_at: string;
  resource?: Resource;
}

export interface GeneratedContent {
  id: number;
  user_id: number;
  content_type: string;
  subject?: string;
  topic?: string;
  input_prompt: string;
  generated_content: string;
  is_saved: boolean;
  created_at: string;
}

export interface CareerProfile {
  id: number;
  student_id: number;
  interests?: string;
  technical_skills?: string;
  non_technical_skills?: string;
  preferred_domains?: string;
  career_recommendations?: string;
  skill_gaps?: string;
  learning_roadmap?: string;
  created_at: string;
  updated_at?: string;
}

export interface AIUsageLog {
  id: number;
  user_id: number;
  module: string;
  action: string;
  input_tokens?: number;
  output_tokens?: number;
  status: string;
  error_message?: string;
  created_at: string;
}

export interface Grievance {
  id: number;
  student_id: number;
  title: string;
  description: string;
  category: string;
  status: 'open' | 'in_progress' | 'resolved' | 'rejected';
  priority: 'low' | 'medium' | 'high';
  department_id?: number;
  assigned_to?: number;
  resolution_notes?: string;
  created_at: string;
  updated_at?: string;
  student?: Student;
  attachments?: string[];
}

export interface Announcement {
  id: number;
  title: string;
  content: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  target_roles: UserRole[];
  target_departments?: number[];
  created_by: number;
  created_at: string;
  expires_at?: string;
  is_pinned: boolean;
}

// Dashboard & Analytics
export interface DashboardStats {
  total_students: number;
  total_faculty: number;
  total_courses: number;
  total_departments: number;
  upcoming_events: number;
  average_attendance: number;
}

export interface StudentPerformanceData {
  student_id: number;
  student_name: string;
  subject: string;
  marks_obtained: number;
  max_marks: number;
  percentage: number;
}

export interface AttendanceData {
  student_id: number;
  student_name: string;
  subject: string;
  classes_attended: number;
  total_classes: number;
  percentage: number;
}

export interface FeedbackStats {
  category: string;
  total: number;
  positive: number;
  neutral: number;
  negative: number;
  average_rating: number;
}

export interface EventStats {
  event_id: number;
  event_title: string;
  registered_count: number;
  attended_count: number;
  max_participants?: number;
}

// Timetable
export interface TimetableEntry {
  id: number;
  day: string;
  subject: string;
  subject_code: string;
  faculty: string;
  classroom: string;
  start_time: string;
  end_time: string;
  semester: number;
  section: string;
}

// Placement
export interface Placement {
  id: number;
  company_name: string;
  role: string;
  package_lpa: number;
  eligibility_cgpa: number;
  branch_eligibility: string[];
  apply_by: string;
  status: 'open' | 'closed' | 'upcoming';
  description?: string;
  logo_url?: string;
}

// Lost & Found
export interface LostFoundItem {
  id: number;
  title: string;
  description: string;
  location: string;
  status: 'lost' | 'found' | 'returned';
  reported_by: number;
  reported_at: string;
  claimed: boolean;
}

// Campus map location
export interface CampusLocation {
  id: number;
  name: string;
  category: 'department' | 'laboratory' | 'library' | 'hostel' | 'canteen' | 'admin' | 'other';
  building: string;
  floor?: string;
  description?: string;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

// Form types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  email: string;
  full_name: string;
  password: string;
  role: UserRole;
}

export interface StudentForm {
  student_id: string;
  department_id: number;
  course_id: number;
  semester: number;
  batch_year: number;
  phone?: string;
  address?: string;
  date_of_birth?: string;
}

export interface FacultyForm {
  employee_id: string;
  department_id: number;
  designation?: string;
  phone?: string;
  specialization?: string;
}

export interface MarksForm {
  student_id: number;
  subject_id: number;
  exam_type: ExamType;
  marks_obtained: number;
  max_marks: number;
  exam_date: string;
}

export interface AttendanceForm {
  student_id: number;
  subject_id: number;
  date: string;
  status: AttendanceStatus;
}

export interface FeedbackForm {
  category: FeedbackCategory;
  subject?: string;
  rating: number;
  comments?: string;
  is_anonymous: boolean;
}

export interface EventForm {
  title: string;
  description?: string;
  event_date: string;
  start_time: string;
  end_time?: string;
  venue?: string;
  poster_url?: string;
  max_participants?: number;
  category?: string;
}

export interface ResourceForm {
  name: string;
  resource_type: ResourceType;
  location?: string;
  capacity?: number;
  description?: string;
  specifications?: string;
}

export interface ResourceBookingForm {
  resource_id: number;
  booking_date: string;
  start_time: string;
  end_time: string;
  purpose?: string;
}

export interface AcademicAssistanceRequest {
  subject_id: number;
  topic: string;
  content_type: string;
  additional_instructions?: string;
}

export interface AIContentRequest {
  content_type: string;
  topic: string;
  description?: string;
  tone?: string;
  additional_context?: string;
}

export interface CareerGuidanceRequest {
  interests: string;
  technical_skills: string;
  non_technical_skills: string;
  preferred_domains: string[];
}

export interface CareerGuidanceResponse {
  career_recommendations: CareerRecommendation[];
  skill_gaps: string[];
  learning_roadmap: LearningRoadmapItem[];
}

export interface CareerRecommendation {
  domain: string;
  title: string;
  description: string;
  match_score: number;
  required_skills: string[];
  growth_potential: string;
}

export interface LearningRoadmapItem {
  topic: string;
  priority: 'high' | 'medium' | 'low';
  description: string;
  resources: string[];
  estimated_time: string;
}

// Navigation
export interface NavItem {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
  roles: UserRole[];
  children?: NavItem[];
  badge?: string;
}

// Chart data
export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface ChartSeries {
  name: string;
  data: ChartDataPoint[];
  color?: string;
}

// AI chat
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
  aiGenerated?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  created_at: string;
  updated_at: string;
}
