from fastapi import HTTPException, status
from starlette.concurrency import run_in_threadpool

from src.services.google_places import get_places

DESTINATION_PROFILES = [
    {
        "destinationId": "goa",
        "city": "Goa",
        "tripType": "India",
        "bestSeason": "Winter",
        "weather": "Warm",
        "travelStyle": "Beach",
        "estimatedCost": 8000,
    },
    {
        "destinationId": "manali",
        "city": "Manali",
        "tripType": "India",
        "bestSeason": "Summer",
        "weather": "Cold",
        "travelStyle": "Adventure",
        "estimatedCost": 12000,
    },
    {
        "destinationId": "kerala",
        "city": "Kerala",
        "tripType": "India",
        "bestSeason": "Winter",
        "weather": "Moderate",
        "travelStyle": "Nature",
        "estimatedCost": 15000,
    },
    {
        "destinationId": "jaipur",
        "city": "Jaipur",
        "tripType": "India",
        "bestSeason": "Winter",
        "weather": "Moderate",
        "travelStyle": "Relaxation",
        "estimatedCost": 7000,
    },
    {
        "destinationId": "ladakh",
        "city": "Ladakh",
        "tripType": "India",
        "bestSeason": "Summer",
        "weather": "Cold",
        "travelStyle": "Adventure",
        "estimatedCost": 20000,
    },
    {
        "destinationId": "andaman",
        "city": "Andaman",
        "tripType": "India",
        "bestSeason": "Winter",
        "weather": "Warm",
        "travelStyle": "Beach",
        "estimatedCost": 25000,
    },
    {
        "destinationId": "delhi",
        "city": "Delhi",
        "tripType": "India",
        "bestSeason": "Winter",
        "weather": "Moderate",
        "travelStyle": "Relaxation",
        "estimatedCost": 6000,
    },
    {
        "destinationId": "agra",
        "city": "Agra",
        "tripType": "India",
        "bestSeason": "Winter",
        "weather": "Moderate",
        "travelStyle": "Relaxation",
        "estimatedCost": 5000,
    },
    {
        "destinationId": "varanasi",
        "city": "Varanasi",
        "tripType": "India",
        "bestSeason": "Winter",
        "weather": "Moderate",
        "travelStyle": "Nature",
        "estimatedCost": 7000,
    },
    {
        "destinationId": "udaipur",
        "city": "Udaipur",
        "tripType": "India",
        "bestSeason": "Winter",
        "weather": "Moderate",
        "travelStyle": "Relaxation",
        "estimatedCost": 9000,
    },
    {
        "destinationId": "rishikesh",
        "city": "Rishikesh",
        "tripType": "India",
        "bestSeason": "Winter",
        "weather": "Moderate",
        "travelStyle": "Adventure",
        "estimatedCost": 8000,
    },
    {
        "destinationId": "shimla",
        "city": "Shimla",
        "tripType": "India",
        "bestSeason": "Winter",
        "weather": "Cold",
        "travelStyle": "Relaxation",
        "estimatedCost": 10000,
    },
    {
        "destinationId": "darjeeling",
        "city": "Darjeeling",
        "tripType": "India",
        "bestSeason": "Spring",
        "weather": "Cold",
        "travelStyle": "Nature",
        "estimatedCost": 11000,
    },
    {
        "destinationId": "dubai",
        "city": "Dubai",
        "tripType": "Foreign",
        "bestSeason": "Winter",
        "weather": "Warm",
        "travelStyle": "Relaxation",
        "estimatedCost": 65000,
    },
    {
        "destinationId": "singapore",
        "city": "Singapore",
        "tripType": "Foreign",
        "bestSeason": "Winter",
        "weather": "Warm",
        "travelStyle": "Nature",
        "estimatedCost": 70000,
    },
    {
        "destinationId": "thailand",
        "city": "Thailand",
        "tripType": "Foreign",
        "bestSeason": "Winter",
        "weather": "Warm",
        "travelStyle": "Beach",
        "estimatedCost": 50000,
    },
    {
        "destinationId": "bali",
        "city": "Bali",
        "tripType": "Foreign",
        "bestSeason": "Summer",
        "weather": "Warm",
        "travelStyle": "Beach",
        "estimatedCost": 55000,
    },
    {
        "destinationId": "switzerland",
        "city": "Switzerland",
        "tripType": "Foreign",
        "bestSeason": "Winter",
        "weather": "Cold",
        "travelStyle": "Adventure",
        "estimatedCost": 150000,
    },
    {
        "destinationId": "paris",
        "city": "Paris",
        "tripType": "Foreign",
        "bestSeason": "Spring",
        "weather": "Moderate",
        "travelStyle": "Relaxation",
        "estimatedCost": 120000,
    },
    {
        "destinationId": "london",
        "city": "London",
        "tripType": "Foreign",
        "bestSeason": "Summer",
        "weather": "Moderate",
        "travelStyle": "Relaxation",
        "estimatedCost": 110000,
    },
    {
        "destinationId": "bangkok",
        "city": "Bangkok",
        "tripType": "Foreign",
        "bestSeason": "Winter",
        "weather": "Warm",
        "travelStyle": "Beach",
        "estimatedCost": 45000,
    },
    {
        "destinationId": "tokyo",
        "city": "Tokyo",
        "tripType": "Foreign",
        "bestSeason": "Spring",
        "weather": "Moderate",
        "travelStyle": "Adventure",
        "estimatedCost": 130000,
    },
    {
        "destinationId": "rome",
        "city": "Rome",
        "tripType": "Foreign",
        "bestSeason": "Spring",
        "weather": "Moderate",
        "travelStyle": "Relaxation",
        "estimatedCost": 115000,
    },
]


def _filter_profiles(filters: dict) -> list[dict]:
    budget = filters.get("budget")
    members = filters.get("members") or 1
    group_type = filters.get("groupType")
    season = filters.get("season")
    weather = filters.get("weather")
    travel_style = filters.get("travelStyle")
    trip_type = filters.get("tripType")

    per_person_budget = None
    if budget is not None:
        per_person_budget = budget / max(int(members), 1)

    results = []
    for profile in DESTINATION_PROFILES:
        budget_match = per_person_budget is None or abs(profile["estimatedCost"] - per_person_budget) <= 3000
        season_match = not season or profile["bestSeason"] == season
        weather_match = not weather or profile["weather"] == weather
        style_match = not travel_style or profile["travelStyle"] == travel_style
        trip_type_match = not trip_type or profile["tripType"] == trip_type
        group_match = not group_type or group_type in {"Family", "Friends", "Couple", "Solo"}

        if budget_match and trip_type_match and group_match and (season_match or weather_match or style_match):
            results.append(profile)

    return results


async def get_recommendations(filters: dict) -> list[dict]:
    selected_profiles = _filter_profiles(filters)
    recommendations: list[dict] = []

    try:
        for profile in selected_profiles:
            places = await run_in_threadpool(get_places, profile["city"])
            for place in places[:5]:
                recommendations.append(
                    {
                        "destinationId": profile["destinationId"],
                        "city": profile["city"],
                        "bestSeason": profile["bestSeason"],
                        "weather": profile["weather"],
                        "travelStyle": profile["travelStyle"],
                        "estimatedCost": profile["estimatedCost"],
                        **place,
                    }
                )
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Failed to generate recommendations",
        ) from exc

    recommendations.sort(key=lambda item: item.get("rating") or 0, reverse=True)
    return recommendations
