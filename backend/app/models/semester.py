"""Semester model"""

from typing import Optional, List
from sqlalchemy import String, Integer, ForeignKey, Date
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class Semester(Base):
    """Academic semester"""

    __tablename__ = "semesters"

    name: Mapped[str] = mapped_column(String(50), nullable=False)  # e.g., "Semester 5"
    number: Mapped[int] = mapped_column(Integer, nullable=False)
    course_id: Mapped[int] = mapped_column(ForeignKey("courses.id"), nullable=False)
    start_date: Mapped[Optional[Date]] = mapped_column(Date, nullable=True)
    end_date: Mapped[Optional[Date]] = mapped_column(Date, nullable=True)
    is_active: Mapped[bool] = mapped_column(default=False, nullable=False)

    # Relationships
    course: Mapped["Course"] = relationship("Course")
    enrollments: Mapped[List["Enrollment"]] = relationship("Enrollment", back_populates="semester")

    def __repr__(self) -> str:
        return f"<Semester(name={self.name})>"
