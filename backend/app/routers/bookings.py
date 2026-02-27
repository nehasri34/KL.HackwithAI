from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.models.booking import Booking

router = APIRouter()


def _uuid() -> str:
    import uuid

    return uuid.uuid4().hex


class CreateBookingRequest(BaseModel):
    userId: str = Field(min_length=2)
    providerId: str | None = None
    kind: str = Field(pattern="^(taxi|restaurant|tour_guide)$")
    title: str = Field(min_length=2, max_length=300)
    whenIso: str | None = None
    details: dict = {}


class BookingOut(BaseModel):
    id: str
    userId: str
    providerId: str | None
    kind: str
    title: str
    whenIso: str | None
    status: str
    details: dict


@router.post("/bookings", response_model=BookingOut)
async def create_booking(req: CreateBookingRequest, db: AsyncSession = Depends(get_db)):
    b = Booking(
        id=_uuid(),
        user_id=req.userId,
        provider_id=req.providerId,
        kind=req.kind,
        title=req.title,
        when_iso=req.whenIso,
        status="pending",
        details=req.details or {},
    )
    db.add(b)
    await db.commit()
    return BookingOut(
        id=b.id,
        userId=b.user_id,
        providerId=b.provider_id,
        kind=b.kind,
        title=b.title,
        whenIso=b.when_iso,
        status=b.status,
        details=b.details,
    )


@router.get("/bookings")
async def list_bookings(userId: str, db: AsyncSession = Depends(get_db)):
    q = select(Booking).where(Booking.user_id == userId).order_by(Booking.created_at.desc())
    rows = (await db.execute(q)).scalars().all()
    return {
        "items": [
            {
                "id": b.id,
                "userId": b.user_id,
                "providerId": b.provider_id,
                "kind": b.kind,
                "title": b.title,
                "whenIso": b.when_iso,
                "status": b.status,
                "details": b.details,
            }
            for b in rows
        ]
    }


class UpdateBookingStatusRequest(BaseModel):
    status: str = Field(pattern="^(accepted|rejected|pending)$")


@router.patch("/bookings/{booking_id}")
async def update_booking_status(
    booking_id: str, req: UpdateBookingStatusRequest, db: AsyncSession = Depends(get_db)
):
    b = await db.get(Booking, booking_id)
    if not b:
        raise HTTPException(status_code=404, detail="Booking not found")
    b.status = req.status
    await db.commit()
    return {"ok": True, "id": b.id, "status": b.status}

