from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_inventory_endpoint_loads_committed_bbmp_locations() -> None:
    response = client.get("/api/v1/inventory/locations")

    assert response.status_code == 200
    payload = response.json()
    assert payload["city"] == "Bengaluru"
    assert payload["total"] == 198
    assert len(payload["items"]) == 100
    assert payload["data_available"] is True
    assert payload["items"][0]["provenance"]["data_status"] == "public_dataset"


def test_inventory_supports_pagination_and_search() -> None:
    first_page = client.get("/api/v1/inventory/locations?limit=10&offset=0")
    second_page = client.get("/api/v1/inventory/locations?limit=10&offset=10")
    search = client.get("/api/v1/inventory/locations?q=Bhadrappa")

    assert first_page.status_code == 200
    assert second_page.status_code == 200
    assert first_page.json()["total"] == 198
    assert len(first_page.json()["items"]) == 10
    assert first_page.json()["items"][0]["id"] != second_page.json()["items"][0]["id"]
    assert search.status_code == 200
    assert search.json()["total"] >= 1
    assert all("Bhadrappa" in item["name"] for item in search.json()["items"])


def test_inventory_is_explicitly_unavailable_if_source_files_are_missing(monkeypatch) -> None:
    from app.services import inventory_service

    monkeypatch.setattr(inventory_service, "DATASETS", (("missing.geojson", "Missing"),))
    result = client.get("/api/v1/inventory/locations")

    assert result.status_code == 200
    assert result.json()["data_available"] is False
