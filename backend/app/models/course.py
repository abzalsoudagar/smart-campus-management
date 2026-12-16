"""Course model"""

from typing import Optional, List
from sqlalchemy import String, Integer, ForeignKey, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class Course(Base):
    """Academic course (e.g., B.Tech CSE)"""

    __tablename__ = "courses"

    name: Mapped[str] = mapped_column(String(200), nullable=False)
    code: Mapped[str] = mapped_column(String(50), unique=True, index=True, nullable=False)
    department_id: Mapped[int] = mapped_column(ForeignKey("departments.id"), nullable=False)
    duration_years: Mapped[int] = mapped_column(Integer, default=4, nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    # Relationships
    department: Mapped["Department"] = relationship("Department", back_populates="courses")
    students: Mapped[List["Student"]] = relationship("Student", back_populates="course")
    subjects: Mapped[List["Subject"]] = relationship("Subject", back_populates="course")

    def __repr__(self) -> str:
        return f"<Course(code={self.code})>"
