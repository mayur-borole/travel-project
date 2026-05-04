from fastapi import APIRouter

from src.controllers.analytics_controller import get_analytics

router = APIRouter(tags=["Analytics"])


@router.get("/analytics")
async def analytics_route():
    data = await get_analytics()
    return {"success": True, "data": data}
