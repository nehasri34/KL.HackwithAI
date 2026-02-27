from __future__ import annotations

import os
from typing import Any

import httpx
from tenacity import retry, stop_after_attempt, wait_exponential

from app.core.config import settings


class LLMClient:
    def __init__(self) -> None:
        self.api_key = settings.openai_api_key or os.getenv("OPENAI_API_KEY")
        self.model = settings.openai_model

    @property
    def enabled(self) -> bool:
        return bool(self.api_key)

    @retry(stop=stop_after_attempt(2), wait=wait_exponential(min=0.3, max=2))
    async def chat(self, messages: list[dict[str, Any]]) -> str:
        if not self.api_key:
            raise RuntimeError("LLM not configured")

        url = "https://api.openai.com/v1/chat/completions"
        headers = {"Authorization": f"Bearer {self.api_key}"}
        payload = {"model": self.model, "messages": messages, "temperature": 0.4}

        async with httpx.AsyncClient(timeout=45) as client:
            r = await client.post(url, headers=headers, json=payload)
            r.raise_for_status()
            data = r.json()
            return data["choices"][0]["message"]["content"]


llm = LLMClient()

