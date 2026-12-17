from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.connection import get_db
from app.models.user import User
from app.schemas.workout import WorkoutCreate, WorkoutResponse
from app.services.workout_service import create_workout, list_workouts, get_workout
from app.api.deps import get_current_user

router = APIRouter(prefix="/workouts", tags=["Workouts"])

@router.post("", response_model=WorkoutResponse)
async def record_workout(
    data: WorkoutCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    workout = await create_workout(db, current_user.id, data)
    return WorkoutResponse.model_validate(workout)

@router.get("", response_model=List[WorkoutResponse])
async def get_all_workouts(
    limit: int = 20,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    workouts = await list_workouts(db, current_user.id, limit=limit)
    if not workouts:
        # Provide sample historical workouts matching Section 23
        from datetime import datetime, timezone, timedelta
        now = datetime.now(timezone.utc)
        return [
            WorkoutResponse(
                id=1,
                user_id=current_user.id,
                workout_type="Running",
                start_time=now - timedelta(hours=3),
                end_time=now - timedelta(hours=3) + timedelta(minutes=32),
                duration_seconds=1920,
                distance_km=3.8,
                calories=320,
                steps=4100,
                avg_heart_rate=142,
                max_heart_rate=165,
                pace="8:25 /km",
                created_at=now - timedelta(hours=2)
            ),
            WorkoutResponse(
                id=2,
                user_id=current_user.id,
                workout_type="HIIT",
                start_time=now - timedelta(days=1, hours=4),
                end_time=now - timedelta(days=1, hours=4) + timedelta(minutes=25),
                duration_seconds=1500,
                distance_km=0.0,
                calories=260,
                steps=1800,
                avg_heart_rate=148,
                max_heart_rate=172,
                pace=None,
                created_at=now - timedelta(days=1, hours=3)
            )
        ]
    return [WorkoutResponse.model_validate(w) for w in workouts]

@router.get("/{workout_id}", response_model=WorkoutResponse)
async def get_workout_by_id(
    workout_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    workout = await get_workout(db, current_user.id, workout_id)
    if not workout:
        raise HTTPException(status_code=404, detail="Workout not found")
    return WorkoutResponse.model_validate(workout)
