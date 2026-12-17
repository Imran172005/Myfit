from typing import List, Optional
from datetime import datetime, timezone, timedelta
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, desc
from app.models.sleep import SleepRecord
from app.schemas.sleep import SleepRecordCreate, SleepSummaryToday

async def record_sleep(db: AsyncSession, user_id: int, data: SleepRecordCreate) -> SleepRecord:
    record = SleepRecord(
        user_id=user_id,
        bedtime=data.bedtime,
        wake_time=data.wake_time,
        total_minutes=data.total_minutes,
        deep_minutes=data.deep_minutes or int(data.total_minutes * 0.28),
        light_minutes=data.light_minutes or int(data.total_minutes * 0.62),
        awake_minutes=data.awake_minutes or int(data.total_minutes * 0.10),
        sleep_score=data.sleep_score or 84,
        consistency_score=data.consistency_score or 88,
        created_at=datetime.now(timezone.utc)
    )
    db.add(record)
    await db.flush()
    await db.refresh(record)
    return record

async def get_today_sleep(db: AsyncSession, user_id: int) -> SleepSummaryToday:
    stmt = (
        select(SleepRecord)
        .where(SleepRecord.user_id == user_id)
        .order_by(desc(SleepRecord.wake_time))
        .limit(1)
    )
    result = await db.execute(stmt)
    record = result.scalars().first()
    
    if not record:
        # Default realistic baseline matching specification Section 18
        return SleepSummaryToday(
            sleep_score=84,
            total_hours_formatted="7h 32m",
            total_minutes=452,
            deep_hours_formatted="2h 10m",
            light_hours_formatted="4h 42m",
            awake_hours_formatted="40m",
            bedtime_formatted="11:20 PM",
            wake_time_formatted="7:05 AM",
            consistency_score=88
        )
        
    hours = record.total_minutes // 60
    mins = record.total_minutes % 60
    deep_h = record.deep_minutes // 60
    deep_m = record.deep_minutes % 60
    light_h = record.light_minutes // 60
    light_m = record.light_minutes % 60
    
    return SleepSummaryToday(
        sleep_score=record.sleep_score,
        total_hours_formatted=f"{hours}h {mins:02d}m",
        total_minutes=record.total_minutes,
        deep_hours_formatted=f"{deep_h}h {deep_m:02d}m",
        light_hours_formatted=f"{light_h}h {light_m:02d}m",
        awake_hours_formatted=f"{record.awake_minutes}m",
        bedtime_formatted=record.bedtime.strftime("%I:%M %p"),
        wake_time_formatted=record.wake_time.strftime("%I:%M %p"),
        consistency_score=record.consistency_score
    )

async def list_sleep_history(db: AsyncSession, user_id: int, limit: int = 7) -> List[SleepRecord]:
    stmt = (
        select(SleepRecord)
        .where(SleepRecord.user_id == user_id)
        .order_by(desc(SleepRecord.wake_time))
        .limit(limit)
    )
    result = await db.execute(stmt)
    return list(result.scalars().all())
