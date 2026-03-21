from pydantic import BaseModel, Field


class TimeSlot(BaseModel):
    from_time: str = Field(alias="from")
    to: str

    model_config = {"populate_by_name": True}


class DaySchedule(BaseModel):
    day: str
    short: str
    is_open: bool = Field(alias="isOpen")
    slots: list[TimeSlot]

    model_config = {"populate_by_name": True}


class BusinessHoursSchedule(BaseModel):
    schedule: list[DaySchedule]
