from __future__ import annotations

import httpx

from app.core.config import settings


async def translate_text(text: str, source_lang: str | None, target_lang: str) -> str:
    """
    Uses Google Translate API if configured; otherwise returns text unchanged.
    """
    if not text:
        return text

    if not settings.google_translate_api_key:
        return text

    url = "https://translation.googleapis.com/language/translate/v2"
    params = {"key": settings.google_translate_api_key}
    payload = {"q": text, "target": target_lang}
    if source_lang:
        payload["source"] = source_lang

    async with httpx.AsyncClient(timeout=20) as client:
        r = await client.post(url, params=params, json=payload)
        r.raise_for_status()
        data = r.json()
        return data["data"]["translations"][0]["translatedText"]

