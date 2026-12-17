from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "MYFIT API"
    VERSION: str = "1.0.0"
    DEBUG: bool = True
    
    # Security & JWT
    SECRET_KEY: str = "myfit-super-secret-futuristic-jwt-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 43200  # 30 days
    
    # Database
    DATABASE_URL: str = "sqlite+aiosqlite:///./myfit.db"
    
    # AI Provider configuration (OpenAI-compatible)
    AI_PROVIDER: str = "mock"  # "openai", "groq", "deepseek", "mock"
    AI_API_KEY: str = ""
    AI_BASE_URL: str = "https://api.openai.com/v1"
    AI_MODEL: str = "gpt-4o-mini"
    
    # CORS
    CORS_ORIGINS: List[str] = ["*"]
    
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

settings = Settings()
