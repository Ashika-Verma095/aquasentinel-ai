from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint_returns_service_metadata() -> None:
    response = client.get("/api/v1/health")

    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["service"] == "AquaSentinel AI API"
    assert payload["city"] == "Bengaluru"
    assert payload["timestamp"].endswith("Z") or payload["timestamp"].endswith("+00:00")
