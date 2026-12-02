from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional
from datetime import date
from app.core.auth import get_current_active_user, require_faculty_or_admin, require_admin
from app.database.database import get_db
from app.database.models import Feedback, Student, UserRole, FeedbackCategory, SentimentType
from app.schemas.schemas import FeedbackCreate, FeedbackUpdate, FeedbackResponse, FeedbackCategory as SchemaFeedbackCategory
from app.services.ai_service import get_ai_service

router = APIRouter(prefix="/feedback", tags=["Feedback Analysis"])


@router.post("/", response_model=FeedbackResponse, status_code=status.HTTP_201_CREATED)
def submit_feedback(
    feedback_data: FeedbackCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # Students can only submit feedback for themselves
    if current_user.role == UserRole.STUDENT:
        student = db.query(Student).filter(Student.user_id == current_user.id).first()
        if not student:
            raise HTTPException(status_code=404, detail="Student profile not found")
        
        feedback = Feedback(
            student_id=student.id,
            category=feedback_data.category.value,
            subject=feedback_data.subject,
            rating=feedback_data.rating,
            comments=feedback_data.comments,
            is_anonymous=feedback_data.is_anonymous
        )
    else:
        # Admin/Faculty can submit on behalf (but need student_id)
        raise HTTPException(status_code=403, detail="Only students can submit feedback")
    
    # Analyze sentiment using AI
    ai_service = get_ai_service(db)
    if feedback.comments:
        sentiment = ai_service.analyze_sentiment(current_user.id, feedback.comments)
        feedback.sentiment = sentiment
    
    db.add(feedback)
    db.commit()
    db.refresh(feedback)
    return feedback


@router.get("/", response_model=List[FeedbackResponse])
def get_feedback(
    skip: int = 0,
    limit: int = 100,
    category: Optional[SchemaFeedbackCategory] = None,
    student_id: Optional[int] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    query = db.query(Feedback)
    
    if category:
        query = query.filter(Feedback.category == category.value)
    if student_id:
        query = query.filter(Feedback.student_id == student_id)
    if start_date:
        query = query.filter(Feedback.created_at >= start_date)
    if end_date:
        query = query.filter(Feedback.created_at <= end_date)
    
    # Students can only view their own feedback
    if current_user.role == UserRole.STUDENT:
        student = db.query(Student).filter(Student.user_id == current_user.id).first()
        if student:
            query = query.filter(Feedback.student_id == student.id)
        else:
            return []
    
    feedback = query.order_by(Feedback.created_at.desc()).offset(skip).limit(limit).all()
    return feedback


@router.get("/stats")
def get_feedback_stats(
    category: Optional[SchemaFeedbackCategory] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    department_id: Optional[int] = None,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    query = db.query(Feedback)
    
    if category:
        query = query.filter(Feedback.category == category.value)
    if start_date:
        query = query.filter(Feedback.created_at >= start_date)
    if end_date:
        query = query.filter(Feedback.created_at <= end_date)
    
    # If faculty, filter by their department
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty:
            student_ids = db.query(Student.id).filter(Student.department_id == faculty.department_id).subquery()
            query = query.filter(Feedback.student_id.in_(student_ids))
    elif department_id:
        student_ids = db.query(Student.id).filter(Student.department_id == department_id).subquery()
        query = query.filter(Feedback.student_id.in_(student_ids))
    
    feedback_list = query.all()
    
    if not feedback_list:
        return {
            "total_feedback": 0,
            "sentiment_distribution": {"positive": 0, "neutral": 0, "negative": 0},
            "average_rating": 0,
            "category_stats": []
        }
    
    # Sentiment distribution
    sentiment_counts = {"positive": 0, "neutral": 0, "negative": 0}
    for f in feedback_list:
        if f.sentiment:
            sentiment_counts[f.sentiment] = sentiment_counts.get(f.sentiment, 0) + 1
    
    total = len(feedback_list)
    sentiment_pct = {
        k: round((v / total) * 100, 1) for k, v in sentiment_counts.items()
    }
    
    # Average rating
    avg_rating = sum(f.rating for f in feedback_list) / total
    
    # Category-wise stats
    category_stats = []
    for cat in SchemaFeedbackCategory:
        cat_feedback = [f for f in feedback_list if f.category == cat.value]
        if cat_feedback:
            cat_avg = sum(f.rating for f in cat_feedback) / len(cat_feedback)
            cat_sentiment = {"positive": 0, "neutral": 0, "negative": 0}
            for f in cat_feedback:
                if f.sentiment:
                    cat_sentiment[f.sentiment] = cat_sentiment.get(f.sentiment, 0) + 1
            category_stats.append({
                "category": cat.value,
                "total": len(cat_feedback),
                "average_rating": round(cat_avg, 2),
                "positive": cat_sentiment["positive"],
                "neutral": cat_sentiment["neutral"],
                "negative": cat_sentiment["negative"]
            })
    
    return {
        "total_feedback": total,
        "sentiment_distribution": {
            **sentiment_counts,
            **{f"{k}_pct": v for k, v in sentiment_pct.items()}
        },
        "average_rating": round(avg_rating, 2),
        "category_stats": category_stats
    }


@router.post("/analyze")
def analyze_feedback(
    category: Optional[SchemaFeedbackCategory] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    query = db.query(Feedback)
    
    if category:
        query = query.filter(Feedback.category == category.value)
    if start_date:
        query = query.filter(Feedback.created_at >= start_date)
    if end_date:
        query = query.filter(Feedback.created_at <= end_date)
    
    # If faculty, filter by their department
    if current_user.role == UserRole.FACULTY:
        faculty = db.query(Faculty).filter(Faculty.user_id == current_user.id).first()
        if faculty:
            student_ids = db.query(Student.id).filter(Student.department_id == faculty.department_id).subquery()
            query = query.filter(Feedback.student_id.in_(student_ids))
    
    feedback_list = query.all()
    
    if not feedback_list:
        return {"message": "No feedback to analyze"}
    
    # Prepare data for AI analysis
    feedback_texts = [f.comments for f in feedback_list if f.comments]
    categories = [f.category for f in feedback_list if f.comments]
    
    ai_service = get_ai_service(db)
    analysis = ai_service.analyze_feedback(current_user.id, feedback_texts, categories)
    
    # Update feedback records with AI analysis
    for f in feedback_list:
        if f.comments and not f.ai_analysis:
            # We could store individual analysis here
            pass
    
    db.commit()
    
    return analysis


@router.get("/{feedback_id}", response_model=FeedbackResponse)
def get_feedback_by_id(
    feedback_id: int,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    feedback = db.query(Feedback).filter(Feedback.id == feedback_id).first()
    if not feedback:
        raise HTTPException(status_code=404, detail="Feedback not found")
    return feedback


@router.put("/{feedback_id}", response_model=FeedbackResponse)
def update_feedback(
    feedback_id: int,
    feedback_update: FeedbackUpdate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    feedback = db.query(Feedback).filter(Feedback.id == feedback_id).first()
    if not feedback:
        raise HTTPException(status_code=404, detail="Feedback not found")
    
    update_data = feedback_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        if field == "category" and value:
            setattr(feedback, field, value.value)
        else:
            setattr(feedback, field, value)
    
    db.commit()
    db.refresh(feedback)
    return feedback


@router.delete("/{feedback_id}")
def delete_feedback(
    feedback_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    feedback = db.query(Feedback).filter(Feedback.id == feedback_id).first()
    if not feedback:
        raise HTTPException(status_code=404, detail="Feedback not found")
    
    db.delete(feedback)
    db.commit()
    return {"message": "Feedback deleted successfully"}