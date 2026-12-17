import pytest_asyncio
from app.database.connection import engine
from app.database.base import Base
import app.models # noqa: F401

@pytest_asyncio.fixture(autouse=True, scope="session")
async def prepare_database():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
    await engine.dispose()
