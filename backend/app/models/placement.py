"""Placement model"""

from typing import Optional
from sqlalchemy import String, ForeignKey, Numeric, Date
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class Placement(Base):
    """Placement / job opportunity"""

    __tablename__ = "placements"

    company_name: Mapped[str] = mapped_column(String(200), nullable=False)
    role: Mapped[str] = mapped_column(String(200), nullable=False)
    package_lpa: Mapped[Optional[float]] = mapped_column(Numeric(6, 2), nullable=True)
    eligibility_cgpa: Mapped[Optional[float]] = mapped_column(Numeric(3, 2), nullable=True)
    branch_eligibility: Mapped[Optional[str]] = mapped_column(String(200), nullable=True)  # comma-separated
    apply_by: Mapped[Optional[Date]] = mapped_column(Date, nullable=True)
    status: Mapped[str] = mapped_column(String(50), default="open", nullable=False)  # open, closed, upcoming
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    logo_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)

    def __repr__(self) -> str:
        return f"<Placement(company={self.company_name})>"
