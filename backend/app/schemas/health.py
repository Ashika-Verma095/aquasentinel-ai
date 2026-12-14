from datetime import datetime, timezone

from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str
    service: str
    version: str
    environment: str
    city: str
    timestamp: datetime


def build_health_response(service: str, version: str, environment: str, city: str) -> HealthResponse:
    return HealthResponse(
        status="ok",
        service=service,
        version=version,
        environment=environment,
        city=city,
        timestamp=datetime.now(timezone.utc),
    )
