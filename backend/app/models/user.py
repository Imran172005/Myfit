from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database.base import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    name = Column(String(100), nullable=False)
    avatar = Column(String(500), nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))
    
    # Relationships (selectin for async SQLAlchemy)
    devices = relationship("ConnectedDevice", back_populates="user", cascade="all, delete-orphan", lazy="selectin")
    health_records = relationship("HealthRecord", back_populates="user", cascade="all, delete-orphan", lazy="selectin")
    workouts = relationship("Workout", back_populates="user", cascade="all, delete-orphan", lazy="selectin")
    sleep_records = relationship("SleepRecord", back_populates="user", cascade="all, delete-orphan", lazy="selectin")
    goals = relationship("DailyGoal", back_populates="user", uselist=False, cascade="all, delete-orphan", lazy="selectin")
    insights = relationship("AIInsight", back_populates="user", cascade="all, delete-orphan", lazy="selectin")

class DailyGoal(Base):
    __tablename__ = "daily_goals"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    steps = Column(Integer, default=10000)
    calories = Column(Integer, default=2200)
    workout_minutes = Column(Integer, default=45)
    sleep_hours = Column(Integer, default=8)
    distance_km = Column(Integer, default=8)
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))
    
    user = relationship("User", back_populates="goals")
