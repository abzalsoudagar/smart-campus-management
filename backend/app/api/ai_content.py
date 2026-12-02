from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.core.auth import get_current_active_user, require_faculty_or_admin
from app.database.database import get_db
from app.database.models import GeneratedContent, User, UserRole
from app.schemas.schemas import AIContentRequest, AIContentResponse, GeneratedContentResponse
from app.services.ai_service import get_ai_service

router = APIRouter(prefix="/ai-content", tags=["AI Content Generation"])


@router.post("/generate", response_model=AIContentResponse)
def generate_content(
    request: AIContentRequest,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # Only faculty and admin can generate official content
    if current_user.role not in [UserRole.FACULTY, UserRole.ADMIN]:
        raise HTTPException(status_code=403, detail="Only faculty and admin can generate content")
    
    ai_service = get_ai_service(db)
    generated = ai_service.generate_content(
        current_user.id,
        request.content_type,
        request.topic,
        request.description or "",
        request.tone or "professional"
    )
    
    # Save to database
    content = GeneratedContent(
        user_id=current_user.id,
        content_type=request.content_type,
        subject=request.topic,  # Using topic as subject for general content
        topic=request.topic,
        input_prompt=f"Type: {request.content_type}, Topic: {request.topic}, Description: {request.description}, Tone: {request.tone}",
        generated_content=generated,
        is_saved=False
    )
    db.add(content)
    db.commit()
    db.refresh(content)
    
    return AIContentResponse(
        generated_content=generated,
        content_type=request.content_type,
        topic=request.topic
    )


@router.get("/content-types")
def get_content_types():
    return {
        "content_types": [
            {"id": "announcement", "name": "University Announcement", "description": "Official university announcements"},
            {"id": "event_description", "name": "Event Description", "description": "Engaging event descriptions for promotion"},
            {"id": "assignment_draft", "name": "Assignment Draft", "description": "Assignment questions and requirements"},
            {"id": "quiz_questions", "name": "Quiz Questions", "description": "Quiz questions with answers"},
            {"id": "academic_report", "name": "Academic Report", "description": "Formal academic reports"},
            {"id": "notice", "name": "Official Notice", "description": "Formal notices for students/faculty"},
            {"id": "event_invitation", "name": "Event Invitation", "description": "Formal event invitations"}
        ],
        "tones": [
            {"id": "formal", "name": "Formal", "description": "Official, professional tone"},
            {"id": "professional", "name": "Professional", "description": "Business professional tone"},
            {"id": "friendly", "name": "Friendly", "description": "Warm, approachable tone"},
            {"id": "academic", "name": "Academic", "description": "Scholarly, educational tone"},
            {"id": "enthusiastic", "name": "Enthusiastic", "description": "Energetic, exciting tone"}
        ]
    }


@router.get("/saved", response_model=List[GeneratedContentResponse])
def get_saved_content(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # Only faculty and admin can access saved content
    if current_user.role not in [UserRole.FACULTY, UserRole.ADMIN]:
        raise HTTPException(status_code=403, detail="Not authorized")
    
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
    if current_user.role not in [UserRole.FACULTY, UserRole.ADMIN]:
        raise HTTPException(status_code=403, detail="Not authorized")
    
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
    if current_user.role not in [UserRole.FACULTY, UserRole.ADMIN]:
        raise HTTPException(status_code=403, detail="Not authorized")
    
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
    if current_user.role not in [UserRole.FACULTY, UserRole.ADMIN]:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    content = db.query(GeneratedContent).filter(
        GeneratedContent.user_id == current_user.id
    ).order_by(GeneratedContent.created_at.desc()).limit(50).all()
    return content


# Admin routes to view all generated content
@router.get("/all", response_model=List[GeneratedContentResponse])
def get_all_generated_content(
    skip: int = 0,
    limit: int = 100,
    content_type: Optional[str] = None,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    if current_user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Only admin can view all content")
    
    query = db.query(GeneratedContent)
    
    if content_type:
        query = query.filter(GeneratedContent.content_type == content_type)
    
    content = query.order_by(GeneratedContent.created_at.desc()).offset(skip).limit(limit).all()
    return content