import asyncio
import uuid

from motor.motor_asyncio import AsyncIOMotorDatabase

from app.models.chat import ChatResponse, ChartPayload


async def get_chat_response(message: str, db: AsyncIOMotorDatabase) -> ChatResponse:
    # add delay to simulate processing time
    await asyncio.sleep(3)
    lower = message.lower()

    if any(kw in lower for kw in ("sales", "revenue", "trend", "today")):
        doc = await db.sales.find_one({"merchant_id": "default"})
        velocity = doc["velocity"] if doc else []
        return ChatResponse(
            text=(
                "Here's your sales trend for today. You had a strong lunch rush "
                "peaking at $220 around 6 PM, with steady morning growth starting at 9 AM."
            ),
            chart=ChartPayload(
                id=f"chart-{uuid.uuid4().hex[:8]}",
                title="Today's Sales Trend",
                type="line",
                data=velocity,
            ),
        )

    if any(kw in lower for kw in ("item", "top", "selling", "best")):
        doc = await db.items.find_one({"merchant_id": "default"})
        top = (doc["top_items"] if doc else [])[:5]
        return ChatResponse(
            text=(
                "Your top selling items by revenue show Iced Latte leading at $125.50, "
                "followed by Cappuccino at $98.75. Beverages dominate your sales mix."
            ),
            chart=ChartPayload(
                id=f"chart-{uuid.uuid4().hex[:8]}",
                title="Top Items by Revenue",
                type="bar",
                data=top,
            ),
        )

    if any(kw in lower for kw in ("tax", "liability")):
        return ChatResponse(
            text=(
                "Your total tax collected today is $49.65. Sales Tax accounts for "
                "70% ($34.75) and State Tax makes up 30% ($14.89)."
            ),
        )

    if any(kw in lower for kw in ("category", "mix", "breakdown")):
        doc = await db.sales.find_one({"merchant_id": "default"})
        mix = doc["mix"] if doc else []
        return ChatResponse(
            text=(
                "Revenue breakdown by category: Beverages lead at 45%, followed by "
                "Food at 30%, Retail at 15%, and Other at 10%."
            ),
            chart=ChartPayload(
                id=f"chart-{uuid.uuid4().hex[:8]}",
                title="Revenue by Category",
                type="donut",
                data=mix,
            ),
        )

    if any(kw in lower for kw in ("delivery", "dine", "pick up", "channel")):
        doc = await db.sales.find_one({"merchant_id": "default"})
        dist = doc["distribution"] if doc else []
        return ChatResponse(
            text=(
                "Dine-in orders represent 55% of your sales, delivery accounts for "
                "30%, and pick-up is 15%. Dine-in continues to be your strongest channel."
            ),
            chart=ChartPayload(
                id=f"chart-{uuid.uuid4().hex[:8]}",
                title="Order Distribution",
                type="pie",
                data=dist,
            ),
        )

    return ChatResponse(
        text=(
            "Based on your current data, your business is performing well with a "
            "12.3% increase in gross sales. Your average order value of $30.03 is "
            "up 3.4% from last period. I recommend focusing on your top-performing "
            "items like Iced Latte and Cappuccino to maximize revenue."
        ),
    )
