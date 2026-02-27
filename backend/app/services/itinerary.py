from __future__ import annotations

from datetime import datetime, timedelta


def quick_itinerary(
    *,
    location: str,
    range: str,
    budget: float | None,
    interests: list[str],
    travel_style: str | None,
    weather_hint: str | None = None,
) -> dict:
    """
    Deterministic itinerary generator used when LLM is unavailable.
    Produces a structured plan compatible with the UI.
    """
    range = range or "day"
    days = {"day": 1, "week": 7, "month": 30}.get(range, 1)

    start = datetime.now().date()
    plan_days: list[dict] = []
    for i in range(days):
        d = start + timedelta(days=i)
        plan_days.append(
            {
                "date": d.isoformat(),
                "title": f"Day {i+1} in {location}",
                "slots": [
                    {
                        "time": "08:30",
                        "title": "Breakfast",
                        "type": "food",
                        "notes": "Choose a highly rated local spot; go early to avoid crowds.",
                    },
                    {
                        "time": "10:00",
                        "title": "Top attraction (best hours)",
                        "type": "place",
                        "notes": "Prioritize cultural highlights in the morning.",
                    },
                    {
                        "time": "13:00",
                        "title": "Lunch nearby",
                        "type": "food",
                        "notes": "Pick cuisine matching your preferences.",
                    },
                    {
                        "time": "15:30",
                        "title": "Flexible activity",
                        "type": "place",
                        "notes": "Museum / shopping depending on interests; avoid peak hours.",
                    },
                    {
                        "time": "18:30",
                        "title": "Sunset point + dinner",
                        "type": "food",
                        "notes": "Reserve a restaurant if it's a weekend.",
                    },
                ],
                "transport": [
                    {"mode": "walk", "hint": "Short hops in dense areas."},
                    {"mode": "taxi", "hint": "Use taxis during heat/rain or long distances."},
                ],
                "best_hours": "08:00–11:30 and 17:00–20:00",
            }
        )

    return {
        "meta": {
            "location": location,
            "range": range,
            "budget": budget,
            "interests": interests,
            "travel_style": travel_style,
            "weather_hint": weather_hint,
            "generated_by": "mock",
        },
        "days": plan_days,
    }

