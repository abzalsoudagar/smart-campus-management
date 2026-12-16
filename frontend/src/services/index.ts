// Frontend service layer.
// In development, mockService provides realistic data without a backend.
// To use the real FastAPI backend, import from 'apiService' instead.
// Backend URL: http://localhost:8000/api/v1 (configured in vite.config.ts proxy)

export { mockAuth, mockService } from './mockService';
export { apiService } from './realApiService';
export { authApi, usersApi, subjectsApi, marksApi, attendanceApi, eventsApi,
  resourcesApi, feedbackApi, grievancesApi, academicAssistanceApi, aiChatApi,
  careerApi, timetableApi, placementsApi, lostFoundApi, campusMapApi,
  notificationsApi, aiManagementApi, reportsApi } from './realApiService';
export { api } from './api';

// Default export - use real API service for backend connection
export { apiService as default };