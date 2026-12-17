from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.connection import get_db
from app.models.user import User
from app.api.deps import get_current_user

router = APIRouter(prefix="/steps", tags=["Steps"])

@router.get("/today")
async def get_steps_today(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return {
        "steps": 7842,
        "goal": 10000,
        "percentage": 78.4,
        "distance_km": 5.6,
        "calories_burned": 1820,
        "active_minutes": 42,
        "hourly_breakdown": [
            {"hour": "06:00", "steps": 420},
            {"hour": "09:00", "steps": 1680},
            {"hour": "12:00", "steps": 2400},
            {"hour": "15:00", "steps": 1300},
            {"hour": "18:00", "steps": 1400},
            {"hour": "21:00", "steps": 642}
        ]
    }

@router.get("/weekly")
async def get_steps_weekly(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return {
        "daily_average": 9076,
        "total_steps": 63532,
        "streak_days": 6,
        "days": [
            {"day": "Mon", "steps": 8420, "goal_met": False},
            {"day": "Tue", "steps": 10150, "goal_met": True},
            {"day": "Wed", "steps": 7600, "goal_met": False},
            {"day": "Thu", "steps": 10420, "goal_met": True},
            {"day": "Fri", "steps": 8900, "goal_met": False},
            {"day": "Sat", "steps": 11200, "goal_met": True},
            {"day": "Sun", "steps": 7842, "goal_met": False}
        ]
    }
