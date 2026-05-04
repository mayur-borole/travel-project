import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RecommendationForm from "@/components/RecommendationForm";

const PlanTrip = () => (
  <div className="min-h-screen">
    <Navbar />
    <main className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-3">Plan Your Trip</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Tell us your preferences and our AI engine will find the best destinations for you.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <RecommendationForm />
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default PlanTrip;
