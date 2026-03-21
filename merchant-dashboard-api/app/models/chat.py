from pydantic import BaseModel, Field


class ChartPayload(BaseModel):
    id: str
    title: str
    type: str
    data: list[dict]


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    text: str
    chart: ChartPayload | None = None
