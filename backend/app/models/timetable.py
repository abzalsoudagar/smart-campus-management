"""Timetable model"""

from typing import Optional
from sqlalchemy import String, ForeignKey, DateTime
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class Timetable(Base):
    """Class timetable entry"""

    __tablename__ = "timetables"

    day: Mapped[str] = mapped_column(String(20), nullable=False)  # Monday, Tuesday, etc.
    subject_id: Mapped[int] = mapped_column(ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False)
    faculty_id: Mapped[int] = mapped_column(ForeignKey("faculty.id", ondelete="CASCADE"), nullable=False)
    classroom: Mapped[str] = mapped_column(String(100), nullable=False)
    start_time: Mapped[str] = mapped_column(String(20), nullable=False)  # HH:MM
    end_time: Mapped[str] = mapped_column(String(20), nullable=False)
    semester_id: Mapped[int] = mapped_column(ForeignKey("semesters.id", ondelete="CASCADE"), nullable=False)
    section: Mapped[Optional[str]] = mapped_column(String(20), nullable=True)

    # Relationships
    subject: Mapped["Subject"] = relationship("Subject")
    faculty: Mapped["Faculty"] = relationship("Faculty")
    semester: Mapped["Semester"] = relationship("Semester")

    def __repr__(self) -> str:
        return f"<Timetable(day={self.day}, subject_id={self.subject_id})>"
