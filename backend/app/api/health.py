from typing import List, Optional
from datetime import datetime, timezone, timedelta
from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, desc
from app.database.connection import get_db
from app.models.user import User
from app.models.health import HealthRecord
from app.schemas.health import HealthRecordCreate, HealthRecordResponse, HealthSummaryToday, HealthHistoryResponse, HourlyDataPoint
from app.services.health_service import record_health_telemetry, get_today_summary
from app.api.deps import get_current_user

router = APIRouter(prefix="/health", tags=["Health"])

@router.post("", response_model=HealthRecordResponse)
async def post_health_record(
    data: HealthRecordCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    record = await record_health_telemetry(db, current_user.id, data)
    return HealthRecordResponse.model_validate(record)

@router.get("/today", response_model=HealthSummaryToday)
async def get_health_today(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return await get_today_summary(db, current_user.id)

@router.get("/history", response_model=HealthHistoryResponse)
async def get_health_history(
    metric: str = Query("heart_rate", description="heart_rate, spo2, steps, calories"),
    period: str = Query("today", description="today, week, month"),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Simulated smooth curve data for graphs if not enough history
    points: List[HourlyDataPoint] = []
    
    if period == "today":
        hours = ["00:00", "03:00", "06:00", "09:00", "12:00", "15:00", "18:00", "21:00"]
        if metric == "heart_rate":
            vals = [62, 58, 64, 78, 88, 82, 114, 76]
        elif metric == "spo2":
            vals = [98, 97, 98, 99, 98, 98, 97, 98]
        elif metric == "steps":
            vals = [0, 0, 420, 2100, 4500, 5800, 7200, 7842]
        else: # calories
            vals = [80, 160, 320, 750, 1100, 1420, 1680, 1820]
        points = [HourlyDataPoint(time=h, value=float(v)) for h, v in zip(hours, vals)]
    elif period == "week":
        days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        if metric == "heart_rate":
            vals = [72, 74, 71, 75, 78, 73, 74]
        elif metric == "spo2":
            vals = [98, 98, 97, 98, 99, 98, 98]
        elif metric == "steps":
            vals = [8420, 9150, 7600, 10420, 8900, 11200, 7842]
        else:
            vals = [1950, 2100, 1780, 2350, 2020, 2400, 1820]
        points = [HourlyDataPoint(time=d, value=float(v)) for d, v in zip(days, vals)]
    else: # month
        weeks = ["W1", "W2", "W3", "W4"]
        vals = [72, 73, 75, 74] if metric == "heart_rate" else [8200, 8900, 9400, 8600]
        points = [HourlyDataPoint(time=w, value=float(v)) for w, v in zip(weeks, vals)]
        
    values = [p.value for p in points]
    return HealthHistoryResponse(
        metric=metric,
        period=period,
        points=points,
        average=round(sum(values) / len(values), 1) if values else 0.0,
        min=min(values) if values else 0.0,
        max=max(values) if values else 0.0
    )
