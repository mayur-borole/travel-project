import { useEffect, useState } from "react";
import { Heart, Star, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { getDestinationById, type Destination } from "@/services/api";
import { addFavoriteDestination, loadTravelMemory, recordActivity } from "@/services/travelMemory";

interface Props {
  destination: Destination;
  showBookButton?: boolean;
}

const DestinationCard = ({ destination, showBookButton = false }: Props) => {
  const localFallbackImage = getDestinationById(destination.id)?.image || destination.image;
  const [imageSrc, setImageSrc] = useState(destination.image);
  const [isFavorite, setIsFavorite] = useState(loadTravelMemory().favorites.some((favorite) => favorite.id === destination.id));

  useEffect(() => {
    setImageSrc(destination.image);
  }, [destination.image]);

  const handleFavorite = () => {
    addFavoriteDestination({ id: destination.id, name: destination.name });
    setIsFavorite(true);
  };

  return (
    <div className="card-travel group">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={imageSrc}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          onError={() => {
            if (imageSrc !== localFallbackImage) {
              setImageSrc(localFallbackImage);
            }
          }}
        />
      <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1 text-sm font-semibold">
        <Star className="h-3.5 w-3.5 text-accent fill-accent" />
        {destination.rating}
      </div>
    </div>
    <div className="p-5">
      <div className="flex items-center gap-1.5 text-muted-foreground text-xs mb-1">
        <MapPin className="h-3 w-3" />
        {destination.bestSeason} · {destination.weather}
      </div>
      <h3 className="font-heading font-semibold text-lg text-foreground">{destination.name}</h3>
      <p className="text-primary font-bold text-lg mt-2">
        ₹{destination.price.toLocaleString()}
        <span className="text-muted-foreground font-normal text-sm"> / person</span>
      </p>
      <div className="flex gap-2 mt-4">
        <Link
          to={`/destination/${destination.id}`}
          onClick={() => recordActivity("view", `Viewed ${destination.name}`, destination.id)}
          className="flex-1 text-center py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
        >
          View Details
        </Link>
        {showBookButton && (
          <button
            type="button"
            onClick={handleFavorite}
            className={`flex-1 text-center py-2 rounded-lg text-sm font-medium transition-colors ${
              isFavorite ? "bg-secondary text-secondary-foreground" : "btn-cta"
            }`}
          >
            <span className="inline-flex items-center justify-center gap-2">
              <Heart className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`} />
              {isFavorite ? "Added to Favorites" : "Add to Favorites ❤️"}
            </span>
          </button>
        )}
      </div>
    </div>
  </div>
  );
};

export default DestinationCard;
