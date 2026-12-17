from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.database.connection import engine
from app.database.base import Base
# Import all models to ensure metadata registration
import app.models # noqa: F401

from app.api import auth, health, steps, workouts, sleep, band, ai

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize tables
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    # Clean shutdown
    await engine.dispose()

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Backend API for MYFIT Screenless Smart Fitness Band",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API Routers under /api
api_prefix = "/api"
app.include_router(auth.router, prefix=api_prefix)
app.include_router(health.router, prefix=api_prefix)
app.include_router(steps.router, prefix=api_prefix)
app.include_router(workouts.router, prefix=api_prefix)
app.include_router(sleep.router, prefix=api_prefix)
app.include_router(band.router, prefix=api_prefix)
app.include_router(ai.router, prefix=api_prefix)

@app.get("/")
async def root():
    return {
        "app": "MYFIT API",
        "status": "healthy",
        "version": settings.VERSION,
        "tagline": "Your health. Your data. Your progress."
    }
