from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.db import init_db
from app.routers.bookings import router as bookings_router
from app.routers.chat import router as chat_router
from app.routers.itineraries import router as itineraries_router
from app.routers.places import router as places_router
from app.routers.providers import router as providers_router
from app.routers.restaurants import router as restaurants_router


def create_app() -> FastAPI:
    app = FastAPI(
        title="TRAVELGENIE AI API",
        version="1.0.0",
        docs_url="/docs",
        redoc_url="/redoc",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/health")
    async def health():
        return {"ok": True}

    app.include_router(chat_router, prefix="/api", tags=["chat"])
    app.include_router(itineraries_router, prefix="/api", tags=["itineraries"])
    app.include_router(places_router, prefix="/api", tags=["places"])
    app.include_router(restaurants_router, prefix="/api", tags=["restaurants"])
    app.include_router(bookings_router, prefix="/api", tags=["bookings"])
    app.include_router(providers_router, prefix="/api", tags=["providers"])

    @app.on_event("startup")
    async def _startup():
        await init_db()

    return app


app = create_app()

