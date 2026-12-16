"""Study Material model"""

from typing import Optional
from sqlalchemy import String, ForeignKey, Text, DateTime
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class StudyMaterial(Base):
    """Study material uploaded by faculty"""

    __tablename__ = "study_materials"

    title: Mapped[str] = mapped_column(String(200), nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    file_url: Mapped[str] = mapped_column(String(500), nullable=False)
    file_type: Mapped[str] = mapped_column(String(50), nullable=False)  # pdf, docx, ppt, etc.
    subject_id: Mapped[int] = mapped_column(ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False)
    faculty_id: Mapped[int] = mapped_column(ForeignKey("faculty.id", ondelete="CASCADE"), nullable=False)
    semester_id: Mapped[int] = mapped_column(ForeignKey("semesters.id", ondelete="CASCADE"), nullable=False)
    is_published: Mapped[bool] = mapped_column(default=True, nullable=False)
    uploaded_at: Mapped[DateTime] = mapped_column(DateTime, nullable=False)

    # Relationships
    subject: Mapped["Subject"] = relationship("Subject")
    faculty: Mapped["Faculty"] = relationship("Faculty")
    semester: Mapped["Semester"] = relationship("Semester")

    def __repr__(self) -> str:
        return f"<StudyMaterial(title={self.title})>"
