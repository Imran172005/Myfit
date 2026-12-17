from typing import Optional
from datetime import datetime
from pydantic import BaseModel, ConfigDict

class SleepRecordCreate(BaseModel):
    bedtime: datetime
    wake_time: datetime
    total_minutes: int
    deep_minutes: Optional[int] = 0
    light_minutes: Optional[int] = 0
    awake_minutes: Optional[int] = 0
    sleep_score: Optional[int] = 84
    consistency_score: Optional[int] = 88

class SleepRecordResponse(BaseModel):
    id: int
    user_id: int
    bedtime: datetime
    wake_time: datetime
    total_minutes: int
    deep_minutes: int
    light_minutes: int
    awake_minutes: int
    sleep_score: int
    consistency_score: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class SleepSummaryToday(BaseModel):
    sleep_score: int
    total_hours_formatted: str
    total_minutes: int
    deep_hours_formatted: str
    light_hours_formatted: str
    awake_hours_formatted: str
    bedtime_formatted: str
    wake_time_formatted: str
    consistency_score: int
    disclaimer: str = "Sleep-stage data and scores are estimates derived from wearable optical and motion sensors and do not constitute a medical diagnosis."
