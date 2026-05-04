export interface TravelMemory {
  name?: string;
  email?: string;
  budgetRange?: string;
  travelStyle?: string;
  preferredTransport?: string;
  pastTrips: Array<{ location: string; liked?: string; disliked?: string }>;
  companions?: string;
  favorites: Array<{ id: string; name: string; addedAt: string }>;
  bookingHistory: Array<{
    destinationId: string;
    destinationName: string;
    source?: string;
    people?: number;
    groupType?: string;
    totalCost?: number;
    costPerHead?: number;
    date?: string;
    travelMode?: string;
    bookedAt: string;
  }>;
  activities: Array<{
    type: string;
    label: string;
    details?: string;
    recordedAt: string;
  }>;
}

const MEMORY_KEY = "aura_travel_memory";

const emptyMemory: TravelMemory = {
  pastTrips: [],
  favorites: [],
  bookingHistory: [],
  activities: [],
};

const GLOBAL_ACTIVITY_KEY = "aura_travel_activities";

function getActiveUserKey() {
  if (!isBrowser()) {
    return "guest";
  }

  try {
    const rawUser = window.localStorage.getItem("aura_travel_current_user");
    if (!rawUser) return "guest";
    const user = JSON.parse(rawUser) as { email?: string; id?: string };
    return user.email || user.id || "guest";
  } catch {
    return "guest";
  }
}

function getMemoryKey() {
  return `${GLOBAL_ACTIVITY_KEY}:${getActiveUserKey()}`;
}

function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadTravelMemory(): TravelMemory {
  if (!isBrowser()) {
    return emptyMemory;
  }

  try {
    const rawMemory = window.localStorage.getItem(getMemoryKey());
    if (!rawMemory) {
      return emptyMemory;
    }

    const parsed = JSON.parse(rawMemory) as Partial<TravelMemory>;
    return {
      ...emptyMemory,
      ...parsed,
      pastTrips: Array.isArray(parsed.pastTrips) ? parsed.pastTrips : [],
    };
  } catch {
    return emptyMemory;
  }
}

export function saveTravelMemory(memory: TravelMemory): void {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(getMemoryKey(), JSON.stringify(memory));
}

