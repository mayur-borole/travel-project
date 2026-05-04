import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DestinationCard from "@/components/DestinationCard";
import { indiaDestinations } from "@/services/api";

const IndiaDestinations = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h1 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-3">India Destinations</h1>
            <p className="text-muted-foreground">
              Famous places across India with ideas for budget, season, and travel style.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {indiaDestinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} showBookButton />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/plan-trip" className="btn-cta inline-flex">
              Plan an India Trip
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default IndiaDestinations;
