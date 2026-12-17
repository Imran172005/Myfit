from typing import Optional, List
from datetime import datetime
from pydantic import BaseModel, ConfigDict

class AIChatMessage(BaseModel):
    role: str # "user" or "assistant"
    content: str
    timestamp: Optional[datetime] = None

class AIChatRequest(BaseModel):
    message: str
    conversation_history: Optional[List[AIChatMessage]] = []

class AIChatResponse(BaseModel):
    reply: str
    suggestions: List[str] = []
    disclaimer: str = "MYFIT AI provides motivational and wellness suggestions. It is not intended for medical diagnosis or clinical treatment."

class AIAnalyzeRequest(BaseModel):
    focus: Optional[str] = "daily" # "daily", "workout", "sleep", "recovery"

class AIInsightResponse(BaseModel):
    id: int
    title: str
    content: str
    category: str
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)
