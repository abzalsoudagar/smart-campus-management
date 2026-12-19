import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import type { Token, User } from '../types';

const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || '/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('access_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: (email: string, password: string) =>
    api.post<Token>('/auth/login', new URLSearchParams({ username: email, password }), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    }),
  
  register: (data: { email: string; full_name: string; password: string; role: string }) =>
    api.post<User>('/auth/register', data),
  
  getMe: () => api.get<User>('/auth/me'),
  
  updateMe: (data: Partial<User>) => api.put<User>('/auth/me', data),
  
  changePassword: (current_password: string, new_password: string) =>
    api.post('/auth/change-password', { current_password, new_password }),
};

// Users API
export const usersApi = {
  // Users
  getUsers: (params?: { skip?: number; limit?: number; role?: string }) =>
    api.get<User[]>('/users/', { params }),
  
  getUser: (id: number) => api.get<User>(`/users/${id}`),
  
  updateUser: (id: number, data: Partial<User>) => api.put<User>(`/users/${id}`, data),
  
  deleteUser: (id: number) => api.delete(`/users/${id}`),
  
  // Students
  createStudent: (data: any) => api.post('/users/students', data),
  
  getStudents: (params?: { skip?: number; limit?: number; department_id?: number; course_id?: number; semester?: number }) =>
    api.get('/users/students', { params }),
  
  getStudent: (id: number) => api.get(`/users/students/${id}`),
  
  updateStudent: (id: number, data: any) => api.put(`/users/students/${id}`, data),
  
  deleteStudent: (id: number) => api.delete(`/users/students/${id}`),
  
  // Faculty
  createFaculty: (data: any) => api.post('/users/faculty', data),
  
  getFaculty: (params?: { skip?: number; limit?: number; department_id?: number }) =>
    api.get('/users/faculty', { params }),
  
  getFacultyById: (id: number) => api.get(`/users/faculty/${id}`),
  
  updateFaculty: (id: number, data: any) => api.put(`/users/faculty/${id}`, data),
  
  deleteFaculty: (id: number) => api.delete(`/users/faculty/${id}`),
  
  // Departments
  createDepartment: (data: any) => api.post('/users/departments', data),
  
  getDepartments: (params?: { skip?: number; limit?: number }) =>
    api.get('/users/departments', { params }),
  
  getDepartment: (id: number) => api.get(`/users/departments/${id}`),
  
  updateDepartment: (id: number, data: any) => api.put(`/users/departments/${id}`, data),
  
  deleteDepartment: (id: number) => api.delete(`/users/departments/${id}`),
  
  // Courses
  createCourse: (data: any) => api.post('/users/courses', data),
  
  getCourses: (params?: { skip?: number; limit?: number; department_id?: number }) =>
    api.get('/users/courses', { params }),
  
  getCourse: (id: number) => api.get(`/users/courses/${id}`),
  
  updateCourse: (id: number, data: any) => api.put(`/users/courses/${id}`, data),
  
  deleteCourse: (id: number) => api.delete(`/users/courses/${id}`),
};

// Subjects API
export const subjectsApi = {
  createSubject: (data: any) => api.post('/subjects/', data),
  
  getSubjects: (params?: { skip?: number; limit?: number; course_id?: number; semester?: number }) =>
    api.get('/subjects/', { params }),
  
  getSubject: (id: number) => api.get(`/subjects/${id}`),
  
  updateSubject: (id: number, data: any) => api.put(`/subjects/${id}`, data),
  
  deleteSubject: (id: number) => api.delete(`/subjects/${id}`),
  
  // Faculty Assignments
  assignFaculty: (data: any) => api.post('/subjects/faculty-assignments', data),
  
  getFacultyAssignments: (params?: { faculty_id?: number; subject_id?: number; semester?: number; academic_year?: string }) =>
    api.get('/subjects/faculty-assignments', { params }),
  
  deleteFacultyAssignment: (id: number) => api.delete(`/subjects/faculty-assignments/${id}`),
};

// Marks API
export const marksApi = {
  createMarks: (data: any) => api.post('/marks/', data),
  
  getMarks: (params?: { skip?: number; limit?: number; student_id?: number; subject_id?: number; faculty_id?: number; exam_type?: string }) =>
    api.get('/marks/', { params }),
  
  getStudentMarks: (studentId: number, subjectId?: number) =>
    api.get(`/marks/student/${studentId}`, { params: { subject_id: subjectId } }),
  
  getStudentPerformanceSummary: (studentId: number) =>
    api.get(`/marks/student/${studentId}/summary`),
  
  getClassPerformanceSummary: (subjectId: number, examType?: string) =>
    api.get(`/marks/class/${subjectId}/summary`, { params: { exam_type: examType } }),
  
  getMarksById: (id: number) => api.get(`/marks/${id}`),
  
  updateMarks: (id: number, data: any) => api.put(`/marks/${id}`, data),
  
  deleteMarks: (id: number) => api.delete(`/marks/${id}`),
};

