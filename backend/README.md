# AquaSentinel AI — Backend

Bengaluru-first API foundation for the AquaSentinel AI urban flood intelligence platform.

## Stack

- Python 3.11+
- FastAPI and Pydantic Settings
- HTTPX for external provider integrations
- Pytest for API tests

## Setup

From the repository root:

```bash
cd backend
python -m venv .venv
# Windows PowerShell: .venv\\Scripts\\Activate.ps1
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
copy .env.example .env  # Windows; on macOS/Linux use: cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

API documentation: http://localhost:8000/docs
Health check: http://localhost:8000/api/v1/health
Inventory API: http://localhost:8000/api/v1/inventory/locations (currently returns an explicit not-yet-imported state)

Run tests from the backend directory:

```bash
pytest
```

## Architecture direction

```
app/
  api/v1/       HTTP routes and request handling
  core/         settings and shared application configuration
  schemas/      validated API contracts
  services/     provider and domain logic
  models/       database models (planned)
  ml/           training, evaluation and inference (planned)
tests/          API and service tests
```

## Data integrity rules

- Keep forecast data, historical observations, vulnerability inventory and verified incident reports as distinct data types.
- Every provider-derived response must preserve its source and observation/forecast timestamp.
- Missing provider data must be returned as unavailable, never fabricated or silently replaced with a live-looking sample.
- ML output will be labelled as a model estimate and will not be presented as a confirmed flood report.
- Initial geographic scope is Bengaluru, Karnataka, India.

## Current implementation status

This commit establishes the API process, configuration, CORS policy and health endpoint only. It does not yet connect weather, GIS, routing, database, incident ingestion or ML inference.
