from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from src.route import analytics, auth, booking, chat, destination, recommendation

app = FastAPI(title="Smart Travel Planner API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080", "http://localhost:8081", "http://127.0.0.1:8080", "http://127.0.0.1:8081"],
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(destination.router)
app.include_router(booking.router)
app.include_router(recommendation.router)
app.include_router(chat.router)
app.include_router(analytics.router)


@app.get("/")
async def root() -> dict[str, str]:
    return {"message": "Travel Backend Running"}
