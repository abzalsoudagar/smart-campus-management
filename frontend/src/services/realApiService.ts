import api from './api';
import type {
  User, Token, Department, Course, Subject, Student, Faculty,
  Marks, Attendance, Feedback, Event, Resource, Grievance,
  DashboardStats, TimetableEntry, Placement, LostFoundItem,
  CampusLocation, GrievanceForm, EventForm, ResourceForm,
  FeedbackForm, AttendanceForm, MarksForm, StudentForm,
  FacultyForm, ResourceBookingForm, AcademicAssistanceRequest,
  AIContentRequest, CareerGuidanceRequest, ChatMessage,
  PaginatedResponse, ApiResponse
} from '../types';

// Helper for API calls with error handling
const apiRequest = async <T>(fn: () => Promise<any>): Promise<ApiResponse<T>> => {
  try {
    const response = await fn();
    return { data: response.data, message: response.data?.message };
  } catch (error: any) {
    return {
      data: null,
      message: error.response?.data?.message || error.message || 'Request failed',
    };
  }
};

// ============ AUTH API ============
export const authApi = {
  login: async (email: string, password: string): Promise<Token> => {
    const response = await api.post<Token>('/auth/login', new URLSearchParams({ username: email, password }), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return response.data;
  },

  register: async (data: { email: string; full_name: string; password: string; role: string }): Promise<User> => {
    const response = await api.post<User>('/auth/register', data);
    return response.data;
  },

  getMe: async (): Promise<User> => {
    const response = await api.get<User>('/auth/me');
    return response.data;
  },

  logout: async () => {
    await api.post('/auth/logout');
  },

  changePassword: async (current_password: string, new_password: string) => {
    const response = await api.post('/auth/change-password', { current_password, new_password });
    return response.data;
  },
};

// ============ USER & DEPARTMENT API ============
export const usersApi = {
  getUsers: (params?: { skip?: number; limit?: number; role?: string }) =>
    api.get<User[]>('/users/', { params }),
  
  getUser: (id: number) => api.get<User>(`/users/${id}`),
  
  createStudent: (data: any) => api.post('/users/students', data),
  
  getStudents: (params?: { skip?: number; limit?: number; department_id?: number; course_id?: number; semester?: number }) =>
    api.get<PaginatedResponse<Student>>('/users/students', { params }),
  
  getStudent: (id: number) => api.get<Student>(`/users/students/${id}`),
  
  updateStudent: (id: number, data: any) => api.put<Student>(`/users/students/${id}`, data),
  
  deleteStudent: (id: number) => api.delete(`/users/students/${id}`),
  
  createFaculty: (data: any) => api.post('/users/faculty', data),
  
  getFaculty: (params?: { skip?: number; limit?: number; department_id?: number }) =>
    api.get<PaginatedResponse<Faculty>>('/users/faculty', { params }),
  
  getFacultyById: (id: number) => api.get<Faculty>(`/users/faculty/${id}`),
  
  updateFaculty: (id: number, data: any) => api.put<Faculty>(`/users/faculty/${id}`, data),
  
  deleteFaculty: (id: number) => api.delete(`/users/faculty/${id}`),
  
  createDepartment: (data: any) => api.post('/users/departments', data),
  
  getDepartments: (params?: { skip?: number; limit?: number }) =>
    api.get<PaginatedResponse<Department>>('/users/departments', { params }),
  
  getDepartment: (id: number) => api.get<Department>(`/users/departments/${id}`),
  
  updateDepartment: (id: number, data: any) => api.put<Department>(`/users/departments/${id}`, data),
  
  deleteDepartment: (id: number) => api.delete(`/users/departments/${id}`),
  
  createCourse: (data: any) => api.post('/users/courses', data),
  
  getCourses: (params?: { skip?: number; limit?: number; department_id?: number }) =>
    api.get<PaginatedResponse<Course>>('/users/courses', { params }),
  
  getCourse: (id: number) => api.get<Course>(`/users/courses/${id}`),
  
  updateCourse: (id: number, data: any) => api.put<Course>(`/users/courses/${id}`, data),
  
  deleteCourse: (id: number) => api.delete(`/users/courses/${id}`),
};

// ============ SUBJECTS API ============
export const subjectsApi = {
  createSubject: (data: any) => api.post('/subjects/', data),
  
  getSubjects: (params?: { skip?: number; limit?: number; course_id?: number; semester?: number }) =>
    api.get<PaginatedResponse<Subject>>('/subjects/', { params }),
  
  getSubject: (id: number) => api.get<Subject>(`/subjects/${id}`),
  
  updateSubject: (id: number, data: any) => api.put<Subject>(`/subjects/${id}`, data),
  
  deleteSubject: (id: number) => api.delete(`/subjects/${id}`),
  
  assignFaculty: (data: any) => api.post('/subjects/faculty-assignments', data),
  
  getFacultyAssignments: (params?: { faculty_id?: number; subject_id?: number; semester?: number; academic_year?: string }) =>
    api.get('/subjects/faculty-assignments', { params }),
  
  deleteFacultyAssignment: (id: number) => api.delete(`/subjects/faculty-assignments/${id}`),
};

// ============ MARKS API ============
export const marksApi = {
  createMarks: (data: any) => api.post('/marks/', data),
  
  getMarks: (params?: { skip?: number; limit?: number; student_id?: number; subject_id?: number; faculty_id?: number; exam_type?: string }) =>
    api.get<PaginatedResponse<Marks>>('/marks/', { params }),
  
  getStudentMarks: (studentId: number, subjectId?: number) =>
    api.get(`/marks/student/${studentId}`, { params: { subject_id: subjectId } }),
  
  getStudentPerformanceSummary: (studentId: number) =>
    api.get(`/marks/student/${studentId}/summary`),
  
  getClassPerformanceSummary: (subjectId: number, examType?: string) =>
    api.get(`/marks/class/${subjectId}/summary`, { params: { exam_type: examType } }),
  
  getMarksById: (id: number) => api.get<Marks>(`/marks/${id}`),
  
  updateMarks: (id: number, data: any) => api.put<Marks>(`/marks/${id}`, data),
  
  deleteMarks: (id: number) => api.delete(`/marks/${id}`),
};

// ============ ATTENDANCE API ============
export const attendanceApi = {
  createAttendance: (data: any) => api.post('/attendance/', data),
  
  createBulkAttendance: (data: any[]) => api.post('/attendance/bulk', data),
  
  getAttendance: (params?: { skip?: number; limit?: number; student_id?: number; subject_id?: number; faculty_id?: number; start_date?: string; end_date?: string; status?: string }) =>
    api.get<PaginatedResponse<Attendance>>('/attendance/', { params }),
  
  getStudentAttendanceSummary: (studentId: number, params?: { subject_id?: number; start_date?: string; end_date?: string }) =>
    api.get(`/attendance/student/${studentId}/summary`, { params }),
  
  getSubjectAttendanceSummary: (subjectId: number, params?: { start_date?: string; end_date?: string }) =>
    api.get(`/attendance/subject/${subjectId}/summary`, { params }),
  
  getLowAttendanceStudents: (params?: { threshold?: number; subject_id?: number; department_id?: number }) =>
    api.get('/attendance/low-attendance', { params }),
  
  getAttendanceById: (id: number) => api.get<Attendance>(`/attendance/${id}`),
  
  updateAttendance: (id: number, data: any) => api.put<Attendance>(`/attendance/${id}`, data),
  
  deleteAttendance: (id: number) => api.delete(`/attendance/${id}`),
};

// ============ EVENTS API ============
export const eventsApi = {
  createEvent: (data: any) => api.post('/events/', data),
  
  getEvents: (params?: { skip?: number; limit?: number; status?: string; start_date?: string; end_date?: string }) =>
    api.get<PaginatedResponse<Event>>('/events/', { params }),
  
  getUpcomingEvents: (limit?: number) => api.get('/events/upcoming', { params: { limit } }),
  
  getEvent: (id: number) => api.get<Event>(`/events/${id}`),
  
  updateEvent: (id: number, data: any) => api.put<Event>(`/events/${id}`, data),
  
  deleteEvent: (id: number) => api.delete(`/events/${id}`),
  
  registerForEvent: (eventId: number) => api.post(`/events/${eventId}/register`),
  
  cancelRegistration: (eventId: number) => api.delete(`/events/${eventId}/register`),
  
  getEventRegistrations: (eventId: number) => api.get(`/events/${eventId}/registrations`),
  
  getMyRegistrations: () => api.get('/events/my-registrations'),
  
  getEventStats: (eventId: number) => api.get(`/events/${eventId}/stats`),
};

// ============ RESOURCES API ============
export const resourcesApi = {
  createResource: (data: any) => api.post('/resources/', data),
  
  getResources: (params?: { skip?: number; limit?: number; resource_type?: string; is_available?: boolean; search?: string }) =>
    api.get<PaginatedResponse<Resource>>('/resources/', { params }),
  
  getResourceAvailability: (params?: { resource_type?: string; booking_date?: string }) =>
    api.get('/resources/availability', { params }),
  
  getResource: (id: number) => api.get<Resource>(`/resources/${id}`),
  
  updateResource: (id: number, data: any) => api.put<Resource>(`/resources/${id}`, data),
  
  deleteResource: (id: number) => api.delete(`/resources/${id}`),
  
  createBooking: (data: any) => api.post('/resources/bookings', data),
  
  getBookings: (params?: { skip?: number; limit?: number; resource_id?: number; booking_date?: string; status?: string }) =>
    api.get('/resources/bookings', { params }),
  
  getMyBookings: () => api.get('/resources/bookings/my'),
  
  updateBooking: (id: number, data: any) => api.put(`/resources/bookings/${id}`, data),
  
  deleteBooking: (id: number) => api.delete(`/resources/bookings/${id}`),
  
  getResourceStats: () => api.get('/resources/stats'),
};

// ============ FEEDBACK API ============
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

// ============ GRIEVANCES API ============
export const grievancesApi = {
  getGrievances: async () => {
    const response = await api.get('/grievances/');
    return response.data;
  },
  
  createGrievance: async (data: any) => {
    const response = await api.post('/grievances/', data);
    return response.data;
  },
  
  updateGrievance: async (id: number, data: any) => {
    const response = await api.put(`/grievances/${id}`, data);
    return response.data;
  },
};

// ============ AI & ACADEMIC ASSISTANCE API ============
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

// ============ AI CHAT API ============
export const aiChatApi = {
  sendMessage: async (message: string) => {
    const response = await api.post('/ai/chat', { message });
    return response.data;
  },
  
  getHistory: () => api.get<ChatMessage[]>('/ai/chat/history'),
  
  clearHistory: () => api.delete('/ai/chat/history'),
};

// ============ CAREER API ============
export const careerApi = {
  createProfile: (data: any) => api.post('/career/profile', data),
  
  getMyProfile: () => api.get('/career/profile'),
  
  updateProfile: (data: any) => api.put('/career/profile', data),
  
  getGuidance: (data: any) => api.post('/career/guidance', data),
  
  getDomains: () => api.get('/career/domains'),
  
  getStudentProfiles: (departmentId?: number) => api.get('/career/students/profiles', { params: { department_id: departmentId } }),
};

// ============ TIMETABLE API ============
export const timetableApi = {
  getTimetable: () => api.get<TimetableEntry[]>('/timetable/'),
  
  getMyTimetable: () => api.get<TimetableEntry[]>('/timetable/me'),
  
  createTimetable: (data: any) => api.post('/timetable/', data),
  
  updateTimetable: (id: number, data: any) => api.put(`/timetable/${id}`, data),
  
  deleteTimetable: (id: number) => api.delete(`/timetable/${id}`),
};

// ============ PLACEMENT API ============
export const placementsApi = {
  getPlacements: () => api.get<Placement[]>('/placements/'),
  
  createPlacement: (data: any) => api.post('/placements/', data),
  
  getPlacement: (id: number) => api.get<Placement>(`/placements/${id}`),
  
  updatePlacement: (id: number, data: any) => api.put<Placement>(`/placements/${id}`, data),
  
  deletePlacement: (id: number) => api.delete(`/placements/${id}`),
};

// ============ LOST & FOUND API ============
export const lostFoundApi = {
  getLostFound: () => api.get<LostFoundItem[]>('/lost-found/'),
  
  createLostFound: (data: any) => api.post('/lost-found/', data),
  
  getLostFoundItem: (id: number) => api.get<LostFoundItem>(`/lost-found/${id}`),
  
  updateLostFound: (id: number, data: any) => api.put<LostFoundItem>(`/lost-found/${id}`, data),
  
  deleteLostFound: (id: number) => api.delete(`/lost-found/${id}`),
};

// ============ CAMPUS MAP API ============
export const campusMapApi = {
  getCampusLocations: () => api.get<CampusLocation[]>('/campus/locations/'),
  
  getCampusLocation: (id: number) => api.get<CampusLocation>(`/campus/locations/${id}`),
};

// ============ NOTIFICATIONS API ============
export const notificationsApi = {
  getNotifications: () => api.get('/notifications/'),
  
  markAsRead: (id: number) => api.put(`/notifications/${id}/read`),
  
  markAllAsRead: () => api.put('/notifications/read-all'),
  
  deleteNotification: (id: number) => api.delete(`/notifications/${id}`),
};

// ============ AI MANAGEMENT API (Admin) ============
export const aiManagementApi = {
  getProviders: () => api.get('/ai-management/providers'),
  
  getUsageStats: (params?: { start_date?: string; end_date?: string }) =>
    api.get('/ai-management/usage-stats', { params }),
  
  getUsageLogs: (params?: { skip?: number; limit?: number; user_id?: number; module?: string; start_date?: string; end_date?: string }) =>
    api.get('/ai-management/usage-logs', { params }),
  
  configureProvider: (data: any) => api.post('/ai-management/configure', data),
  
  setUsageLimits: (data: any) => api.post('/ai-management/usage-limits', data),
};

// ============ REPORTS API (Admin) ============
export const reportsApi = {
  getDashboardStats: () => api.get<DashboardStats>('/reports/dashboard-stats'),
  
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

// Export all APIs grouped
export const apiService = {
  auth: authApi,
  users: usersApi,
  subjects: subjectsApi,
  marks: marksApi,
  attendance: attendanceApi,
  events: eventsApi,
  resources: resourcesApi,
  feedback: feedbackApi,
  grievances: grievancesApi,
  academicAssistance: academicAssistanceApi,
  aiChat: aiChatApi,
  career: careerApi,
  timetable: timetableApi,
  placements: placementsApi,
  lostFound: lostFoundApi,
  campusMap: campusMapApi,
  notifications: notificationsApi,
  aiManagement: aiManagementApi,
  reports: reportsApi,
};

export default apiService;