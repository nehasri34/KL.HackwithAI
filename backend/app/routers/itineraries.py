from __future__ import annotations

from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.models.itinerary import Itinerary
from app.services.itinerary import quick_itinerary

router = APIRouter()


def _uuid() -> str:
    import uuid

    return uuid.uuid4().hex


class GenerateItineraryRequest(BaseModel):
    userId: str = Field(min_length=2)
    location: str = Field(min_length=2)
    range: str = Field(default="day")  # day|week|month
    budget: float | None = None
    interests: list[str] = []
    travelStyle: str | None = None


class GenerateItineraryResponse(BaseModel):
    itineraryId: str
    plan: dict


@router.post("/itineraries/generate", response_model=GenerateItineraryResponse)
async def generate(req: GenerateItineraryRequest, db: AsyncSession = Depends(get_db)):
    plan = quick_itinerary(
        location=req.location,
        range=req.range,
        budget=req.budget,
        interests=req.interests,
        travel_style=req.travelStyle,
        weather_hint=None,
    )

    itinerary = Itinerary(
        id=_uuid(),
        user_id=req.userId,
        location=req.location,
        range=req.range,
        budget=req.budget,
        interests=req.interests,
        travel_style=req.travelStyle,
        plan=plan,
    )
    db.add(itinerary)
    await db.commit()

    return GenerateItineraryResponse(itineraryId=itinerary.id, plan=plan)

