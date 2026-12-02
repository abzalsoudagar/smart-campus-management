# Smart Campus Management System - Backend

FastAPI backend for the Smart Campus Management System at GM University, Davangere.

## Technology Stack

- **Framework**: FastAPI 0.109+
- **Database**: SQLAlchemy 2.0 with PostgreSQL/SQLite
- **Authentication**: JWT with python-jose, bcrypt password hashing
- **AI Integration**: OpenAI API
- **PDF Generation**: ReportLab
- **Validation**: Pydantic v2

## Project Structure

```
backend/
├── app/
│   ├── api/           # API route modules
│   │   ├── auth.py           # Authentication endpoints
│   │   ├── users.py          # User/Student/Faculty management
│   │   ├── subjects.py       # Subject management
│   │   ├── marks.py          # Marks & performance
│   │   ├── attendance.py     # Attendance tracking
│   │   ├── feedback.py       # Feedback submission & analysis
│   │   ├── events.py         # Event management
│   │   ├── resources.py      # Resource management
│   │   ├── career.py         # Career guidance
│   │   ├── academic_assistance.py  # Academic content generation
│   │   ├── ai_content.py     # AI content generation
│   │   ├── reports.py        # Reports & analytics
│   │   └── responsible_ai.py # AI usage guidelines & logs
│   ├── core/          # Core configuration
│   │   ├── config.py         # Settings management
│   │   ├── security.py       # Password hashing, JWT
│   │   └── auth.py           # Authentication dependencies
│   ├── database/      # Database configuration
│   │   ├── database.py       # SQLAlchemy setup
│   │   └── models.py         # SQLAlchemy models
│   ├── schemas/       # Pydantic schemas
│   │   └── schemas.py        # Request/Response models
│   ├── services/      # Business logic services
│   │   ├── ai_service.py     # OpenAI integration
│   │   └── pdf_service.py    # PDF report generation
│   └── main.py        # FastAPI application entry point
├── requirements.txt   # Python dependencies
├── .env.example       # Environment variables template
├── init_db.py         # Database initialization script
└── README.md          # This file
```

## Setup Instructions

### 1. Create Virtual Environment

