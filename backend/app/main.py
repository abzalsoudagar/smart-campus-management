from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os
from app.core.config import settings
from app.database.database import engine, Base
from app.database import models  # Import models to register them

# Create tables
Base.metadata.create_all(bind=engine)

# Import API routers
from app.api import auth, users, subjects, marks, attendance, feedback, events, resources, career, academic_assistance, ai_content, reports, responsible_ai

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="Smart Campus Management System API for GM University, Davangere",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create upload directory
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)

# Mount static files for uploads
app.mount("/uploads", StaticFiles(directory=settings.UPLOAD_DIR), name="uploads")

# Include routers
app.include_router(auth.router, prefix="/api")
app.include_router(users.router, prefix="/api")
app.include_router(subjects.router, prefix="/api")
app.include_router(marks.router, prefix="/api")
app.include_router(attendance.router, prefix="/api")
app.include_router(feedback.router, prefix="/api")
app.include_router(events.router, prefix="/api")
app.include_router(resources.router, prefix="/api")
app.include_router(career.router, prefix="/api")
app.include_router(academic_assistance.router, prefix="/api")
app.include_router(ai_content.router, prefix="/api")
app.include_router(reports.router, prefix="/api")
app.include_router(responsible_ai.router, prefix="/api")


@app.get("/")
def root():
    return {
        "message": "Welcome to Smart Campus Management System API",
        "version": settings.APP_VERSION,
        "docs": "/docs",
        "institution": "GM University, Davangere"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy", "timestamp": "2024-01-01T00:00:00Z"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)