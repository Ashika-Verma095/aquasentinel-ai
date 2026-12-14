from fastapi import APIRouter

from app.api.v1.health import router as health_router\nfrom app.api.v1.inventory import router as inventory_router

api_router = APIRouter()
api_router.include_router(health_router)\napi_router.include_router(inventory_router)
