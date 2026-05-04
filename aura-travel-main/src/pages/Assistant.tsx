import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatInterface from "@/components/ChatInterface";

const Assistant = () => (
  <div className="min-h-screen">
    <Navbar />
    <main className="pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="font-heading font-bold text-3xl text-foreground mb-2">Travel Search Assistant</h1>
          <p className="text-muted-foreground">Ask a destination, budget, route, or favorite-based travel question.</p>
        </div>
        <ChatInterface />
      </div>
    </main>
    <Footer />
  </div>
);

export default Assistant;