export function updateTravelMemoryFromMessage(message: string): TravelMemory {
  const currentMemory = loadTravelMemory();
  const normalizedMessage = message.toLowerCase();
  const nextMemory: TravelMemory = {
    ...currentMemory,
    pastTrips: [...currentMemory.pastTrips],
  };

  if (normalizedMessage.includes("search") || normalizedMessage.includes("plan") || normalizedMessage.includes("trip")) {
    nextMemory.activities = [
      ...currentMemory.activities,
      { type: "search", label: "Trip search", details: message, recordedAt: new Date().toISOString() },
    ].slice(-100);
  }

  const nameMatch = message.match(/(?:my name is|i am|i'm)\s+([a-zA-Z][a-zA-Z\s'-]{1,40})/i);
  if (nameMatch?.[1]) {
    nextMemory.name = nameMatch[1].trim();
  }

  const emailMatch = message.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  if (emailMatch?.[1]) {
    nextMemory.email = emailMatch[1].trim();
  }

  const budgetMatch = message.match(/budget[^\d]*(\d[\d,]*)/i) || message.match(/₹\s*(\d[\d,]*)/);
  if (budgetMatch?.[1]) {
    nextMemory.budgetRange = `Rs ${budgetMatch[1].replace(/,/g, "")}`;
  }

  const transportMatch = normalizedMessage.match(/\b(train|bus|flight|plane)\b/);
  if (transportMatch?.[1]) {
    nextMemory.preferredTransport = transportMatch[1] === "plane" ? "flight" : transportMatch[1];
  }

  const styleMatch = normalizedMessage.match(/\b(luxury|budget|adventure|spiritual|beach|nature|romantic)\b/);
  if (styleMatch?.[1]) {
    nextMemory.travelStyle = styleMatch[1];
  }

  const companionsMatch = normalizedMessage.match(/\b(solo|family|friends|couple)\b/);
  if (companionsMatch?.[1]) {
    nextMemory.companions = companionsMatch[1];
  }

  const likedMatch = message.match(/(?:i liked|liked)\s+([a-zA-Z0-9\s'-]{2,60})/i);
  const dislikedMatch = message.match(/(?:i disliked|disliked|didn't like|did not like)\s+([a-zA-Z0-9\s'-]{2,60})/i);
  const locationMatch = message.match(/(?:past trip|last trip|visited)\s+([a-zA-Z0-9\s'-]{2,60})/i);

  if (locationMatch?.[1] || likedMatch?.[1] || dislikedMatch?.[1]) {
    nextMemory.pastTrips.push({
      location: (locationMatch?.[1] || "Recent trip").trim(),
      liked: likedMatch?.[1]?.trim(),
      disliked: dislikedMatch?.[1]?.trim(),
    });
  }

  saveTravelMemory(nextMemory);
  return nextMemory;
}

export function recordActivity(type: string, label: string, details?: string): TravelMemory {
  const currentMemory = loadTravelMemory();
  const nextMemory: TravelMemory = {
    ...currentMemory,
    activities: [...currentMemory.activities, { type, label, details, recordedAt: new Date().toISOString() }].slice(-100),
  };
  saveTravelMemory(nextMemory);
  return nextMemory;
}

export function addFavoriteDestination(destination: { id: string; name: string }): TravelMemory {
  const currentMemory = loadTravelMemory();
  const favorites = currentMemory.favorites.some((item) => item.id === destination.id)
    ? currentMemory.favorites
    : [...currentMemory.favorites, { ...destination, addedAt: new Date().toISOString() }];

  const nextMemory: TravelMemory = {
    ...currentMemory,
    favorites,
    activities: [...currentMemory.activities, { type: "favorite", label: `Added ${destination.name} to favorites`, recordedAt: new Date().toISOString() }].slice(-100),
  };
  saveTravelMemory(nextMemory);
  return nextMemory;
}

export function removeFavoriteDestination(destinationId: string): TravelMemory {
  const currentMemory = loadTravelMemory();
  const removedFavorite = currentMemory.favorites.find((item) => item.id === destinationId);
  const nextMemory: TravelMemory = {
    ...currentMemory,
    favorites: currentMemory.favorites.filter((item) => item.id !== destinationId),
    activities: [
      ...currentMemory.activities,
      {
        type: "favorite",
        label: removedFavorite ? `Removed ${removedFavorite.name} from favorites` : `Removed favorite ${destinationId}`,
        recordedAt: new Date().toISOString(),
      },
    ].slice(-100),
  };
  saveTravelMemory(nextMemory);
  return nextMemory;
}

export function addBookingHistory(entry: {
  destinationId: string;
  destinationName: string;
  source?: string;
  people?: number;
  groupType?: string;
  totalCost?: number;
  costPerHead?: number;
  date?: string;
  travelMode?: string;
}): TravelMemory {
  const currentMemory = loadTravelMemory();
  const nextMemory: TravelMemory = {
    ...currentMemory,
    bookingHistory: [...currentMemory.bookingHistory, { ...entry, bookedAt: new Date().toISOString() }],
    activities: [...currentMemory.activities, { type: "booking", label: `Booked ${entry.destinationName}`, recordedAt: new Date().toISOString() }].slice(-100),
  };
  saveTravelMemory(nextMemory);
  return nextMemory;
}

export function formatTravelMemory(memory: TravelMemory = loadTravelMemory()): string {
  const lines: string[] = [];

  if (memory.name) lines.push(`Name: ${memory.name}`);
  if (memory.budgetRange) lines.push(`Budget: ${memory.budgetRange}`);
  if (memory.travelStyle) lines.push(`Travel style: ${memory.travelStyle}`);
  if (memory.preferredTransport) lines.push(`Preferred transport: ${memory.preferredTransport}`);
  if (memory.companions) lines.push(`Companions: ${memory.companions}`);
  if (memory.email) lines.push(`Email: ${memory.email}`);

  if (memory.favorites.length > 0) {
    lines.push(`Favorites: ${memory.favorites.map((favorite) => favorite.name).join(", ")}`);
  }

  if (memory.bookingHistory.length > 0) {
    lines.push(`Booking history: ${memory.bookingHistory.map((booking) => booking.destinationName).join(", ")}`);
  }

  if (memory.activities.length > 0) {
    lines.push(`Recent activity: ${memory.activities.slice(-5).map((activity) => activity.label).join(", ")}`);
  }

  if (memory.pastTrips.length > 0) {
    lines.push(
      `Past trips: ${memory.pastTrips
        .map((trip) => {
          const parts = [trip.location];
          if (trip.liked) parts.push(`liked ${trip.liked}`);
          if (trip.disliked) parts.push(`disliked ${trip.disliked}`);
          return parts.join(", ");
        })
        .join("; ")}`,
    );
  }

  return lines.length > 0 ? lines.join(" | ") : "No saved travel memory yet.";
}

export function buildTravelContext(message: string): string {
  return `Travel memory: ${formatTravelMemory()}\nUser message: ${message}`;
}