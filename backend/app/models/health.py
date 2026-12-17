from datetime import datetime, timezone
from sqlalchemy import Column, Integer, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database.base import Base

class HealthRecord(Base):
    __tablename__ = "health_records"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    timestamp = Column(DateTime, default=lambda: datetime.now(timezone.utc), index=True)
    heart_rate = Column(Integer, nullable=False) # BPM
    spo2 = Column(Integer, nullable=False)       # %
    steps = Column(Integer, nullable=False)      # Cumulative steps today
    calories = Column(Integer, nullable=False)   # kcal burned
    distance = Column(Float, nullable=False)     # km (or meters converted to km)
    temperature = Column(Float, default=36.5)    # °C
    battery = Column(Integer, default=100)       # %
    
    user = relationship("User", back_populates="health_records")
