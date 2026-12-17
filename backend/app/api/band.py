from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete
from app.database.connection import get_db
from app.models.user import User
from app.models.device import ConnectedDevice
from app.schemas.device import DeviceCreate, DeviceResponse
from app.services.band_service import register_or_update_device, get_user_device
from app.api.deps import get_current_user

router = APIRouter(prefix="/band", tags=["Band"])

@router.post("/connect", response_model=DeviceResponse)
async def connect_band(
    data: DeviceCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    device = await register_or_update_device(db, current_user.id, data)
    return DeviceResponse.model_validate(device)

@router.get("", response_model=Optional[DeviceResponse])
async def get_band_status(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    device = await get_user_device(db, current_user.id)
    if not device:
        # Return demo device representation
        from datetime import datetime, timezone
        return DeviceResponse(
            id=1,
            user_id=current_user.id,
            device_id="MF-BAND-88B2",
            device_name="MYFIT BAND",
            firmware_version="v1.0.0",
            battery_percentage=82,
            last_synced=datetime.now(timezone.utc),
            created_at=datetime.now(timezone.utc)
        )
    return DeviceResponse.model_validate(device)

@router.delete("/{device_id}")
async def disconnect_band(
    device_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    stmt = delete(ConnectedDevice).where(ConnectedDevice.user_id == current_user.id, ConnectedDevice.device_id == device_id)
    await db.execute(stmt)
    return {"status": "disconnected", "device_id": device_id}
