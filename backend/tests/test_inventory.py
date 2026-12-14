from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_inventory_endpoint_does_not_invent_unloaded_locations() -> None:
    response = client.get("/api/v1/inventory/locations")

    assert response.status_code == 200
    payload = response.json()
    assert payload["city"] == "Bengaluru"
    assert payload["total"] == 0
    assert payload["items"] == []
    assert payload["data_available"] is False
    assert "not yet been imported" in payload["message"]
