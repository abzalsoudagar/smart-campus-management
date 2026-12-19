// Frontend service layer.
// In development, mockService provides realistic data without a backend.
// To use the real FastAPI backend, import from 'apiService' instead.
// Backend URL: http://localhost:8000/api/v1 (configured in vite.config.ts proxy)

export { mockAuth, mockService } from './mockService';
export * from './realApiService';
export { default as api } from './api';