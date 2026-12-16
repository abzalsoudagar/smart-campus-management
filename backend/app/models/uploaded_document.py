"""Uploaded Document model"""

from typing import Optional
from sqlalchemy import String, ForeignKey, Text, DateTime, Integer
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base


class UploadedDocument(Base):
    """Uploaded document record"""

    __tablename__ = "uploaded_documents"

    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    filename: Mapped[str] = mapped_column(String(255), nullable=False)
    original_filename: Mapped[str] = mapped_column(String(255), nullable=False)
    file_path: Mapped[str] = mapped_column(String(500), nullable=False)
    file_size: Mapped[int] = mapped_column(Integer, nullable=False)
    mime_type: Mapped[str] = mapped_column(String(100), nullable=False)
    uploaded_at: Mapped[DateTime] = mapped_column(DateTime, nullable=False)

    def __repr__(self) -> str:
        return f"<UploadedDocument(filename={self.filename})>"
