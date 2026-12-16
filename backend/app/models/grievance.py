"""Grievance model"""

from typing import Optional
from sqlalchemy import String, ForeignKey, Text, DateTime
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class Grievance(Base):
    """Student grievance/complaint"""

    __tablename__ = "grievances"

    student_id: Mapped[int] = mapped_column(ForeignKey("students.id", ondelete="CASCADE"), nullable=False)
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    category: Mapped[str] = mapped_column(String(100), nullable=False)
    status: Mapped[str] = mapped_column(String(50), default="open", nullable=False)  # open, in_progress, resolved, rejected
    priority: Mapped[str] = mapped_column(String(20), default="medium", nullable=False)  # low, medium, high
    department_id: Mapped[Optional[int]] = mapped_column(ForeignKey("departments.id"), nullable=True)
    assigned_to: Mapped[Optional[int]] = mapped_column(ForeignKey("faculty.id"), nullable=True)
    resolution_notes: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    created_at: Mapped[DateTime] = mapped_column(DateTime, nullable=False)
    updated_at: Mapped[Optional[DateTime]] = mapped_column(nullable=True)

    # Relationships
    student: Mapped["Student"] = relationship("Student")
    department: Mapped[Optional["Department"]] = relationship("Department")
    assignee: Mapped[Optional["Faculty"]] = relationship("Faculty")

    def __repr__(self) -> str:
        return f"<Grievance(id={self.id}, title={self.title})>"
