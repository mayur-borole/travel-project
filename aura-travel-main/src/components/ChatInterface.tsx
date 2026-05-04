import { useState } from "react";
import { Send, Bot, User } from "lucide-react";
import { chatAssistant } from "@/services/api";
import { updateTravelMemoryFromMessage } from "@/services/travelMemory";

interface Message {
  role: "user" | "ai";
  content: string;
  provider?: string;
}

const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setErrorMessage("");
    updateTravelMemoryFromMessage(userMsg);
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    setTyping(true);

    try {
      const reply = await chatAssistant(userMsg);
      setMessages((prev) => [...prev, { role: "ai", content: reply.response, provider: reply.provider }]);
    } catch {
      setErrorMessage("Assistant is unavailable right now. Try again in a moment.");
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-card rounded-2xl shadow-travel overflow-hidden border border-border">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
          <Bot className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h3 className="font-heading font-semibold text-foreground">AI Travel Assistant</h3>
          <p className="text-xs text-muted-foreground">Powered by smart recommendations</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
            {msg.role === "ai" && (
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Bot className="h-4 w-4 text-primary" />
              </div>
            )}
            <div
              className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-primary text-primary-foreground rounded-br-md"
                  : "bg-muted text-foreground rounded-bl-md"
              }`}
            >
              {msg.content}
            </div>
            {msg.role === "user" && (
              <div className="h-8 w-8 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                <User className="h-4 w-4 text-secondary" />
              </div>
            )}
          </div>
        ))}
        {typing && (
          <div className="flex gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Bot className="h-4 w-4 text-primary" />
            </div>
            <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-md flex items-center gap-1.5">
              <span className="typing-dot h-2 w-2 rounded-full bg-muted-foreground" />
              <span className="typing-dot h-2 w-2 rounded-full bg-muted-foreground" />
              <span className="typing-dot h-2 w-2 rounded-full bg-muted-foreground" />
            </div>
          </div>
        )}
      </div>

      {errorMessage ? (
        <div className="px-4 pb-2 text-sm text-destructive">
          {errorMessage}
        </div>
      ) : null}

      {/* Input */}
      <div className="px-4 py-3 border-t border-border">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                void handleSend();
              }
            }}
            placeholder="Ask something like: Best place under ₹10000 in winter"
            className="flex-1 px-4 py-3 rounded-xl bg-muted text-foreground placeholder:text-muted-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30"
          />
          <button
            onClick={() => void handleSend()}
            className="px-4 py-3 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
