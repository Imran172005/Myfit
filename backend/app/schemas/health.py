from typing import Optional, List
from datetime import datetime
from pydantic import BaseModel, ConfigDict

class HealthRecordCreate(BaseModel):
    heart_rate: int
    spo2: int
    steps: int
    calories: int
    distance: float
    temperature: Optional[float] = 36.5
    battery: Optional[int] = 100
    timestamp: Optional[datetime] = None

class HealthRecordResponse(BaseModel):
    id: int
    user_id: int
    timestamp: datetime
    heart_rate: int
    spo2: int
    steps: int
    calories: int
    distance: float
    temperature: float
    battery: int

    model_config = ConfigDict(from_attributes=True)

class HealthSummaryToday(BaseModel):
    current_heart_rate: int
    avg_heart_rate: int
    resting_heart_rate: int
    max_heart_rate: int
    min_heart_rate: int
    current_spo2: int
    avg_spo2: int
    steps: int
    step_goal: int
    calories: int
    distance: float
    fitness_score: int
    fitness_score_label: str
    fitness_score_breakdown: dict
    battery: int
    is_demo: bool = False

class HourlyDataPoint(BaseModel):
    time: str
    value: float

class HealthHistoryResponse(BaseModel):
    metric: str
    period: str # "today", "week", "month"
    points: List[HourlyDataPoint]
    average: float
    min: float
    max: float
