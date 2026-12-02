from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.core.auth import get_current_active_user, require_admin, require_faculty_or_admin
from app.database.database import get_db
from app.database.models import User, UserRole, Student, Faculty, Department, Course
from app.schemas.schemas import (
    UserResponse, UserUpdate, UserCreate,
    StudentCreate, StudentUpdate, StudentResponse,
    FacultyCreate, FacultyUpdate, FacultyResponse,
    DepartmentCreate, DepartmentUpdate, DepartmentResponse,
    CourseCreate, CourseUpdate, CourseResponse
)

router = APIRouter(prefix="/users", tags=["User Management"])


# User routes (Admin only)
@router.get("/", response_model=List[UserResponse])
def get_users(
    skip: int = 0,
    limit: int = 100,
    role: Optional[UserRole] = None,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    query = db.query(User)
    if role:
        query = query.filter(User.role == role)
    users = query.offset(skip).limit(limit).all()
    return users


@router.get("/{user_id}", response_model=UserResponse)
def get_user(
    user_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user


@router.put("/{user_id}", response_model=UserResponse)
def update_user(
    user_id: int,
    user_update: UserUpdate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    update_data = user_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(user, field, value)
    
    db.commit()
    db.refresh(user)
    return user


@router.delete("/{user_id}")
def delete_user(
    user_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    if user.id == current_user.id:
        raise HTTPException(status_code=400, detail="Cannot delete yourself")
    
    db.delete(user)
    db.commit()
    return {"message": "User deleted successfully"}


# Student routes
@router.post("/students", response_model=StudentResponse, status_code=status.HTTP_201_CREATED)
def create_student(
    student_data: StudentCreate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    # Check if user exists and is a student
    user = db.query(User).filter(User.id == student_data.user_id, User.role == UserRole.STUDENT).first()
    if not user:
        raise HTTPException(status_code=400, detail="Invalid user ID or user is not a student")
    
    # Check if student profile already exists
    existing = db.query(Student).filter(Student.user_id == student_data.user_id).first()
    if existing:
        raise HTTPException(status_code=400, detail="Student profile already exists")
    
    # Check student_id uniqueness
    existing_id = db.query(Student).filter(Student.student_id == student_data.student_id).first()
    if existing_id:
        raise HTTPException(status_code=400, detail="Student ID already exists")
    
    student = Student(**student_data.model_dump())
    db.add(student)
    db.commit()
    db.refresh(student)
    return student


@router.get("/students", response_model=List[StudentResponse])
def get_students(
    skip: int = 0,
    limit: int = 100,
    department_id: Optional[int] = None,
    course_id: Optional[int] = None,
    semester: Optional[int] = None,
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
    
    # If faculty, filter by their department
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty:
            query = query.filter(Student.department_id == faculty.department_id)
    
    students = query.offset(skip).limit(limit).all()
    return students


@router.get("/students/{student_id}", response_model=StudentResponse)
def get_student(
    student_id: int,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    # Faculty can only view students in their department
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty and student.department_id != faculty.department_id:
            raise HTTPException(status_code=403, detail="Not authorized to view this student")
    
    return student


@router.put("/students/{student_id}", response_model=StudentResponse)
def update_student(
    student_id: int,
    student_update: StudentUpdate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    update_data = student_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(student, field, value)
    
    db.commit()
    db.refresh(student)
    return student


@router.delete("/students/{student_id}")
def delete_student(
    student_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    # Also delete associated user
    user = db.query(User).filter(User.id == student.user_id).first()
    if user:
        db.delete(user)
    
    db.delete(student)
    db.commit()
    return {"message": "Student deleted successfully"}


# Faculty routes
@router.post("/faculty", response_model=FacultyResponse, status_code=status.HTTP_201_CREATED)
def create_faculty(
    faculty_data: FacultyCreate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == faculty_data.user_id, User.role == UserRole.FACULTY).first()
    if not user:
        raise HTTPException(status_code=400, detail="Invalid user ID or user is not a faculty")
    
    existing = db.query(Faculty).filter(Faculty.user_id == faculty_data.user_id).first()
    if existing:
        raise HTTPException(status_code=400, detail="Faculty profile already exists")
    
    existing_id = db.query(Faculty).filter(Faculty.employee_id == faculty_data.employee_id).first()
    if existing_id:
        raise HTTPException(status_code=400, detail="Employee ID already exists")
    
    faculty = Faculty(**faculty_data.model_dump())
    db.add(faculty)
    db.commit()
    db.refresh(faculty)
    return faculty


@router.get("/faculty", response_model=List[FacultyResponse])
def get_faculty(
    skip: int = 0,
    limit: int = 100,
    department_id: Optional[int] = None,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    query = db.query(Faculty)
    if department_id:
        query = query.filter(Faculty.department_id == department_id)
    faculty_list = query.offset(skip).limit(limit).all()
    return faculty_list


@router.get("/faculty/{faculty_id}", response_model=FacultyResponse)
def get_faculty_by_id(
    faculty_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    faculty = db.query(Faculty).filter(Faculty.id == faculty_id).first()
    if not faculty:
        raise HTTPException(status_code=404, detail="Faculty not found")
    return faculty


@router.put("/faculty/{faculty_id}", response_model=FacultyResponse)
def update_faculty(
    faculty_id: int,
    faculty_update: FacultyUpdate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    faculty = db.query(Faculty).filter(Faculty.id == faculty_id).first()
    if not faculty:
        raise HTTPException(status_code=404, detail="Faculty not found")
    
    update_data = faculty_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(faculty, field, value)
    
    db.commit()
    db.refresh(faculty)
    return faculty


@router.delete("/faculty/{faculty_id}")
def delete_faculty(
    faculty_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    faculty = db.query(Faculty).filter(Faculty.id == faculty_id).first()
    if not faculty:
        raise HTTPException(status_code=404, detail="Faculty not found")
    
    user = db.query(User).filter(User.id == faculty.user_id).first()
    if user:
        db.delete(user)
    
    db.delete(faculty)
    db.commit()
    return {"message": "Faculty deleted successfully"}


# Department routes
@router.post("/departments", response_model=DepartmentResponse, status_code=status.HTTP_201_CREATED)
def create_department(
    dept_data: DepartmentCreate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    existing = db.query(Department).filter(Department.code == dept_data.code).first()
    if existing:
        raise HTTPException(status_code=400, detail="Department code already exists")
    
    dept = Department(**dept_data.model_dump())
    db.add(dept)
    db.commit()
    db.refresh(dept)
    return dept


@router.get("/departments", response_model=List[DepartmentResponse])
def get_departments(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    departments = db.query(Department).offset(skip).limit(limit).all()
    return departments


@router.get("/departments/{dept_id}", response_model=DepartmentResponse)
def get_department(
    dept_id: int,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    dept = db.query(Department).filter(Department.id == dept_id).first()
    if not dept:
        raise HTTPException(status_code=404, detail="Department not found")
    return dept


@router.put("/departments/{dept_id}", response_model=DepartmentResponse)
def update_department(
    dept_id: int,
    dept_update: DepartmentUpdate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    dept = db.query(Department).filter(Department.id == dept_id).first()
    if not dept:
        raise HTTPException(status_code=404, detail="Department not found")
    
    update_data = dept_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(dept, field, value)
    
    db.commit()
    db.refresh(dept)
    return dept


@router.delete("/departments/{dept_id}")
def delete_department(
    dept_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    dept = db.query(Department).filter(Department.id == dept_id).first()
    if not dept:
        raise HTTPException(status_code=404, detail="Department not found")
    
    db.delete(dept)
    db.commit()
    return {"message": "Department deleted successfully"}


# Course routes
@router.post("/courses", response_model=CourseResponse, status_code=status.HTTP_201_CREATED)
def create_course(
    course_data: CourseCreate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    existing = db.query(Course).filter(Course.code == course_data.code).first()
    if existing:
        raise HTTPException(status_code=400, detail="Course code already exists")
    
    dept = db.query(Department).filter(Department.id == course_data.department_id).first()
    if not dept:
        raise HTTPException(status_code=404, detail="Department not found")
    
    course = Course(**course_data.model_dump())
    db.add(course)
    db.commit()
    db.refresh(course)
    return course


@router.get("/courses", response_model=List[CourseResponse])
def get_courses(
    skip: int = 0,
    limit: int = 100,
    department_id: Optional[int] = None,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    query = db.query(Course)
    if department_id:
        query = query.filter(Course.department_id == department_id)
    courses = query.offset(skip).limit(limit).all()
    return courses


@router.get("/courses/{course_id}", response_model=CourseResponse)
def get_course(
    course_id: int,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    return course


@router.put("/courses/{course_id}", response_model=CourseResponse)
def update_course(
    course_id: int,
    course_update: CourseUpdate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    update_data = course_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(course, field, value)
    
    db.commit()
    db.refresh(course)
    return course


@router.delete("/courses/{course_id}")
def delete_course(
    course_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    db.delete(course)
    db.commit()
    return {"message": "Course deleted successfully"}