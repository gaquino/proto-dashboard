from pydantic import BaseModel


class CashflowRow(BaseModel):
    label: str
    amount: str
    type: str


class TaxItem(BaseModel):
    name: str
    amount: float
    percentage: float
