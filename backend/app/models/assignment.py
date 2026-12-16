"""Assignment model"""

from typing import Optional, List
from sqlalchemy import String, ForeignKey, Text, DateTime
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class Assignment(Base):
    """Assignment created by faculty"""

    __tablename__ = "assignments"

    title: Mapped[str] = mapped_column(String(200), nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    subject_id: Mapped[int] = mapped_column(ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False)
    faculty_id: Mapped[int] = mapped_column(ForeignKey("faculty.id", ondelete="CASCADE"), nullable=False)
    semester_id: Mapped[int] = mapped_column(ForeignKey("semesters.id", ondelete="CASCADE"), nullable=False)
    due_date: Mapped[DateTime] = mapped_column(DateTime, nullable=False)
    max_marks: Mapped[Optional[float]] = mapped_column(nullable=True)
    instructions: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    # Relationships
    subject: Mapped["Subject"] = relationship("Subject")
    faculty: Mapped["Faculty"] = relationship("Faculty")
    semester: Mapped["Semester"] = relationship("Semester")
    submissions: Mapped[List["AssignmentSubmission"]] = relationship(
        "AssignmentSubmission", back_populates="assignment", cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:
        return f"<Assignment(title={self.title})>"
