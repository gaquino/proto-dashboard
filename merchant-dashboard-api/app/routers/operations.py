from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.database import get_db
from app.models.operations import OperationsMetric

router = APIRouter(prefix="/api/operations", tags=["operations"])


@router.get("/metrics", response_model=list[OperationsMetric])
async def get_operations_metrics(db: AsyncIOMotorDatabase = Depends(get_db)):
    doc = await db.operations.find_one({"merchant_id": "default"})
    if not doc:
        raise HTTPException(404, "Operations data not found")
    return doc["metrics"]
