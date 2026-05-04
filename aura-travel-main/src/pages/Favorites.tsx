import { useState } from "react";
import { Trash2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getDestinationById } from "@/services/api";
import { loadTravelMemory, removeFavoriteDestination } from "@/services/travelMemory";
import DestinationCard from "@/components/DestinationCard";

const Favorites = () => {
  const [favorites, setFavorites] = useState(() =>
    loadTravelMemory().favorites
      .map((favorite) => getDestinationById(favorite.id))
      .filter(Boolean),
  );

  const handleRemove = (destinationId: string) => {
    removeFavoriteDestination(destinationId);
    setFavorites((current) => current.filter((destination) => destination && destination.id !== destinationId));
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h1 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-3">Favorites</h1>
            <p className="text-muted-foreground">Your saved destinations are remembered for this logged-in user.</p>
          </div>

          {favorites.length === 0 ? (
            <div className="max-w-xl mx-auto rounded-3xl border border-border bg-card p-8 text-center shadow-travel">
              <p className="text-foreground font-medium mb-2">No favorites yet</p>
              <p className="text-muted-foreground text-sm">Open any destination and tap Add to Favorites ❤️ to save it here.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.map((destination) => (
                destination ? (
                  <div key={destination.id} className="relative">
                    <DestinationCard destination={destination} />
                    <button
                      type="button"
                      onClick={() => handleRemove(destination.id)}
                      className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-card/95 px-3 py-1.5 text-xs font-semibold text-destructive shadow-md backdrop-blur-sm transition-colors hover:bg-destructive hover:text-destructive-foreground"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove from Favorites ❌
                    </button>
                  </div>
                ) : null
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Favorites;
