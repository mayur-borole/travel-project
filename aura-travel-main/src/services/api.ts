import { buildTravelContext } from "@/services/travelMemory";
import type { AuthUser } from "@/services/session";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

async function apiRequest<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    let detail = `API request failed: ${response.status}`;
    try {
      const errorBody = await response.json();
      detail = errorBody?.detail || errorBody?.message || detail;
    } catch {
      try {
        const text = await response.text();
        if (text) {
          detail = text;
        }
      } catch {
        // Keep the status-based message when the body cannot be read.
      }
    }
    throw new Error(detail);
  }

  const json = await response.json();
  if (json?.success === false) {
    throw new Error(json?.detail || "API request failed");
  }

  return (json?.data ?? json) as T;
}

export interface Destination {
  id: string;
  name: string;
  image: string;
  bestSeason: string;
  weather: string;
  price: number;
  rating: number;
  description: string;
  popularity: number;
  travelStyle: string;
}

export interface TravelGuide {
  airport: string;
  taxi: string;
  hotel: string;
  mapUrl: string;
  airportTip: string;
  hotelTip: string;
  railway?: string;
  railwayTip?: string;
  bus?: string;
  busTip?: string;
}

export const destinations: Destination[] = [
  {
    id: "goa",
    name: "Goa",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Warm",
    price: 8000,
    rating: 4.5,
    description: "Sun-kissed beaches, vibrant nightlife, and Portuguese heritage make Goa India's ultimate coastal getaway. From the golden sands of Calangute to the serene shores of Palolem, every corner offers a unique experience.",
    popularity: 95,
    travelStyle: "Beach",
  },
  {
    id: "manali",
    name: "Manali",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Summer",
    weather: "Cold",
    price: 12000,
    rating: 4.7,
    description: "Nestled in the Himalayas, Manali is a paradise for adventure seekers and nature lovers. Snow-capped peaks, lush valleys, and the roaring Beas River create an unforgettable mountain experience.",
    popularity: 90,
    travelStyle: "Adventure",
  },
  {
    id: "kerala",
    name: "Kerala",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Moderate",
    price: 15000,
    rating: 4.8,
    description: "God's Own Country beckons with tranquil backwaters, aromatic spice plantations, and pristine beaches. Float on a houseboat through emerald waterways lined with coconut palms.",
    popularity: 92,
    travelStyle: "Nature",
  },
  {
    id: "jaipur",
    name: "Jaipur",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Moderate",
    price: 7000,
    rating: 4.4,
    description: "The Pink City captivates with its majestic forts, ornate palaces, and vibrant bazaars. Explore Amber Fort, marvel at Hawa Mahal, and immerse yourself in royal Rajasthani culture.",
    popularity: 88,
    travelStyle: "Relaxation",
  },
  {
    id: "ladakh",
    name: "Ladakh",
    image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Summer",
    weather: "Cold",
    price: 20000,
    rating: 4.9,
    description: "The Land of High Passes offers otherworldly landscapes of barren mountains, pristine lakes, and ancient monasteries. Pangong Lake's shifting blue hues are a sight to behold.",
    popularity: 85,
    travelStyle: "Adventure",
  },
  {
    id: "andaman",
    name: "Andaman",
    image: "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Warm",
    price: 25000,
    rating: 4.6,
    description: "Crystal-clear waters, vibrant coral reefs, and untouched beaches define the Andaman Islands. Perfect for scuba diving, snorkeling, and island hopping in tropical paradise.",
    popularity: 82,
    travelStyle: "Beach",
  },
  {
    id: "delhi",
    name: "Delhi",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Moderate",
    price: 6000,
    rating: 4.3,
    description: "India's capital blends historic forts, modern markets, street food, and museum-rich culture. Perfect for heritage and city exploration.",
    popularity: 91,
    travelStyle: "Relaxation",
  },
  {
    id: "agra",
    name: "Agra",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Moderate",
    price: 5000,
    rating: 4.5,
    description: "Home to the Taj Mahal, Agra is a must-visit for history lovers and first-time travelers in India.",
    popularity: 89,
    travelStyle: "Relaxation",
  },
  {
    id: "varanasi",
    name: "Varanasi",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Moderate",
    price: 7000,
    rating: 4.4,
    description: "One of the world's oldest living cities, Varanasi offers spiritual ghats, boat rides, and cultural depth.",
    popularity: 86,
    travelStyle: "Nature",
  },
  {
    id: "udaipur",
    name: "Udaipur",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Moderate",
    price: 9000,
    rating: 4.7,
    description: "The City of Lakes is known for royal palaces, romantic boat rides, and scenic sunsets.",
    popularity: 87,
    travelStyle: "Relaxation",
  },
  {
    id: "srinagar",
    name: "Srinagar",
    image: "https://images.unsplash.com/photo-1588056639960-8f9f77f2df4f?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Summer",
    weather: "Cold",
    price: 14000,
    rating: 4.8,
    description: "Dal Lake, houseboats, gardens, and Himalayan scenery make Srinagar unforgettable.",
    popularity: 88,
    travelStyle: "Nature",
  },
  {
    id: "rishikesh",
    name: "Rishikesh",
    image: "https://images.unsplash.com/photo-1606293249584-3f6c2a2d0b86?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Moderate",
    price: 8000,
    rating: 4.6,
    description: "Yoga, river rafting, Ganga aarti, and Himalayan gateways make Rishikesh ideal for mindful adventure.",
    popularity: 90,
    travelStyle: "Adventure",
  },
  {
    id: "shimla",
    name: "Shimla",
    image: "https://images.unsplash.com/photo-1586500036706-49c0f0a84f4d?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Cold",
    price: 10000,
    rating: 4.4,
    description: "A classic hill station with colonial charm, toy train vibes, and snow season appeal.",
    popularity: 84,
    travelStyle: "Relaxation",
  },
  {
    id: "darjeeling",
    name: "Darjeeling",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Spring",
    weather: "Cold",
    price: 11000,
    rating: 4.5,
    description: "Tea gardens, sunrise views, and toy trains define this iconic Himalayan town.",
    popularity: 83,
    travelStyle: "Nature",
  },
  {
    id: "mysore",
    name: "Mysore",
    image: "https://images.unsplash.com/photo-1601229491867-8e61f3a1d8b8?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Moderate",
    price: 8500,
    rating: 4.5,
    description: "The royal city of palaces, silk, and heritage markets, perfect for a relaxed cultural trip.",
    popularity: 86,
    travelStyle: "Relaxation",
  },
  {
    id: "ooty",
    name: "Ooty",
    image: "https://images.unsplash.com/photo-1609941473823-4d7b5f70d5ec?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Summer",
    weather: "Cold",
    price: 9500,
    rating: 4.6,
    description: "A scenic hill station with tea gardens, toy train charm, and cool weather throughout the year.",
    popularity: 88,
    travelStyle: "Nature",
  },
  {
    id: "munnar",
    name: "Munnar",
    image: "https://images.unsplash.com/photo-1593693411515-c20261bcad5b?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Cold",
    price: 10000,
    rating: 4.7,
    description: "Tea plantations, misty hills, and winding roads make Munnar an easy nature escape.",
    popularity: 89,
    travelStyle: "Nature",
  },
  {
    id: "coorg",
    name: "Coorg",
    image: "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Moderate",
    price: 11000,
    rating: 4.6,
    description: "Coffee estates, waterfalls, and forest scenery make Coorg a calm and refreshing getaway.",
    popularity: 87,
    travelStyle: "Nature",
  },
  {
    id: "haridwar",
    name: "Haridwar",
    image: "https://images.unsplash.com/photo-1604908177522-4036f5f2a0d0?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Moderate",
    price: 6500,
    rating: 4.4,
    description: "A sacred river city known for Ganga aarti, temples, and spiritual atmosphere.",
    popularity: 85,
    travelStyle: "Relaxation",
  },
  {
    id: "puducherry",
    name: "Puducherry",
    image: "https://images.unsplash.com/photo-1524492514790-1fd9c4e0af39?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Warm",
    price: 9000,
    rating: 4.5,
    description: "French-style streets, cafes, beaches, and a relaxed coastal vibe define Puducherry.",
    popularity: 84,
    travelStyle: "Beach",
  },
  {
    id: "amritsar",
    name: "Amritsar",
    image: "https://images.unsplash.com/photo-1542909368-84b56cdaa354?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Moderate",
    price: 6800,
    rating: 4.6,
    description: "The spiritual and cultural heart of Punjab, known for the Golden Temple, food, and heritage streets.",
    popularity: 88,
    travelStyle: "Relaxation",
  },
  {
    id: "hampi",
    name: "Hampi",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0d0?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Warm",
    price: 7200,
    rating: 4.7,
    description: "A UNESCO heritage landscape of temples, boulders, and ancient ruins with a dramatic setting.",
    popularity: 86,
    travelStyle: "Adventure",
  },
  {
    id: "varkala",
    name: "Varkala",
    image: "https://images.unsplash.com/photo-1610823739409-9f8d0d0f7c52?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Warm",
    price: 9200,
    rating: 4.6,
    description: "Cliffside beaches, relaxed cafes, and a laid-back coastal vibe make Varkala a great beach break.",
    popularity: 83,
    travelStyle: "Beach",
  },
  {
    id: "mahabaleshwar",
    name: "Mahabaleshwar",
    image: "https://images.unsplash.com/photo-1623076165534-23b2c3f2d1d8?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Monsoon",
    weather: "Moderate",
    price: 8500,
    rating: 4.5,
    description: "A green hill station with strawberry farms, viewpoints, and monsoon scenery.",
    popularity: 84,
    travelStyle: "Nature",
  },
  {
    id: "mountabu",
    name: "Mount Abu",
    image: "https://images.unsplash.com/photo-1604762524883-8a8c07d5f5d8?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Cold",
    price: 7800,
    rating: 4.4,
    description: "Rajasthan's hill escape with temples, lakes, and cool weather.",
    popularity: 82,
    travelStyle: "Relaxation",
  },
  {
    id: "alappuzha",
    name: "Alappuzha",
    image: "https://images.unsplash.com/photo-1593693411515-3c4c6d2f9f9a?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Warm",
    price: 10500,
    rating: 4.7,
    description: "Houseboats, canals, and backwaters create a classic Kerala travel experience.",
    popularity: 87,
    travelStyle: "Nature",
  },
  {
    id: "paris",
    name: "Paris",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Spring",
    weather: "Moderate",
    price: 120000,
    rating: 4.9,
    description: "The City of Light is famous for art, fashion, Eiffel Tower views, and unforgettable cafés.",
    popularity: 96,
    travelStyle: "Relaxation",
  },
  {
    id: "london",
    name: "London",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Summer",
    weather: "Moderate",
    price: 110000,
    rating: 4.8,
    description: "A global city with royal landmarks, museums, river views, and rich history.",
    popularity: 95,
    travelStyle: "Relaxation",
  },
  {
    id: "dubai",
    name: "Dubai",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Warm",
    price: 65000,
    rating: 4.7,
    description: "Luxury shopping, desert safaris, Burj Khalifa views, and modern family attractions.",
    popularity: 97,
    travelStyle: "Relaxation",
  },
  {
    id: "singapore",
    name: "Singapore",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Warm",
    price: 70000,
    rating: 4.8,
    description: "A clean, modern city-state known for gardens, food, skyline views, and easy transport.",
    popularity: 94,
    travelStyle: "Nature",
  },
  {
    id: "bangkok",
    name: "Bangkok",
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Warm",
    price: 45000,
    rating: 4.6,
    description: "A bustling city for temple visits, shopping, nightlife, and street food adventures.",
    popularity: 93,
    travelStyle: "Beach",
  },
  {
    id: "bali",
    name: "Bali",
    image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Summer",
    weather: "Warm",
    price: 55000,
    rating: 4.7,
    description: "A tropical favorite with beaches, rice terraces, surf, and wellness retreats.",
    popularity: 92,
    travelStyle: "Beach",
  },
  {
    id: "thailand",
    name: "Thailand",
    image: "https://images.unsplash.com/photo-1504214208698-ea1916a2195a?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Warm",
    price: 50000,
    rating: 4.6,
    description: "Famous for beaches, islands, temples, and budget-friendly international travel.",
    popularity: 91,
    travelStyle: "Beach",
  },
  {
    id: "switzerland",
    name: "Switzerland",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Cold",
    price: 150000,
    rating: 4.9,
    description: "Alpine scenery, snowy adventures, scenic trains, and postcard-perfect towns.",
    popularity: 98,
    travelStyle: "Adventure",
  },
  {
    id: "tokyo",
    name: "Tokyo",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Spring",
    weather: "Moderate",
    price: 130000,
    rating: 4.8,
    description: "A futuristic and cultural powerhouse with food, trains, temples, and neon city life.",
    popularity: 95,
    travelStyle: "Adventure",
  },
  {
    id: "rome",
    name: "Rome",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Spring",
    weather: "Moderate",
    price: 115000,
    rating: 4.8,
    description: "An iconic historic city with ancient ruins, art, churches, and excellent food.",
    popularity: 94,
    travelStyle: "Relaxation",
  },
  {
    id: "amsterdam",
    name: "Amsterdam",
    image: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Spring",
    weather: "Moderate",
    price: 118000,
    rating: 4.7,
    description: "Canals, museums, bicycles, and a calm city pace make Amsterdam a flexible European trip.",
    popularity: 91,
    travelStyle: "Relaxation",
  },
  {
    id: "newyork",
    name: "New York",
    image: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Fall",
    weather: "Moderate",
    price: 160000,
    rating: 4.8,
    description: "A fast-paced city with iconic skyline views, Broadway, food, and endless sightseeing.",
    popularity: 95,
    travelStyle: "Adventure",
  },
  {
    id: "istanbul",
    name: "Istanbul",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Spring",
    weather: "Moderate",
    price: 90000,
    rating: 4.7,
    description: "A bridge between Europe and Asia with mosques, bazaars, ferry rides, and food culture.",
    popularity: 90,
    travelStyle: "Nature",
  },
  {
    id: "sydney",
    name: "Sydney",
    image: "https://images.unsplash.com/photo-1506973035872-a4f23f4d2d98?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Summer",
    weather: "Warm",
    price: 145000,
    rating: 4.8,
    description: "Harbor views, beaches, and outdoor city life make Sydney ideal for a scenic long-haul trip.",
    popularity: 93,
    travelStyle: "Beach",
  },
  {
    id: "zurich",
    name: "Zurich",
    image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Cold",
    price: 155000,
    rating: 4.8,
    description: "A clean and scenic Swiss city with lakes, trains, and mountain access nearby.",
    popularity: 89,
    travelStyle: "Relaxation",
  },
  {
    id: "kyoto",
    name: "Kyoto",
    image: "https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Spring",
    weather: "Moderate",
    price: 135000,
    rating: 4.9,
    description: "Temples, gardens, and seasonal beauty make Kyoto one of the most peaceful cultural trips in Asia.",
    popularity: 94,
    travelStyle: "Nature",
  },
  {
    id: "venice",
    name: "Venice",
    image: "https://images.unsplash.com/photo-1514894780887-121968d00567?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Spring",
    weather: "Moderate",
    price: 125000,
    rating: 4.8,
    description: "Canals, gondolas, and historic lanes create one of the world's most distinctive city experiences.",
    popularity: 92,
    travelStyle: "Relaxation",
  },
  {
    id: "prague",
    name: "Prague",
    image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Spring",
    weather: "Moderate",
    price: 98000,
    rating: 4.8,
    description: "A fairytale city of bridges, old squares, and castle views with strong value for European travel.",
    popularity: 90,
    travelStyle: "Relaxation",
  },
  {
    id: "seoul",
    name: "Seoul",
    image: "https://images.unsplash.com/photo-1538485399081-7b07c4f2d4b5?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Spring",
    weather: "Moderate",
    price: 110000,
    rating: 4.8,
    description: "A lively mix of modern districts, palace history, food streets, and mountain viewpoints.",
    popularity: 93,
    travelStyle: "Adventure",
  },
  {
    id: "barcelona",
    name: "Barcelona",
    image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Spring",
    weather: "Warm",
    price: 108000,
    rating: 4.7,
    description: "A vibrant coastal city with architecture, beaches, markets, and excellent food culture.",
    popularity: 91,
    travelStyle: "Beach",
  },
  {
    id: "maldives",
    name: "Maldives",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Winter",
    weather: "Warm",
    price: 140000,
    rating: 4.9,
    description: "Overwater villas, coral lagoons, and pure relaxation in a tropical island paradise.",
    popularity: 96,
    travelStyle: "Beach",
  },
  {
    id: "vienna",
    name: "Vienna",
    image: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Spring",
    weather: "Moderate",
    price: 118000,
    rating: 4.8,
    description: "Elegant cafes, grand palaces, classical music, and a polished city experience.",
    popularity: 89,
    travelStyle: "Relaxation",
  },
  {
    id: "lisbon",
    name: "Lisbon",
    image: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?auto=format&fit=crop&w=1200&q=80",
    bestSeason: "Spring",
    weather: "Warm",
    price: 102000,
    rating: 4.7,
    description: "Hilltop views, tram rides, ocean air, and a relaxed European pace make Lisbon appealing.",
    popularity: 88,
    travelStyle: "Nature",
  },
];

