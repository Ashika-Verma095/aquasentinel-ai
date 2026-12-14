from datetime import datetime, timezone
from pydantic import BaseModel, HttpUrl


class WeatherSourceStatus(BaseModel):
    provider: str
    status: str
    coverage: str
    parameters: list[str]
    reported_update_interval_minutes: int | None = None
    data_available_in_api: bool
    official_dashboard_url: HttpUrl
    query_interface_url: HttpUrl
    note: str
    checked_at: datetime


def ksndmc_source_status() -> WeatherSourceStatus:
    return WeatherSourceStatus(
        provider="Karnataka State Natural Disaster Monitoring Centre (KSNDMC)",
        status="portal_available_api_not_integrated",
        coverage="Karnataka, with Bengaluru/BBMP dashboard and local monitoring views",
        parameters=["rainfall_mm", "rainfall_intensity_mm_per_hour", "temperature_c", "relative_humidity_percent", "wind_speed_m_per_s", "wind_direction_degrees", "cloudiness", "weather_forecast", "alerts_and_advisories"],
        reported_update_interval_minutes=15,
        data_available_in_api=False,
        official_dashboard_url="https://ksndmc.org/Rainfall_Info.aspx",
        query_interface_url="https://ksndmc.org/QueryInterface",
        note="KSNDMC describes station observations arriving every 15 minutes and provides a public dashboard/query interface. A stable, documented public machine API was not verified, so this endpoint reports source availability and does not invent or scrape observation values. Connect an authorised feed/export when KSNDMC provides one.",
        checked_at=datetime.now(timezone.utc),
    )
