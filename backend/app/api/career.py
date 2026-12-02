from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.core.auth import get_current_active_user, require_faculty_or_admin
from app.database.database import get_db
from app.database.models import CareerProfile, Student, User, UserRole
from app.schemas.schemas import CareerProfileCreate, CareerProfileUpdate, CareerProfileResponse, CareerGuidanceRequest, CareerGuidanceResponse
from app.services.ai_service import get_ai_service

router = APIRouter(prefix="/career", tags=["Career Guidance"])


@router.post("/profile", response_model=CareerProfileResponse, status_code=status.HTTP_201_CREATED)
def create_career_profile(
    profile_data: CareerProfileCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # Only students can create career profiles
    if current_user.role != UserRole.STUDENT:
        raise HTTPException(status_code=403, detail="Only students can create career profiles")
    
    student = db.query(Student).filter(Student.user_id == current_user.id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student profile not found")
    
    # Check if profile already exists
    existing = db.query(CareerProfile).filter(CareerProfile.student_id == student.id).first()
    if existing:
        raise HTTPException(status_code=400, detail="Career profile already exists. Use PUT to update.")
    
    profile = CareerProfile(
        student_id=student.id,
        **profile_data.model_dump()
    )
    db.add(profile)
    db.commit()
    db.refresh(profile)
    return profile


@router.get("/profile", response_model=CareerProfileResponse)
def get_my_career_profile(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if current_user.role != UserRole.STUDENT:
        raise HTTPException(status_code=403, detail="Only students can view career profiles")
    
    student = db.query(Student).filter(Student.user_id == current_user.id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student profile not found")
    
    profile = db.query(CareerProfile).filter(CareerProfile.student_id == student.id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Career profile not found")
    
    return profile


@router.put("/profile", response_model=CareerProfileResponse)
def update_career_profile(
    profile_update: CareerProfileUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if current_user.role != UserRole.STUDENT:
        raise HTTPException(status_code=403, detail="Only students can update career profiles")
    
    student = db.query(Student).filter(Student.user_id == current_user.id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student profile not found")
    
    profile = db.query(CareerProfile).filter(CareerProfile.student_id == student.id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Career profile not found")
    
    update_data = profile_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(profile, field, value)
    
    db.commit()
    db.refresh(profile)
    return profile


@router.post("/guidance", response_model=CareerGuidanceResponse)
def get_career_guidance(
    request: CareerGuidanceRequest,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if current_user.role != UserRole.STUDENT:
        raise HTTPException(status_code=403, detail="Only students can request career guidance")
    
    student = db.query(Student).filter(Student.user_id == current_user.id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student profile not found")
    
    ai_service = get_ai_service(db)
    guidance = ai_service.generate_career_guidance(
        current_user.id,
        request.interests,
        request.technical_skills,
        request.non_technical_skills,
        request.preferred_domains
    )
    
    # Save to profile if exists
    profile = db.query(CareerProfile).filter(CareerProfile.student_id == student.id).first()
    if profile:
        import json
        profile.career_recommendations = json.dumps(guidance.get("career_recommendations", []))
        profile.skill_gaps = json.dumps(guidance.get("skill_gaps", []))
        profile.learning_roadmap = json.dumps(guidance.get("learning_roadmap", []))
        db.commit()
    
    return guidance


@router.get("/domains")
def get_career_domains():
    """Get list of available career domains for ECE students"""
    return {
        "domains": [
            {
                "id": "electronics_communication",
                "name": "Electronics and Communication",
                "description": "Core ECE roles in telecommunications, signal processing, VLSI design"
            },
            {
                "id": "artificial_intelligence",
                "name": "Artificial Intelligence & Machine Learning",
                "description": "AI/ML engineering, deep learning, computer vision, NLP"
            },
            {
                "id": "internet_of_things",
                "name": "Internet of Things (IoT)",
                "description": "IoT systems, embedded connectivity, smart devices"
            },
            {
                "id": "embedded_systems",
                "name": "Embedded Systems",
                "description": "Microcontroller programming, RTOS, firmware development"
            },
            {
                "id": "software_development",
                "name": "Software Development",
                "description": "Full-stack development, backend, frontend, mobile apps"
            },
            {
                "id": "data_science",
                "name": "Data Science & Analytics",
                "description": "Data analysis, visualization, statistical modeling, big data"
            },
            {
                "id": "robotics",
                "name": "Robotics & Automation",
                "description": "Robot control, automation, mechatronics, ROS"
            },
            {
                "id": "cybersecurity",
                "name": "Cybersecurity",
                "description": "Network security, ethical hacking, cryptography, security analysis"
            }
        ]
    }


# Admin/Faculty routes to view student career profiles
@router.get("/students/profiles", response_model=List[CareerProfileResponse])
def get_student_career_profiles(
    department_id: Optional[int] = None,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    query = db.query(CareerProfile).join(Student)
    
    if department_id:
        query = query.filter(Student.department_id == department_id)
    
    # If faculty, filter by their department
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty:
            query = query.filter(Student.department_id == faculty.department_id)
    
    profiles = query.all()
    return profiles