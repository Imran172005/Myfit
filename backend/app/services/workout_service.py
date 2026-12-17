from typing import List, Optional
from datetime import datetime, timezone
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, desc
from app.models.workout import Workout
from app.schemas.workout import WorkoutCreate

async def create_workout(db: AsyncSession, user_id: int, data: WorkoutCreate) -> Workout:
    workout = Workout(
        user_id=user_id,
        workout_type=data.workout_type,
        start_time=data.start_time,
        end_time=data.end_time,
        duration_seconds=data.duration_seconds,
        distance_km=data.distance_km or 0.0,
        calories=data.calories or 0,
        steps=data.steps or 0,
        avg_heart_rate=data.avg_heart_rate or 0,
        max_heart_rate=data.max_heart_rate or 0,
        pace=data.pace,
        created_at=datetime.now(timezone.utc)
    )
    db.add(workout)
    await db.flush()
    await db.refresh(workout)
    return workout

async def list_workouts(db: AsyncSession, user_id: int, limit: int = 20) -> List[Workout]:
    stmt = (
        select(Workout)
        .where(Workout.user_id == user_id)
        .order_by(desc(Workout.start_time))
        .limit(limit)
    )
    result = await db.execute(stmt)
    return list(result.scalars().all())

async def get_workout(db: AsyncSession, user_id: int, workout_id: int) -> Optional[Workout]:
    stmt = select(Workout) .where(Workout.id == workout_id, Workout.user_id == user_id)
    result = await db.execute(stmt)
    return result.scalars().first()
