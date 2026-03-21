from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase

from app.config import settings

client = AsyncIOMotorClient(settings.mongodb_url)
db: AsyncIOMotorDatabase = client[settings.database_name]


async def get_db() -> AsyncIOMotorDatabase:
    return db
