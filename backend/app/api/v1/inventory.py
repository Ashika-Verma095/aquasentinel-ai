from fastapi import APIRouter, Query

from app.schemas.inventory import InventoryResponse
from app.services.inventory_service import list_vulnerability_locations

router = APIRouter(prefix="/inventory", tags=["inventory"])


@router.get("/locations", response_model=InventoryResponse, summary="List Bengaluru flood-vulnerability locations")
async def get_locations(
    q: str | None = Query(default=None, min_length=1, max_length=120),
    ward: str | None = Query(default=None, min_length=1, max_length=80),
    limit: int = Query(default=100, ge=1, le=500),
    offset: int = Query(default=0, ge=0),
) -> InventoryResponse:
    """Return source-backed vulnerability inventory, not live flood incidents."""
    return await list_vulnerability_locations(query=q, ward=ward, limit=limit, offset=offset)
