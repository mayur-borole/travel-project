from datetime import datetime, timezone

from fastapi import HTTPException, status

from src.db.connection import get_all_bookings, get_bookings_by_user, insert_booking


async def create_booking(payload: dict) -> dict:
    user_id = payload.get("userId") or "anonymous"
    booking_doc = {
        "destinationId": payload["destinationId"],
        "userId": user_id,
        "name": payload["name"].strip(),
        "email": payload["email"].strip().lower(),
        "phone": payload["phone"].strip(),
        "cost": payload["cost"],
        "source": (payload.get("source") or "").strip() or None,
        "people": payload.get("people"),
        "groupType": payload.get("groupType"),
        "totalCost": payload.get("totalCost"),
        "costPerHead": payload.get("costPerHead"),
        "travelMode": payload.get("travelMode"),
        "tripDate": payload.get("tripDate"),
        "date": datetime.now(timezone.utc),
    }

    try:
        booking_doc = insert_booking(booking_doc)
        booking_doc["id"] = str(booking_doc["_id"])
        booking_doc["date"] = booking_doc["date"].isoformat()
        return booking_doc
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create booking",
        ) from exc


async def get_bookings(user_id: str | None = None) -> list[dict]:
    try:
        docs = get_bookings_by_user(user_id) if user_id else get_all_bookings()
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch bookings",
        ) from exc

    bookings = []
    for doc in docs:
        bookings.append(
            {
                "id": str(doc["_id"]),
                "destinationId": doc["destinationId"],
                "userId": doc["userId"],
                "name": doc["name"],
                "email": doc["email"],
                "phone": doc["phone"],
                "cost": doc["cost"],
                "source": doc.get("source"),
                "people": doc.get("people"),
                "groupType": doc.get("groupType"),
                "totalCost": doc.get("totalCost"),
                "costPerHead": doc.get("costPerHead"),
                "travelMode": doc.get("travelMode"),
                "tripDate": doc.get("tripDate"),
                "date": doc["date"].isoformat() if hasattr(doc["date"], "isoformat") else str(doc["date"]),
            }
        )

    return bookings
