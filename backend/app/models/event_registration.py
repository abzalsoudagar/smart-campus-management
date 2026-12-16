"""Event Registration model"""

from typing import Optional
from sqlalchemy import String, ForeignKey, DateTime
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class EventRegistration(Base):
    """Student event registration"""

    __tablename__ = "event_registrations"

    event_id: Mapped[int] = mapped_column(ForeignKey("events.id", ondelete="CASCADE"), nullable=False)
    student_id: Mapped[int] = mapped_column(ForeignKey("students.id", ondelete="CASCADE"), nullable=False)
    registration_date: Mapped[DateTime] = mapped_column(DateTime, nullable=False)
    status: Mapped[str] = mapped_column(String(50), default="confirmed", nullable=False)  # confirmed, cancelled, attended
    attended: Mapped[bool] = mapped_column(default=False, nullable=False)

    # Relationships
    event: Mapped["Event"] = relationship("Event", back_populates="registrations")
    student: Mapped["Student"] = relationship("Student")

    def __repr__(self) -> str:
        return f"<EventRegistration(id={self.id}, event_id={self.event_id})>"
