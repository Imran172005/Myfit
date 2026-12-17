from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database.base import Base

class ConnectedDevice(Base):
    __tablename__ = "connected_devices"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    device_id = Column(String(100), unique=True, index=True, nullable=False) # e.g. BLE MAC / UUID
    device_name = Column(String(100), default="MYFIT BAND")
    firmware_version = Column(String(50), default="v1.0.0")
    battery_percentage = Column(Integer, default=100)
    last_synced = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    user = relationship("User", back_populates="devices")