const indiaDestinationIds = new Set([
  "goa",
  "kerala",
  "jaipur",
  "ladakh",
  "andaman",
  "delhi",
  "agra",
  "varanasi",
  "udaipur",
  "srinagar",
  "rishikesh",
  "shimla",
  "darjeeling",
  "mysore",
  "ooty",
  "munnar",
  "coorg",
  "haridwar",
  "puducherry",
  "amritsar",
  "hampi",
  "varkala",
  "mahabaleshwar",
  "mountabu",
  "alappuzha",
]);

export const foreignDestinationIds = new Set([
  "paris",
  "dubai",
  "singapore",
  "bangkok",
  "bali",
  "thailand",
  "switzerland",
  "tokyo",
  "rome",
  "amsterdam",
  "newyork",
  "istanbul",
  "sydney",
  "zurich",
  "kyoto",
  "venice",
  "prague",
  "seoul",
  "barcelona",
  "maldives",
  "vienna",
  "lisbon",
]);

export const indiaDestinations = destinations.filter((destination) => indiaDestinationIds.has(destination.id));
export const foreignDestinations = destinations.filter((destination) => foreignDestinationIds.has(destination.id));
const foreignTravelGuides: Record<string, TravelGuide> = {
  paris: {
    airport: "Charles de Gaulle Airport (CDG)",
    taxi: "Use the official taxi ranks or RER/metro from the airport for a faster city transfer.",
    hotel: "Best areas: 1st arrondissement, 7th arrondissement, Le Marais, or near Saint-Germain.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Paris%2C+France",
    airportTip: "Pre-book an airport transfer if you land late at night to avoid queue delays.",
    hotelTip: "Choose a hotel near a metro stop so sightseeing becomes easier and cheaper.",
    railway: "Gare du Nord / Gare de Lyon depending on your arrival direction.",
    railwayTip: "If no direct train is available, use the nearest station and continue by metro or taxi.",
    bus: "Paris city coaches and long-distance buses connect major terminals and suburbs.",
    busTip: "Road traffic can slow buses; plan extra time during peak hours.",
  },
  london: {
    airport: "Heathrow Airport (LHR)",
    taxi: "Black cabs are reliable, but the Elizabeth line and Underground are usually faster into central London.",
    hotel: "Best areas: Westminster, Kensington, Southbank, or Covent Garden.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=London%2C+United+Kingdom",
    airportTip: "If luggage is heavy, book a Heathrow Express or taxi from the official taxi rank.",
    hotelTip: "Stay near a Tube station to save time on daily travel.",
    railway: "London St Pancras / Paddington / Euston depending on your route.",
    railwayTip: "Use rail into the city and switch to the Underground for the last mile.",
    bus: "Coach terminals near Victoria and major motorway connections.",
    busTip: "Buses are economical, but train or flight may be faster from far locations.",
  },
  dubai: {
    airport: "Dubai International Airport (DXB)",
    taxi: "Airport taxis are easy to find and app-based cabs work well for hotel transfers.",
    hotel: "Best areas: Downtown Dubai, Dubai Marina, Business Bay, or Jumeirah Beach.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Dubai%2C+United+Arab+Emirates",
    airportTip: "Keep your hotel address ready in Arabic or in the taxi app for smoother communication.",
    hotelTip: "Pick a hotel with shuttle service if you plan to visit malls, beaches, and desert tours.",
    railway: "Dubai Metro connections are the practical rail-style option after landing.",
    railwayTip: "Dubai has metro rather than intercity rail; last-mile travel is by taxi/metro.",
    bus: "Intercity buses connect Dubai with Abu Dhabi and other emirates.",
    busTip: "For local sightseeing, bus + metro is cheap but slower than taxi.",
  },
  singapore: {
    airport: "Changi Airport (SIN)",
    taxi: "Taxis are efficient, and the MRT is ideal for a quick city transfer after landing.",
    hotel: "Best areas: Marina Bay, Orchard, Clarke Quay, or Bugis.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Singapore",
    airportTip: "Changi has clear signage, so follow the train or taxi signs for the fastest exit.",
    hotelTip: "Choose a hotel with easy MRT access if you want to explore the city cheaply.",
    railway: "MRT stations at Changi and into the city center.",
    railwayTip: "MRT is usually the best rail-style option for the city transfer.",
    bus: "Public buses connect airport and city neighborhoods.",
    busTip: "Buses are frequent but slower than MRT for rush-hour movement.",
  },
  bangkok: {
    airport: "Suvarnabhumi Airport (BKK)",
    taxi: "Use the official taxi queue or airport rail link before switching to a cab if needed.",
    hotel: "Best areas: Sukhumvit, Siam, Riverside, or Silom.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Bangkok%2C+Thailand",
    airportTip: "Keep small cash ready for tolls and city transfers from the airport.",
    hotelTip: "Stay near BTS or MRT stations for easier shopping and sightseeing.",
    railway: "BTS Skytrain / MRT central stations.",
    railwayTip: "Use the airport rail link, then switch to BTS/MRT for the city.",
    bus: "City buses and long-distance buses to nearby provinces.",
    busTip: "Bus is cheap but often slower than train or taxi in traffic.",
  },
  bali: {
    airport: "Ngurah Rai International Airport (DPS)",
    taxi: "Use airport taxis or ride-hailing apps where permitted for hotel drop-off.",
    hotel: "Best areas: Seminyak, Ubud, Nusa Dua, or Canggu.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Bali%2C+Indonesia",
    airportTip: "Plan an airport transfer in advance if you land during peak beach traffic.",
    hotelTip: "Select a hotel with airport pickup if you arrive late or with multiple bags.",
    railway: "No intercity rail in Bali; use road transfers from the airport.",
    railwayTip: "Road transfer is the main route after landing.",
    bus: "Airport shuttles and long-distance tourist buses.",
    busTip: "Road traffic can be heavy, so budget extra time.",
  },
  thailand: {
    airport: "Suvarnabhumi Airport (BKK) or Phuket International Airport (HKT)",
    taxi: "Pick official airport taxis or pre-book a transfer depending on the island or city you visit.",
    hotel: "Best areas: Bangkok city center, Phuket beach belts, or Chiang Mai old town depending on the trip plan.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Thailand",
    airportTip: "Choose the airport based on your itinerary, then book hotel transfers before arrival.",
    hotelTip: "A centrally located hotel makes intercity travel easier and reduces transfer time.",
    railway: "Bangkok rail hubs or Phuket/Chiang Mai local rail connections depending on route.",
    railwayTip: "For island trips, road + ferry is common after the airport transfer.",
    bus: "Intercity buses are common and affordable across Thailand.",
    busTip: "Bus is the cheapest option but not always the fastest.",
  },
  switzerland: {
    airport: "Zurich Airport (ZRH) or Geneva Airport (GVA)",
    taxi: "Airport taxis are available, but Swiss trains are often the best option for city-to-city travel.",
    hotel: "Best areas: Zurich, Lucerne, Interlaken, or Geneva depending on your route.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Switzerland",
    airportTip: "Buy a rail pass or use the airport train station if you are visiting multiple cities.",
    hotelTip: "Choose a hotel near the station so mountain day trips stay simple.",
    railway: "Swiss Rail network from Zurich / Geneva / Interlaken.",
    railwayTip: "Train is usually the best overall option in Switzerland.",
    bus: "Regional buses connect mountain towns and remote villages.",
    busTip: "Bus is useful for last-mile mountain access when trains do not reach directly.",
  },
  tokyo: {
    airport: "Haneda Airport (HND) or Narita Airport (NRT)",
    taxi: "Take the airport train or airport limousine bus; taxis are best if you arrive very late.",
    hotel: "Best areas: Shinjuku, Shibuya, Ginza, or Tokyo Station.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Tokyo%2C+Japan",
    airportTip: "Haneda is closer to the city, while Narita is better for some international routes.",
    hotelTip: "Stay near a major rail hub to make the city easier to navigate.",
    railway: "JR / subway network from Haneda or Narita to central Tokyo.",
    railwayTip: "Rail is the best option for speed and reliability in Tokyo.",
    bus: "Airport limousine buses and intercity coaches.",
    busTip: "Bus is good for luggage-heavy arrivals but slower than rail.",
  },
  rome: {
    airport: "Fiumicino Airport (FCO)",
    taxi: "Use official white taxis or the Leonardo Express train for a smooth airport transfer.",
    hotel: "Best areas: Termini, Navona, Trastevere, or near the Colosseum.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Rome%2C+Italy",
    airportTip: "If you land during peak hours, the airport train is often more predictable than road traffic.",
    hotelTip: "Stay inside the historic center if you want to walk between attractions.",
    railway: "Roma Termini / regional stations for city transfer.",
    railwayTip: "If there is no direct rail, use the nearest station and continue by taxi.",
    bus: "City buses and long-distance coaches connect Rome with nearby towns.",
    busTip: "Bus is cheaper, but train or taxi is usually faster in the city center.",
  },
  amsterdam: {
    airport: "Amsterdam Airport Schiphol (AMS)",
    taxi: "Use official taxis or the direct train into the city center from Schiphol.",
    hotel: "Best areas: Canal Belt, Jordaan, De Pijp, or near Amsterdam Centraal.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Amsterdam%2C+Netherlands",
    airportTip: "The train from Schiphol is usually the fastest transfer into the city.",
    hotelTip: "Stay close to Centraal if you want easy train and tram access.",
    railway: "Amsterdam Centraal / Schiphol Airport rail connection.",
    railwayTip: "Rail is ideal for city transfer and day trips.",
    bus: "City buses and trams cover most neighborhoods.",
    busTip: "Bus is useful for local movement, but tram or bike is often easier.",
  },
  newyork: {
    airport: "JFK / Newark / LaGuardia depending on your route",
    taxi: "Official taxi ranks, rideshare apps, and airport rail connections all work well.",
    hotel: "Best areas: Midtown, Lower Manhattan, Chelsea, or Brooklyn.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=New+York+City%2C+USA",
    airportTip: "Choose the airport closest to your hotel to cut transfer time.",
    hotelTip: "A hotel near a subway station makes sightseeing much easier.",
    railway: "Subway and commuter rail network for city transfer.",
    railwayTip: "Subway is the fastest way to move around Manhattan and Brooklyn.",
    bus: "City buses and intercity coaches connect boroughs and nearby cities.",
    busTip: "Bus is cheap but slower than the subway during peak hours.",
  },
  istanbul: {
    airport: "Istanbul Airport (IST) or Sabiha Gökçen Airport (SAW)",
    taxi: "Use official taxis or airport transfer shuttles for a smoother first ride.",
    hotel: "Best areas: Sultanahmet, Taksim, Karaköy, or Besiktas.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Istanbul%2C+Turkey",
    airportTip: "Pick the airport that matches the side of the city where your hotel is located.",
    hotelTip: "Stay near the tram or metro if you want easier sightseeing.",
    railway: "Metro, tram, and ferry network across the city.",
    railwayTip: "Tram and ferry are great for visiting the historic core and Bosphorus.",
    bus: "City buses and intercity coaches connect districts and nearby towns.",
    busTip: "Bus is useful, but traffic can be heavy in central Istanbul.",
  },
  sydney: {
    airport: "Sydney Kingsford Smith Airport (SYD)",
    taxi: "Airport taxis and train links both work well for the city transfer.",
    hotel: "Best areas: Circular Quay, Darling Harbour, The Rocks, or Surry Hills.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sydney%2C+Australia",
    airportTip: "The airport train is often the fastest way into the city.",
    hotelTip: "Choose a central hotel if you want easy access to beaches and harbor views.",
    railway: "Sydney Trains and light rail network.",
    railwayTip: "Rail is convenient for the airport and central city movement.",
    bus: "City buses reach beaches and suburbs beyond the rail network.",
    busTip: "Bus is useful for Bondi and coastal day trips.",
  },
  zurich: {
    airport: "Zurich Airport (ZRH)",
    taxi: "Airport taxis are available, but the train to Zurich HB is very convenient.",
    hotel: "Best areas: Zurich HB, Old Town, Enge, or near Lake Zurich.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Zurich%2C+Switzerland",
    airportTip: "The airport train is the most efficient transfer into Zurich.",
    hotelTip: "Stay near the main station if you plan to use Swiss rail for day trips.",
    railway: "Swiss Federal Railways from Zurich Airport to Zurich HB.",
    railwayTip: "Rail is the best city and country transfer option.",
    bus: "Local buses connect neighborhoods and nearby towns.",
    busTip: "Bus is fine for local movement, but trains are faster for longer trips.",
  },
  kyoto: {
    airport: "Kansai International Airport (KIX) or Osaka Itami Airport (ITM)",
    taxi: "Airport trains plus a short taxi ride work well for Kyoto arrivals.",
    hotel: "Best areas: Gion, Kyoto Station, Kawaramachi, or Arashiyama.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kyoto%2C+Japan",
    airportTip: "The train from Kansai Airport is usually the easiest first transfer.",
    hotelTip: "Stay near Kyoto Station if you want simple access to trains and buses.",
    railway: "JR / subway network from Osaka or Kyoto Station.",
    railwayTip: "Rail is the best way to reach temples and nearby cities.",
    bus: "City buses connect major temple and garden districts.",
    busTip: "Buses are practical for temple hopping, especially with a day pass.",
  },
  venice: {
    airport: "Venice Marco Polo Airport (VCE)",
    taxi: "Water taxi or airport bus/boat transfer to the historic center.",
    hotel: "Best areas: San Marco, Cannaregio, Dorsoduro, or near Santa Lucia Station.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Venice%2C+Italy",
    airportTip: "Book the transfer method that matches your hotel location before you land.",
    hotelTip: "Stay close to a vaporetto stop for easy movement around the canals.",
    railway: "Santa Lucia Station and vaporetto links across the lagoon.",
    railwayTip: "Rail is useful for arrival, then boat transport handles most city movement.",
    bus: "Airport buses and regional coaches stop outside the lagoon core.",
    busTip: "Bus is useful for entry, but boats are the real city transport here.",
  },
  prague: {
    airport: "Václav Havel Airport Prague (PRG)",
    taxi: "Official taxis or airport express buses make the transfer simple.",
    hotel: "Best areas: Old Town, Lesser Town, Vinohrady, or near the river.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Prague%2C+Czech+Republic",
    airportTip: "Use the airport bus or prebooked transfer if you arrive late.",
    hotelTip: "Stay in the center if you want to walk between major sights.",
    railway: "Prague main station and tram connections.",
    railwayTip: "Rail and tram are the easiest ways to cover the city center.",
    bus: "City buses and intercity coaches connect suburbs and nearby towns.",
    busTip: "Bus is good for cheap transfers, though trams are usually easier in the center.",
  },
  seoul: {
    airport: "Incheon International Airport (ICN)",
    taxi: "Airport limousine buses, AREX rail, and taxis all work well.",
    hotel: "Best areas: Myeongdong, Hongdae, Gangnam, or Insadong.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Seoul%2C+South+Korea",
    airportTip: "AREX is often the fastest balance of price and convenience.",
    hotelTip: "Choose a hotel close to a subway station for the easiest city travel.",
    railway: "Seoul Subway and AREX from the airport.",
    railwayTip: "Subway is the best way to get around the city and reach day-trip hubs.",
    bus: "Airport and city bus lines cover many neighborhoods.",
    busTip: "Buses are useful, but the subway is usually more direct.",
  },
  barcelona: {
    airport: "Barcelona–El Prat Airport (BCN)",
    taxi: "Official taxis, airport train, or metro connection into the city.",
    hotel: "Best areas: Eixample, Gothic Quarter, Barceloneta, or Gràcia.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Barcelona%2C+Spain",
    airportTip: "Airport rail and metro are usually faster than a taxi in city traffic.",
    hotelTip: "Stay near the metro for easy access to beaches and Gaudí landmarks.",
    railway: "Barcelona Sants / local metro network.",
    railwayTip: "Metro is the best all-round city transport option.",
    bus: "City buses and long-distance coaches connect coastal and inland routes.",
    busTip: "Bus works well for short hops, but metro is easier for core sightseeing.",
  },
  maldives: {
    airport: "Velana International Airport (MLE)",
    taxi: "Transfers are usually by speedboat, domestic flight, or resort shuttle after arrival.",
    hotel: "Best areas: Male Atoll, South Malé Atoll, or resort islands depending on your budget.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Maldives",
    airportTip: "Confirm the resort transfer schedule before you land because island transfers are time-sensitive.",
    hotelTip: "Choose a resort with included transfers to avoid surprise costs.",
    railway: "No railway network; use boat or seaplane transfers.",
    railwayTip: "Island transport is mostly by boat or air, not rail.",
    bus: "Public ferries and island boats connect some local islands.",
    busTip: "Ferries are budget-friendly, but slower than resort speedboats.",
  },
  vienna: {
    airport: "Vienna International Airport (VIE)",
    taxi: "Airport taxis are available, but the City Airport Train is often the easiest transfer.",
    hotel: "Best areas: Innere Stadt, Leopoldstadt, Mariahilf, or near Hauptbahnhof.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Vienna%2C+Austria",
    airportTip: "Use the airport rail link if you want a quick and reliable arrival.",
    hotelTip: "Stay near a tram or U-Bahn stop for smooth city movement.",
    railway: "Vienna Hauptbahnhof / U-Bahn / S-Bahn network.",
    railwayTip: "Rail is ideal for both city transfers and nearby day trips.",
    bus: "City buses and regional coaches connect districts and suburbs.",
    busTip: "Bus is fine for short trips, but tram and metro are usually better.",
  },
  lisbon: {
    airport: "Humberto Delgado Airport (LIS)",
    taxi: "Metro, airport bus, or official taxi lines provide fast city access.",
    hotel: "Best areas: Baixa, Chiado, Alfama, or near Avenida da Liberdade.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Lisbon%2C+Portugal",
    airportTip: "The metro is usually the simplest and cheapest way into central Lisbon.",
    hotelTip: "Stay near a tram or metro stop if you want to explore the hills easily.",
    railway: "Lisbon Metro and Rossio / Santa Apolónia rail hubs.",
    railwayTip: "Metro is good for airport transfer; trains help with day trips.",
    bus: "City buses and coaches connect the wider Lisbon area.",
    busTip: "Bus works well for local travel, but trams are more scenic in the core areas.",
  },
};

