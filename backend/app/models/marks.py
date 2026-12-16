"""Marks model"""

from typing import Optional
from sqlalchemy import String, ForeignKey, Numeric, Date, Index
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class Marks(Base):
    """Student marks record"""

    __tablename__ = "marks"

    student_id: Mapped[int] = mapped_column(ForeignKey("students.id", ondelete="CASCADE"), nullable=False)
    subject_id: Mapped[int] = mapped_column(ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False)
    faculty_id: Mapped[int] = mapped_column(ForeignKey("faculty.id", ondelete="CASCADE"), nullable=False)
    exam_type: Mapped[str] = mapped_column(String(50), nullable=False)  # internal, external, assignment, quiz
    marks_obtained: Mapped[float] = mapped_column(Numeric(5, 2), nullable=False)
    max_marks: Mapped[float] = mapped_column(Numeric(5, 2), nullable=False)
    exam_date: Mapped[Date] = mapped_column(Date, nullable=False)
    created_at: Mapped[Optional[str]] = mapped_column(nullable=True)
    updated_at: Mapped[Optional[str]] = mapped_column(nullable=True)

    # Relationships
    student: Mapped["Student"] = relationship("Student")
    subject: Mapped["Subject"] = relationship("Subject", back_populates="marks_records")
    faculty: Mapped["Faculty"] = relationship("Faculty")

    __table_args__ = (
        Index("ix_marks_student_subject", "student_id", "subject_id"),
    )

    def __repr__(self) -> str:
        return f"<Marks(student_id={self.student_id}, subject_id={self.subject_id}, exam_type={self.exam_type})>"
