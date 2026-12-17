from typing import Optional
from datetime import datetime
from pydantic import BaseModel, ConfigDict

class WorkoutCreate(BaseModel):
    workout_type: str
    start_time: datetime
    end_time: datetime
    duration_seconds: int
    distance_km: Optional[float] = 0.0
    calories: Optional[int] = 0
    steps: Optional[int] = 0
    avg_heart_rate: Optional[int] = 0
    max_heart_rate: Optional[int] = 0
    pace: Optional[str] = None

class WorkoutResponse(BaseModel):
    id: int
    user_id: int
    workout_type: str
    start_time: datetime
    end_time: datetime
    duration_seconds: int
    distance_km: float
    calories: int
    steps: int
    avg_heart_rate: int
    max_heart_rate: int
    pace: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
