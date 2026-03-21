"""Seed MongoDB with mock data matching the frontend.

Usage: python -m app.seed
"""

import asyncio

from motor.motor_asyncio import AsyncIOMotorClient

from app.config import settings

MERCHANT_ID = "default"


async def seed():
    client = AsyncIOMotorClient(settings.mongodb_url)
    db = client[settings.database_name]

    # --- KPIs ---
    await db.kpis.update_one(
        {"merchant_id": MERCHANT_ID},
        {"$set": {
            "merchant_id": MERCHANT_ID,
            "metrics": [
                {"label": "Gross Sales", "value": "$620.62", "change": "+12.3%", "changeType": "positive"},
                {"label": "Net Sales", "value": "$600.62", "change": "+11.8%", "changeType": "positive"},
                {"label": "Discounts", "value": "$20.00", "change": "-5.2%", "changeType": "negative"},
                {"label": "Refunds", "value": "$0.00", "changeType": "neutral"},
                {"label": "Taxes", "value": "$49.65", "change": "+8.1%", "changeType": "positive"},
                {"label": "Avg Order", "value": "$30.03", "change": "+3.4%", "changeType": "positive"},
                {"label": "Disputes", "value": "3", "change": "+2", "changeType": "negative"},
            ],
        }},
        upsert=True,
    )

    # --- Sales ---
    await db.sales.update_one(
        {"merchant_id": MERCHANT_ID},
        {"$set": {
            "merchant_id": MERCHANT_ID,
            "velocity": [
                {"time": "9 AM", "sales": 45},
                {"time": "10 AM", "sales": 82},
                {"time": "11 AM", "sales": 125},
                {"time": "12 PM", "sales": 210},
                {"time": "1 PM", "sales": 185},
                {"time": "2 PM", "sales": 150},
                {"time": "3 PM", "sales": 130},
                {"time": "4 PM", "sales": 165},
                {"time": "5 PM", "sales": 195},
                {"time": "6 PM", "sales": 220},
                {"time": "7 PM", "sales": 175},
                {"time": "8 PM", "sales": 120},
            ],
            "mix": [
                {"name": "Beverage", "value": 45, "color": "#10B981"},
                {"name": "Food", "value": 30, "color": "#3B82F6"},
                {"name": "Retail", "value": 15, "color": "#F59E0B"},
                {"name": "Other", "value": 10, "color": "#8B5CF6"},
            ],
            "distribution": [
                {"name": "Dine-In", "value": 55, "color": "#10B981"},
                {"name": "Delivery", "value": 30, "color": "#3B82F6"},
                {"name": "Pick Up", "value": 15, "color": "#F59E0B"},
            ],
        }},
        upsert=True,
    )

    # --- Items ---
    await db.items.update_one(
        {"merchant_id": MERCHANT_ID},
        {"$set": {
            "merchant_id": MERCHANT_ID,
            "top_items": [
                {"name": "Iced Latte", "revenue": 125.50, "quantity": 42},
                {"name": "Cappuccino", "revenue": 98.75, "quantity": 35},
                {"name": "Croissant", "revenue": 87.20, "quantity": 29},
                {"name": "Avocado Toast", "revenue": 76.80, "quantity": 16},
                {"name": "Cold Brew", "revenue": 65.40, "quantity": 28},
                {"name": "Blueberry Muffin", "revenue": 54.00, "quantity": 18},
                {"name": "Espresso", "revenue": 48.30, "quantity": 23},
                {"name": "Green Smoothie", "revenue": 42.60, "quantity": 12},
            ],
            "revenue_class": [
                {"name": "Beverage", "value": 380, "color": "#10B981"},
                {"name": "Food", "value": 218, "color": "#3B82F6"},
                {"name": "Retail", "value": 22.62, "color": "#F59E0B"},
                {"name": "Unclassed", "value": 0, "color": "#9CA3AF"},
            ],
        }},
        upsert=True,
    )

    # --- Finance ---
    await db.finance.update_one(
        {"merchant_id": MERCHANT_ID},
        {"$set": {
            "merchant_id": MERCHANT_ID,
            "cashflow": [
                {"label": "Cash Inflow", "amount": "$620.62", "type": "inflow"},
                {"label": "Tax Liability", "amount": "-$49.65", "type": "outflow"},
                {"label": "Discounts Given", "amount": "-$20.00", "type": "outflow"},
                {"label": "Net Revenue", "amount": "$550.97", "type": "net"},
            ],
            "tax": [
                {"name": "Sales Tax", "amount": 34.75, "percentage": 70},
                {"name": "State Tax", "amount": 14.89, "percentage": 30},
            ],
        }},
        upsert=True,
    )

    # --- Operations ---
    await db.operations.update_one(
        {"merchant_id": MERCHANT_ID},
        {"$set": {
            "merchant_id": MERCHANT_ID,
            "metrics": [
                {"label": "Avg Wait Time", "value": "4.2 min", "change": "-12%", "positive": True},
                {"label": "Customers Served", "value": "21", "change": "+8%", "positive": True},
                {"label": "Orders Completed", "value": "21", "change": "+5%", "positive": True},
                {"label": "Fulfillment Rate", "value": "100%", "change": "0%", "positive": True},
            ],
        }},
        upsert=True,
    )

    # --- Business Hours ---
    await db.business_hours.update_one(
        {"merchant_id": MERCHANT_ID},
        {"$set": {
            "merchant_id": MERCHANT_ID,
            "schedule": [
                {"day": "Monday", "short": "Mon", "isOpen": True, "slots": [{"from": "9:00 AM", "to": "10:00 PM"}]},
                {"day": "Tuesday", "short": "Tue", "isOpen": True, "slots": [{"from": "9:00 AM", "to": "10:00 PM"}]},
                {"day": "Wednesday", "short": "Wed", "isOpen": True, "slots": [{"from": "9:00 AM", "to": "10:00 PM"}]},
                {"day": "Thursday", "short": "Thu", "isOpen": True, "slots": [{"from": "9:00 AM", "to": "10:00 PM"}]},
                {"day": "Friday", "short": "Fri", "isOpen": True, "slots": [{"from": "9:00 AM", "to": "12:00 AM"}]},
                {"day": "Saturday", "short": "Sat", "isOpen": True, "slots": [{"from": "11:00 AM", "to": "12:00 AM"}]},
                {"day": "Sunday", "short": "Sun", "isOpen": True, "slots": [{"from": "11:00 AM", "to": "10:00 PM"}]},
            ],
        }},
        upsert=True,
    )

    print("Seed complete — 6 collections populated.")
    client.close()


if __name__ == "__main__":
    asyncio.run(seed())
