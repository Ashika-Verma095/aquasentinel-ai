# AquaSentinel AI — Backend

Bengaluru-first API foundation for the AquaSentinel AI urban flood intelligence platform.

## Stack
- Python 3.11+
- FastAPI and Pydantic Settings
- HTTPX for external provider integrations
- Pytest for API tests

## Setup
From the repository root:

    cd backend
    python -m venv .venv
    # Windows PowerShell: .venv\\Scripts\\Activate.ps1
    # macOS/Linux: source .venv/bin/activate
    pip install -r requirements.txt
    copy .env.example .env  # Windows; on macOS/Linux use: cp .env.example .env
    uvicorn app.main:app --reload --port 8000

API documentation: http://localhost:8000/docs
- Health: http://localhost:8000/api/v1/health
- Inventory: http://localhost:8000/api/v1/inventory/locations (not imported until BBMP KML is processed)
- KSNDMC source status: http://localhost:8000/api/v1/weather/sources/ksndmc

Run tests from backend/ with pytest.

## Data integrity
- Keep forecasts, historical observations, vulnerability inventory and verified incident reports distinct.
- Preserve source and observation/forecast timestamps for provider-derived data.
- Missing provider data must be returned as unavailable, never fabricated or silently replaced with live-looking samples.
- ML output is a model estimate, not a confirmed flood report.
- Initial geographic scope is Bengaluru, Karnataka, India.

## Current implementation status
The API process, configuration, CORS policy, health endpoint, BBMP KML importer and KSNDMC source-status endpoint are implemented. BBMP KML files have not yet been downloaded, inspected or imported. KSNDMC's official portal and stated 15-minute station reporting cadence are documented, but a supported machine-readable feed is not yet connected. Database persistence, scheduled weather ingestion, GIS, routing and ML inference remain planned.
