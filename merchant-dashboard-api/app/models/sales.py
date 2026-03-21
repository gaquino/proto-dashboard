from pydantic import BaseModel


class SalesVelocityPoint(BaseModel):
    time: str
    sales: int


class SalesMixItem(BaseModel):
    name: str
    value: float
    color: str


class DistributionItem(BaseModel):
    name: str
    value: float
    color: str
