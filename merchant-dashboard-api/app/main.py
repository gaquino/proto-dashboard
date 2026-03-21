from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routers import kpis, sales, items, finance, operations, business_hours, chat

app = FastAPI(title="Merchant Dashboard API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(kpis.router)
app.include_router(sales.router)
app.include_router(items.router)
app.include_router(finance.router)
app.include_router(operations.router)
app.include_router(business_hours.router)
app.include_router(chat.router)


@app.get("/health")
async def health():
    return {"status": "ok"}
