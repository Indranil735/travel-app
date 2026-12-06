import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import confetti from "canvas-confetti";
import {
  Calendar,
  Sparkles,
  Loader2,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { DESTINATIONS } from "../data/destinations";
import { generateStructuredItinerary } from "../services/geminiService";
import { useTravel } from "../context/TravelContext";
import { useTheme } from "../context/ThemeContext";
import ItineraryViewer from "../components/ItineraryViewer";

const STYLES = [
  { id: "Royal & Heritage", label: "Royal & Heritage", desc: "Forts, palaces, stepwells & UNESCO temples" },
  { id: "Spiritual & Sacred", label: "Spiritual & Sacred", desc: "Ghats, evening Ganga Aarti & meditation ashrams" },
  { id: "Culinary & Bazaar", label: "Culinary & Bazaar", desc: "Chaat trails, regional thalis & silk bazaars" },
  { id: "Slow Travel & Ayurveda", label: "Slow Travel & Wellness", desc: "Backwaters, tea gardens, yoga & mindful pauses" },
  { id: "Himalayan & Adventure", label: "Himalayan & Nature", desc: "High passes, living root bridges & coastal coves" },
];

const PACES = ["Relaxed", "Balanced", "Fast-Paced"];
const BUDGETS = [
  "Mindful Budget (₹2,000 - ₹3,500/day)",
  "Heritage Boutique (₹4,000 - ₹7,500/day)",
  "Royal Palace Luxury (₹12,000+/day)"
];

export default function ItineraryPage() {
  const [searchParams] = useSearchParams();
  const { activeItinerary, setActiveItinerary } = useTravel();
  const { activeTheme } = useTheme();

  const preselectedId = searchParams.get("destination");
  const initialDest = DESTINATIONS.find((d) => d.id === preselectedId) || DESTINATIONS[0];

  const [selectedDestId, setSelectedDestId] = useState(initialDest.id);
  const [days, setDays] = useState(3);
  const [style, setStyle] = useState("Royal & Heritage");
  const [pace, setPace] = useState("Balanced");
  const [budget, setBudget] = useState(BUDGETS[1]);

  const [loading, setLoading] = useState(false);
  const [currentItinerary, setCurrentItinerary] = useState(activeItinerary);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    if (preselectedId && DESTINATIONS.some((d) => d.id === preselectedId)) {
      setSelectedDestId(preselectedId);
    }
  }, [preselectedId]);

  const selectedDestination = DESTINATIONS.find((d) => d.id === selectedDestId) || DESTINATIONS[0];

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const result = await generateStructuredItinerary({
        destination: selectedDestination,
        days: parseInt(days, 10),
        style,
        pace,
        budget
      });

      setCurrentItinerary(result);
      setActiveItinerary(result);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: [activeTheme.accent, "#2DD4BF", "#F7F5F0"]
        });
      } catch {
        // Confetti optional
      }

      setTimeout(() => {
        const el = document.getElementById("itinerary-results");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (err) {
      console.error("Failed to generate itinerary:", err);
      setErrorMsg("An unexpected error occurred while generating the plan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
      {/* 1. Header */}
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full theme-badge text-xs font-semibold uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Google Gemini Bharat Studio</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
          India Day-by-Day Itinerary Planner
        </h1>

        <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
          Transform your Indian travel inspiration into a readable, day-by-day plan with scheduled morning, afternoon, and evening experiences, regional dining, and ₹ INR budgeting.
        </p>
      </div>

      {/* 2. Planning Controls Form */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl mb-12 no-print">
        <form onSubmit={handleGenerate} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">
                Choose Indian Sanctuary
              </label>
              <select
                value={selectedDestId}
                onChange={(e) => setSelectedDestId(e.target.value)}
                className="w-full py-3.5 px-4 rounded-xl bg-white/5 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)] cursor-pointer"
              >
                {DESTINATIONS.map((dest) => (
                  <option key={dest.id} value={dest.id} className="bg-[#0B101A] text-white">
                    {dest.name}, {dest.state} ({dest.category})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  Trip Duration
                </label>
                <span className="text-sm font-bold theme-accent-text">
                  {days} {Number(days) === 1 ? "Day" : "Days"}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="7"
                value={days}
                onChange={(e) => setDays(e.target.value)}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[var(--theme-accent)]"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-2 font-mono">
                <span>1 Day</span>
                <span>3 Days</span>
                <span>5 Days</span>
                <span>7 Days</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">
              Travel Philosophy &amp; Style
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {STYLES.map((st) => (
                <button
                  type="button"
                  key={st.id}
                  onClick={() => setStyle(st.id)}
                  className={`p-4 rounded-2xl text-left border transition-all ${
                    style === st.id
                      ? "theme-badge text-white shadow-lg"
                      : "bg-white/5 border-white/5 text-slate-300 hover:border-white/20 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-white">{st.label}</span>
                    {style === st.id && <CheckCircle className="w-4 h-4 theme-accent-text" />}
                  </div>
                  <p className="text-xs text-slate-400">{st.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">
                Desired Daily Pacing
              </label>
              <div className="flex items-center gap-2">
                {PACES.map((p) => (
                  <button
                    type="button"
                    key={p}
                    onClick={() => setPace(p)}
                    className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all border ${
                      pace === p
                        ? "theme-accent-bg"
                        : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">
                Budget Tier (₹ INR)
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full py-2.5 px-4 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)] cursor-pointer"
              >
                {BUDGETS.map((b) => (
                  <option key={b} value={b} className="bg-[#0B101A] text-white">
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-400">
              Crafting plan for <strong className="text-white">{selectedDestination.name}</strong> · {days} days · {style}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-8 py-4 rounded-full theme-accent-bg font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-xl disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Synthesizing with Gemini AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Day-by-Day Plan</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* 3. Rendered Itinerary Section */}
      <div id="itinerary-results">
        {currentItinerary ? (
          <ItineraryViewer
            itinerary={currentItinerary}
            onRegenerate={() => {
              window.scrollTo({ top: 120, behavior: "smooth" });
            }}
          />
        ) : (
          <div className="glass-panel rounded-3xl p-12 text-center border border-white/10 max-w-xl mx-auto">
            <div className="w-12 h-12 rounded-full theme-badge flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-6 h-6 theme-accent-text" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-white mb-2">
              Ready to Craft Your India Journey
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mb-6 font-light leading-relaxed">
              Select your parameters above and click <strong>Generate Day-by-Day Plan</strong> to receive a readable, formatted itinerary for {selectedDestination.name}.
            </p>
            <button
              onClick={() => handleGenerate()}
              className="px-6 py-3 rounded-full theme-accent-bg font-semibold text-xs transition-all inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate Sample 3-Day {selectedDestination.name.split(" ")[0]} Plan</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
