from datetime import datetime
from uuid import uuid4

_users_by_email: dict[str, dict] = {}
_bookings: list[dict] = []


def find_user_by_email(email: str) -> dict | None:
	return _users_by_email.get(email)


def insert_user(user_doc: dict) -> dict:
	user = {**user_doc, "_id": str(uuid4())}
	_users_by_email[user["email"]] = user
	return user


def insert_booking(booking_doc: dict) -> dict:
	booking = {**booking_doc, "_id": str(uuid4())}
	_bookings.append(booking)
	return booking


def get_bookings_by_user(user_id: str) -> list[dict]:
	user_bookings = [booking for booking in _bookings if booking.get("userId") == user_id]
	user_bookings.sort(key=lambda item: item.get("date", datetime.min), reverse=True)
	return user_bookings


def get_all_bookings() -> list[dict]:
	return list(_bookings)
