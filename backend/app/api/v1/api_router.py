"""API v1 Router - aggregates all route modules"""

from fastapi import APIRouter

from app.api.auth import router as auth_router
from app.api.users import router as users_router
from app.api.attendance import router as attendance_router
from app.api.marks import router as marks_router
from app.api.events import router as events_router
from app.api.resources import router as resources_router
from app.api.career import router as career_router
from app.api.academic_assistance import router as academic_assistance_router
from app.api.ai_content import router as ai_content_router
from app.api.reports import router as reports_router
from app.api.responsible_ai import router as responsible_ai_router
from app.api.subjects import router as subjects_router
from app.api.feedback import router as feedback_router
from app.api.ai_chat import router as ai_chat_router

api_router = APIRouter()

# Authentication routes
api_router.include_router(auth_router, prefix="/auth", tags=["Authentication"])

# User & Role Management
api_router.include_router(users_router, prefix="/users", tags=["User Management"])

# Academic
api_router.include_router(subjects_router, prefix="/subjects", tags=["Subjects"])
api_router.include_router(marks_router, prefix="/marks", tags=["Marks & Performance"])
api_router.include_router(attendance_router, prefix="/attendance", tags=["Attendance"])

# Campus Operations
api_router.include_router(events_router, prefix="/events", tags=["Events"])
api_router.include_router(resources_router, prefix="/resources", tags=["Resources"])
api_router.include_router(career_router, prefix="/career", tags=["Career Guidance"])

# AI Services
api_router.include_router(academic_assistance_router, prefix="/academic-assistance", tags=["AI Academic Assistance"])
api_router.include_router(ai_chat_router, prefix="/ai", tags=["AI Chat"])
api_router.include_router(ai_content_router, prefix="/ai-content", tags=["AI Content Generation"])
api_router.include_router(responsible_ai_router, prefix="/responsible-ai", tags=["Responsible AI"])

# Feedback & Analytics
api_router.include_router(feedback_router, prefix="/feedback", tags=["Feedback"])
api_router.include_router(reports_router, prefix="/reports", tags=["Reports & Analytics"])
