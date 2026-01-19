from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import List

class Settings(BaseSettings):
    PROJECT_NAME: str = "AI Project Management Tool"
    API_V1_STR: str = "/api/v1"
    
    # CORS
    BACKEND_CORS_ORIGINS: List[str] = ["http://localhost:5173", "http://localhost:3000"]

    # MongoDB
    MONGODB_URL: str = "mongodb://localhost:27017"
    DATABASE_NAME: str = "ai_pm_tool"

    # OpenAI
    OPENAI_API_KEY: str = "sk-..."  # Placeholder or env var

    model_config = SettingsConfigDict(env_file=".env")

settings = Settings()
