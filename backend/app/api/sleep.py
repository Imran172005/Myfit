from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.connection import get_db
from app.models.user import User
from app.schemas.sleep import SleepRecordCreate, SleepRecordResponse, SleepSummaryToday
from app.services.sleep_service import record_sleep, get_today_sleep, list_sleep_history
from app.api.deps import get_current_user

router = APIRouter(prefix="/sleep", tags=["Sleep"])

@router.post("", response_model=SleepRecordResponse)
async def post_sleep_record(
    data: SleepRecordCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    record = await record_sleep(db, current_user.id, data)
    return SleepRecordResponse.model_validate(record)

@router.get("/today", response_model=SleepSummaryToday)
async def get_sleep_today(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return await get_today_sleep(db, current_user.id)

@router.get("/history", response_model=List[SleepRecordResponse])
async def get_sleep_history(
    limit: int = 7,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    records = await list_sleep_history(db, current_user.id, limit=limit)
    return [SleepRecordResponse.model_validate(r) for r in records]
