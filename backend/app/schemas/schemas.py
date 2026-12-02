from pydantic import BaseModel, EmailStr, Field, validator
from datetime import datetime, date, time
from typing import Optional, List
from enum import Enum


class UserRole(str, Enum):
    STUDENT = "student"
    FACULTY = "faculty"
    ADMIN = "admin"


class ResourceType(str, Enum):
    CLASSROOM = "classroom"
    LABORATORY = "laboratory"
    EQUIPMENT = "equipment"
    SEMINAR_HALL = "seminar_hall"


class EventStatus(str, Enum):
    UPCOMING = "upcoming"
    ONGOING = "ongoing"
    COMPLETED = "completed"
    CANCELLED = "cancelled"


class BookingStatus(str, Enum):
    PENDING = "pending"
    APPROVED = "approved"
    REJECTED = "rejected"
    CANCELLED = "cancelled"


class AttendanceStatus(str, Enum):
    PRESENT = "present"
    ABSENT = "absent"
    LATE = "late"


class FeedbackCategory(str, Enum):
    ACADEMIC = "academic"
    FACULTY = "faculty"
    INFRASTRUCTURE = "infrastructure"
    HOSTEL = "hostel"
    LABORATORY = "laboratory"
    CAMPUS_FACILITIES = "campus_facilities"


class SentimentType(str, Enum):
    POSITIVE = "positive"
    NEUTRAL = "neutral"
    NEGATIVE = "negative"


class ExamType(str, Enum):
    INTERNAL = "internal"
    EXTERNAL = "external"
    ASSIGNMENT = "assignment"
    QUIZ = "quiz"


# Base schemas
class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    role: UserRole


class UserCreate(UserBase):
    password: str = Field(..., min_length=8)


class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    full_name: Optional[str] = None
    is_active: Optional[bool] = None


class UserResponse(UserBase):
    id: int
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse


class TokenData(BaseModel):
    email: Optional[str] = None
    role: Optional[UserRole] = None


# Department schemas
class DepartmentBase(BaseModel):
    name: str
    code: str
    description: Optional[str] = None


class DepartmentCreate(DepartmentBase):
    pass


class DepartmentUpdate(BaseModel):
    name: Optional[str] = None
    code: Optional[str] = None
    description: Optional[str] = None


