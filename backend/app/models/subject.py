"""Subject model"""

from typing import Optional, List
from sqlalchemy import String, Integer, ForeignKey, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class Subject(Base):
    """Academic subject"""

    __tablename__ = "subjects"

    name: Mapped[str] = mapped_column(String(200), nullable=False)
    code: Mapped[str] = mapped_column(String(50), unique=True, index=True, nullable=False)
    course_id: Mapped[int] = mapped_column(ForeignKey("courses.id"), nullable=False)
    semester: Mapped[int] = mapped_column(Integer, nullable=False)
    credits: Mapped[int] = mapped_column(Integer, default=4, nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    # Relationships
    course: Mapped["Course"] = relationship("Course", back_populates="subjects")
    enrollments: Mapped[List["Enrollment"]] = relationship("Enrollment", back_populates="subject")
    attendance_records: Mapped[List["Attendance"]] = relationship("Attendance", back_populates="subject")
    marks_records: Mapped[List["Marks"]] = relationship("Marks", back_populates="subject")

    def __repr__(self) -> str:
        return f"<Subject(code={self.code})>"
