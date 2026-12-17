from typing import Optional
from datetime import datetime
from pydantic import BaseModel, ConfigDict

class DeviceCreate(BaseModel):
    device_id: str
    device_name: Optional[str] = "MYFIT BAND"
    firmware_version: Optional[str] = "v1.0.0"
    battery_percentage: Optional[int] = 100

class DeviceUpdate(BaseModel):
    device_name: Optional[str] = None
    firmware_version: Optional[str] = None
    battery_percentage: Optional[int] = None

class DeviceResponse(BaseModel):
    id: int
    user_id: int
    device_id: str
    device_name: str
    firmware_version: str
    battery_percentage: int
    last_synced: datetime
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
