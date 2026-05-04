import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ProtectedRoute from "@/components/ProtectedRoute";

const Home = lazy(() => import("./pages/Home"));
const PlanTrip = lazy(() => import("./pages/PlanTrip"));
const IndiaDestinations = lazy(() => import("./pages/IndiaDestinations"));
const WorldDestinations = lazy(() => import("./pages/WorldDestinations"));
const DestinationDetails = lazy(() => import("./pages/DestinationDetails"));
const BookingPage = lazy(() => import("./pages/BookingPage"));
const Assistant = lazy(() => import("./pages/Assistant"));
const About = lazy(() => import("./pages/About"));
const Favorites = lazy(() => import("./pages/Favorites"));
const Login = lazy(() => import("./pages/Login"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <Suspense
          fallback={<div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading...</div>}
        >
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<Home />} />
              <Route path="/plan-trip" element={<PlanTrip />} />
              <Route path="/india" element={<IndiaDestinations />} />
              <Route path="/world" element={<WorldDestinations />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/destination/:id" element={<DestinationDetails />} />
              <Route path="/booking/:id" element={<BookingPage />} />
              <Route path="/assistant" element={<Assistant />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