class DepartmentResponse(DepartmentBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# Course schemas
class CourseBase(BaseModel):
    name: str
    code: str
    description: Optional[str] = None
    department_id: int
    duration_years: int = 4


class CourseCreate(CourseBase):
    pass


class CourseUpdate(BaseModel):
    name: Optional[str] = None
    code: Optional[str] = None
    description: Optional[str] = None
    department_id: Optional[int] = None
    duration_years: Optional[int] = None


class CourseResponse(CourseBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# Subject schemas
class SubjectBase(BaseModel):
    name: str
    code: str
    description: Optional[str] = None
    course_id: int
    semester: int
    credits: int = 3


class SubjectCreate(SubjectBase):
    pass


class SubjectUpdate(BaseModel):
    name: Optional[str] = None
    code: Optional[str] = None
    description: Optional[str] = None
    course_id: Optional[int] = None
    semester: Optional[int] = None
    credits: Optional[int] = None


class SubjectResponse(SubjectBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# Student schemas
class StudentBase(BaseModel):
    student_id: str
    department_id: int
    course_id: int
    semester: int = 1
    batch_year: int
    phone: Optional[str] = None
    address: Optional[str] = None
    date_of_birth: Optional[date] = None


class StudentCreate(StudentBase):
    user_id: int


class StudentUpdate(BaseModel):
    student_id: Optional[str] = None
    department_id: Optional[int] = None
    course_id: Optional[int] = None
    semester: Optional[int] = None
    batch_year: Optional[int] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    date_of_birth: Optional[date] = None


class StudentResponse(StudentBase):
    id: int
    user_id: int
    created_at: datetime
    user: Optional[UserResponse] = None
    department: Optional[DepartmentResponse] = None
    course: Optional[CourseResponse] = None

    class Config:
        from_attributes = True


# Faculty schemas
class FacultyBase(BaseModel):
    employee_id: str
    department_id: int
    designation: Optional[str] = None
    phone: Optional[str] = None
    specialization: Optional[str] = None


class FacultyCreate(FacultyBase):
    user_id: int


class FacultyUpdate(BaseModel):
    employee_id: Optional[str] = None
    department_id: Optional[int] = None
    designation: Optional[str] = None
    phone: Optional[str] = None
    specialization: Optional[str] = None


class FacultyResponse(FacultyBase):
    id: int
    user_id: int
    created_at: datetime
    user: Optional[UserResponse] = None
    department: Optional[DepartmentResponse] = None

    class Config:
        from_attributes = True


# FacultySubject schemas
class FacultySubjectBase(BaseModel):
    faculty_id: int
    subject_id: int
    semester: int
    academic_year: str


class FacultySubjectCreate(FacultySubjectBase):
    pass


class FacultySubjectResponse(FacultySubjectBase):
    id: int

    class Config:
        from_attributes = True


# Marks schemas
class MarksBase(BaseModel):
    student_id: int
    subject_id: int
    faculty_id: int
    exam_type: ExamType
    marks_obtained: float
    max_marks: float
    exam_date: date


class MarksCreate(MarksBase):
    pass


class MarksUpdate(BaseModel):
    exam_type: Optional[ExamType] = None
    marks_obtained: Optional[float] = None
    max_marks: Optional[float] = None
    exam_date: Optional[date] = None


class MarksResponse(MarksBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    student: Optional[StudentResponse] = None
    subject: Optional[SubjectResponse] = None

    class Config:
        from_attributes = True


# Attendance schemas
class AttendanceBase(BaseModel):
    student_id: int
    subject_id: int
    faculty_id: int
    date: date
    status: AttendanceStatus


class AttendanceCreate(AttendanceBase):
    pass


class AttendanceUpdate(BaseModel):
    status: Optional[AttendanceStatus] = None


class AttendanceResponse(AttendanceBase):
    id: int
    created_at: datetime
    student: Optional[StudentResponse] = None
    subject: Optional[SubjectResponse] = None

    class Config:
        from_attributes = True


# Feedback schemas
class FeedbackBase(BaseModel):
    category: FeedbackCategory
    subject: Optional[str] = None
    rating: int = Field(..., ge=1, le=5)
    comments: Optional[str] = None
    is_anonymous: bool = False


class FeedbackCreate(FeedbackBase):
    pass


class FeedbackUpdate(BaseModel):
    category: Optional[FeedbackCategory] = None
    subject: Optional[str] = None
    rating: Optional[int] = Field(None, ge=1, le=5)
    comments: Optional[str] = None
    is_anonymous: Optional[bool] = None


class FeedbackResponse(FeedbackBase):
    id: int
    student_id: int
    sentiment: Optional[SentimentType] = None
    ai_analysis: Optional[str] = None
    created_at: datetime
    student: Optional[StudentResponse] = None

    class Config:
        from_attributes = True


# Event schemas
class EventBase(BaseModel):
    title: str
    description: Optional[str] = None
    event_date: date
    start_time: time
    end_time: Optional[time] = None
    venue: Optional[str] = None
    poster_url: Optional[str] = None
    max_participants: Optional[int] = None


class EventCreate(EventBase):
    pass


class EventUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    event_date: Optional[date] = None
    start_time: Optional[time] = None
    end_time: Optional[time] = None
    venue: Optional[str] = None
    poster_url: Optional[str] = None
    max_participants: Optional[int] = None
    status: Optional[EventStatus] = None


class EventResponse(EventBase):
    id: int
    created_by: int
    status: EventStatus
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# EventRegistration schemas
class EventRegistrationBase(BaseModel):
    event_id: int


class EventRegistrationCreate(EventRegistrationBase):
    pass


class EventRegistrationResponse(EventRegistrationBase):
    id: int
    student_id: int
    registration_date: datetime
    status: str
    attended: bool
    event: Optional[EventResponse] = None
    student: Optional[StudentResponse] = None

    class Config:
        from_attributes = True


# Resource schemas
class ResourceBase(BaseModel):
    name: str
    resource_type: ResourceType
    location: Optional[str] = None
    capacity: Optional[int] = None
    description: Optional[str] = None
    specifications: Optional[str] = None


class ResourceCreate(ResourceBase):
    pass


class ResourceUpdate(BaseModel):
    name: Optional[str] = None
    resource_type: Optional[ResourceType] = None
    location: Optional[str] = None
    capacity: Optional[int] = None
    description: Optional[str] = None
    is_available: Optional[bool] = None
    specifications: Optional[str] = None


class ResourceResponse(ResourceBase):
    id: int
    is_available: bool
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# ResourceBooking schemas
class ResourceBookingBase(BaseModel):
    resource_id: int
    booking_date: date
    start_time: time
    end_time: time
    purpose: Optional[str] = None


class ResourceBookingCreate(ResourceBookingBase):
    pass


class ResourceBookingUpdate(BaseModel):
    status: Optional[BookingStatus] = None


class ResourceBookingResponse(ResourceBookingBase):
    id: int
    user_id: int
    status: BookingStatus
    created_at: datetime
    resource: Optional[ResourceResponse] = None

    class Config:
        from_attributes = True


# GeneratedContent schemas
class GeneratedContentBase(BaseModel):
    content_type: str
    subject: Optional[str] = None
    topic: Optional[str] = None
    input_prompt: str
    generated_content: str


class GeneratedContentCreate(GeneratedContentBase):
    pass


class GeneratedContentResponse(GeneratedContentBase):
    id: int
    user_id: int
    is_saved: bool
    created_at: datetime

    class Config:
        from_attributes = True


# CareerProfile schemas
class CareerProfileBase(BaseModel):
    interests: Optional[str] = None
    technical_skills: Optional[str] = None
    non_technical_skills: Optional[str] = None
    preferred_domains: Optional[str] = None


class CareerProfileCreate(CareerProfileBase):
    pass


class CareerProfileUpdate(CareerProfileBase):
    pass


class CareerProfileResponse(CareerProfileBase):
    id: int
    student_id: int
    career_recommendations: Optional[str] = None
    skill_gaps: Optional[str] = None
    learning_roadmap: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# AI Content Generation schemas
class AIContentRequest(BaseModel):
    content_type: str
    topic: str
    description: Optional[str] = None
    tone: Optional[str] = "professional"
    additional_context: Optional[str] = None


class AIContentResponse(BaseModel):
    generated_content: str
    content_type: str
    topic: str


# Academic Assistance schemas
class AcademicAssistanceRequest(BaseModel):
    subject_id: int
    topic: str
    content_type: str  # summary, notes, mcq, short_answer, question_paper, revision_topics
    additional_instructions: Optional[str] = None


class AcademicAssistanceResponse(BaseModel):
    generated_content: str
    content_type: str
    subject: str
    topic: str


# Feedback Analysis schemas
class FeedbackAnalysisRequest(BaseModel):
    category: Optional[FeedbackCategory] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None


class FeedbackAnalysisResponse(BaseModel):
    total_feedback: int
    positive_count: int
    neutral_count: int
    negative_count: int
    sentiment_distribution: dict
    common_topics: List[dict]
    category_stats: List[dict]


# Career Guidance schemas
class CareerGuidanceRequest(BaseModel):
    interests: str
    technical_skills: str
    non_technical_skills: str
    preferred_domains: List[str]


class CareerGuidanceResponse(BaseModel):
    career_recommendations: List[dict]
    skill_gaps: List[str]
    learning_roadmap: List[dict]


# Analytics schemas
class DashboardStats(BaseModel):
    total_students: int
    total_faculty: int
    total_courses: int
    total_departments: int
    upcoming_events: int
    average_attendance: float


class StudentPerformanceData(BaseModel):
    student_id: int
    student_name: str
    subject: str
    marks_obtained: float
    max_marks: float
    percentage: float


class AttendanceData(BaseModel):
    student_id: int
    student_name: str
    subject: str
    classes_attended: int
    total_classes: int
    percentage: float


class FeedbackStats(BaseModel):
    category: str
    total: int
    positive: int
    neutral: int
    negative: int
    average_rating: float


class EventStats(BaseModel):
    event_id: int
    event_title: str
    registered_count: int
    attended_count: int
    max_participants: Optional[int] = None


# Report schemas
class ReportRequest(BaseModel):
    report_type: str  # student_performance, attendance, feedback, events, resources
    format: str = "pdf"  # pdf, csv
    filters: Optional[dict] = None


# AI Usage Log
class AIUsageLogResponse(BaseModel):
    id: int
    user_id: int
    module: str
    action: str
    input_tokens: Optional[int] = None
    output_tokens: Optional[int] = None
    status: str
    error_message: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True