// Attendance API
export const attendanceApi = {
  createAttendance: (data: any) => api.post('/attendance/', data),
  
  createBulkAttendance: (data: any[]) => api.post('/attendance/bulk', data),
  
  getAttendance: (params?: { skip?: number; limit?: number; student_id?: number; subject_id?: number; faculty_id?: number; start_date?: string; end_date?: string; status?: string }) =>
    api.get('/attendance/', { params }),
  
  getStudentAttendanceSummary: (studentId: number, params?: { subject_id?: number; start_date?: string; end_date?: string }) =>
    api.get(`/attendance/student/${studentId}/summary`, { params }),
  
  getSubjectAttendanceSummary: (subjectId: number, params?: { start_date?: string; end_date?: string }) =>
    api.get(`/attendance/subject/${subjectId}/summary`, { params }),
  
  getLowAttendanceStudents: (params?: { threshold?: number; subject_id?: number; department_id?: number }) =>
    api.get('/attendance/low-attendance', { params }),
  
  getAttendanceById: (id: number) => api.get(`/attendance/${id}`),
  
  updateAttendance: (id: number, data: any) => api.put(`/attendance/${id}`, data),
  
  deleteAttendance: (id: number) => api.delete(`/attendance/${id}`),
};

// Feedback API
export const feedbackApi = {
  submitFeedback: (data: any) => api.post('/feedback/', data),
  
  getFeedback: (params?: { skip?: number; limit?: number; category?: string; student_id?: number; start_date?: string; end_date?: string }) =>
    api.get('/feedback/', { params }),
  
  getFeedbackStats: (params?: { category?: string; start_date?: string; end_date?: string; department_id?: number }) =>
    api.get('/feedback/stats', { params }),
  
  analyzeFeedback: (params?: { category?: string; start_date?: string; end_date?: string }) =>
    api.post('/feedback/analyze', null, { params }),
  
  getFeedbackById: (id: number) => api.get(`/feedback/${id}`),
  
  updateFeedback: (id: number, data: any) => api.put(`/feedback/${id}`, data),
  
  deleteFeedback: (id: number) => api.delete(`/feedback/${id}`),
};

// Events API
export const eventsApi = {
  createEvent: (data: any) => api.post('/events/', data),
  
  getEvents: (params?: { skip?: number; limit?: number; status?: string; start_date?: string; end_date?: string }) =>
    api.get('/events/', { params }),
  
  getUpcomingEvents: (limit?: number) => api.get('/events/upcoming', { params: { limit } }),
  
  getEvent: (id: number) => api.get(`/events/${id}`),
  
  updateEvent: (id: number, data: any) => api.put(`/events/${id}`, data),
  
  deleteEvent: (id: number) => api.delete(`/events/${id}`),
  
  generateAnnouncement: (eventId: number) => api.post(`/events/${eventId}/generate-announcement`),
  
  // Registrations
  registerForEvent: (eventId: number) => api.post(`/events/${eventId}/register`),
  
  cancelRegistration: (eventId: number) => api.delete(`/events/${eventId}/register`),
  
  getEventRegistrations: (eventId: number) => api.get(`/events/${eventId}/registrations`),
  
  markAttendance: (eventId: number, registrationId: number, attended: boolean) =>
    api.put(`/events/${eventId}/registrations/${registrationId}/attendance`, null, { params: { attended } }),
  
  getEventStats: (eventId: number) => api.get(`/events/${eventId}/stats`),
  
  getMyRegistrations: () => api.get('/events/my-registrations'),
};

