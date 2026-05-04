from typing import Optional

from fastapi import APIRouter, Query
from pydantic import BaseModel, EmailStr, Field

from src.controllers.booking_controller import create_booking, get_bookings

router = APIRouter(tags=["Bookings"])


class BookingCreateRequest(BaseModel):
    destinationId: str = Field(min_length=2, max_length=100)
    userId: Optional[str] = None
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    phone: str = Field(min_length=6, max_length=20)
    cost: float = Field(ge=0)
    source: Optional[str] = None
    people: Optional[int] = Field(default=None, ge=1)
    groupType: Optional[str] = None
    totalCost: Optional[float] = Field(default=None, ge=0)
    costPerHead: Optional[float] = Field(default=None, ge=0)
    travelMode: Optional[str] = None
    tripDate: Optional[str] = None


@router.post("/bookings")
async def create_booking_route(payload: BookingCreateRequest):
    data = await create_booking(payload.model_dump())
    return {"success": True, "data": data}


@router.get("/bookings")
async def get_bookings_route(userId: str | None = Query(default=None)):
    data = await get_bookings(userId)
    return {"success": True, "count": len(data), "data": data}
