import asyncio
import uuid

from motor.motor_asyncio import AsyncIOMotorDatabase

from app.models.chat import ChatResponse, ChartPayload


async def get_chat_response(message: str, db: AsyncIOMotorDatabase) -> ChatResponse:
    # add delay to simulate processing time
    await asyncio.sleep(3)
    lower = message.lower()

    # ---- Smart Insight responses (specific, check FIRST) ----

    if any(kw in lower for kw in ("online ordering", "online trend")):
        doc = await db.sales.find_one({"merchant_id": "default"})
        dist = doc["distribution"] if doc else []
        return ChatResponse(
            text=(
                "Great question! I analyzed 47 coffee shops within a 5-mile radius of your location. "
                "Here's what I found:\n\n"
                "• 68% of similar businesses have enabled online ordering\n"
                "• Those with online ordering see an average 23% increase in total revenue\n"
                "• Online orders have a 18% higher average ticket ($35.40 vs $30.03 in-store)\n"
                "• Peak online ordering hours are 7-9 AM and 11 AM-1 PM — times when your "
                "in-store traffic is moderate, meaning online would add incremental revenue, not cannibalize\n\n"
                "Currently, your delivery channel is 30% of sales through third-party apps that charge 15-30% commission. "
                "Enabling your own online ordering could recapture that margin. Based on your current volume, "
                "I estimate an additional $3,200-$4,800/month in revenue with direct online ordering.\n\n"
                "Would you like me to help you enable the Online Ordering app?"
            ),
            chart=ChartPayload(
                id=f"chart-{uuid.uuid4().hex[:8]}",
                title="Your Order Channels",
                type="pie",
                data=dist,
            ),
        )

    if any(kw in lower for kw in ("st. patrick", "saint patrick", "patrick's day", "seasonal", "prepare")):
        doc = await db.items.find_one({"merchant_id": "default"})
        top = (doc["top_items"] if doc else [])[:5]
        return ChatResponse(
            text=(
                "Based on last year's St. Patrick's Day data, here's your preparation checklist:\n\n"
                "📈 Sales Impact Last Year:\n"
                "• Total sales increased 40% ($868 vs your typical $620 daily average)\n"
                "• Beverage sales spiked 55%, especially specialty drinks\n"
                "• Food sales increased 28%, driven by breakfast items\n"
                "• Customer count jumped from ~21 to ~34 that day\n\n"
                "⚠️ Inventory Concerns:\n"
                "• Brazilian coffee beans: 2.3 lbs remaining, avg daily usage 0.8 lbs — runs out in ~3 days. "
                "Last supplier delivery took 2 business days. Recommend reordering TODAY.\n"
                "• Oat milk: 4 cartons remaining, avg daily usage 1.5 — runs out in ~3 days\n"
                "• Green food coloring and Irish cream syrup: not currently in inventory — "
                "consider ordering for themed drinks\n\n"
                "🎯 Recommendations:\n"
                "• Order 5 lbs Brazilian coffee beans and 8 cartons oat milk immediately\n"
                "• Create 2-3 themed menu items (Irish Cream Latte, Shamrock Cold Brew)\n"
                "• Schedule an extra barista for the 7 AM-2 PM rush\n"
                "• Consider a 10% discount on green-themed drinks to drive traffic"
            ),
            chart=ChartPayload(
                id=f"chart-{uuid.uuid4().hex[:8]}",
                title="Top Items to Stock",
                type="bar",
                data=top,
            ),
        )

    if any(kw in lower for kw in ("average order", "avg order", "compare", "benchmark", "similar business")):
        doc = await db.sales.find_one({"merchant_id": "default"})
        mix = doc["mix"] if doc else []
        return ChatResponse(
            text=(
                "Here's how your business compares to similar coffee shops in your area:\n\n"
                "💰 Average Order Value:\n"
                "• Your avg order: $30.03\n"
                "• Area average: $26.10\n"
                "• You're 15% above average — your upselling strategy is working well\n\n"
                "📊 Sales Mix Comparison:\n"
                "• Your beverage ratio (45%) is slightly above the area average (41%)\n"
                "• Your food ratio (30%) matches the area norm\n"
                "• Top performers in your area have a 50/30/20 beverage/food/retail split\n\n"
                "🏆 Where You Excel:\n"
                "• Your Iced Latte ($125.50/day) outperforms the category average by 32%\n"
                "• Your fulfillment rate of 100% is in the top 5% of merchants\n"
                "• Customer satisfaction (based on low dispute rate) ranks in the top 10%\n\n"
                "📉 Opportunities:\n"
                "• Retail sales (15%) are below the area average of 20% — consider adding branded merchandise\n"
                "• Your evening traffic drops 35% after 6 PM — similar shops with evening promos see 20% lift\n"
                "• Adding a loyalty program could increase repeat visits by 18% based on area data"
            ),
            chart=ChartPayload(
                id=f"chart-{uuid.uuid4().hex[:8]}",
                title="Your Sales Mix",
                type="donut",
                data=mix,
            ),
        )

    if any(kw in lower for kw in ("inventory", "running low", "reorder", "stock")):
        return ChatResponse(
            text=(
                "Here's your current inventory status with reorder recommendations:\n\n"
                "🔴 Critical — Reorder Now:\n"
                "• Brazilian Coffee Beans: 2.3 lbs remaining (runs out in ~3 days)\n"
                "  → Suggested reorder: 10 lbs | Supplier lead time: 2 days\n"
                "• Oat Milk: 4 cartons remaining (runs out in ~3 days)\n"
                "  → Suggested reorder: 12 cartons | Supplier lead time: 1 day\n\n"
                "🟡 Low — Reorder This Week:\n"
                "• Vanilla Syrup: 3 bottles remaining (runs out in ~5 days)\n"
                "  → Suggested reorder: 6 bottles\n"
                "• Cup Lids (Medium): ~120 remaining (runs out in ~4 days)\n"
                "  → Suggested reorder: 500 units\n\n"
                "🟢 Healthy Stock:\n"
                "• Espresso blend: 8 lbs (~10 days supply)\n"
                "• Whole milk: 14 gallons (~7 days supply)\n"
                "• Pastries (daily delivery): Covered\n\n"
                "💡 Smart Suggestion: Based on your sales velocity over the past 30 days, "
                "I recommend setting up automatic reorder alerts when items drop below 5 days of supply. "
                "This would have prevented 3 near-stockout situations last month."
            ),
        )

    # ---- Generic responses (broader keywords, check AFTER insights) ----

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

    if any(kw in lower for kw in ("discount",)):
        return ChatResponse(
            text=(
                "Today you've given $20.00 in discounts across all orders. "
                "That's a 3.2% discount rate on gross sales of $620.62. "
                "Most discounts were applied to loyalty rewards and happy hour promotions."
            ),
        )

    if any(kw in lower for kw in ("refund",)):
        return ChatResponse(
            text=(
                "You have $0.00 in refunds today — great job! "
                "Your 30-day refund rate is 0.4%, well below the industry average of 1.2%. "
                "This indicates strong customer satisfaction and accurate order fulfillment."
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
