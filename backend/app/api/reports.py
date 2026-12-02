from fastapi import APIRouter, Depends, HTTPException, status, Query
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional
from datetime import date, datetime
import io
import csv
from app.core.auth import get_current_active_user, require_faculty_or_admin, require_admin
from app.database.database import get_db
from app.database.models import (
    Student, Faculty, Department, Course, Subject,
    Marks, Attendance, Feedback, Event, EventRegistration,
    Resource, ResourceBooking, GeneratedContent, CareerProfile,
    User, UserRole, AttendanceStatus, ExamType
)
from app.schemas.schemas import ReportRequest
from app.services.pdf_service import pdf_service

router = APIRouter(prefix="/reports", tags=["Reports & Analytics"])


@router.get("/dashboard-stats")
def get_dashboard_stats(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # Different stats based on role
    if current_user.role == UserRole.ADMIN:
        return get_admin_dashboard_stats(db)
    elif current_user.role == UserRole.FACULTY:
        return get_faculty_dashboard_stats(current_user, db)
    else:
        return get_student_dashboard_stats(current_user, db)


def get_admin_dashboard_stats(db: Session):
    total_students = db.query(Student).count()
    total_faculty = db.query(Faculty).count()
    total_courses = db.query(Course).count()
    total_departments = db.query(Department).count()
    
    upcoming_events = db.query(Event).filter(
        Event.status == "upcoming",
        Event.event_date >= date.today()
    ).count()
    
    # Average attendance across all students
    avg_attendance = db.query(
        func.avg(
            func.cast(func.count(Attendance.id), float) / 
            func.nullif(func.count(Attendance.id), 0)
        )
    ).scalar() or 0
    
    return {
        "total_students": total_students,
        "total_faculty": total_faculty,
        "total_courses": total_courses,
        "total_departments": total_departments,
        "upcoming_events": upcoming_events,
        "average_attendance": round(avg_attendance * 100, 1) if avg_attendance else 0,
        "recent_announcements": []  # Could add announcements table
    }


def get_faculty_dashboard_stats(current_user: User, db: Session):
    faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
    if not faculty:
        return {}
    
    # Subjects taught
    from app.database.models import FacultySubject
    subjects_taught = db.query(FacultySubject).filter(
        FacultySubject.faculty_id == faculty.id
    ).count()
    
    # Students in department
    students_in_dept = db.query(Student).filter(
        Student.department_id == faculty.department_id
    ).count()
    
    # Pending attendance to mark
    # Recent feedback for their subjects
    
    return {
        "subjects_taught": subjects_taught,
        "students_in_department": students_in_dept,
        "department": faculty.department.name if faculty.department else "N/A"
    }


def get_student_dashboard_stats(current_user: User, db: Session):
    student = db.query(Student).filter(Student.user_id == current_user.id).first()
    if not student:
        return {}
    
    # Current semester subjects
    subjects = db.query(Subject).filter(
        Subject.course_id == student.course_id,
        Subject.semester == student.semester
    ).count()
    
    # Attendance percentage
    attendance_records = db.query(Attendance).filter(
        Attendance.student_id == student.id
    ).all()
    
    total_classes = len(attendance_records)
    attended = sum(1 for a in attendance_records if a.status in [AttendanceStatus.PRESENT, AttendanceStatus.LATE])
    attendance_pct = (attended / total_classes * 100) if total_classes > 0 else 0
    
    # Average marks
    marks = db.query(Marks).filter(Marks.student_id == student.id).all()
    avg_marks = 0
    if marks:
        percentages = [(m.marks_obtained / m.max_marks * 100) for m in marks if m.max_marks > 0]
        avg_marks = sum(percentages) / len(percentages) if percentages else 0
    
    # Upcoming events registered
    registered_events = db.query(EventRegistration).filter(
        EventRegistration.student_id == student.id
    ).count()
    
    return {
        "student_name": student.user.full_name,
        "student_id": student.student_id,
        "department": student.department.name,
        "course": student.course.name,
        "semester": student.semester,
        "subjects_count": subjects,
        "attendance_percentage": round(attendance_pct, 1),
        "average_marks": round(avg_marks, 1),
        "registered_events": registered_events
    }


@router.get("/student-performance")
def get_student_performance_report(
    department_id: Optional[int] = None,
    course_id: Optional[int] = None,
    semester: Optional[int] = None,
    subject_id: Optional[int] = None,
    format: str = "json",
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    query = db.query(Student)
    
    if department_id:
        query = query.filter(Student.department_id == department_id)
    if course_id:
        query = query.filter(Student.course_id == course_id)
    if semester:
        query = query.filter(Student.semester == semester)
    
    # Faculty can only see their department
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty:
            query = query.filter(Student.department_id == faculty.department_id)
    
    students = query.all()
    
    report_data = []
    for student in students:
        marks_query = db.query(Marks).filter(Marks.student_id == student.id)
        if subject_id:
            marks_query = marks_query.filter(Marks.subject_id == subject_id)
        
        marks = marks_query.all()
        
        if marks:
            subject_performance = {}
            for mark in marks:
                if mark.subject_id not in subject_performance:
                    subject_performance[mark.subject_id] = {
                        "subject_name": mark.subject.name,
                        "marks": []
                    }
                pct = (mark.marks_obtained / mark.max_marks * 100) if mark.max_marks > 0 else 0
                subject_performance[mark.subject_id]["marks"].append({
                    "exam_type": mark.exam_type.value,
                    "percentage": round(pct, 2)
                })
            
            for subj in subject_performance.values():
                avg_pct = sum(m["percentage"] for m in subj["marks"]) / len(subj["marks"])
                subj["average"] = round(avg_pct, 2)
            
            overall_avg = sum(s["average"] for s in subject_performance.values()) / len(subject_performance)
            
            report_data.append({
                "student_id": student.id,
                "student_name": student.user.full_name,
                "student_id_str": student.student_id,
                "department": student.department.name,
                "semester": student.semester,
                "overall_average": round(overall_avg, 2),
                "subjects": list(subject_performance.values())
            })
    
    if format == "csv":
        return export_student_performance_csv(report_data)
    elif format == "pdf":
        return export_student_performance_pdf(report_data, department_id, course_id, semester)
    
    return {"data": report_data}


def export_student_performance_csv(data: List[dict]):
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["Student ID", "Student Name", "Department", "Semester", "Overall Average", "Subject", "Exam Type", "Percentage"])
    
    for student in data:
        for subj in student["subjects"]:
            for mark in subj["marks"]:
                writer.writerow([
                    student["student_id_str"],
                    student["student_name"],
                    student["department"],
                    student["semester"],
                    student["overall_average"],
                    subj["subject_name"],
                    mark["exam_type"],
                    mark["percentage"]
                ])
    
    output.seek(0)
    return StreamingResponse(
        io.BytesIO(output.getvalue().encode()),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=student_performance.csv"}
    )


def export_student_performance_pdf(data: List[dict], dept_id, course_id, semester):
    # Prepare data for PDF
    headers = ["Student ID", "Student Name", "Department", "Semester", "Subject", "Average %"]
    rows = []
    for student in data:
        for subj in student["subjects"]:
            rows.append([
                student["student_id_str"],
                student["student_name"],
                student["department"],
                str(student["semester"]),
                subj["subject_name"],
                str(subj["average"])
            ])
    
    meta = {}
    if dept_id:
        dept = db.query(Department).filter(Department.id == dept_id).first()
        if dept:
            meta["Department"] = dept.name
    if course_id:
        course = db.query(Course).filter(Course.id == course_id).first()
        if course:
            meta["Course"] = course.name
    if semester:
        meta["Semester"] = str(semester)
    
    pdf_bytes = pdf_service.generate_generic_report(
        "Student Performance Report",
        f"Generated on {datetime.now().strftime('%Y-%m-%d')}",
        headers,
        rows,
        meta
    )
    
    return StreamingResponse(
        io.BytesIO(pdf_bytes),
        media_type="application/pdf",
        headers={"Content-Disposition": "attachment; filename=student_performance.pdf"}
    )


@router.get("/attendance")
def get_attendance_report(
    department_id: Optional[int] = None,
    course_id: Optional[int] = None,
    semester: Optional[int] = None,
    subject_id: Optional[int] = None,
    format: str = "json",
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    query = db.query(Student)
    
    if department_id:
        query = query.filter(Student.department_id == department_id)
    if course_id:
        query = query.filter(Student.course_id == course_id)
    if semester:
        query = query.filter(Student.semester == semester)
    
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty:
            query = query.filter(Student.department_id == faculty.department_id)
    
    students = query.all()
    
    report_data = []
    for student in students:
        att_query = db.query(Attendance).filter(Attendance.student_id == student.id)
        if subject_id:
            att_query = att_query.filter(Attendance.subject_id == subject_id)
        
        records = att_query.all()
        
        if records:
            total = len(records)
            attended = sum(1 for r in records if r.status in [AttendanceStatus.PRESENT, AttendanceStatus.LATE])
            percentage = (attended / total * 100) if total > 0 else 0
            
            report_data.append({
                "student_id": student.student_id,
                "student_name": student.user.full_name,
                "department": student.department.name,
                "semester": student.semester,
                "total_classes": total,
                "classes_attended": attended,
                "percentage": round(percentage, 2),
                "status": "Good" if percentage >= 75 else "Low"
            })
    
    if format == "csv":
        output = io.StringIO()
        writer = csv.writer(output)
        writer.writerow(["Student ID", "Student Name", "Department", "Semester", "Total Classes", "Attended", "Percentage", "Status"])
        for row in report_data:
            writer.writerow([row["student_id"], row["student_name"], row["department"], row["semester"], row["total_classes"], row["classes_attended"], row["percentage"], row["status"]])
        output.seek(0)
        return StreamingResponse(
            io.BytesIO(output.getvalue().encode()),
            media_type="text/csv",
            headers={"Content-Disposition": "attachment; filename=attendance_report.csv"}
        )
    
    return {"data": report_data}


@router.get("/feedback")
def get_feedback_report(
    department_id: Optional[int] = None,
    category: Optional[str] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    format: str = "json",
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    query = db.query(Feedback).join(Student)
    
    if category:
        query = query.filter(Feedback.category == category)
    if start_date:
        query = query.filter(Feedback.created_at >= start_date)
    if end_date:
        query = query.filter(Feedback.created_at <= end_date)
    if department_id:
        query = query.filter(Student.department_id == department_id)
    
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty:
            query = query.filter(Student.department_id == faculty.department_id)
    
    feedback_list = query.all()
    
    # Aggregate stats
    sentiment_counts = {"positive": 0, "neutral": 0, "negative": 0}
    category_stats = {}
    
    for f in feedback_list:
        if f.sentiment:
            sentiment_counts[f.sentiment] = sentiment_counts.get(f.sentiment, 0) + 1
        
        cat = f.category
        if cat not in category_stats:
            category_stats[cat] = {"total": 0, "ratings": [], "sentiments": {"positive": 0, "neutral": 0, "negative": 0}}
        category_stats[cat]["total"] += 1
        category_stats[cat]["ratings"].append(f.rating)
        if f.sentiment:
            category_stats[cat]["sentiments"][f.sentiment] = category_stats[cat]["sentiments"].get(f.sentiment, 0) + 1
    
    result = {
        "total_feedback": len(feedback_list),
        "sentiment_distribution": sentiment_counts,
        "category_stats": {
            cat: {
                "total": stats["total"],
                "average_rating": round(sum(stats["ratings"]) / len(stats["ratings"]), 2) if stats["ratings"] else 0,
                "sentiments": stats["sentiments"]
            } for cat, stats in category_stats.items()
        }
    }
    
    if format == "csv":
        output = io.StringIO()
        writer = csv.writer(output)
        writer.writerow(["Category", "Total", "Average Rating", "Positive", "Neutral", "Negative"])
        for cat, stats in result["category_stats"].items():
            writer.writerow([cat, stats["total"], stats["average_rating"], stats["sentiments"]["positive"], stats["sentiments"]["neutral"], stats["sentiments"]["negative"]])
        output.seek(0)
        return StreamingResponse(
            io.BytesIO(output.getvalue().encode()),
            media_type="text/csv",
            headers={"Content-Disposition": "attachment; filename=feedback_report.csv"}
        )
    
    return result


@router.get("/events")
def get_events_report(
    format: str = "json",
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    events = db.query(Event).all()
    
    report_data = []
    for event in events:
        registrations = db.query(EventRegistration).filter(EventRegistration.event_id == event.id).all()
        attended = sum(1 for r in registrations if r.attended)
        
        report_data.append({
            "event_id": event.id,
            "event_title": event.title,
            "event_date": event.event_date.strftime("%Y-%m-%d"),
            "venue": event.venue,
            "status": event.status,
            "total_registrations": len(registrations),
            "total_attended": attended,
            "attendance_rate": round(attended / len(registrations) * 100, 1) if registrations else 0
        })
    
    if format == "csv":
        output = io.StringIO()
        writer = csv.writer(output)
        writer.writerow(["Event ID", "Title", "Date", "Venue", "Status", "Registrations", "Attended", "Attendance Rate"])
        for row in report_data:
            writer.writerow([row["event_id"], row["event_title"], row["event_date"], row["venue"], row["status"], row["total_registrations"], row["total_attended"], row["attendance_rate"]])
        output.seek(0)
        return StreamingResponse(
            io.BytesIO(output.getvalue().encode()),
            media_type="text/csv",
            headers={"Content-Disposition": "attachment; filename=events_report.csv"}
        )
    
    return {"data": report_data}


@router.get("/resources")
def get_resources_report(
    format: str = "json",
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    resources = db.query(Resource).all()
    
    report_data = []
    for resource in resources:
        bookings = db.query(ResourceBooking).filter(ResourceBooking.resource_id == resource.id).all()
        approved = sum(1 for b in bookings if b.status == "approved")
        
        report_data.append({
            "resource_id": resource.id,
            "name": resource.name,
            "type": resource.resource_type,
            "location": resource.location,
            "capacity": resource.capacity,
            "is_available": resource.is_available,
            "total_bookings": len(bookings),
            "approved_bookings": approved
        })
    
    if format == "csv":
        output = io.StringIO()
        writer = csv.writer(output)
        writer.writerow(["Resource ID", "Name", "Type", "Location", "Capacity", "Available", "Total Bookings", "Approved Bookings"])
        for row in report_data:
            writer.writerow([row["resource_id"], row["name"], row["type"], row["location"], row["capacity"], row["is_available"], row["total_bookings"], row["approved_bookings"]])
        output.seek(0)
        return StreamingResponse(
            io.BytesIO(output.getvalue().encode()),
            media_type="text/csv",
            headers={"Content-Disposition": "attachment; filename=resources_report.csv"}
        )
    
    return {"data": report_data}