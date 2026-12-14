"""Load the committed BBMP GeoJSON vulnerability inventory (read-only)."""
from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from app.schemas.inventory import DataProvenance, InventoryResponse, VulnerabilityLocation

DATA_DIR = Path(__file__).resolve().parents[2] / "data" / "processed"
DATASETS = (
    ("bbmp_low_lying_areas.geojson", "Low-lying area"),
    ("bbmp_flood_prone.geojson", "Flood-prone location"),
)
SOURCE_URL = "https://data.opencity.in/dataset/flooding-locations-in-bengaluru-urban"


def _read_features() -> tuple[list[VulnerabilityLocation], bool]:
    locations: list[VulnerabilityLocation] = []
    files_found = 0

    for filename, vulnerability_type in DATASETS:
        path = DATA_DIR / filename
        if not path.is_file():
            continue
        files_found += 1
        payload: dict[str, Any] = json.loads(path.read_text(encoding="utf-8"))
        for feature_index, feature in enumerate(payload.get("features", []), start=1):
            geometry = feature.get("geometry") or {}
            properties = feature.get("properties") or {}
            if geometry.get("type") != "Point":
                continue
            coordinates = geometry.get("coordinates") or []
            if len(coordinates) < 2:
                continue
            longitude, latitude = float(coordinates[0]), float(coordinates[1])
            name = str(properties.get("name") or f"{vulnerability_type} {feature_index}")
            retrieved_at = properties.get("retrieved_at")
            if not retrieved_at:
                continue
            source_name = str(properties.get("source_name") or "BBMP / KSRSAC")
            provenance = DataProvenance(
                source_name=source_name,
                source_url=properties.get("source_dataset_url") or SOURCE_URL,
                source_publisher="BBMP / KSRSAC",
                retrieved_at=retrieved_at,
                license_name="Public Domain (as listed in OpenCity catalogue)",
                data_status="public_dataset",
            )
            locations.append(
                VulnerabilityLocation(
                    id=f"{properties.get('source_layer', 'bbmp')}:{properties.get('source_feature_index', feature_index)}",
                    name=name,
                    latitude=latitude,
                    longitude=longitude,
                    area=name,
                    vulnerability_type=vulnerability_type,
                    description=properties.get("source_description"),
                    provenance=provenance,
                )
            )
    return locations, files_found == len(DATASETS)


async def list_vulnerability_locations(
    *, query: str | None = None, ward: str | None = None, limit: int = 100, offset: int = 0
) -> InventoryResponse:
    locations, all_sources_present = _read_features()
    filtered = locations

    if query:
        needle = query.casefold()
        filtered = [item for item in filtered if needle in item.name.casefold() or needle in (item.area or "").casefold()]
    if ward:
        # BBMP KML source records do not provide a normalized ward field.
        filtered = [item for item in filtered if item.ward_name and ward.casefold() in item.ward_name.casefold()]

    total = len(filtered)
    items = filtered[offset : offset + limit]
    if all_sources_present:
        message = "BBMP vulnerability inventory loaded from the committed source GeoJSON files. These are reference locations, not live flood incidents."
    else:
        message = "One or more BBMP GeoJSON source files are missing. Check backend/data/processed before relying on this inventory."
    return InventoryResponse(
        city="Bengaluru",
        total=total,
        items=items,
        data_available=all_sources_present,
        message=message,
    )
