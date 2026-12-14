import asyncio
from app.api.v1.weather import get_ksndmc_source_status


def test_ksndmc_source_is_not_misrepresented_as_live_api_data():
    result = asyncio.run(get_ksndmc_source_status())
    assert result.provider.startswith("Karnataka State Natural Disaster")
    assert result.reported_update_interval_minutes == 15
    assert result.data_available_in_api is False
    assert result.status == "portal_available_api_not_integrated"
    assert "rainfall_mm" in result.parameters
