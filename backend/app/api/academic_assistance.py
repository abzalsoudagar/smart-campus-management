from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.core.auth import get_current_active_user, require_faculty_or_admin
from app.database.database import get_db
from app.database.models import GeneratedContent, Subject, Student, User, UserRole
from app.schemas.schemas import AcademicAssistanceRequest, AcademicAssistanceResponse, GeneratedContentResponse, GeneratedContentCreate
from app.services.ai_service import get_ai_service

router = APIRouter(prefix="/academic-assistance", tags=["Academic Assistance"])


@router.post("/generate", response_model=AcademicAssistanceResponse)
def generate_academic_content(
    request: AcademicAssistanceRequest,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    subject = db.query(Subject).filter(Subject.id == request.subject_id).first()
    if not subject:
        raise HTTPException(status_code=404, detail="Subject not found")
    
    ai_service = get_ai_service(db)
    generated = ai_service.generate_academic_content(
        current_user.id,
        subject.name,
        request.topic,
        request.content_type,
        request.additional_instructions or ""
    )
    
    # Save to database
    content = GeneratedContent(
        user_id=current_user.id,
        content_type=request.content_type,
        subject=subject.name,
        topic=request.topic,
        input_prompt=request.additional_instructions or f"Generate {request.content_type} for {subject.name} - {request.topic}",
        generated_content=generated,
        is_saved=False
    )
    db.add(content)
    db.commit()
    db.refresh(content)
    
    return AcademicAssistanceResponse(
        generated_content=generated,
        content_type=request.content_type,
        subject=subject.name,
        topic=request.topic
    )


@router.get("/content-types")
def get_content_types():
    return {
        "content_types": [
            {"id": "summary", "name": "Chapter Summary", "description": "Concise summary of a chapter/topic"},
            {"id": "notes", "name": "Study Notes", "description": "Detailed study notes with key concepts"},
            {"id": "mcq", "name": "Multiple Choice Questions", "description": "MCQs with answers and explanations"},
            {"id": "short_answer", "name": "Short Answer Questions", "description": "Short answer questions with model answers"},
            {"id": "question_paper", "name": "Practice Question Paper", "description": "Full question paper with marks distribution"},
            {"id": "revision_topics", "name": "Important Revision Topics", "description": "Key topics to focus on for exams"}
        ]
    }


@router.get("/saved", response_model=List[GeneratedContentResponse])
def get_saved_content(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    content = db.query(GeneratedContent).filter(
        GeneratedContent.user_id == current_user.id,
        GeneratedContent.is_saved == True
    ).order_by(GeneratedContent.created_at.desc()).all()
    return content


@router.post("/save/{content_id}")
def save_content(
    content_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    content = db.query(GeneratedContent).filter(
        GeneratedContent.id == content_id,
        GeneratedContent.user_id == current_user.id
    ).first()
    if not content:
        raise HTTPException(status_code=404, detail="Content not found")
    
    content.is_saved = True
    db.commit()
    return {"message": "Content saved successfully"}


@router.delete("/saved/{content_id}")
def delete_saved_content(
    content_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    content = db.query(GeneratedContent).filter(
        GeneratedContent.id == content_id,
        GeneratedContent.user_id == current_user.id
    ).first()
    if not content:
        raise HTTPException(status_code=404, detail="Content not found")
    
    db.delete(content)
    db.commit()
    return {"message": "Content deleted successfully"}


@router.get("/history", response_model=List[GeneratedContentResponse])
def get_generation_history(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    content = db.query(GeneratedContent).filter(
        GeneratedContent.user_id == current_user.id
    ).order_by(GeneratedContent.created_at.desc()).limit(50).all()
    return content


# Faculty/Admin routes to view all generated content
@router.get("/all", response_model=List[GeneratedContentResponse])
def get_all_generated_content(
    skip: int = 0,
    limit: int = 100,
    content_type: Optional[str] = None,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    query = db.query(GeneratedContent)
    
    if content_type:
        query = query.filter(GeneratedContent.content_type == content_type)
    
    content = query.order_by(GeneratedContent.created_at.desc()).offset(skip).limit(limit).all()
    return content