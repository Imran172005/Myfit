from typing import List, Optional
from datetime import datetime, timezone
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.connection import get_db
from app.models.user import User
from app.schemas.ai import AIChatRequest, AIChatResponse, AIAnalyzeRequest, AIInsightResponse
from app.services.ai_service import chat_with_ai
from app.services.health_service import get_today_summary
from app.api.deps import get_current_user

router = APIRouter(prefix="/ai", tags=["AI Coach"])

@router.post("/chat", response_model=AIChatResponse)
async def ai_chat(
    req: AIChatRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    health = await get_today_summary(db, current_user.id)
    stats = {
        "steps": health.steps,
        "goal": health.step_goal,
        "hr": health.current_heart_rate,
        "sleep": "7h 32m",
        "calories": health.calories
    }
    return await chat_with_ai(req.message, req.conversation_history or [], stats=stats)

@router.post("/analyze", response_model=List[AIInsightResponse])
async def ai_analyze(
    req: Optional[AIAnalyzeRequest] = None,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    now = datetime.now(timezone.utc)
    # Section 25 AI DAILY INSIGHTS examples
    return [
        AIInsightResponse(
            id=1,
            title="MYFIT INSIGHT",
            content="Your activity is 18% higher than your weekly average.",
            category="activity",
            created_at=now
        ),
        AIInsightResponse(
            id=2,
            title="INACTIVITY ALERT",
            content="You have been inactive for 2 hours. Consider taking a short 5-minute walk.",
            category="recovery",
            created_at=now
        ),
        AIInsightResponse(
            id=3,
            title="SLEEP CONSISTENCY",
            content="Your deep sleep stage reached 2h 10m last night, contributing to an optimal 87 recovery score.",
            category="sleep",
            created_at=now
        )
    ]
