"""Smart Campus Management - AI-Powered University Management Ecosystem
FastAPI Backend Entry Point"""

from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from sqlalchemy.exc import SQLAlchemyError
import logging
import time

from app.core.exceptions import GMException
from app.core.logging import setup_logging
from app.core.dependencies import get_db
from app.db.session import engine, Base
from app.api.v1 import api_router

# Setup logging
setup_logging()
logger = logging.getLogger("gm_smart_campus")

# Create database tables
# In production, use Alembic migrations instead of create_all
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Smart Campus Management API",
    description="AI-Powered University Management Ecosystem - GM University, Davangere",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/api/v1/openapi.json",
)

# CORS Configuration
# Update FRONTEND_ORIGINS in .env for production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Replace with specific origins in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Trusted Host Middleware
app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=["*"]  # Replace with specific hosts in production
)


@app.middleware("http")
async def request_logging_middleware(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    logger.info(
        f"{request.method} {request.url.path} - "
        f"Status: {response.status_code} - "
        f"Time: {process_time:.4f}s"
    )
    response.headers["X-Process-Time"] = str(process_time)
    return response


@app.exception_handler(GMException)
async def gm_exception_handler(request: Request, exc: GMException):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "message": exc.detail,
            "error_code": exc.error_code,
            "details": None,
        },
    )


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={
            "success": False,
            "message": "Validation error",
            "error_code": "VALIDATION_ERROR",
            "details": exc.errors(),
        },
    )


@app.exception_handler(SQLAlchemyError)
async def sqlalchemy_exception_handler(request: Request, exc: SQLAlchemyError):
    logger.error(f"Database error: {str(exc)}")
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "success": False,
            "message": "Database error occurred",
            "error_code": "DATABASE_ERROR",
            "details": None,
        },
    )


@app.exception_handler(Exception)
async def general_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled error: {str(exc)}")
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "success": False,
            "message": "Internal server error",
            "error_code": "INTERNAL_ERROR",
            "details": None,
        },
    )


# Health check
@app.get("/health", tags=["Health"])
async def health_check():
    return {
        "success": True,
        "message": "Smart Campus Management API is running",
        "data": {"status": "healthy", "service": "gm-smart-campus-backend"},
    }


# Include API router
app.include_router(api_router, prefix="/api/v1")


@app.get("/", tags=["Root"])
async def root():
    return {
        "success": True,
        "message": "Welcome to Smart Campus Management API",
        "data": {
            "version": "1.0.0",
            "docs": "/docs",
            "redoc": "/redoc",
        },
    }
