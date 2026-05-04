from fastapi import APIRouter
from pydantic import BaseModel, EmailStr, Field

from src.controllers.auth_controller import login, signup

router = APIRouter(prefix="/auth", tags=["Auth"])


class SignupRequest(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(min_length=6, max_length=128)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6, max_length=128)


@router.post("/signup")
async def signup_route(payload: SignupRequest):
    data = await signup(payload.model_dump())
    return {"success": True, "data": data}


@router.post("/login")
async def login_route(payload: LoginRequest):
    data = await login(payload.model_dump())
    return {"success": True, "data": data}
