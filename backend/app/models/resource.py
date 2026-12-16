"""Resource model"""

from typing import Optional, List
from sqlalchemy import String, ForeignKey, Text, Boolean, Integer
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class Resource(Base):
    """Campus resource (classroom, lab, equipment, etc.)"""

    __tablename__ = "resources"

    name: Mapped[str] = mapped_column(String(200), nullable=False)
    resource_type: Mapped[str] = mapped_column(String(50), nullable=False)  # classroom, laboratory, equipment, seminar_hall
    location: Mapped[Optional[str]] = mapped_column(String(200), nullable=True)
    capacity: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    is_available: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    specifications: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    # Relationships
    bookings: Mapped[List["ResourceBooking"]] = relationship(
        "ResourceBooking", back_populates="resource", cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:
        return f"<Resource(name={self.name})>"
