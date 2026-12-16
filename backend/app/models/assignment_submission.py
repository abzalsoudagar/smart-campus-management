"""Assignment Submission model"""

from typing import Optional
from sqlalchemy import String, ForeignKey, Text, DateTime
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class AssignmentSubmission(Base):
    """Student assignment submission"""

    __tablename__ = "assignment_submissions"

    assignment_id: Mapped[int] = mapped_column(
        ForeignKey("assignments.id", ondelete="CASCADE"), nullable=False
    )
    student_id: Mapped[int] = mapped_column(
        ForeignKey("students.id", ondelete="CASCADE"), nullable=False
    )
    submission_text: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    file_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)
    submitted_at: Mapped[DateTime] = mapped_column(DateTime, nullable=False)
    marks_obtained: Mapped[Optional[float]] = mapped_column(nullable=True)
    feedback: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    evaluated_by: Mapped[Optional[int]] = mapped_column(ForeignKey("faculty.id"), nullable=True)
    evaluated_at: Mapped[Optional[DateTime]] = mapped_column(nullable=True)

    # Relationships
    assignment: Mapped["Assignment"] = relationship("Assignment", back_populates="submissions")
    student: Mapped["Student"] = relationship("Student")
    evaluator: Mapped[Optional["Faculty"]] = relationship("Faculty")

    def __repr__(self) -> str:
        return f"<AssignmentSubmission(id={self.id}, student_id={self.student_id})>"
