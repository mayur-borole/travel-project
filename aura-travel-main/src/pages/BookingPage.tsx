import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { CheckCircle, Download } from "lucide-react";
import { getDestinationById, createBooking, type Booking } from "@/services/api";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { addBookingHistory } from "@/services/travelMemory";
import { useAuth } from "@/context/AuthContext";

const BookingPage = () => {
  const { id } = useParams<{ id: string }>();
  const dest = getDestinationById(id || "");
  const { user } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [booking, setBooking] = useState<Booking | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!dest) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Destination not found.</p>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const b = await createBooking({ destinationId: dest.id, ...form });
      addBookingHistory({
        destinationId: dest.id,
        destinationName: dest.name,
        source: "Selected from destination page",
        people: 1,
        groupType: "solo",
        totalCost: b.cost,
        costPerHead: b.cost,
        travelMode: "Trip Booking",
      });
      setBooking(b);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadReceipt = () => {
    if (!booking) return;

    const receiptLines = [
      "TravelAI Receipt",
      `Booking ID: ${booking.id}`,
      `Name: ${booking.name}`,
      `Email: ${booking.email}`,
      `Phone: ${booking.phone}`,
      `Destination: ${booking.destinationName}`,
      `Travel Cost: ₹${booking.cost.toLocaleString()}`,
      `Date: ${booking.date}`,
    ];

    const blob = new Blob([receiptLines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = window.URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `travelai-receipt-${booking.id}.txt`;
    anchor.click();
    window.URL.revokeObjectURL(url);
  };

  if (booking) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4 max-w-lg text-center">
            <div className="bg-card rounded-2xl shadow-travel p-10 animate-fade-in-up">
              <CheckCircle className="h-16 w-16 text-secondary mx-auto mb-4" />
              <h1 className="font-heading font-bold text-3xl text-foreground mb-2">Booking Confirmed! 🎉</h1>
              <p className="text-muted-foreground mb-8">Your trip to {booking.destinationName} is booked.</p>

              <div className="bg-muted rounded-xl p-6 text-left space-y-3 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Booking ID</span>
                  <span className="font-semibold text-foreground">{booking.id}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Destination</span>
                  <span className="font-semibold text-foreground">{booking.destinationName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Travel Cost</span>
                  <span className="font-semibold text-primary">₹{booking.cost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Name</span>
                  <span className="font-semibold text-foreground">{booking.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">User Session</span>
                  <span className="font-semibold text-foreground">{user?.email || booking.email}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={handleDownloadReceipt} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-border text-foreground font-medium hover:bg-muted transition-colors text-sm">
                  <Download className="h-4 w-4" /> Download Receipt
                </button>
                <Link to="/" className="flex-1 btn-cta text-center text-sm">
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="font-heading font-bold text-3xl text-foreground mb-8 text-center">Book Your Trip</h1>

          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Destination summary */}
            <div className="card-travel overflow-hidden">
              <img src={dest.image} alt={dest.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h2 className="font-heading font-bold text-xl text-foreground mb-2">{dest.name}</h2>
                <p className="text-muted-foreground text-sm mb-4">{dest.bestSeason} · {dest.weather}</p>
                <p className="text-primary font-bold text-2xl">₹{dest.price.toLocaleString()}</p>
              </div>
            </div>

            {/* Booking form */}
            <div className="bg-card rounded-2xl shadow-travel p-6 border border-border">
              <h2 className="font-heading font-semibold text-lg text-foreground mb-6">Traveler Details</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                  <input
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <button type="submit" className="btn-cta w-full" disabled={submitting}>
                  {submitting ? "Confirming..." : "Confirm Booking"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookingPage;
