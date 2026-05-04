from fastapi import APIRouter
from pydantic import BaseModel, Field

from src.controllers.chat_controller import chat

router = APIRouter(tags=["Chat"])


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=5000)


@router.post("/chat")
async def chat_route(payload: ChatRequest):
    data = await chat(payload.message)
    return {"success": True, "data": data}
