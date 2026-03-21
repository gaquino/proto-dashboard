from pydantic import BaseModel


class OperationsMetric(BaseModel):
    label: str
    value: str
    change: str
    positive: bool
