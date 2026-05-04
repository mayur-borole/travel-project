import { useState } from "react";
import { Sparkles } from "lucide-react";
import { getRecommendations, type Destination } from "@/services/api";
import DestinationCard from "./DestinationCard";

const seasons = ["Winter", "Summer", "Monsoon", "Spring"];
const weathers = ["Cold", "Warm", "Moderate"];
const styles = ["Adventure", "Beach", "Nature", "Relaxation"];
const tripTypes = ["India", "Foreign"];
const groupTypes = ["Family", "Friends", "Couple", "Solo"];

const foreignTravelSteps = [
  "Check passport validity and keep at least 6 months remaining before travel.",
  "Confirm visa rules, entry forms, and whether you need a return ticket or proof of funds.",
  "Book flight tickets and a refundable hotel after visa planning so your dates stay flexible.",
  "Buy travel insurance and keep digital copies of passport, visa, tickets, and bookings.",
  "Prepare currency, forex card, SIM/eSIM, and a basic local transport plan before you land.",
  "Save the airport name, hotel address, and map link on your phone for easy arrival navigation.",
];

const RecommendationForm = () => {
  const [budget, setBudget] = useState(25000);
  const [season, setSeason] = useState("");
  const [weather, setWeather] = useState("");
  const [travelStyle, setTravelStyle] = useState("");
  const [tripType, setTripType] = useState("India");
  const [groupType, setGroupType] = useState("Family");
  const [members, setMembers] = useState(2);
  const [results, setResults] = useState<Destination[] | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const recs = await getRecommendations({ budget, season, weather, travelStyle, tripType, groupType, members });
      setResults(recs);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="relative overflow-hidden bg-card rounded-3xl shadow-travel p-6 lg:p-8 border border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 pointer-events-none" />
        <div className="relative">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground mb-2">Personalized planning</p>
              <h2 className="font-heading font-bold text-2xl text-foreground">Find Your Perfect Destination</h2>
            </div>
            <div className="hidden sm:flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Up to ₹10 lakh budget support
            </div>
          </div>

        {/* Budget */}
        <div className="mb-6 rounded-2xl border border-border bg-background/60 p-4">
          <label className="block text-sm font-medium text-foreground mb-2">
            Budget: <span className="text-primary font-bold">₹{budget.toLocaleString()}</span>
          </label>
          <input
            type="range"
            min={2000}
            max={1000000}
            step={1000}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full h-2 bg-muted rounded-full appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>₹2,000</span><span>₹1,00,000</span>
            <span>₹10,00,000</span>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Per-person budget is estimated automatically from total budget and member count.
          </p>
        </div>

        {/* Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Trip Type</label>
            <select
              value={tripType}
              onChange={(e) => setTripType(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 border-none"
            >
              <option value="">Any</option>
              {tripTypes.map((type) => <option key={type} value={type}>{type}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Group Type</label>
            <select
              value={groupType}
              onChange={(e) => setGroupType(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 border-none"
            >
              {groupTypes.map((type) => <option key={type} value={type}>{type}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Members</label>
            <input
              type="number"
              min={1}
              max={20}
              value={members}
              onChange={(e) => setMembers(Math.max(1, Number(e.target.value) || 1))}
              className="w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 border-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Season</label>
            <select
              value={season}
              onChange={(e) => setSeason(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 border-none"
            >
              <option value="">Any Season</option>
              {seasons.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Weather</label>
            <select
              value={weather}
              onChange={(e) => setWeather(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 border-none"
            >
              <option value="">Any Weather</option>
              {weathers.map((w) => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Travel Style</label>
            <select
              value={travelStyle}
              onChange={(e) => setTravelStyle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 border-none"
            >
              <option value="">Any Style</option>
              {styles.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="lg:col-span-2 rounded-xl bg-primary/5 border border-primary/10 px-4 py-3 text-sm text-foreground flex items-center justify-between gap-3">
            <span>Per-person target</span>
            <span className="font-semibold text-primary">₹{Math.round(budget / Math.max(members, 1)).toLocaleString()}</span>
          </div>
        </div>

        <button onClick={() => void handleSubmit()} className="btn-cta flex items-center gap-2 w-full justify-center" disabled={loading}>
          <Sparkles className="h-4 w-4" />
          {loading ? "Loading..." : "Generate Recommendation"}
        </button>

        {tripType === "Foreign" && (
          <div className="mt-6 rounded-3xl border border-primary/15 bg-gradient-to-br from-primary/10 via-background to-accent/10 p-5 shadow-soft">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">International trip guide</p>
                <h3 className="font-heading font-semibold text-foreground text-lg">Foreign Travel Procedure</h3>
              </div>
              <div className="rounded-full bg-background/80 px-3 py-1 text-xs font-medium text-foreground border border-border">
                Airport, taxi, hotel, and map ready
              </div>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 text-sm text-muted-foreground">
              {foreignTravelSteps.map((step) => (
                <li key={step} className="flex gap-3 rounded-2xl border border-border bg-card/80 p-4">
                  <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary shrink-0">
                    •
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        </div>
      </div>

      {/* Results */}
      {results !== null && (
        <div className="mt-10">
          <h3 className="font-heading font-bold text-xl text-foreground mb-6">
            {results.length > 0 ? `${results.length} destinations found` : "No destinations match your criteria. Try adjusting filters."}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((d) => (
              <DestinationCard key={d.id} destination={d} showBookButton />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RecommendationForm;
