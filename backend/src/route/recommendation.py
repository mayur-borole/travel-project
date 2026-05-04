from typing import Optional

from fastapi import APIRouter
from pydantic import BaseModel, Field

from src.controllers.recommendation_controller import get_recommendations

router = APIRouter(tags=["Recommendations"])


class RecommendationRequest(BaseModel):
    budget: Optional[int] = Field(default=None, ge=0)
    members: Optional[int] = Field(default=1, ge=1, le=20)
    groupType: Optional[str] = None
    season: Optional[str] = None
    weather: Optional[str] = None
    travelStyle: Optional[str] = None
    tripType: Optional[str] = None


@router.post("/recommendations")
async def recommendations_route(payload: RecommendationRequest):
    data = await get_recommendations(payload.model_dump())
    return {"success": True, "count": len(data), "data": data}