export function getTravelGuide(destinationId: string): TravelGuide | undefined {
  return foreignTravelGuides[destinationId];
}

export async function loginUser(email: string, password: string): Promise<AuthUser> {
  const data = await apiRequest<{ user: AuthUser }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  return data.user;
}
export async function signupUser(name: string, email: string, password: string): Promise<AuthUser> {
  const data = await apiRequest<{ user: AuthUser }>("/auth/signup", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });

  return data.user;
}
    
export async function getRecommendations(filters: {
  budget: number;
  members: number;
  groupType: string;
  season: string;
  weather: string;
  travelStyle: string;
  tripType: string;
}): Promise<Destination[]> {
  const items = await apiRequest<Array<{
    destinationId: string;
    rating?: number;
    photo_url?: string | null;
  }>>("/recommendations", {
    method: "POST",
    body: JSON.stringify(filters),
  });

  const topPlaceByDestination = new Map<string, { rating: number; photoUrl: string | null }>();
  for (const item of items) {
    const score = item.rating || 0;
    const prev = topPlaceByDestination.get(item.destinationId);
    if (!prev || score > prev.rating) {
      topPlaceByDestination.set(item.destinationId, {
        rating: score,
        photoUrl: item.photo_url || null,
      });
    }
  }

  const mapped = destinations
    .filter((d) => topPlaceByDestination.has(d.id))
    .map((d) => {
      const top = topPlaceByDestination.get(d.id);
      return {
        ...d,
        rating: top?.rating || d.rating,
        image: top?.photoUrl || d.image,
      };
    })
    .sort((a, b) => b.rating - a.rating);

  return mapped;
}
    
