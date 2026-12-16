"""Enrollment model - student subject enrollment"""

from typing import Optional
from sqlalchemy import ForeignKey, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class Enrollment(Base):
    """Student enrollment in a subject"""

    __tablename__ = "enrollments"

    student_id: Mapped[int] = mapped_column(ForeignKey("students.id", ondelete="CASCADE"), nullable=False)
    subject_id: Mapped[int] = mapped_column(ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False)
    semester_id: Mapped[int] = mapped_column(ForeignKey("semesters.id", ondelete="CASCADE"), nullable=False)
    enrolled_at: Mapped[Optional[str]] = mapped_column(nullable=True)

    # Relationships
    student: Mapped["Student"] = relationship("Student", back_populates="enrollments")
    subject: Mapped["Subject"] = relationship("Subject", back_populates="enrollments")
    semester: Mapped["Semester"] = relationship("Semester", back_populates="enrollments")

    __table_args__ = (
        UniqueConstraint("student_id", "subject_id", "semester_id", name="uq_student_subject_semester"),
    )

    def __repr__(self) -> str:
        return f"<Enrollment(student_id={self.student_id}, subject_id={self.subject_id})>"
