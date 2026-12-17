from datetime import datetime, timezone
from sqlalchemy import Column, Integer, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database.base import Base

class SleepRecord(Base):
    __tablename__ = "sleep_records"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    bedtime = Column(DateTime, nullable=False)
    wake_time = Column(DateTime, nullable=False)
    total_minutes = Column(Integer, nullable=False) # e.g. 452 (7h 32m)
    deep_minutes = Column(Integer, default=0)       # e.g. 130 (2h 10m)
    light_minutes = Column(Integer, default=0)      # e.g. 282 (4h 42m)
    awake_minutes = Column(Integer, default=0)      # e.g. 40 (40m)
    sleep_score = Column(Integer, default=84)       # 0-100 score
    consistency_score = Column(Integer, default=88) # %
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    user = relationship("User", back_populates="sleep_records")
