from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.database import get_db
from app.models.items import TopItem, RevenueClassItem

router = APIRouter(prefix="/api/items", tags=["items"])


async def _get_items_doc(db: AsyncIOMotorDatabase):
    doc = await db.items.find_one({"merchant_id": "default"})
    if not doc:
        raise HTTPException(404, "Items data not found")
    return doc


@router.get("/top", response_model=list[TopItem])
async def get_top_items(db: AsyncIOMotorDatabase = Depends(get_db)):
    doc = await _get_items_doc(db)
    return doc["top_items"]


@router.get("/revenue-class", response_model=list[RevenueClassItem])
async def get_revenue_class(db: AsyncIOMotorDatabase = Depends(get_db)):
    doc = await _get_items_doc(db)
    return doc["revenue_class"]
