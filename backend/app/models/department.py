"""Department model"""

from typing import Optional, List
from sqlalchemy import String, Text, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class Department(Base):
    """Academic department"""

    __tablename__ = "departments"

    name: Mapped[str] = mapped_column(String(200), nullable=False)
    code: Mapped[str] = mapped_column(String(20), unique=True, index=True, nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    head_of_department_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("faculty.id"), nullable=True
    )

    # Relationships
    students: Mapped[List["Student"]] = relationship("Student", back_populates="department")
    faculty: Mapped[List["Faculty"]] = relationship("Faculty", back_populates="department")
    courses: Mapped[List["Course"]] = relationship("Course", back_populates="department")
    head_of_department: Mapped[Optional["Faculty"]] = relationship(
        "Faculty", foreign_keys=[head_of_department_id]
    )

    def __repr__(self) -> str:
        return f"<Department(code={self.code})>"
