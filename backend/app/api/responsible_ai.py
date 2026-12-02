from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import date, datetime
from app.core.auth import get_current_active_user, require_admin
from app.database.database import get_db
from app.database.models import AIUsageLog, User, UserRole
from app.schemas.schemas import AIUsageLogResponse

router = APIRouter(prefix="/responsible-ai", tags=["Responsible AI Usage"])


@router.get("/guidelines")
def get_ai_guidelines():
    return {
        "guidelines": [
            {
                "id": "1",
                "title": "Human Verification Required",
                "description": "All AI-generated content must be reviewed and verified by a human before official use or publication."
            },
            {
                "id": "2",
                "title": "Data Privacy Protection",
                "description": "Never input sensitive personal information (student IDs, grades, contact details) into AI systems. Use anonymized data only."
            },
            {
                "id": "3",
                "title": "Bias Awareness",
                "description": "Be aware that AI models may contain biases. Review outputs for fairness across gender, ethnicity, and other protected characteristics."
            },
            {
                "id": "4",
                "title": "Transparency",
                "description": "Clearly label AI-generated content. Users should know when they are interacting with AI-generated material."
            },
            {
                "id": "5",
                "title": "Academic Integrity",
                "description": "AI-generated content should supplement, not replace, original academic work. Follow institutional academic integrity policies."
            },
            {
                "id": "6",
                "title": "Error Reporting",
                "description": "Report incorrect or harmful AI-generated outputs through the designated reporting mechanism."
            },
            {
                "id": "7",
                "title": "Access Control",
                "description": "Role-based access ensures only authorized users can generate specific types of content."
            },
            {
                "id": "8",
                "title": "Audit Trail",
                "description": "All AI usage is logged for accountability and compliance purposes."
            }
        ],
        "disclaimer": "AI-generated content in this system is provided as a draft assistance tool. All outputs require human review, verification, and approval before official use. GM University is not responsible for any inaccuracies in AI-generated content.",
        "last_updated": "2024-01-15",
        "version": "1.0"
    }


@router.post("/report-issue")
def report_ai_issue(
    report: dict,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # In a real implementation, this would create a ticket/issue in a tracking system
    # For now, we'll log it
    issue_type = report.get("issue_type", "general")
    description = report.get("description", "")
    content_id = report.get("content_id")
    
    # Log the report
    log = AIUsageLog(
        user_id=current_user.id,
        module="responsible_ai",
        action="report_issue",
        status="success",
        error_message=f"Issue reported: {issue_type} - {description}"
    )
    db.add(log)
    db.commit()
    
    return {
        "message": "Issue reported successfully. Our team will review it.",
        "reference_id": log.id
    }


@router.get("/usage-logs", response_model=List[AIUsageLogResponse])
def get_ai_usage_logs(
    skip: int = 0,
    limit: int = 100,
    user_id: Optional[int] = None,
    module: Optional[str] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    query = db.query(AIUsageLog)
    
    if user_id:
        query = query.filter(AIUsageLog.user_id == user_id)
    if module:
        query = query.filter(AIUsageLog.module == module)
    if start_date:
        query = query.filter(AIUsageLog.created_at >= start_date)
    if end_date:
        query = query.filter(AIUsageLog.created_at <= end_date)
    
    logs = query.order_by(AIUsageLog.created_at.desc()).offset(skip).limit(limit).all()
    return logs


@router.get("/usage-stats")
def get_ai_usage_stats(
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    query = db.query(AIUsageLog)
    
    if start_date:
        query = query.filter(AIUsageLog.created_at >= start_date)
    if end_date:
        query = query.filter(AIUsageLog.created_at <= end_date)
    
    logs = query.all()
    
    total_requests = len(logs)
    successful = sum(1 for l in logs if l.status == "success")
    failed = sum(1 for l in logs if l.status == "error")
    total_input_tokens = sum(l.input_tokens or 0 for l in logs)
    total_output_tokens = sum(l.output_tokens or 0 for l in logs)
    
    by_module = {}
    for log in logs:
        if log.module not in by_module:
            by_module[log.module] = {"requests": 0, "success": 0, "errors": 0}
        by_module[log.module]["requests"] += 1
        if log.status == "success":
            by_module[log.module]["success"] += 1
        else:
            by_module[log.module]["errors"] += 1
    
    by_action = {}
    for log in logs:
        if log.action not in by_action:
            by_action[log.action] = {"requests": 0, "success": 0, "errors": 0}
        by_action[log.action]["requests"] += 1
        if log.status == "success":
            by_action[log.action]["success"] += 1
        else:
            by_action[log.action]["errors"] += 1
    
    return {
        "total_requests": total_requests,
        "successful_requests": successful,
        "failed_requests": failed,
        "success_rate": round(successful / total_requests * 100, 1) if total_requests > 0 else 0,
        "total_input_tokens": total_input_tokens,
        "total_output_tokens": total_output_tokens,
        "by_module": by_module,
        "by_action": by_action
    }


@router.get("/data-protection")
def get_data_protection_info():
    return {
        "data_handling": {
            "student_data": "Student personal information is never sent to AI services. Only anonymized, aggregated data is used for analysis.",
            "feedback_analysis": "Feedback text is analyzed for sentiment and topics without storing personally identifiable information.",
            "career_guidance": "Career profiles use interests and skills only. No grades, IDs, or sensitive data is shared.",
            "content_generation": "Generated content is based on topics and descriptions provided by authorized faculty/admin only."
        },
        "retention_policy": {
            "ai_logs": "AI usage logs are retained for 1 year for audit purposes.",
            "generated_content": "Saved generated content is retained until manually deleted by the user.",
            "feedback_data": "Feedback data is retained as per institutional data retention policy."
        },
        "user_rights": {
            "access": "Users can request access to their data and AI interaction logs.",
            "deletion": "Users can request deletion of their generated content and career profiles.",
            "correction": "Users can report and request correction of inaccurate AI-generated content about them."
        },
        "compliance": "This system complies with institutional data protection policies and applicable regulations."
    }