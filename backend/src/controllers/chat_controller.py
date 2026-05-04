from fastapi import HTTPException, status
from starlette.concurrency import run_in_threadpool

from src.services.ai_service import generate_response


async def chat(message: str) -> dict:
    try:
        return await run_in_threadpool(generate_response, message)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=str(exc) or "Chat provider error",
        ) from exc
