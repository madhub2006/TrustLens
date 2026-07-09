"""
TrustLens API - Production Foundation

This is the core API server for TrustLens, built with FastAPI.
"""
import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic_settings import BaseSettings

logger = logging.getLogger(__name__)


class Settings(BaseSettings):
    """Application configuration."""

    app_name: str = "TrustLens API"
    api_version: str = "0.1.0"
    environment: str = "development"
    debug: bool = True
    database_url: str = "postgresql://user:password@localhost:5432/trustlens"
    redis_url: str = "redis://localhost:6379"
    log_level: str = "INFO"

    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Manage application lifespan."""
    logger.info("Starting TrustLens API v%s", settings.api_version)
    yield
    logger.info("Shutting down TrustLens API")


app = FastAPI(
    title=settings.app_name,
    version=settings.api_version,
    description="Production-grade API foundation for TrustLens",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", tags=["System"])
async def health_check() -> dict:
    """Health check endpoint."""
    return {
        "status": "ok",
        "service": settings.app_name,
        "version": settings.api_version,
        "environment": settings.environment,
    }


@app.get("/", tags=["System"])
async def root() -> dict:
    """Root endpoint."""
    return {
        "message": "TrustLens API - Production Foundation Ready",
        "version": settings.api_version,
        "docs": "/docs",
        "redoc": "/redoc",
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level=settings.log_level.lower(),
    )
