"""AI Usage Log model"""

from typing import Optional
from sqlalchemy import String, ForeignKey, Integer, DateTime
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base


class AIUsageLog(Base):
    """AI service usage log for auditing"""

    __tablename__ = "ai_usage_logs"

    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    module: Mapped[str] = mapped_column(String(100), nullable=False)
    action: Mapped[str] = mapped_column(String(100), nullable=False)
    input_tokens: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    output_tokens: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    status: Mapped[str] = mapped_column(String(50), nullable=False)
    error_message: Mapped[Optional[str]] = mapped_column(nullable=True)
    created_at: Mapped[DateTime] = mapped_column(DateTime, nullable=False)

    from sqlalchemy import DateTime

    def __repr__(self) -> str:
        return f"<AIUsageLog(id={self.id}, module={self.module})>"
