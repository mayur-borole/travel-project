import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Plane, LogOut, User, Mail, Lock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const Login = () => {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, login, signup } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate((location.state as { from?: { pathname?: string } } | null)?.from?.pathname || "/", { replace: true });
    }
  }, [isAuthenticated, location.state, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (mode === "signup") {
        await signup(name, email, password);
      } else {
        await login(email, password);
      }
      navigate((location.state as { from?: { pathname?: string } } | null)?.from?.pathname || "/", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-5xl grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="hidden lg:flex flex-col justify-between rounded-3xl bg-card border border-border p-10 shadow-travel">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-primary font-medium mb-6">
              <Plane className="h-4 w-4" /> Smart Travel Planner
            </div>
            <h1 className="font-heading text-4xl font-extrabold text-foreground mb-4">Personalized trips, saved memory, and secure login.</h1>
            <p className="text-muted-foreground leading-relaxed">
              Your preferences, past trips, favorites, and bookings are remembered per user so recommendations stay personal.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="rounded-2xl bg-muted/40 p-4">
              <p className="font-semibold text-foreground mb-1">Remembered</p>
              <p>Name, email, budget, travel style, favorites, and booking history.</p>
            </div>
            <div className="rounded-2xl bg-muted/40 p-4">
              <p className="font-semibold text-foreground mb-1">Protected</p>
              <p>Trips, transport, and receipts are only visible after login.</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-card border border-border p-6 lg:p-8 shadow-travel">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
              <User className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-1">Please login to continue</p>
              <h2 className="font-heading font-bold text-2xl text-foreground">{mode === "login" ? "Login" : "Create account"}</h2>
            </div>
          </div>

          {user && <p className="mb-4 text-sm text-secondary-foreground bg-secondary/10 rounded-xl px-4 py-3">Signed in as {user.name}</p>}

          <div className="grid grid-cols-2 gap-2 mb-6 rounded-xl bg-muted p-1">
            <button type="button" onClick={() => setMode("login")} className={`rounded-lg py-2 text-sm font-medium ${mode === "login" ? "bg-background text-foreground shadow" : "text-muted-foreground"}`}>
              Login
            </button>
            <button type="button" onClick={() => setMode("signup")} className={`rounded-lg py-2 text-sm font-medium ${mode === "signup" ? "bg-background text-foreground shadow" : "text-muted-foreground"}`}>
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30" placeholder="Your name" />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30" placeholder="you@example.com" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30" placeholder="********" />
              </div>
            </div>

            {error && <p className="text-sm text-red-500 bg-red-500/10 rounded-xl px-4 py-3">{error}</p>}

            <button type="submit" disabled={loading} className="w-full btn-cta py-3">
              {loading ? "Please wait..." : mode === "login" ? "Login" : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-xs text-muted-foreground leading-relaxed">
            Your login stores a recognized user session locally so the planner can remember favorites, bookings, and preferences.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
