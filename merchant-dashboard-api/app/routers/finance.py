from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.database import get_db
from app.models.finance import CashflowRow, TaxItem

router = APIRouter(prefix="/api/finance", tags=["finance"])


async def _get_finance_doc(db: AsyncIOMotorDatabase):
    doc = await db.finance.find_one({"merchant_id": "default"})
    if not doc:
        raise HTTPException(404, "Finance data not found")
    return doc


@router.get("/cashflow", response_model=list[CashflowRow])
async def get_cashflow(db: AsyncIOMotorDatabase = Depends(get_db)):
    doc = await _get_finance_doc(db)
    return doc["cashflow"]


@router.get("/tax", response_model=list[TaxItem])
async def get_tax(db: AsyncIOMotorDatabase = Depends(get_db)):
    doc = await _get_finance_doc(db)
    return doc["tax"]
