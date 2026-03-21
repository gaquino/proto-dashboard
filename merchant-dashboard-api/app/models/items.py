from pydantic import BaseModel


class TopItem(BaseModel):
    name: str
    revenue: float
    quantity: int


class RevenueClassItem(BaseModel):
    name: str
    value: float
    color: str
