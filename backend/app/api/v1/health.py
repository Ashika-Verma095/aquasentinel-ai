from fastapi import APIRouter

from app.core.config import settings
from app.schemas.health import HealthResponse, build_health_response

router = APIRouter(tags=["system"])


@router.get("/health", response_model=HealthResponse, summary="Check API health")
async def health_check() -> HealthResponse:
    """Return API process health; this does not imply data-provider health."""
    return build_health_response(
        service=settings.app_name,
        version=settings.app_version,
        environment=settings.environment,
        city=settings.default_city,
    )