// Resources API
export const resourcesApi = {
  createResource: (data: any) => api.post('/resources/', data),
  
  getResources: (params?: { skip?: number; limit?: number; resource_type?: string; is_available?: boolean; search?: string }) =>
    api.get('/resources/', { params }),
  
  getResourceAvailability: (params?: { resource_type?: string; booking_date?: string }) =>
    api.get('/resources/availability', { params }),
  
  getResource: (id: number) => api.get(`/resources/${id}`),
  
  updateResource: (id: number, data: any) => api.put(`/resources/${id}`, data),
  
  deleteResource: (id: number) => api.delete(`/resources/${id}`),
  
  // Bookings
  createBooking: (data: any) => api.post('/resources/bookings', data),
  
  getBookings: (params?: { skip?: number; limit?: number; resource_id?: number; booking_date?: string; status?: string }) =>
    api.get('/resources/bookings', { params }),
  
  getMyBookings: () => api.get('/resources/bookings/my'),
  
  updateBooking: (id: number, data: any) => api.put(`/resources/bookings/${id}`, data),
  
  deleteBooking: (id: number) => api.delete(`/resources/bookings/${id}`),
  
  getResourceStats: () => api.get('/resources/stats'),
};

// Career API
export const careerApi = {
  createProfile: (data: any) => api.post('/career/profile', data),
  
  getMyProfile: () => api.get('/career/profile'),
  
  updateProfile: (data: any) => api.put('/career/profile', data),
  
  getGuidance: (data: any) => api.post('/career/guidance', data),
  
  getDomains: () => api.get('/career/domains'),
  
  getStudentProfiles: (departmentId?: number) => api.get('/career/students/profiles', { params: { department_id: departmentId } }),
};

// Academic Assistance API
export const academicAssistanceApi = {
  generateContent: (data: any) => api.post('/academic-assistance/generate', data),
  
  getContentTypes: () => api.get('/academic-assistance/content-types'),
  
  getSavedContent: () => api.get('/academic-assistance/saved'),
  
  saveContent: (id: number) => api.post(`/academic-assistance/save/${id}`),
  
  deleteSavedContent: (id: number) => api.delete(`/academic-assistance/saved/${id}`),
  
  getHistory: () => api.get('/academic-assistance/history'),
  
  getAllContent: (params?: { skip?: number; limit?: number; content_type?: string }) =>
    api.get('/academic-assistance/all', { params }),
};

// AI Content Generation API
export const aiContentApi = {
  generateContent: (data: any) => api.post('/ai-content/generate', data),
  
  getContentTypes: () => api.get('/ai-content/content-types'),
  
  getSavedContent: () => api.get('/ai-content/saved'),
  
  saveContent: (id: number) => api.post(`/ai-content/save/${id}`),
  
  deleteSavedContent: (id: number) => api.delete(`/ai-content/saved/${id}`),
  
  getHistory: () => api.get('/ai-content/history'),
  
  getAllContent: (params?: { skip?: number; limit?: number; content_type?: string }) =>
    api.get('/ai-content/all', { params }),
};

// Reports API
export const reportsApi = {
  getDashboardStats: () => api.get('/reports/dashboard-stats'),
  
  getStudentPerformanceReport: (params?: { department_id?: number; course_id?: number; semester?: number; subject_id?: number; format?: string }) =>
    api.get('/reports/student-performance', { params, responseType: params?.format === 'csv' || params?.format === 'pdf' ? 'blob' : 'json' }),
  
  getAttendanceReport: (params?: { department_id?: number; course_id?: number; semester?: number; subject_id?: number; format?: string }) =>
    api.get('/reports/attendance', { params, responseType: params?.format === 'csv' || params?.format === 'pdf' ? 'blob' : 'json' }),
  
  getFeedbackReport: (params?: { department_id?: number; category?: string; start_date?: string; end_date?: string; format?: string }) =>
    api.get('/reports/feedback', { params, responseType: params?.format === 'csv' || params?.format === 'pdf' ? 'blob' : 'json' }),
  
  getEventsReport: (params?: { format?: string }) =>
    api.get('/reports/events', { params, responseType: params?.format === 'csv' || params?.format === 'pdf' ? 'blob' : 'json' }),
  
  getResourcesReport: (params?: { format?: string }) =>
    api.get('/reports/resources', { params, responseType: params?.format === 'csv' || params?.format === 'pdf' ? 'blob' : 'json' }),
};

// Responsible AI API
export const responsibleAiApi = {
  getGuidelines: () => api.get('/responsible-ai/guidelines'),
  
  reportIssue: (data: any) => api.post('/responsible-ai/report-issue', data),
  
  getUsageLogs: (params?: { skip?: number; limit?: number; user_id?: number; module?: string; start_date?: string; end_date?: string }) =>
    api.get('/responsible-ai/usage-logs', { params }),
  
  getUsageStats: (params?: { start_date?: string; end_date?: string }) =>
    api.get('/responsible-ai/usage-stats', { params }),
  
  getDataProtectionInfo: () => api.get('/responsible-ai/data-protection'),
};

export default api;