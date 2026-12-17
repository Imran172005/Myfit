from datetime import datetime, timezone
from typing import Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.device import ConnectedDevice
from app.schemas.device import DeviceCreate

async def register_or_update_device(db: AsyncSession, user_id: int, data: DeviceCreate) -> ConnectedDevice:
    stmt = select(ConnectedDevice).where(ConnectedDevice.user_id == user_id, ConnectedDevice.device_id == data.device_id)
    result = await db.execute(stmt)
    device = result.scalars().first()
    
    if device:
        if data.device_name:
            device.device_name = data.device_name
        if data.firmware_version:
            device.firmware_version = data.firmware_version
        if data.battery_percentage is not None:
            device.battery_percentage = data.battery_percentage
        device.last_synced = datetime.now(timezone.utc)
    else:
        device = ConnectedDevice(
            user_id=user_id,
            device_id=data.device_id,
            device_name=data.device_name or "MYFIT BAND",
            firmware_version=data.firmware_version or "v1.0.0",
            battery_percentage=data.battery_percentage or 100,
            last_synced=datetime.now(timezone.utc),
            created_at=datetime.now(timezone.utc)
        )
        db.add(device)
        
    await db.flush()
    await db.refresh(device)
    return device

async def get_user_device(db: AsyncSession, user_id: int) -> Optional[ConnectedDevice]:
    stmt = select(ConnectedDevice).where(ConnectedDevice.user_id == user_id).order_by(ConnectedDevice.last_synced.desc())
    result = await db.execute(stmt)
    return result.scalars().first()
