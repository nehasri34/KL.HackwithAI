from __future__ import annotations

from datetime import datetime

from sqlalchemy import DateTime, JSON, String
from sqlalchemy.orm import Mapped, mapped_column

from app.models.base import Base


class Itinerary(Base):
    __tablename__ = "itineraries"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    user_id: Mapped[str] = mapped_column(String(64), index=True)

    location: Mapped[str] = mapped_column(String(200))
    range: Mapped[str] = mapped_column(String(16))  # day | week | month
    budget: Mapped[float | None] = mapped_column(nullable=True)
    interests: Mapped[list[str]] = mapped_column(JSON, default=list)
    travel_style: Mapped[str | None] = mapped_column(String(32), nullable=True)

    # Full structured itinerary in JSON (days, time slots, transport, food, etc.)
    plan: Mapped[dict] = mapped_column(JSON, default=dict)

    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow)

