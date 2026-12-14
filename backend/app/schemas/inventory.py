from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


class DataProvenance(BaseModel):
    source_name: str
    source_url: str | None = None
    source_publisher: str | None = None
    source_updated_at: datetime | None = None
    retrieved_at: datetime
    license_name: str | None = None
    data_status: Literal["official", "public_dataset", "derived", "unverified"]


class VulnerabilityLocation(BaseModel):
    id: str
    name: str
    latitude: float = Field(ge=-90, le=90)
    longitude: float = Field(ge=-180, le=180)
    area: str | None = None
    ward_name: str | None = None
    zone_name: str | None = None
    vulnerability_type: str | None = None
    description: str | None = None
    provenance: DataProvenance


class InventoryResponse(BaseModel):
    city: str
    total: int
    items: list[VulnerabilityLocation]
    data_available: bool
    message: str | None = None