export function getDestinationById(id: string): Destination | undefined {
  return destinations.find((d) => d.id === id);
}

export function getDestinationPhotos(destination: Destination): string[] {
    const baseQuery = encodeURIComponent(`${destination.name} ${destination.travelStyle} travel`);
  return [
    destination.image,
    `https://source.unsplash.com/featured/1200x900/?${baseQuery}&sig=1`,
    `https://source.unsplash.com/featured/1200x900/?${baseQuery}&sig=2`,
  ];
}

export interface Booking {
  id: string;
  destinationId: string;
  destinationName: string;
  name: string;
  email: string;
  phone: string;
  cost: number;
  date: string;
}

let bookingCounter = 1000;
    

export async function createBooking(data: {
  destinationId: string;
  name: string;
  email: string;
  phone: string;
  source?: string;
  people?: number;
  groupType?: string;
  totalCost?: number;
  costPerHead?: number;
  travelMode?: string;
  date?: string;
}): Promise<Booking> {
  const dest = getDestinationById(data.destinationId);
  if (!dest) throw new Error("Destination not found");

  const created = await apiRequest<{
    id: string;
    destinationId: string;
    userId: string;
    name: string;
    email: string;
    phone: string;
    cost: number;
    date: string;
  }>("/bookings", {
    method: "POST",
    body: JSON.stringify({
      destinationId: data.destinationId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      cost: dest.price,
      source: data.source,
      people: data.people,
      groupType: data.groupType,
      totalCost: data.totalCost,
      costPerHead: data.costPerHead,
      travelMode: data.travelMode,
      tripDate: data.date,
    }),
  });

  const booking: Booking = {
    id: created.id,
    destinationId: created.destinationId,
    destinationName: dest.name,
    name: created.name,
    email: created.email,
    phone: created.phone,
    cost: created.cost,
    date: created.date,
  };

  return booking;
}

