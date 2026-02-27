from __future__ import annotations

from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.models.restaurant import Restaurant

router = APIRouter()


@router.get("/restaurants/search")
async def search_restaurants(
    q: str = Query(default="", max_length=120),
    vegetarian: bool | None = None,
    priceLevel: int | None = Query(default=None, ge=1, le=4),
    limit: int = Query(default=10, ge=1, le=50),
    db: AsyncSession = Depends(get_db),
):
    query = select(Restaurant).order_by(Restaurant.created_at.desc()).limit(limit)
    if q.strip():
        query = select(Restaurant).where(Restaurant.name.ilike(f"%{q.strip()}%")).limit(limit)
    if vegetarian is True:
        query = query.where(Restaurant.vegetarian_friendly.is_(True))
    if priceLevel is not None:
        query = query.where(Restaurant.price_level == priceLevel)

    rows = (await db.execute(query)).scalars().all()
    out = []
    for r in rows:
        out.append(
            {
                "id": r.id,
                "name": r.name,
                "cuisine": r.cuisine,
                "vegetarianFriendly": r.vegetarian_friendly,
                "priceLevel": r.price_level,
                "address": r.address,
                "lat": r.lat,
                "lng": r.lng,
                "rating": r.rating,
                "distanceKm": None,
            }
        )
    return {"items": out}

