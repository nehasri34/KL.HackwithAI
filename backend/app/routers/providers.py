from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.models.provider import Provider

router = APIRouter()


def _uuid() -> str:
    import uuid

    return uuid.uuid4().hex


class ProviderOut(BaseModel):
    id: str
    name: str
    kind: str
    phone: str | None = None
    address: str | None = None
    meta: dict = {}


class CreateProviderRequest(BaseModel):
    name: str = Field(min_length=2, max_length=200)
    kind: str = Field(pattern="^(taxi|restaurant|tour_guide)$")
    phone: str | None = None
    address: str | None = None


@router.get("/providers")
async def list_providers(kind: str | None = None, db: AsyncSession = Depends(get_db)):
    q = select(Provider).order_by(Provider.created_at.desc())
    if kind:
        q = q.where(Provider.kind == kind)
    rows = (await db.execute(q)).scalars().all()
    return {
        "items": [
            ProviderOut(
                id=p.id,
                name=p.name,
                kind=p.kind,
                phone=p.phone,
                address=p.address,
                meta=p.meta or {},
            ).model_dump()
            for p in rows
        ]
    }


@router.post("/providers", response_model=ProviderOut)
async def create_provider(req: CreateProviderRequest, db: AsyncSession = Depends(get_db)):
    p = Provider(id=_uuid(), name=req.name, kind=req.kind, phone=req.phone, address=req.address, meta={})
    db.add(p)
    await db.commit()
    return ProviderOut(id=p.id, name=p.name, kind=p.kind, phone=p.phone, address=p.address, meta=p.meta)


class UpdateProviderMetaRequest(BaseModel):
    meta: dict = {}


@router.patch("/providers/{provider_id}")
async def update_provider_meta(provider_id: str, req: UpdateProviderMetaRequest, db: AsyncSession = Depends(get_db)):
    p = await db.get(Provider, provider_id)
    if not p:
        raise HTTPException(status_code=404, detail="Provider not found")
    p.meta = req.meta or {}
    await db.commit()
    return {"ok": True, "id": p.id}

