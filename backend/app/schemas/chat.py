from pydantic import BaseModel, Field

from app.schemas.common import Location


class ChatRequest(BaseModel):
    conversationId: str | None = None
    userId: str = Field(min_length=2)
    message: str = Field(min_length=1, max_length=8000)
    location: Location | None = None


class ChatResponse(BaseModel):
    conversationId: str
    detectedLanguage: str
    reply: str
    replyLanguage: str
    suggestions: list[str] = []

