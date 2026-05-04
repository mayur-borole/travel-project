import bcrypt
from fastapi import HTTPException, status

from src.db.connection import find_user_by_email, insert_user


def _sanitize_user(doc: dict) -> dict:
    return {
        "id": str(doc["_id"]),
        "name": doc["name"],
        "email": doc["email"],
    }


async def signup(payload: dict) -> dict:
    email = payload["email"].strip().lower()

    existing_user = find_user_by_email(email)
    if existing_user:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email already registered")

    hashed_password = bcrypt.hashpw(payload["password"].encode("utf-8"), bcrypt.gensalt()).decode("utf-8")
    user_doc = {
        "name": payload["name"].strip(),
        "email": email,
        "password": hashed_password,
    }

    user_doc = insert_user(user_doc)
    return {"user": _sanitize_user(user_doc)}


async def login(payload: dict) -> dict:
    email = payload["email"].strip().lower()
    user = find_user_by_email(email)

    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

    if not bcrypt.checkpw(payload["password"].encode("utf-8"), user["password"].encode("utf-8")):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

    return {"user": _sanitize_user(user)}
