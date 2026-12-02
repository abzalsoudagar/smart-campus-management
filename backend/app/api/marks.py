from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional
from datetime import date
from app.core.auth import get_current_active_user, require_faculty_or_admin, require_admin
from app.database.database import get_db
from app.database.models import Marks, Student, Subject, Faculty, UserRole
from app.schemas.schemas import MarksCreate, MarksUpdate, MarksResponse, ExamType

router = APIRouter(prefix="/marks", tags=["Marks & Performance"])


@router.post("/", response_model=MarksResponse, status_code=status.HTTP_201_CREATED)
def create_marks(
    marks_data: MarksCreate,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    # Verify student exists
    student = db.query(Student).filter(Student.id == marks_data.student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    # Verify subject exists
    subject = db.query(Subject).filter(Subject.id == marks_data.subject_id).first()
    if not subject:
        raise HTTPException(status_code=404, detail="Subject not found")
    
    # Verify faculty exists
    faculty = db.query(Faculty).filter(Faculty.id == marks_data.faculty_id).first()
    if not faculty:
        raise HTTPException(status_code=404, detail="Faculty not found")
    
    # Faculty can only add marks for their assigned subjects
    if current_user.role == UserRole.FACULTY:
        current_faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if current_faculty and current_faculty.id != marks_data.faculty_id:
            raise HTTPException(status_code=403, detail="Not authorized to add marks for this faculty")
    
    marks = Marks(**marks_data.model_dump())
    db.add(marks)
    db.commit()
    db.refresh(marks)
    return marks


@router.get("/", response_model=List[MarksResponse])
def get_marks(
    skip: int = 0,
    limit: int = 100,
    student_id: Optional[int] = None,
    subject_id: Optional[int] = None,
    faculty_id: Optional[int] = None,
    exam_type: Optional[ExamType] = None,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    query = db.query(Marks)
    
    if student_id:
        query = query.filter(Marks.student_id == student_id)
    if subject_id:
        query = query.filter(Marks.subject_id == subject_id)
    if faculty_id:
        query = query.filter(Marks.faculty_id == faculty_id)
    if exam_type:
        query = query.filter(Marks.exam_type == exam_type)
    
    # Students can only view their own marks
    if current_user.role == UserRole.STUDENT:
        student = db.query(Student).filter(Student.user_id == current_user.id).first()
        if student:
            query = query.filter(Marks.student_id == student.id)
        else:
            return []
    
    # Faculty can only view marks for their subjects
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty:
            query = query.filter(Marks.faculty_id == faculty.id)
    
    marks = query.offset(skip).limit(limit).all()
    return marks


@router.get("/student/{student_id}", response_model=List[MarksResponse])
def get_student_marks(
    student_id: int,
    subject_id: Optional[int] = None,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # Students can only view their own marks
    if current_user.role == UserRole.STUDENT:
        student = db.query(Student).filter(Student.user_id == current_user.id).first()
        if not student or student.id != student_id:
            raise HTTPException(status_code=403, detail="Not authorized to view these marks")
    
    query = db.query(Marks).filter(Marks.student_id == student_id)
    if subject_id:
        query = query.filter(Marks.subject_id == subject_id)
    
    marks = query.all()
    return marks


@router.get("/student/{student_id}/summary")
def get_student_performance_summary(
    student_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # Students can only view their own summary
    if current_user.role == UserRole.STUDENT:
        student = db.query(Student).filter(Student.user_id == current_user.id).first()
        if not student or student.id != student_id:
            raise HTTPException(status_code=403, detail="Not authorized")
    
    # Get all marks for student grouped by subject
    marks = db.query(Marks).filter(Marks.student_id == student_id).all()
    
    if not marks:
        return {
            "student_id": student_id,
            "subjects": [],
            "overall_average": 0,
            "total_subjects": 0
        }
    
    # Group by subject
    subject_performance = {}
    for mark in marks:
        if mark.subject_id not in subject_performance:
            subject_performance[mark.subject_id] = {
                "subject_id": mark.subject_id,
                "subject_name": mark.subject.name,
                "marks": []
            }
        percentage = (mark.marks_obtained / mark.max_marks) * 100 if mark.max_marks > 0 else 0
        subject_performance[mark.subject_id]["marks"].append({
            "exam_type": mark.exam_type.value,
            "marks_obtained": mark.marks_obtained,
            "max_marks": mark.max_marks,
            "percentage": percentage,
            "exam_date": mark.exam_date
        })
    
    # Calculate averages
    subjects_list = []
    total_percentage = 0
    for subj in subject_performance.values():
        avg_percentage = sum(m["percentage"] for m in subj["marks"]) / len(subj["marks"])
        subj["average_percentage"] = round(avg_percentage, 2)
        total_percentage += avg_percentage
        subjects_list.append(subj)
    
    overall_avg = total_percentage / len(subjects_list) if subjects_list else 0
    
    return {
        "student_id": student_id,
        "subjects": subjects_list,
        "overall_average": round(overall_avg, 2),
        "total_subjects": len(subjects_list)
    }


@router.get("/class/{subject_id}/summary")
def get_class_performance_summary(
    subject_id: int,
    exam_type: Optional[ExamType] = None,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    # Faculty can only view their own subject's class performance
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty:
            # Check if faculty teaches this subject
            assignment = db.query(FacultySubject).filter(
                FacultySubject.faculty_id == faculty.id,
                FacultySubject.subject_id == subject_id
            ).first()
            if not assignment:
                raise HTTPException(status_code=403, detail="Not authorized to view this subject's performance")
    
    query = db.query(Marks).filter(Marks.subject_id == subject_id)
    if exam_type:
        query = query.filter(Marks.exam_type == exam_type)
    
    marks = query.all()
    
    if not marks:
        return {
            "subject_id": subject_id,
            "total_students": 0,
            "average_percentage": 0,
            "highest_percentage": 0,
            "lowest_percentage": 0,
            "pass_count": 0,
            "fail_count": 0,
            "students": []
        }
    
    # Calculate statistics
    percentages = []
    students_data = []
    
    for mark in marks:
        percentage = (mark.marks_obtained / mark.max_marks) * 100 if mark.max_marks > 0 else 0
        percentages.append(percentage)
        students_data.append({
            "student_id": mark.student_id,
            "student_name": mark.student.user.full_name,
            "student_id_str": mark.student.student_id,
            "marks_obtained": mark.marks_obtained,
            "max_marks": mark.max_marks,
            "percentage": round(percentage, 2),
            "exam_type": mark.exam_type.value
        })
    
    avg_pct = sum(percentages) / len(percentages)
    pass_count = sum(1 for p in percentages if p >= 40)
    fail_count = len(percentages) - pass_count
    
    return {
        "subject_id": subject_id,
        "subject_name": marks[0].subject.name,
        "total_students": len(marks),
        "average_percentage": round(avg_pct, 2),
        "highest_percentage": round(max(percentages), 2),
        "lowest_percentage": round(min(percentages), 2),
        "pass_count": pass_count,
        "fail_count": fail_count,
        "students": students_data
    }


@router.get("/{marks_id}", response_model=MarksResponse)
def get_marks_by_id(
    marks_id: int,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    marks = db.query(Marks).filter(Marks.id == marks_id).first()
    if not marks:
        raise HTTPException(status_code=404, detail="Marks record not found")
    return marks


@router.put("/{marks_id}", response_model=MarksResponse)
def update_marks(
    marks_id: int,
    marks_update: MarksUpdate,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    marks = db.query(Marks).filter(Marks.id == marks_id).first()
    if not marks:
        raise HTTPException(status_code=404, detail="Marks record not found")
    
    # Faculty can only update their own marks
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty and marks.faculty_id != faculty.id:
            raise HTTPException(status_code=403, detail="Not authorized to update these marks")
    
    update_data = marks_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(marks, field, value)
    
    db.commit()
    db.refresh(marks)
    return marks


@router.delete("/{marks_id}")
def delete_marks(
    marks_id: int,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    marks = db.query(Marks).filter(Marks.id == marks_id).first()
    if not marks:
        raise HTTPException(status_code=404, detail="Marks record not found")
    
    # Faculty can only delete their own marks
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty and marks.faculty_id != faculty.id:
            raise HTTPException(status_code=403, detail="Not authorized to delete these marks")
    
    db.delete(marks)
    db.commit()
    return {"message": "Marks record deleted successfully"}