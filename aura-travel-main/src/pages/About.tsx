import { Brain, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const appHighlights = [
  "Login is required before accessing any page or feature.",
  "Trip planning is personalized from your saved activity, favorites, and booking history.",
  "Transport guidance starts from your entered source and shows train, bus, and flight options.",
  "Airport, taxi, hotel, and map guidance are shown for domestic and international trips.",
];

const liveTransportNotes = [
  "When you enter a leaving-from location, the planner uses that source to build route instructions.",
  "If a Google API key is configured, the backend can call live Google Maps directions and nearest-airport lookup.",
  "If live transport data is unavailable, the app falls back to route guidance so planning still works.",
];

const About = () => (
  <div className="min-h-screen">
    <Navbar />
    <main className="pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-3 text-center">About This Project</h1>
        <p className="text-muted-foreground text-center mb-12">AI-Based Smart Travel Recommendation and Booking System</p>

        {/* App Overview */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-secondary/10 flex items-center justify-center">
              <Brain className="h-5 w-5 text-secondary" />
            </div>
            <h2 className="font-heading font-bold text-xl text-foreground">About the App</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Aura Travel is a smart trip planner that keeps the full travel flow in one place. It protects every page behind login, remembers user activity, and tailors suggestions based on budget, season, travel style, and past choices.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2 text-sm text-muted-foreground">
            {appHighlights.map((item) => (
              <li key={item} className="rounded-2xl border border-border bg-card p-4 shadow-travel">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Live Transport */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Globe className="h-5 w-5 text-primary" />
            </div>
            <h2 className="font-heading font-bold text-xl text-foreground">Live Transport Planning</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed mb-4">
            The destination page now asks only where you are leaving from. That source location is used to show transport guidance for train, bus, and flight instead of showing a fixed predefined route.
          </p>
          <ul className="space-y-3 text-sm text-muted-foreground">
            {liveTransportNotes.map((item) => (
              <li key={item} className="rounded-2xl border border-border bg-card p-4 shadow-travel">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Problem */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-destructive/10 flex items-center justify-center">
              <Globe className="h-5 w-5 text-destructive" />
            </div>
            <h2 className="font-heading font-bold text-xl text-foreground">Problem Statement</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Traditional travel platforms fail to combine weather conditions, seasonal trends, and budget constraints into a unified recommendation system. Travelers often have to manually research across multiple sources, leading to suboptimal choices and wasted time.
          </p>
        </section>

        {/* Solution */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Brain className="h-5 w-5 text-primary" />
            </div>
            <h2 className="font-heading font-bold text-xl text-foreground">Our Solution</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            An AI-powered recommendation engine that analyzes budget, season, weather preferences, and travel style to provide personalized destination suggestions. Combined with an integrated booking system and an AI travel assistant, users get a complete end-to-end travel planning experience.
          </p>
        </section>

      </div>
    </main>
    <Footer />
  </div>
);

export default About;
