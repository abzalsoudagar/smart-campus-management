"""Attendance model"""

from typing import Optional
from sqlalchemy import String, ForeignKey, Date, Index
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class Attendance(Base):
    """Student attendance record"""

    __tablename__ = "attendance"

    student_id: Mapped[int] = mapped_column(ForeignKey("students.id", ondelete="CASCADE"), nullable=False)
    subject_id: Mapped[int] = mapped_column(ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False)
    faculty_id: Mapped[int] = mapped_column(ForeignKey("faculty.id", ondelete="CASCADE"), nullable=False)
    date: Mapped[Date] = mapped_column(Date, nullable=False, index=True)
    status: Mapped[str] = mapped_column(String(20), nullable=False)  # present, absent, late
    marked_at: Mapped[Optional[str]] = mapped_column(nullable=True)

    # Relationships
    student: Mapped["Student"] = relationship("Student")
    subject: Mapped["Subject"] = relationship("Subject", back_populates="attendance_records")
    faculty: Mapped["Faculty"] = relationship("Faculty")

    __table_args__ = (
        Index("ix_attendance_student_date", "student_id", "date"),
    )

    def __repr__(self) -> str:
        return f"<Attendance(student_id={self.student_id}, date={self.date}, status={self.status})>"
