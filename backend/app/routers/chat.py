from __future__ import annotations

from datetime import datetime

from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.models.chat import ChatHistory
from app.models.user import User
from app.schemas.chat import ChatRequest, ChatResponse
from app.services.lang import detect_lang
from app.services.llm import llm

router = APIRouter()


def _now_iso() -> str:
    return datetime.utcnow().isoformat() + "Z"


def _uuid() -> str:
    import uuid

    return uuid.uuid4().hex


SYSTEM_PROMPT = """You are TRAVELGENIE AI, a multilingual hotel concierge.

Goals:
- Detect user's language and respond in the same language.
- Provide concise, structured travel advice.
- When user asks for itinerary: output a JSON-like structured plan with time slots, transport, food.
- When user asks to book something: propose a booking summary and ask for confirmation.
- Use crowd prediction heuristics (Low/Medium/High) and best visiting time guidance.
- Be honest: if live API data is unavailable, say you're using estimated data.
"""


@router.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest, db: AsyncSession = Depends(get_db)) -> ChatResponse:
    conversation_id = req.conversationId or _uuid()
    user_id = req.userId
    text = req.message.strip()

    detected = detect_lang(text)

    # Ensure user exists
    u = await db.get(User, user_id)
    if not u:
        db.add(User(id=user_id, preferred_language=None))
        await db.commit()

    db.add(
        ChatHistory(
            id=_uuid(),
            conversation_id=conversation_id,
            user_id=user_id,
            role="user",
            language=detected,
            content=text,
        )
    )
    await db.commit()

    # Fetch last few messages for context
    history_q = (
        select(ChatHistory)
        .where(ChatHistory.conversation_id == conversation_id)
        .order_by(ChatHistory.created_at.desc())
        .limit(16)
    )
    rows = (await db.execute(history_q)).scalars().all()
    rows = list(reversed(rows))

    suggestions: list[str] = []

    if llm.enabled:
        messages = [{"role": "system", "content": SYSTEM_PROMPT}]
        for h in rows:
            messages.append({"role": h.role, "content": h.content})
        reply = await llm.chat(messages)
    else:
        # Mock concierge for demo when no API keys configured
        lower = text.lower()
        if any(k in lower for k in ["1 day", "one day", "day plan", "itinerary", "week", "month", "ప్లాన్", "योजना"]):
            reply = (
                "Here’s a structured itinerary draft (estimated). Tell me your hotel area and must-see places, "
                "and I’ll optimize for crowds + weather.\n\n"
                "- Morning (08:30): Breakfast (nearby)\n"
                "- 10:00: Top attraction (best hours)\n"
                "- 13:00: Lunch nearby\n"
                "- 15:30: Museum / shopping (avoid peak)\n"
                "- 18:30: Sunset + dinner reservation\n\n"
                "Want 1 day / 1 week / 1 month?"
            )
            suggestions = [
                "Generate a 1 day plan for my location under $100",
                "Generate a 1 week itinerary (culture + food)",
                "Optimize this plan for crowds and rush hour",
            ]
        elif "restaurant" in lower or "food" in lower or "vegan" in lower or "vegetarian" in lower:
            reply = (
                "I can recommend restaurants near you. Share your cuisine preference + vegetarian + price range.\n\n"
                "Example: “vegetarian, South Indian, mid-range”"
            )
            suggestions = [
                "Show vegetarian restaurants within 3 km",
                "Filter cuisine: local street food, budget",
                "Add top pick to my itinerary for tonight",
            ]
        elif "taxi" in lower or "cab" in lower:
            reply = (
                "I can book a taxi. Please confirm:\n"
                "- Pickup: hotel / current location\n"
                "- Drop: destination\n"
                "- Time: (ISO or human time)\n"
                "- Passengers: 1–4\n\n"
                "Reply “confirm” once ready."
            )
            suggestions = ["Book a taxi tomorrow 09:00 from my hotel to the main attraction"]
        else:
            reply = (
                "Tell me your destination + budget + interests (food/culture/adventure/shopping) and travel style "
                "(luxury/budget/family/solo). I’ll create an itinerary, predict crowds, and book services."
            )
            suggestions = [
                "Plan a 1 day itinerary: culture + food, budget",
                "Predict crowds for top attractions today",
                "Find restaurants: vegetarian, highly rated",
            ]

    db.add(
        ChatHistory(
            id=_uuid(),
            conversation_id=conversation_id,
            user_id=user_id,
            role="assistant",
            language=detected,
            content=reply,
        )
    )
    await db.commit()

    return ChatResponse(
        conversationId=conversation_id,
        detectedLanguage=detected,
        reply=reply,
        replyLanguage=detected,
        suggestions=suggestions,
    )

