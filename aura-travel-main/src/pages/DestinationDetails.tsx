import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, CloudSun, Wallet, TrendingUp, MapPinned, PlaneTakeoff, CarTaxiFront, TrainFront, X, ChevronLeft, Hotel } from "lucide-react";
import { foreignDestinationIds, getDestinationById, getDestinationPhotos, getTravelGuide } from "@/services/api";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const domesticTransportModes = [
  { label: "Train", icon: TrainFront, url: "https://www.ixigo.com/trains" },
  { label: "Bus", icon: CarTaxiFront, url: "https://bus.ixigo.com/" },
  { label: "Flight", icon: PlaneTakeoff, url: "https://www.ixigo.com/flights" },
  { label: "Hotel", icon: Hotel, url: "https://www.ixigo.com/hotels" },
] as const;

const internationalTransportModes = [
  { label: "Flight", icon: PlaneTakeoff, url: "https://www.ixigo.com/flights" },
  { label: "Hotel", icon: Hotel, url: "https://www.ixigo.com/hotels" },
] as const;

const DestinationDetails = () => {
  const { id } = useParams<{ id: string }>();
  const dest = getDestinationById(id || "");
  const guide = id ? getTravelGuide(id) : undefined;
  const transportModes = foreignDestinationIds.has(dest?.id || "") ? internationalTransportModes : domesticTransportModes;
  const [source, setSource] = useState("");
  const [activeBooking, setActiveBooking] = useState<{ label: string; url: string } | null>(null);

  if (!dest) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Destination not found.</p>
      </div>
    );
  }

  const stats = [
    { icon: Calendar, label: "Best Season", value: dest.bestSeason },
    { icon: CloudSun, label: "Weather", value: dest.weather },
    { icon: Wallet, label: "Avg Budget", value: `₹${dest.price.toLocaleString()}` },
    { icon: TrendingUp, label: "Popularity", value: `${dest.popularity}%` },
  ];

  const photos = getDestinationPhotos(dest).slice(0, 3);

  const activeBookingMode = transportModes.find((mode) => mode.url === activeBooking?.url);

  const openBooking = (url: string) => {
    if (!source.trim()) return;
    const mode = transportModes.find((item) => item.url === url);
    setActiveBooking(mode ? { label: mode.label, url: mode.url } : null);
  };

  const openBookingPage = () => {
    if (!activeBooking?.url) return;
    window.open(activeBooking.url, "_blank", "noopener,noreferrer");
  };

  const closeBooking = () => {
    setActiveBooking(null);
  };

  const mapUrl = guide?.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dest?.name || "travel destination")}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      <Navbar />

      <div className="relative h-[50vh] min-h-[350px] overflow-hidden">
        <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
        <div className="absolute bottom-8 left-0 right-0 px-4">
          <div className="container mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/90 backdrop-blur-md mb-4">
              <MapPinned className="h-4 w-4" />
              Open map and travel guide below
            </div>
            <h1 className="font-heading font-extrabold text-4xl lg:text-5xl text-card">{dest.name}</h1>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10 -mt-16 relative z-10">
          {stats.map((s, i) => (
            <div key={i} className="bg-card rounded-3xl shadow-travel p-5 text-center border border-border/60 backdrop-blur-sm">
              <s.icon className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-xs text-muted-foreground mb-1">{s.label}</p>
              <p className="font-heading font-bold text-foreground text-lg">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-3xl">
            <div className="rounded-3xl border border-border bg-card p-6 lg:p-8 shadow-travel">
              <h2 className="font-heading font-bold text-2xl text-foreground mb-4">About {dest.name}</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">{dest.description}</p>

              <div className="mb-8">
                <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">Photo highlights</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {photos.map((photo, index) => (
                    <div key={photo} className="overflow-hidden rounded-2xl border border-border bg-muted">
                      <img
                        src={photo}
                        alt={`${dest.name} view ${index + 1}`}
                        className="h-40 w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Where are you leaving from?</label>
                  <input
                    value={source}
                    onChange={(event) => setSource(event.target.value)}
                    placeholder="Enter your source city"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {transportModes.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        disabled={!source.trim()}
                        onClick={() => openBooking(item.url)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {!source.trim() ? (
                  <p className="text-sm text-muted-foreground">Enter your leaving-from location, then choose Train, Bus, Flight, or Hotel.</p>
                ) : (
                  <p className="text-sm text-muted-foreground">Open the booking panel, then continue manually on Ixigo.</p>
                )}
              </div>

              <div className="mt-6 rounded-2xl border border-primary/15 bg-primary/5 px-4 py-3 text-sm text-foreground">
                <span className="font-medium">Showing results for:</span> {source.trim() ? `${source.trim()} → ${dest.name}` : `Enter source to view ${dest.name}`}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a href={mapUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-foreground font-medium hover:bg-muted transition-colors">
                  <MapPinned className="h-4 w-4" />
                  View on Map
                </a>
                <Link
                  to="/plan-trip"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-foreground font-medium hover:bg-muted transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" /> Back to Results
                </Link>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="rounded-3xl border border-primary/15 bg-gradient-to-br from-primary/10 via-card to-accent/10 p-6 shadow-soft">
              <div className="flex items-center gap-2 mb-4">
                <PlaneTakeoff className="h-5 w-5 text-primary" />
                <h3 className="font-heading font-semibold text-lg text-foreground">Arrival Guide</h3>
              </div>
              {guide ? (
                <div className="space-y-4 text-sm text-muted-foreground">
                  <div className="rounded-2xl bg-background/75 border border-border p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-primary mb-1">Airport</p>
                    <p className="font-medium text-foreground">{guide.airport}</p>
                    <p className="mt-2">{guide.airportTip}</p>
                  </div>
                  <div className="rounded-2xl bg-background/75 border border-border p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-primary mb-1">Taxi / Transfer</p>
                    <p>{guide.taxi}</p>
                  </div>
                  <div className="rounded-2xl bg-background/75 border border-border p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-primary mb-1">Hotel area</p>
                    <p>{guide.hotel}</p>
                    <p className="mt-2">{guide.hotelTip}</p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Use the map button to explore the destination, then book a stay near the main attractions.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      {activeBooking ? (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md">
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-3 border-b border-border bg-card/90 px-4 py-3 shadow-sm">
              <div className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-foreground">
                <ChevronLeft className="h-4 w-4" />
                Booking Panel
              </div>
              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Showing results for</p>
                <p className="text-sm font-semibold text-foreground">
                  {source.trim() ? `${source.trim()} → ${dest.name}` : dest.name}
                </p>
                <p className="text-xs text-muted-foreground">{activeBooking.label} ready to open</p>
              </div>
              <button
                type="button"
                onClick={closeBooking}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border text-foreground hover:bg-muted transition-colors"
                aria-label="Close booking panel"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 bg-background p-4 lg:p-8">
              <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-6 shadow-travel">
                <h3 className="font-heading text-2xl font-bold text-foreground mb-3">{activeBooking.label} booking</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Open the booking page and continue with your details.
                </p>

                <div className="rounded-2xl border border-border bg-muted/30 p-4 mb-6 text-sm text-foreground">
                  <p><span className="font-medium">Route:</span> {source.trim() ? `${source.trim()} → ${dest.name}` : `Enter source to continue`}</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={openBookingPage} className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity">
                    Open booking page
                  </button>
                  <button type="button" onClick={closeBooking} className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors">
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <Footer />
    </div>
  );
};

export default DestinationDetails;
