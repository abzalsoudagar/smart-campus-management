# Smart Campus Management System

**AI Tool Ecosystem for Smart Campus Management**  
**Institution:** GM University, Davangere, Karnataka  
**Course:** Introduction to AI (UG26AI1101)  
**Project Type:** First-Year B.Tech ECE Project-Based Learning (PBL)

---

## 🎯 Project Overview

A comprehensive, AI-powered Smart Campus Management platform designed for GM University. This system integrates multiple AI tools and data analytics to improve academic assistance, student performance monitoring, attendance analysis, feedback analysis, event management, career guidance, resource management, and AI content generation.

### Key Features

- **🤖 AI Integration**: OpenAI-powered content generation for academic materials, feedback analysis, career recommendations, and announcements
- **👥 Three User Roles**: Student, Faculty, Administrator with role-based access control
- **📊 9 Functional Modules**: Academic Assistance, Student Performance, Attendance, Feedback, Events, Career Guidance, Resources, AI Content Generation, Responsible AI
- **📈 Analytics & Reports**: Interactive charts, PDF/CSV export, dashboard statistics
- **🔐 Secure Authentication**: JWT-based auth with password hashing, protected routes
- **📱 Responsive Design**: Works on desktop, tablet, and mobile

---

## 🏗️ Tech Stack

### Frontend
- **React 18** + **TypeScript**
- **Tailwind CSS** + **Shadcn/UI** components
- **Recharts** for analytics visualization
- **Lucide React** icons
- **Framer Motion** for animations
- **React Hook Form** + **Zod** validation
- **Axios** for API communication

### Backend
- **FastAPI** (Python 3.9+)
- **SQLAlchemy 2.0** ORM
- **PostgreSQL** (production) / **SQLite** (development)
- **Pydantic v2** validation
- **python-jose** JWT authentication
- **passlib** bcrypt password hashing
- **OpenAI API** integration
- **ReportLab** PDF generation

---

## 📁 Project Structure

```
smart-campus-management/
├── backend/
│   ├── app/
│   │   ├── api/           # API route modules (14 routers)
│   │   ├── core/          # Config, security, auth
│   │   ├── database/      # Database setup, models
│   │   ├── schemas/       # Pydantic schemas
│   │   ├── services/      # AI service, PDF service
│   │   └── main.py        # FastAPI entry point
│   ├── requirements.txt
│   ├── .env.example
│   ├── init_db.py         # Database initialization
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components (15+ pages)
│   │   ├── layouts/       # Layout components
│   │   ├── services/      # API service layer
│   │   ├── contexts/      # React contexts (Auth)
│   │   ├── hooks/         # Custom hooks
│   │   ├── types/         # TypeScript types
│   │   └── utils/         # Helper functions
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- **Python 3.9+**
- **Node.js 18+**
- **PostgreSQL 14+** (or use SQLite for development)

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your settings:
# - DATABASE_URL (postgresql:// or sqlite://)
# - SECRET_KEY (generate with: openssl rand -hex 32)
# - OPENAI_API_KEY (optional, for AI features)

# Initialize database with sample data
python init_db.py

# Start development server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend runs at: **http://localhost:8000**  
API Docs: **http://localhost:8000/docs**

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## 🔐 Default Login Credentials

After running `init_db.py`:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@gmu.edu | admin123 |
| **Faculty** | dr.sharma@gmu.edu | faculty123 |
| **Student** | student01@gmu.edu | student123 |

---

## 📚 Module Overview

| Module | Student | Faculty | Admin | Description |
|--------|---------|---------|-------|-------------|
| **Dashboard** | ✅ | ✅ | ✅ | Role-specific overview with stats |
| **Academic Assistance** | ✅ | ✅ | ❌ | AI-generated notes, questions, summaries |
| **Student Performance** | ✅ | ✅ | ✅ | Marks entry, analytics, reports |
| **Attendance Analysis** | ✅ | ✅ | ✅ | Attendance tracking, low-attendance alerts |
| **Feedback Analysis** | ✅ | ✅ | ✅ | AI sentiment analysis, categorization |
| **Event Management** | ✅ | ✅ | ✅ | Create events, registrations, announcements |
| **Career Guidance** | ✅ | ❌ | ❌ | AI-powered career recommendations |
| **Resource Management** | ❌ | ✅ | ✅ | Classrooms, labs, equipment booking |
| **AI Content Generation** | ❌ | ✅ | ✅ | Official content creation with AI |
| **Responsible AI** | ✅ | ✅ | ✅ | Guidelines, usage logs, issue reporting |

---

## 🔧 API Endpoints

Key API groups (all prefixed with `/api`):

- **Auth**: `/auth/login`, `/auth/register`, `/auth/me`
- **Users**: `/users/`, `/users/students`, `/users/faculty`, `/users/departments`, `/users/courses`
- **Subjects**: `/subjects/`, `/subjects/faculty-assignments`
- **Marks**: `/marks/`, `/marks/student/{id}/summary`, `/marks/class/{id}/summary`
- **Attendance**: `/attendance/`, `/attendance/student/{id}/summary`, `/attendance/low-attendance`
- **Feedback**: `/feedback/`, `/feedback/stats`, `/feedback/analyze`
- **Events**: `/events/`, `/events/{id}/register`, `/events/my-registrations`
- **Resources**: `/resources/`, `/resources/bookings`, `/resources/availability`
- **Career**: `/career/profile`, `/career/guidance`, `/career/domains`
- **Academic Assistance**: `/academic-assistance/generate`, `/academic-assistance/saved`
- **AI Content**: `/ai-content/generate`, `/ai-content/content-types`
- **Reports**: `/reports/dashboard-stats`, `/reports/student-performance`, `/reports/attendance`
- **Responsible AI**: `/responsible-ai/guidelines`, `/responsible-ai/usage-logs`

---

## 📊 Database Schema

16 tables with proper relationships:
- `users` → `students`, `faculty`
- `departments` → `courses` → `subjects`
- `marks` (student + subject + faculty)
- `attendance` (student + subject + faculty + date)
- `feedback` (student + category + sentiment)
- `events` + `event_registrations`
- `resources` + `resource_bookings`
- `generated_content` (AI outputs)
- `career_profiles` (student career data)
- `ai_usage_logs` (audit trail)

---

## 🌐 Deployment

### Production Checklist
- [ ] Set `DEBUG=False` in `.env`
- [ ] Use PostgreSQL: `DATABASE_URL=postgresql://user:pass@host/db`
- [ ] Generate strong `SECRET_KEY`
- [ ] Configure `ALLOWED_ORIGINS` for your domain
- [ ] Set up HTTPS with reverse proxy (nginx)
- [ ] Configure process manager (systemd/supervisor) or Docker
- [ ] Set up automated backups

### Docker (Optional)
```dockerfile
# Backend Dockerfile example
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## 📝 License

Educational project for GM University, Davangere.  
Course: Introduction to AI (UG26AI1101)  
B.Tech ECE - Project-Based Learning

---

## 🤝 Contributing

This is a student project. For issues or improvements:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

---

## 📞 Support

For technical questions about this project, please refer to the course instructor or create an issue in this repository.

**Built with ❤️ for GM University, Davangere**