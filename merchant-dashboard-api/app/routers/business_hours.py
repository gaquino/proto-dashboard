from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.database import get_db
from app.models.business_hours import BusinessHoursSchedule, DaySchedule

router = APIRouter(prefix="/api/business-hours", tags=["business-hours"])


@router.get("", response_model=list[DaySchedule])
async def get_business_hours(db: AsyncIOMotorDatabase = Depends(get_db)):
    doc = await db.business_hours.find_one({"merchant_id": "default"})
    if not doc:
        raise HTTPException(404, "Business hours not found")
    return doc["schedule"]


@router.put("", response_model=list[DaySchedule])
async def update_business_hours(
    body: BusinessHoursSchedule,
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    schedule_dicts = [
        day.model_dump(by_alias=True) for day in body.schedule
    ]
    await db.business_hours.update_one(
        {"merchant_id": "default"},
        {"$set": {"schedule": schedule_dicts}},
        upsert=True,
    )
    return schedule_dicts