```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure Environment

```bash
cp .env.example .env
# Edit .env with your configuration
```

Required environment variables:
- `DATABASE_URL` - Database connection string (SQLite for dev, PostgreSQL for prod)
- `SECRET_KEY` - JWT secret key (generate a secure random string)
- `OPENAI_API_KEY` - OpenAI API key for AI features (optional, has fallback)

### 4. Initialize Database

```bash
python init_db.py
```

This creates all tables and inserts sample data.

### 5. Run Development Server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API will be available at:
- API: http://localhost:8000
- Swagger Docs: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login (OAuth2 form)
- `GET /api/auth/me` - Get current user info
- `PUT /api/auth/me` - Update profile
- `POST /api/auth/change-password` - Change password

### User Management (Admin)
- `GET /api/users/` - List users
- `GET /api/users/{id}` - Get user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user
- `POST /api/users/students` - Create student profile
- `GET /api/users/students` - List students
- `POST /api/users/faculty` - Create faculty profile
- `GET /api/users/faculty` - List faculty
- `POST /api/users/departments` - Create department
- `GET /api/users/departments` - List departments
- `POST /api/users/courses` - Create course
- `GET /api/users/courses` - List courses

### Subjects
- `POST /api/subjects/` - Create subject
- `GET /api/subjects/` - List subjects
- `POST /api/subjects/faculty-assignments` - Assign faculty to subject
- `GET /api/subjects/faculty-assignments` - List assignments

### Marks & Performance
- `POST /api/marks/` - Add marks
- `GET /api/marks/` - List marks
- `GET /api/marks/student/{id}` - Student marks
- `GET /api/marks/student/{id}/summary` - Student performance summary
- `GET /api/marks/class/{subject_id}/summary` - Class performance summary

### Attendance
- `POST /api/attendance/` - Mark attendance
- `POST /api/attendance/bulk` - Bulk attendance
- `GET /api/attendance/` - List attendance
- `GET /api/attendance/student/{id}/summary` - Student attendance summary
- `GET /api/attendance/subject/{id}/summary` - Subject attendance summary
- `GET /api/attendance/low-attendance` - Students with low attendance

### Feedback Analysis
- `POST /api/feedback/` - Submit feedback (students)
- `GET /api/feedback/` - List feedback
- `GET /api/feedback/stats` - Feedback statistics
- `POST /api/feedback/analyze` - AI-powered feedback analysis

### Event Management
- `POST /api/events/` - Create event
- `GET /api/events/` - List events
- `GET /api/events/upcoming` - Upcoming events
- `POST /api/events/{id}/register` - Register for event
- `DELETE /api/events/{id}/register` - Cancel registration
- `GET /api/events/{id}/registrations` - Event registrations
- `GET /api/events/my-registrations` - My registrations

### Resource Management
- `POST /api/resources/` - Create resource
- `GET /api/resources/` - List resources
- `GET /api/resources/availability` - Resource availability
- `POST /api/resources/bookings` - Book resource
- `GET /api/resources/bookings` - List bookings
- `GET /api/resources/bookings/my` - My bookings

### Career Guidance
- `POST /api/career/profile` - Create career profile
- `GET /api/career/profile` - Get my profile
- `PUT /api/career/profile` - Update profile
- `POST /api/career/guidance` - Get AI career guidance
- `GET /api/career/domains` - Available career domains

### Academic Assistance
- `POST /api/academic-assistance/generate` - Generate academic content
- `GET /api/academic-assistance/content-types` - Available content types
- `GET /api/academic-assistance/saved` - Saved content
- `POST /api/academic-assistance/save/{id}` - Save content

### AI Content Generation
- `POST /api/ai-content/generate` - Generate content (faculty/admin)
- `GET /api/ai-content/content-types` - Available content types
- `GET /api/ai-content/saved` - Saved content

### Reports & Analytics
- `GET /api/reports/dashboard-stats` - Dashboard statistics
- `GET /api/reports/student-performance` - Student performance report
- `GET /api/reports/attendance` - Attendance report
- `GET /api/reports/feedback` - Feedback report
- `GET /api/reports/events` - Events report
- `GET /api/reports/resources` - Resources report

### Responsible AI
- `GET /api/responsible-ai/guidelines` - AI usage guidelines
- `POST /api/responsible-ai/report-issue` - Report AI issue
- `GET /api/responsible-ai/usage-logs` - AI usage logs (admin)
- `GET /api/responsible-ai/usage-stats` - AI usage statistics (admin)
- `GET /api/responsible-ai/data-protection` - Data protection info

## Role-Based Access Control

| Role | Permissions |
|------|-------------|
| **Student** | View own dashboard, marks, attendance, submit feedback, register for events, career guidance, academic assistance |
| **Faculty** | Manage marks, attendance for assigned subjects, view student performance, create events, generate content, view department feedback |
| **Admin** | Full access to all endpoints, user management, system settings, AI usage logs, all reports |

## Database Schema

Key tables:
- `users` - Authentication and roles
- `students` - Student profiles
- `faculty` - Faculty profiles
- `departments` - Academic departments
- `courses` - Academic courses
- `subjects` - Course subjects
- `marks` - Student marks
- `attendance` - Attendance records
- `feedback` - Student feedback
- `events` - Campus events
- `event_registrations` - Event registrations
- `resources` - Campus resources
- `resource_bookings` - Resource bookings
- `generated_content` - AI-generated content
- `career_profiles` - Student career profiles
- `ai_usage_logs` - AI usage audit trail

## AI Integration

The system integrates with OpenAI API for:
- Academic content generation (summaries, notes, questions)
- Feedback sentiment analysis
- Career guidance recommendations
- Content generation (announcements, reports, etc.)

Set `OPENAI_API_KEY` in `.env` to enable. Without it, fallback responses are provided.

## PDF Report Generation

Reports can be exported as PDF or CSV:
- Student performance reports
- Attendance reports
- Feedback analysis reports
- Event participation reports
- Resource utilization reports

## Development

### Running Tests

```bash
pytest tests/ -v
```

### Code Style

```bash
black app/
isort app/
flake8 app/
```

## Production Deployment

1. Set `DEBUG=False` in `.env`
2. Use PostgreSQL: `DATABASE_URL=postgresql://user:pass@host/db`
3. Generate secure `SECRET_KEY`
4. Set up reverse proxy (nginx) with SSL
5. Use process manager (systemd, supervisor) or containerize with Docker

## License

Educational project for GM University, Davangere.