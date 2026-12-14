"""Read-only inventory service.

The initial adapter intentionally returns no records until source files have been
reviewed, licensed and imported. It must not synthesize sample flood locations.
"""

from app.schemas.inventory import InventoryResponse


async def list_vulnerability_locations(
    *, query: str | None = None, ward: str | None = None, limit: int = 100, offset: int = 0
) -> InventoryResponse:
    del query, ward, limit, offset
    return InventoryResponse(
        city="Bengaluru",
        total=0,
        items=[],
        data_available=False,
        message=(
            "Bengaluru vulnerability inventory has not yet been imported. "
            "No locations are being fabricated."
        ),
    )
