"""Resource Booking model"""

from typing import Optional
from sqlalchemy import String, ForeignKey, DateTime, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class ResourceBooking(Base):
    """Resource booking record"""

    __tablename__ = "resource_bookings"

    resource_id: Mapped[int] = mapped_column(ForeignKey("resources.id", ondelete="CASCADE"), nullable=False)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    booking_date: Mapped[DateTime] = mapped_column(DateTime, nullable=False)
    start_time: Mapped[str] = mapped_column(String(20), nullable=False)
    end_time: Mapped[str] = mapped_column(String(20), nullable=False)
    purpose: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    status: Mapped[str] = mapped_column(String(50), default="pending", nullable=False)  # pending, approved, rejected, cancelled
    created_at: Mapped[DateTime] = mapped_column(DateTime, nullable=False)

    # Relationships
    resource: Mapped["Resource"] = relationship("Resource", back_populates="bookings")
    user: Mapped["User"] = relationship("User")

    def __repr__(self) -> str:
        return f"<ResourceBooking(id={self.id}, resource_id={self.resource_id})>"
