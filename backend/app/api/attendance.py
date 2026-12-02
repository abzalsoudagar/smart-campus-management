from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import func, and_
from typing import List, Optional
from datetime import date, datetime
from app.core.auth import get_current_active_user, require_faculty_or_admin, require_admin
from app.database.database import get_db
from app.database.models import Attendance, Student, Subject, Faculty, UserRole, AttendanceStatus
from app.schemas.schemas import AttendanceCreate, AttendanceUpdate, AttendanceResponse

router = APIRouter(prefix="/attendance", tags=["Attendance"])


@router.post("/", response_model=AttendanceResponse, status_code=status.HTTP_201_CREATED)
def create_attendance(
    attendance_data: AttendanceCreate,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    # Check if record already exists for this student, subject, date
    existing = db.query(Attendance).filter(
        Attendance.student_id == attendance_data.student_id,
        Attendance.subject_id == attendance_data.subject_id,
        Attendance.date == attendance_data.date
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Attendance record already exists for this date")
    
    # Verify student, subject, faculty
    student = db.query(Student).filter(Student.id == attendance_data.student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    subject = db.query(Subject).filter(Subject.id == attendance_data.subject_id).first()
    if not subject:
        raise HTTPException(status_code=404, detail="Subject not found")
    
    faculty = db.query(Faculty).filter(Faculty.id == attendance_data.faculty_id).first()
    if not faculty:
        raise HTTPException(status_code=404, detail="Faculty not found")
    
    # Faculty can only mark attendance for their assigned subjects
    if current_user.role == UserRole.FACULTY:
        current_faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if current_faculty and current_faculty.id != attendance_data.faculty_id:
            raise HTTPException(status_code=403, detail="Not authorized to mark attendance for this faculty")
    
    attendance = Attendance(**attendance_data.model_dump())
    db.add(attendance)
    db.commit()
    db.refresh(attendance)
    return attendance


@router.post("/bulk", response_model=List[AttendanceResponse])
def create_bulk_attendance(
    attendance_list: List[AttendanceCreate],
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    if not attendance_list:
        raise HTTPException(status_code=400, detail="No attendance records provided")
    
    # Verify faculty authorization for first record
    first = attendance_list[0]
    if current_user.role == UserRole.FACULTY:
        current_faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if current_faculty and current_faculty.id != first.faculty_id:
            raise HTTPException(status_code=403, detail="Not authorized")
    
    created_records = []
    for att_data in attendance_list:
        # Check if already exists
        existing = db.query(Attendance).filter(
            Attendance.student_id == att_data.student_id,
            Attendance.subject_id == att_data.subject_id,
            Attendance.date == att_data.date
        ).first()
        if existing:
            # Update existing
            existing.status = att_data.status
            created_records.append(existing)
        else:
            attendance = Attendance(**att_data.model_dump())
            db.add(attendance)
            created_records.append(attendance)
    
    db.commit()
    for record in created_records:
        db.refresh(record)
    
    return created_records


@router.get("/", response_model=List[AttendanceResponse])
def get_attendance(
    skip: int = 0,
    limit: int = 100,
    student_id: Optional[int] = None,
    subject_id: Optional[int] = None,
    faculty_id: Optional[int] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    status: Optional[AttendanceStatus] = None,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    query = db.query(Attendance)
    
    if student_id:
        query = query.filter(Attendance.student_id == student_id)
    if subject_id:
        query = query.filter(Attendance.subject_id == subject_id)
    if faculty_id:
        query = query.filter(Attendance.faculty_id == faculty_id)
    if start_date:
        query = query.filter(Attendance.date >= start_date)
    if end_date:
        query = query.filter(Attendance.date <= end_date)
    if status:
        query = query.filter(Attendance.status == status)
    
    # Students can only view their own attendance
    if current_user.role == UserRole.STUDENT:
        student = db.query(Student).filter(Student.user_id == current_user.id).first()
        if student:
            query = query.filter(Attendance.student_id == student.id)
        else:
            return []
    
    # Faculty can only view attendance for their subjects
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty:
            query = query.filter(Attendance.faculty_id == faculty.id)
    
    attendance = query.order_by(Attendance.date.desc()).offset(skip).limit(limit).all()
    return attendance


@router.get("/student/{student_id}/summary")
def get_student_attendance_summary(
    student_id: int,
    subject_id: Optional[int] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # Students can only view their own summary
    if current_user.role == UserRole.STUDENT:
        student = db.query(Student).filter(Student.user_id == current_user.id).first()
        if not student or student.id != student_id:
            raise HTTPException(status_code=403, detail="Not authorized")
    
    query = db.query(Attendance).filter(Attendance.student_id == student_id)
    
    if subject_id:
        query = query.filter(Attendance.subject_id == subject_id)
    if start_date:
        query = query.filter(Attendance.date >= start_date)
    if end_date:
        query = query.filter(Attendance.date <= end_date)
    
    records = query.all()
    
    if not records:
        return {
            "student_id": student_id,
            "subjects": [],
            "overall_percentage": 0,
            "total_classes": 0,
            "classes_attended": 0
        }
    
    # Group by subject
    subject_stats = {}
    for record in records:
        if record.subject_id not in subject_stats:
            subject_stats[record.subject_id] = {
                "subject_id": record.subject_id,
                "subject_name": record.subject.name,
                "total": 0,
                "present": 0,
                "absent": 0,
                "late": 0
            }
        subject_stats[record.subject_id]["total"] += 1
        if record.status == AttendanceStatus.PRESENT:
            subject_stats[record.subject_id]["present"] += 1
        elif record.status == AttendanceStatus.ABSENT:
            subject_stats[record.subject_id]["absent"] += 1
        elif record.status == AttendanceStatus.LATE:
            subject_stats[record.subject_id]["late"] += 1
    
    subjects_list = []
    total_classes = 0
    total_attended = 0
    
    for subj in subject_stats.values():
        attended = subj["present"] + subj["late"]  # Late counts as attended
        percentage = (attended / subj["total"]) * 100 if subj["total"] > 0 else 0
        subj["classes_attended"] = attended
        subj["percentage"] = round(percentage, 2)
        subj["status"] = "Good" if percentage >= 75 else "Low"
        subjects_list.append(subj)
        total_classes += subj["total"]
        total_attended += attended
    
    overall_pct = (total_attended / total_classes) * 100 if total_classes > 0 else 0
    
    return {
        "student_id": student_id,
        "subjects": subjects_list,
        "overall_percentage": round(overall_pct, 2),
        "total_classes": total_classes,
        "classes_attended": total_attended
    }


@router.get("/subject/{subject_id}/summary")
def get_subject_attendance_summary(
    subject_id: int,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    # Faculty can only view their own subject's attendance
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty:
            # Check if faculty teaches this subject
            from app.database.models import FacultySubject
            assignment = db.query(FacultySubject).filter(
                FacultySubject.faculty_id == faculty.id,
                FacultySubject.subject_id == subject_id
            ).first()
            if not assignment:
                raise HTTPException(status_code=403, detail="Not authorized to view this subject's attendance")
    
    query = db.query(Attendance).filter(Attendance.subject_id == subject_id)
    
    if start_date:
        query = query.filter(Attendance.date >= start_date)
    if end_date:
        query = query.filter(Attendance.date <= end_date)
    
    records = query.all()
    
    if not records:
        return {
            "subject_id": subject_id,
            "subject_name": "",
            "total_students": 0,
            "average_attendance": 0,
            "students": []
        }
    
    # Group by student
    student_stats = {}
    for record in records:
        if record.student_id not in student_stats:
            student_stats[record.student_id] = {
                "student_id": record.student_id,
                "student_name": record.student.user.full_name,
                "student_id_str": record.student.student_id,
                "total": 0,
                "present": 0,
                "absent": 0,
                "late": 0
            }
        student_stats[record.student_id]["total"] += 1
        if record.status == AttendanceStatus.PRESENT:
            student_stats[record.student_id]["present"] += 1
        elif record.status == AttendanceStatus.ABSENT:
            student_stats[record.student_id]["absent"] += 1
        elif record.status == AttendanceStatus.LATE:
            student_stats[record.student_id]["late"] += 1
    
    students_list = []
    total_percentage = 0
    
    for student in student_stats.values():
        attended = student["present"] + student["late"]
        percentage = (attended / student["total"]) * 100 if student["total"] > 0 else 0
        student["classes_attended"] = attended
        student["percentage"] = round(percentage, 2)
        student["status"] = "Good" if percentage >= 75 else "Low"
        students_list.append(student)
        total_percentage += percentage
    
    avg_attendance = total_percentage / len(students_list) if students_list else 0
    
    return {
        "subject_id": subject_id,
        "subject_name": records[0].subject.name,
        "total_students": len(students_list),
        "average_attendance": round(avg_attendance, 2),
        "students": students_list
    }


@router.get("/low-attendance")
def get_low_attendance_students(
    threshold: float = 75.0,
    subject_id: Optional[int] = None,
    department_id: Optional[int] = None,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    # Build query for students with attendance below threshold
    from sqlalchemy import distinct
    
    # Get all students (filtered by department if provided)
    student_query = db.query(Student)
    if department_id:
        student_query = student_query.filter(Student.department_id == department_id)
    
    # If faculty, filter by their department
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty:
            student_query = student_query.filter(Student.department_id == faculty.department_id)
    
    students = student_query.all()
    
    low_attendance_students = []
    
    for student in students:
        # Get attendance for this student
        att_query = db.query(Attendance).filter(Attendance.student_id == student.id)
        if subject_id:
            att_query = att_query.filter(Attendance.subject_id == subject_id)
        
        records = att_query.all()
        if not records:
            continue
        
        total = len(records)
        attended = sum(1 for r in records if r.status in [AttendanceStatus.PRESENT, AttendanceStatus.LATE])
        percentage = (attended / total) * 100 if total > 0 else 0
        
        if percentage < threshold:
            low_attendance_students.append({
                "student_id": student.id,
                "student_name": student.user.full_name,
                "student_id_str": student.student_id,
                "department": student.department.name,
                "semester": student.semester,
                "total_classes": total,
                "classes_attended": attended,
                "percentage": round(percentage, 2)
            })
    
    # Sort by percentage ascending
    low_attendance_students.sort(key=lambda x: x["percentage"])
    
    return {
        "threshold": threshold,
        "count": len(low_attendance_students),
        "students": low_attendance_students
    }


@router.get("/{attendance_id}", response_model=AttendanceResponse)
def get_attendance_by_id(
    attendance_id: int,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    attendance = db.query(Attendance).filter(Attendance.id == attendance_id).first()
    if not attendance:
        raise HTTPException(status_code=404, detail="Attendance record not found")
    return attendance


@router.put("/{attendance_id}", response_model=AttendanceResponse)
def update_attendance(
    attendance_id: int,
    attendance_update: AttendanceUpdate,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    attendance = db.query(Attendance).filter(Attendance.id == attendance_id).first()
    if not attendance:
        raise HTTPException(status_code=404, detail="Attendance record not found")
    
    # Faculty can only update their own attendance records
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty and attendance.faculty_id != faculty.id:
            raise HTTPException(status_code=403, detail="Not authorized")
    
    update_data = attendance_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(attendance, field, value)
    
    db.commit()
    db.refresh(attendance)
    return attendance


@router.delete("/{attendance_id}")
def delete_attendance(
    attendance_id: int,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    attendance = db.query(Attendance).filter(Attendance.id == attendance_id).first()
    if not attendance:
        raise HTTPException(status_code=404, detail="Attendance record not found")
    
    # Faculty can only delete their own attendance records
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty and attendance.faculty_id != faculty.id:
            raise HTTPException(status_code=403, detail="Not authorized")
    
    db.delete(attendance)
    db.commit()
    return {"message": "Attendance record deleted successfully"}