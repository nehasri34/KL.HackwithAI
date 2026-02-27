from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime


@dataclass(frozen=True)
class CrowdSignal:
    level: str  # Low | Medium | High
    best_time: str
    popularity_score: int
    rush_hour_warning: str | None = None


def crowd_prediction(place_category: str, now: datetime | None = None) -> CrowdSignal:
    """
    Heuristic crowd model (hackathon-grade but deterministic):
    - Weekend + midday = higher
    - Attractions busier than parks; nightlife busier late
    - Rush hour warning around commute times
    """
    now = now or datetime.now()
    dow = now.weekday()  # 0=Mon
    hour = now.hour
    weekend = dow >= 5

    category = (place_category or "attraction").lower()
    base = 55
    if category in {"attraction", "culture", "museum", "shopping"}:
        base += 18
    if category in {"nature", "park"}:
        base -= 8
    if category in {"nightlife"}:
        base += 10

    if weekend:
        base += 12

    # time of day
    if 11 <= hour <= 15:
        base += 14
    if 16 <= hour <= 19:
        base += 10
    if hour <= 8:
        base -= 8

    score = max(1, min(100, base))

    if score >= 78:
        level = "High"
    elif score >= 55:
        level = "Medium"
    else:
        level = "Low"

    best_time = "08:00–10:30" if level in {"High", "Medium"} else "11:00–15:00"
    if category == "nightlife":
        best_time = "20:00–23:00"

    rush = None
    if 8 <= hour <= 10 or 17 <= hour <= 19:
        rush = "Rush hour: expect slower traffic and longer taxis."

    return CrowdSignal(level=level, best_time=best_time, popularity_score=score, rush_hour_warning=rush)