export async function getBookings(): Promise<Booking[]> {
  const rows = await apiRequest<Array<{
    id: string;
    destinationId: string;
    name: string;
    email: string;
    phone: string;
    cost: number;
    date: string;
  }>>("/bookings");

  return rows.map((row) => ({
    ...row,
    destinationName: getDestinationById(row.destinationId)?.name || row.destinationId,
  }));
}

export async function chatAssistant(message: string): Promise<{ response: string; provider?: string }> {
  const data = await apiRequest<{ response: string; provider?: string }>("/chat", {
    method: "POST",
    body: JSON.stringify({ message: buildTravelContext(message) }),
  });

  return {
    response: data.response,
    provider: data.provider,
  };
}

export async function getAnalytics() {
  const fallback = {
    totalBookings: 0,
    topDestination: "N/A",
    avgBudget: 0,
    popularSeason: "N/A",
    destinationVisits: [] as Array<{ name: string; visits: number }>,
    seasonalDistribution: [
      { name: "Winter", value: 0 },
      { name: "Summer", value: 0 },
      { name: "Monsoon", value: 0 },
      { name: "Spring", value: 0 },
    ],
    monthlyBookings: [] as Array<{ month: string; bookings: number }>,
  };

  try {
    const data = await apiRequest<{
      totalBookings: number;
      mostPopularDestination: string | null;
      monthlyStats: Array<{ month: string; bookings: number }>;
    }>("/analytics");

    return {
      ...fallback,
      totalBookings: data.totalBookings,
      topDestination: data.mostPopularDestination || "N/A",
      monthlyBookings: data.monthlyStats,
      destinationVisits: data.mostPopularDestination
        ? [{ name: data.mostPopularDestination, visits: data.totalBookings }]
        : [],
    };
  } catch {
    return fallback;
  }
}

