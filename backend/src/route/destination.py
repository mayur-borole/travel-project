from fastapi import APIRouter, Query

from src.controllers.destination_controller import get_destinations

router = APIRouter(tags=["Destinations"])


@router.get("/destinations")
async def destinations_route(city: str = Query(..., min_length=2, description="City name, e.g. Goa")):
    data = await get_destinations(city)
    return {"success": True, "count": len(data), "data": data}
