from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.database import get_db
from app.models.kpi import KpiMetric

router = APIRouter(prefix="/api/kpis", tags=["kpis"])


@router.get("", response_model=list[KpiMetric])
async def get_kpis(db: AsyncIOMotorDatabase = Depends(get_db)):
    doc = await db.kpis.find_one({"merchant_id": "default"})
    if not doc:
        raise HTTPException(404, "KPI data not found")
    return doc["metrics"]
