from pydantic import BaseModel, Field


class KpiMetric(BaseModel):
    label: str
    value: str
    change: str | None = None
    change_type: str | None = Field(None, alias="changeType")

    model_config = {"populate_by_name": True}


class KpiResponse(BaseModel):
    metrics: list[KpiMetric]
