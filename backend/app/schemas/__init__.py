from app.schemas.user import UserCreate, UserLogin, UserResponse, UserUpdate, Token, DailyGoalCreate, DailyGoalResponse
from app.schemas.device import DeviceCreate, DeviceResponse, DeviceUpdate
from app.schemas.health import HealthRecordCreate, HealthRecordResponse, HealthSummaryToday, HealthHistoryResponse
from app.schemas.workout import WorkoutCreate, WorkoutResponse
from app.schemas.sleep import SleepRecordCreate, SleepRecordResponse
from app.schemas.ai import AIChatRequest, AIChatResponse, AIInsightResponse, AIAnalyzeRequest

__all__ = [
    "UserCreate",
    "UserLogin",
    "UserResponse",
    "UserUpdate",
    "Token",
    "DailyGoalCreate",
    "DailyGoalResponse",
    "DeviceCreate",
    "DeviceResponse",
    "DeviceUpdate",
    "HealthRecordCreate",
    "HealthRecordResponse",
    "HealthSummaryToday",
    "HealthHistoryResponse",
    "WorkoutCreate",
    "WorkoutResponse",
    "SleepRecordCreate",
    "SleepRecordResponse",
    "AIChatRequest",
    "AIChatResponse",
    "AIInsightResponse",
    "AIAnalyzeRequest",
]
