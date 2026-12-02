from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.core.auth import get_current_active_user, require_faculty_or_admin, require_admin
from app.database.database import get_db
from app.database.models import Subject, Course, FacultySubject, Faculty, UserRole
from app.schemas.schemas import SubjectCreate, SubjectUpdate, SubjectResponse, FacultySubjectCreate, FacultySubjectResponse

router = APIRouter(prefix="/subjects", tags=["Subjects"])


@router.post("/", response_model=SubjectResponse, status_code=status.HTTP_201_CREATED)
def create_subject(
    subject_data: SubjectCreate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    course = db.query(Course).filter(Course.id == subject_data.course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    existing = db.query(Subject).filter(Subject.code == subject_data.code).first()
    if existing:
        raise HTTPException(status_code=400, detail="Subject code already exists")
    
    subject = Subject(**subject_data.model_dump())
    db.add(subject)
    db.commit()
    db.refresh(subject)
    return subject


@router.get("/", response_model=List[SubjectResponse])
def get_subjects(
    skip: int = 0,
    limit: int = 100,
    course_id: Optional[int] = None,
    semester: Optional[int] = None,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    query = db.query(Subject)
    if course_id:
        query = query.filter(Subject.course_id == course_id)
    if semester:
        query = query.filter(Subject.semester == semester)
    
    # If faculty, filter by their assigned subjects
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty:
            assigned_subject_ids = db.query(FacultySubject.subject_id).filter(
                FacultySubject.faculty_id == faculty.id
            ).subquery()
            query = query.filter(Subject.id.in_(assigned_subject_ids))
    
    subjects = query.offset(skip).limit(limit).all()
    return subjects


@router.get("/{subject_id}", response_model=SubjectResponse)
def get_subject(
    subject_id: int,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    subject = db.query(Subject).filter(Subject.id == subject_id).first()
    if not subject:
        raise HTTPException(status_code=404, detail="Subject not found")
    return subject


@router.put("/{subject_id}", response_model=SubjectResponse)
def update_subject(
    subject_id: int,
    subject_update: SubjectUpdate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    subject = db.query(Subject).filter(Subject.id == subject_id).first()
    if not subject:
        raise HTTPException(status_code=404, detail="Subject not found")
    
    update_data = subject_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(subject, field, value)
    
    db.commit()
    db.refresh(subject)
    return subject


@router.delete("/{subject_id}")
def delete_subject(
    subject_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    subject = db.query(Subject).filter(Subject.id == subject_id).first()
    if not subject:
        raise HTTPException(status_code=404, detail="Subject not found")
    
    db.delete(subject)
    db.commit()
    return {"message": "Subject deleted successfully"}


# Faculty-Subject assignments
@router.post("/faculty-assignments", response_model=FacultySubjectResponse, status_code=status.HTTP_201_CREATED)
def assign_faculty_subject(
    assignment_data: FacultySubjectCreate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    faculty = db.query(Faculty).filter(Faculty.id == assignment_data.faculty_id).first()
    if not faculty:
        raise HTTPException(status_code=404, detail="Faculty not found")
    
    subject = db.query(Subject).filter(Subject.id == assignment_data.subject_id).first()
    if not subject:
        raise HTTPException(status_code=404, detail="Subject not found")
    
    existing = db.query(FacultySubject).filter(
        FacultySubject.faculty_id == assignment_data.faculty_id,
        FacultySubject.subject_id == assignment_data.subject_id,
        FacultySubject.semester == assignment_data.semester,
        FacultySubject.academic_year == assignment_data.academic_year
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Assignment already exists")
    
    assignment = FacultySubject(**assignment_data.model_dump())
    db.add(assignment)
    db.commit()
    db.refresh(assignment)
    return assignment


@router.get("/faculty-assignments", response_model=List[FacultySubjectResponse])
def get_faculty_assignments(
    faculty_id: Optional[int] = None,
    subject_id: Optional[int] = None,
    semester: Optional[int] = None,
    academic_year: Optional[str] = None,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    query = db.query(FacultySubject)
    
    if faculty_id:
        query = query.filter(FacultySubject.faculty_id == faculty_id)
    if subject_id:
        query = query.filter(FacultySubject.subject_id == subject_id)
    if semester:
        query = query.filter(FacultySubject.semester == semester)
    if academic_year:
        query = query.filter(FacultySubject.academic_year == academic_year)
    
    # If faculty, only show their assignments
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty:
            query = query.filter(FacultySubject.faculty_id == faculty.id)
    
    assignments = query.all()
    return assignments


@router.delete("/faculty-assignments/{assignment_id}")
def delete_faculty_assignment(
    assignment_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    assignment = db.query(FacultySubject).filter(FacultySubject.id == assignment_id).first()
    if not assignment:
        raise HTTPException(status_code=404, detail="Assignment not found")
    
    db.delete(assignment)
    db.commit()
    return {"message": "Assignment deleted successfully"}