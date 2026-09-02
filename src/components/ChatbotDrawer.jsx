import React, { useState, useRef, useEffect } from "react";
import { X, Sparkles, Send, Bot, User, Trash2, ArrowRight, Loader2, Compass } from "lucide-react";
import { useTravel } from "../context/TravelContext";
import { askGeminiChat } from "../services/geminiService";
import { useNavigate } from "react-router-dom";

export default function ChatbotDrawer() {
  const { isChatOpen, setIsChatOpen, chatDestination } = useTravel();
  const navigate = useNavigate();

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Hello! I am your **TERRA AI Travel Concierge**, powered by Google Gemini.

I can guide you on:
* **How long to spend** in any destination
* **What to see** and notable sanctuaries to explore
* **When to go** for optimal weather and cultural festivals
* Tailoring custom day-by-day itineraries

How may I assist your travel journey today?`,
      source: "TERRA AI"
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Update greeting if destination changes
  useEffect(() => {
    if (chatDestination) {
      setMessages([
        {
          role: "assistant",
          content: `Welcome to **${chatDestination.name}, ${chatDestination.country}**! 

I'm your dedicated concierge for this destination. How can I guide your stay?

* **How long should I stay in ${chatDestination.name}?**
* **What are the top must-see landmarks?**
* **When is the best season to visit?**
* **What authentic dishes must I try?**`,
          source: "Google Gemini 1.5"
        }
      ]);
    }
  }, [chatDestination]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isChatOpen) {
      scrollToBottom();
    }
  }, [messages, isChatOpen]);

  const handleSend = async (customPrompt = null) => {
    const textToSend = customPrompt || input;
    if (!textToSend.trim() || loading) return;

    // Check if user clicked "Plan a 3-day itinerary"
    if (textToSend.toLowerCase().includes("plan") && textToSend.toLowerCase().includes("itinerary")) {
      setIsChatOpen(false);
      navigate(chatDestination ? `/itinerary?destination=${chatDestination.id}` : "/itinerary");
      return;
    }

    const newMessages = [...messages, { role: "user", content: textToSend }];
    setMessages(newMessages);
    if (!customPrompt) setInput("");
    setLoading(true);

    try {
      const response = await askGeminiChat(newMessages, chatDestination);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.text,
          source: response.source
        }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I apologize, but I encountered a momentary connection hiccup. Please ask again or check your network.",
          source: "Error fallback"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        content: `Chat cleared. How can I assist your travel plans?`,
        source: "TERRA AI"
      }
    ]);
  };

  if (!isChatOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/60 backdrop-blur-sm animate-fade-in flex justify-end">
      
      {/* Background click to close */}
      <div className="absolute inset-0" onClick={() => setIsChatOpen(false)} />

      {/* Slide-over Drawer Panel */}
      <div className="relative w-full max-w-lg h-full glass-dropdown border-l border-white/10 shadow-2xl flex flex-col z-10">
        
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#E0A96D]/20 border border-[#E0A96D]/40 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#E0A96D]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-lg font-bold text-white">
                  {chatDestination ? `${chatDestination.name} Concierge` : "AI Travel Concierge"}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-[#E0A96D]/15 text-[#E0A96D] text-[10px] font-semibold">
                  Gemini AI
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {chatDestination ? `Real-time answers for ${chatDestination.country}` : "Global destination advisor"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={clearChat}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              title="Clear conversation"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsChatOpen(false)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Suggested Prompts (Requirement 07: how long to spend, what to see, when to go) */}
        <div className="px-4 py-2.5 bg-white/5 border-b border-white/5 flex items-center gap-2 overflow-x-auto text-xs whitespace-nowrap scrollbar-none">
          <span className="text-[11px] text-slate-500 font-semibold">Quick Ask:</span>
          {[
            "How long should I spend here?",
            "What are the top places to see?",
            "When is the best season to visit?",
            "What should I eat?",
            "Generate structured itinerary"
          ].map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-[#E0A96D]/20 text-slate-300 hover:text-[#E0A96D] border border-white/10 transition-colors text-[11px]"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Message Log */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs sm:text-sm">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "assistant" && (
                <div className="w-8 h-8 rounded-full bg-[#E0A96D]/20 border border-[#E0A96D]/30 flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot className="w-4 h-4 text-[#E0A96D]" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl p-4 leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[#E0A96D] text-slate-950 font-medium rounded-tr-none shadow-lg"
                    : "glass-panel border border-white/10 text-slate-200 rounded-tl-none"
                }`}
              >
                {/* Render response content with markdown formatting */}
                <div className="space-y-2 whitespace-pre-line prose-invert">
                  {msg.content}
                </div>

                {msg.source && (
                  <div className="mt-2 pt-2 border-t border-white/10 text-[10px] text-slate-400 flex items-center justify-between">
                    <span>{msg.source}</span>
                    <span className="text-[9px] text-slate-500">Verified Travel Knowledge</span>
                  </div>
                )}
              </div>

              {msg.role === "user" && (
                <div className="w-8 h-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <User className="w-4 h-4 text-slate-300" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 justify-start items-center text-slate-400 text-xs">
              <div className="w-8 h-8 rounded-full bg-[#E0A96D]/20 border border-[#E0A96D]/30 flex items-center justify-center">
                <Loader2 className="w-4 h-4 animate-spin text-[#E0A96D]" />
              </div>
              <span>Thinking with Gemini...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-white/10 bg-white/5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                chatDestination
                  ? `Ask about ${chatDestination.name} (e.g. food, timing, culture)...`
                  : "Ask about any destination or travel advice..."
              }
              className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E0A96D]"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-3 rounded-xl bg-[#E0A96D] text-slate-950 font-semibold hover:bg-[#D49857] transition-all disabled:opacity-40 flex-shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <p className="text-[10px] text-slate-500 text-center mt-2">
            Powered by Google Gemini 1.5 Flash API · Real-time travel intelligence
          </p>
        </div>

      </div>
    </div>
  );
}
