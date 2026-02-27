from __future__ import annotations

from datetime import datetime

from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.models.place import Place
from app.services.crowd import crowd_prediction

router = APIRouter()


@router.get("/places/search")
async def search_places(
    q: str = Query(default="", max_length=120),
    limit: int = Query(default=10, ge=1, le=50),
    db: AsyncSession = Depends(get_db),
):
    query = select(Place).order_by(Place.created_at.desc()).limit(limit)
    if q.strip():
        query = select(Place).where(Place.name.ilike(f"%{q.strip()}%")).limit(limit)

    rows = (await db.execute(query)).scalars().all()
    now = datetime.now()
    out = []
    for p in rows:
        sig = crowd_prediction(p.category, now=now)
        out.append(
            {
                "id": p.id,
                "name": p.name,
                "category": p.category,
                "address": p.address,
                "lat": p.lat,
                "lng": p.lng,
                "rating": p.rating,
                "popularityScore": sig.popularity_score,
                "crowdPrediction": sig.level,
                "bestVisitingTime": sig.best_time,
                "rushHourWarning": sig.rush_hour_warning,
                "estimatedVisitDurationMins": 90,
                "nearbyAttractions": (p.raw or {}).get("nearbyAttractions", []),
            }
        )
    return {"items": out}

