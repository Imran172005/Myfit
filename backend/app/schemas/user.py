from typing import Optional
from datetime import datetime
from pydantic import BaseModel, EmailStr, Field, ConfigDict

class UserCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(..., min_length=6)

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserUpdate(BaseModel):
    name: Optional[str] = None
    avatar: Optional[str] = None

class DailyGoalBase(BaseModel):
    steps: int = 10000
    calories: int = 2200
    workout_minutes: int = 45
    sleep_hours: int = 8
    distance_km: int = 8

class DailyGoalCreate(DailyGoalBase):
    pass

class DailyGoalResponse(DailyGoalBase):
    id: int
    user_id: int
    updated_at: datetime
    
    model_config = ConfigDict(from_attributes=True)

class UserResponse(BaseModel):
    id: int
    email: EmailStr
    name: str
    avatar: Optional[str] = None
    created_at: datetime
    goals: Optional[DailyGoalResponse] = None

    model_config = ConfigDict(from_attributes=True)

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
