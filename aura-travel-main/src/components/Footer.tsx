import { Plane } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-foreground text-background">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 font-heading text-xl font-bold mb-4">
            <Plane className="h-5 w-5" />
            TravelAI
          </div>
          <p className="text-background/60 text-sm leading-relaxed">
            AI-powered travel recommendations tailored to your budget, season, and preferences.
          </p>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-3">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm text-background/60">
            <Link to="/" className="hover:text-background transition-colors">Home</Link>
            <Link to="/plan-trip" className="hover:text-background transition-colors">Plan Trip</Link>
            <Link to="/assistant" className="hover:text-background transition-colors">AI Assistant</Link>
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-3">Destinations</h4>
          <div className="flex flex-col gap-2 text-sm text-background/60">
            <span>Goa</span><span>Manali</span><span>Kerala</span><span>Jaipur</span>
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-3">Contact</h4>
          <div className="flex flex-col gap-2 text-sm text-background/60">
            <span>support@travelai.com</span>
            <span>+91 98765 43210</span>
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 mt-10 pt-6 text-center text-sm text-background/40">
        © 2026 TravelAI — AI-Based Smart Travel Recommendation System
      </div>
    </div>
  </footer>
);

export default Footer;
