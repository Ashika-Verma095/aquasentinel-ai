from fastapi import APIRouter
from app.schemas.weather import WeatherSourceStatus, ksndmc_source_status

router = APIRouter(prefix="/weather", tags=["weather"])


@router.get("/sources/ksndmc", response_model=WeatherSourceStatus)
async def get_ksndmc_source_status() -> WeatherSourceStatus:
    """Return KSNDMC provenance, monitoring cadence and verified integration status."""
    return ksndmc_source_status()
