from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.database import get_db
from app.models.sales import SalesVelocityPoint, SalesMixItem, DistributionItem

router = APIRouter(prefix="/api/sales", tags=["sales"])


async def _get_sales_doc(db: AsyncIOMotorDatabase):
    doc = await db.sales.find_one({"merchant_id": "default"})
    if not doc:
        raise HTTPException(404, "Sales data not found")
    return doc


@router.get("/velocity", response_model=list[SalesVelocityPoint])
async def get_velocity(db: AsyncIOMotorDatabase = Depends(get_db)):
    doc = await _get_sales_doc(db)
    return doc["velocity"]


@router.get("/mix", response_model=list[SalesMixItem])
async def get_mix(db: AsyncIOMotorDatabase = Depends(get_db)):
    doc = await _get_sales_doc(db)
    return doc["mix"]


@router.get("/distribution", response_model=list[DistributionItem])
async def get_distribution(db: AsyncIOMotorDatabase = Depends(get_db)):
    doc = await _get_sales_doc(db)
    return doc["distribution"]
