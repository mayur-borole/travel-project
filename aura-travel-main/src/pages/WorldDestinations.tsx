import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DestinationCard from "@/components/DestinationCard";
import { foreignDestinations } from "@/services/api";

const WorldDestinations = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h1 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-3">World Destinations</h1>
            <p className="text-muted-foreground">
              Famous international destinations with trip ideas and foreign travel guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {foreignDestinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} showBookButton />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/plan-trip" className="btn-cta inline-flex">
              Plan a Foreign Trip
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default WorldDestinations;
