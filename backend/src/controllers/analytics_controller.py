from collections import Counter

from fastapi import HTTPException, status

from src.db.connection import get_all_bookings


async def get_analytics() -> dict:
    try:
        bookings = get_all_bookings()
        total_bookings = len(bookings)

        destination_counts = Counter(booking.get("destinationId") for booking in bookings)
        most_popular_destination = destination_counts.most_common(1)[0][0] if destination_counts else None

        monthly_counts = Counter()
        for booking in bookings:
            booking_date = booking.get("date")
            if hasattr(booking_date, "strftime"):
                month_key = booking_date.strftime("%Y-%m")
            else:
                month_key = str(booking_date)[:7]
            monthly_counts[month_key] += 1

        monthly_stats = [
            {"month": month, "bookings": count}
            for month, count in sorted(monthly_counts.items(), key=lambda item: item[0])
        ]

        return {
            "totalBookings": total_bookings,
            "mostPopularDestination": most_popular_destination,
            "monthlyStats": monthly_stats,
        }
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to compute analytics",
        ) from exc
