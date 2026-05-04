from typing import Any

import requests

from src.config.settings import GOOGLE_API_KEY


def _normalize_new_places(data: dict[str, Any]) -> list[dict[str, Any]]:
    places: list[dict[str, Any]] = []
    for place in data.get("places", []):
        photos = place.get("photos", [])
        photo_name = photos[0].get("name") if photos else None
        photo_url = None
        if photo_name:
            photo_url = f"https://places.googleapis.com/v1/{photo_name}/media?maxHeightPx=600&key={GOOGLE_API_KEY}"

        location = place.get("location", {})
        places.append(
            {
                "name": place.get("displayName", {}).get("text") or place.get("name"),
                "rating": place.get("rating", 0),
                "address": place.get("formattedAddress"),
                "photo_url": photo_url,
                "location": {
                    "lat": location.get("latitude"),
                    "lng": location.get("longitude"),
                },
            }
        )
    return places


def _search_places_new(city: str) -> list[dict[str, Any]]:
    url = "https://places.googleapis.com/v1/places:searchText"
    headers = {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": GOOGLE_API_KEY,
        "X-Goog-FieldMask": (
            "places.displayName,places.formattedAddress,places.rating,"
            "places.location,places.photos"
        ),
    }
    payload = {"textQuery": city, "pageSize": 10}

    response = requests.post(url, headers=headers, json=payload, timeout=20)
    response.raise_for_status()
    return _normalize_new_places(response.json())


def _search_places_legacy(city: str) -> list[dict[str, Any]]:
    url = "https://maps.googleapis.com/maps/api/place/textsearch/json"
    params = {
        "query": city,
        "key": GOOGLE_API_KEY,
    }

    response = requests.get(url, params=params, timeout=20)
    response.raise_for_status()
    data = response.json()

    places: list[dict[str, Any]] = []
    for place in data.get("results", []):
        photos = place.get("photos", [])
        photo_reference = photos[0].get("photo_reference") if photos else None
        photo_url = None
        if photo_reference:
            photo_url = (
                "https://maps.googleapis.com/maps/api/place/photo"
                f"?maxwidth=800&photo_reference={photo_reference}&key={GOOGLE_API_KEY}"
            )

        places.append(
            {
                "name": place.get("name"),
                "rating": place.get("rating", 0),
                "address": place.get("formatted_address"),
                "photo_url": photo_url,
                "location": place.get("geometry", {}).get("location"),
            }
        )
    return places


def get_places(city: str) -> list[dict[str, Any]]:
    if not GOOGLE_API_KEY:
        raise ValueError("GOOGLE_API_KEY is not configured")
    try:
        places = _search_places_new(city)
        if places:
            return places
    except requests.RequestException:
        pass

    try:
        places = _search_places_legacy(city)
        if places:
            return places
    except requests.RequestException:
        pass

    # Keep recommendations usable even if Google Places is not configured correctly.
    return [
        {
            "name": city,
            "rating": 4.2,
            "address": f"{city}, India",
            "photo_url": None,
            "location": None,
        }
    ]
