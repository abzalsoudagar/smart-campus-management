// Frontend service layer.
// In development, mockService provides realistic, fully functional data
// without a backend. When a FastAPI backend is available, swap these
// implementations for api.ts (axios) without redesigning the UI.
export { mockAuth, mockService } from './mockService';
