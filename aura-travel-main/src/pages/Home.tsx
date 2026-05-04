import { Link } from "react-router-dom";
import { CloudSun, Wallet, Bot, BarChart3, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-travel.jpg";
import { destinations } from "@/services/api";
import DestinationCard from "@/components/DestinationCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const features = [
  { icon: CloudSun, title: "Weather-Aware Recommendations", desc: "Get destinations matched to your ideal weather conditions." },
  { icon: Wallet, title: "Budget Optimized Travel", desc: "Find the best experiences within your budget range." },
  { icon: Bot, title: "AI Travel Assistant", desc: "Chat with our AI for personalized travel advice." },
  { icon: BarChart3, title: "Smart Travel Analytics", desc: "Explore trends and insights to plan smarter trips." },
];

const Home = () => (
  <div className="min-h-screen">
    <Navbar />

    {/* Hero */}
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <img src={heroImage} alt="Travel destination" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-foreground/50" />
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto animate-fade-in-up">
        <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-card mb-4 leading-tight">
          AI Smart Travel Planner
        </h1>
        <p className="text-card/80 text-lg sm:text-xl mb-8 leading-relaxed">
          Discover perfect destinations based on your budget, weather, and season.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/plan-trip" className="btn-cta text-base flex items-center justify-center gap-2">
            Plan My Trip <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/plan-trip"
            className="px-6 py-3 rounded-xl bg-card/20 backdrop-blur-sm text-card font-semibold border border-card/30 hover:bg-card/30 transition-colors text-center"
          >
            Explore Destinations
          </Link>
        </div>
      </div>
    </section>

    {/* Features */}
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <h2 className="font-heading font-bold text-3xl text-center text-foreground mb-12">
          Why Choose TravelAI?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-card rounded-2xl p-6 shadow-travel hover:shadow-travel-lg transition-all duration-300 hover:-translate-y-1 text-center"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <f.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding bg-muted/30">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link to="/india" className="card-travel p-6 hover:-translate-y-1 transition-transform">
          <h3 className="font-heading font-bold text-2xl text-foreground mb-2">Explore India</h3>
          <p className="text-muted-foreground mb-4">Browse famous Indian destinations, hill stations, beaches, and heritage cities.</p>
          <span className="text-primary font-semibold">Open India Destinations →</span>
        </Link>
        <Link to="/world" className="card-travel p-6 hover:-translate-y-1 transition-transform">
          <h3 className="font-heading font-bold text-2xl text-foreground mb-2">Explore the World</h3>
          <p className="text-muted-foreground mb-4">See international travel ideas including Dubai, Singapore, Paris, Tokyo, and more.</p>
          <span className="text-primary font-semibold">Open World Destinations →</span>
        </Link>
      </div>
    </section>

    {/* Popular Destinations */}
    <section className="section-padding bg-muted/50">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-heading font-bold text-3xl text-foreground">Popular Destinations</h2>
          <Link to="/plan-trip" className="text-primary font-medium text-sm flex items-center gap-1 hover:underline">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((d) => (
            <DestinationCard key={d.id} destination={d} />
          ))}
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default Home;
