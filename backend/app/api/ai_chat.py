from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel
from app.core.auth import get_current_active_user
from app.database.database import get_db
from app.database.models import AIMessage, AIConversation, User
from app.services.ai_service import get_ai_service
from datetime import datetime

router = APIRouter()


class ChatMessageRequest(BaseModel):
    message: str
    conversation_id: Optional[int] = None


class ChatMessageResponse(BaseModel):
    id: str
    role: str
    content: str
    aiGenerated: bool = False
    created_at: Optional[str] = None


@router.post("/chat", response_model=ChatMessageResponse)
def chat_with_ai(
    request: ChatMessageRequest,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # Get or create conversation
    conv_id = request.conversation_id
    if not conv_id:
        conv = AIConversation(user_id=current_user.id, title="New Conversation")
        db.add(conv)
        db.commit()
        db.refresh(conv)
        conv_id = conv.id

    # Save user message
    user_msg = AIMessage(
        conversation_id=conv_id,
        user_id=current_user.id,
        role="user",
        content=request.message,
        created_at=datetime.utcnow()
    )
    db.add(user_msg)
    db.commit()

    # Generate AI response
    ai_service = get_ai_service(db)
    ai_response = ai_service._call_ai(
        prompt=request.message,
        system_prompt="You are a helpful academic assistant for Smart Campus. Help faculty and students with questions about attendance, marks, assignments, study materials, and campus services."
    )

    # Save AI response
    ai_msg = AIMessage(
        conversation_id=conv_id,
        user_id=current_user.id,
        role="assistant",
        content=ai_response or "I'm sorry, I couldn't generate a response. Please try again.",
        created_at=datetime.utcnow()
    )
    db.add(ai_msg)
    db.commit()

    return ChatMessageResponse(
        id=str(ai_msg.id),
        role="assistant",
        content=ai_msg.content,
        aiGenerated=True,
        created_at=ai_msg.created_at.isoformat() if ai_msg.created_at else None
    )


@router.get("/chat/history", response_model=List[ChatMessageResponse])
def get_chat_history(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    messages = db.query(AIMessage).filter(
        AIMessage.user_id == current_user.id
    ).order_by(AIMessage.created_at.desc()).limit(50).all()

    return [
        ChatMessageResponse(
            id=str(m.id),
            role=m.role,
            content=m.content,
            aiGenerated=m.role == "assistant",
            created_at=m.created_at.isoformat() if m.created_at else None
        )
        for m in reversed(messages)
    ]


@router.delete("/chat/history")
def clear_chat_history(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    db.query(AIMessage).filter(AIMessage.user_id == current_user.id).delete()
    db.commit()
    return {"message": "Chat history cleared"}
