from datetime import datetime, timezone
from sqlalchemy import Column, Integer, Float, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database.base import Base

class Workout(Base):
    __tablename__ = "workouts"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    workout_type = Column(String(50), nullable=False) # Running, Walking, Cycling, Gym, HIIT, Yoga, Other
    start_time = Column(DateTime, nullable=False)
    end_time = Column(DateTime, nullable=False)
    duration_seconds = Column(Integer, nullable=False)
    distance_km = Column(Float, default=0.0)
    calories = Column(Integer, default=0)
    steps = Column(Integer, default=0)
    avg_heart_rate = Column(Integer, default=0)
    max_heart_rate = Column(Integer, default=0)
    pace = Column(String(20), nullable=True) # e.g. "5:24 /km"
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    user = relationship("User", back_populates="workouts")
