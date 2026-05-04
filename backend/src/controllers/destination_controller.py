from fastapi import HTTPException, status
from starlette.concurrency import run_in_threadpool

from src.services.google_places import get_places


async def get_destinations(city: str) -> list[dict]:
    try:
        return await run_in_threadpool(get_places, city)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Failed to fetch destinations from Google Places",
        ) from exc
