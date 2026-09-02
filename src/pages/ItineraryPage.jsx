import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import confetti from "canvas-confetti";
import {
  Calendar,
  Sparkles,
  Sliders,
  Clock,
  Compass,
  ArrowRight,
  Loader2,
  CheckCircle,
  HelpCircle,
  AlertCircle
} from "lucide-react";
import { DESTINATIONS } from "../data/destinations";
import { generateStructuredItinerary } from "../services/geminiService";
import { useTravel } from "../context/TravelContext";
import ItineraryViewer from "../components/ItineraryViewer";

const STYLES = [
  { id: "Balanced Cultural", label: "Balanced Cultural", desc: "Heritage sites, historic avenues & local life" },
  { id: "Culinary & Wine", label: "Culinary & Gastronomic", desc: "Markets, food halls, wine & tasting menus" },
  { id: "Active Adventure", label: "Active Adventure", desc: "Scenic hikes, trails, vistas & nature walks" },
  { id: "Slow Travel", label: "Slow Travel & Wellness", desc: "Gentle mornings, cafes, gardens & peaceful pauses" },
  { id: "Romantic & Scenic", label: "Romantic & Scenic", desc: "Golden hour lookouts, sunset dining & viewpoints" },
];

const PACES = ["Relaxed", "Balanced", "Fast-Paced"];
const BUDGETS = ["Comfortable ($$$)", "Boutique Luxury ($$$$)", "Mindful Budget ($$)"];

export default function ItineraryPage() {
  const [searchParams] = useSearchParams();
  const { activeItinerary, setActiveItinerary } = useTravel();

  const preselectedId = searchParams.get("destination");
  const initialDest = DESTINATIONS.find((d) => d.id === preselectedId) || DESTINATIONS[0];

  const [selectedDestId, setSelectedDestId] = useState(initialDest.id);
  const [days, setDays] = useState(3);
  const [style, setStyle] = useState("Balanced Cultural");
  const [pace, setPace] = useState("Balanced");
  const [budget, setBudget] = useState("Comfortable ($$$)");

  const [loading, setLoading] = useState(false);
  const [currentItinerary, setCurrentItinerary] = useState(activeItinerary);
  const [errorMsg, setErrorMsg] = useState(null);

  // If query parameter changed, update destination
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

      // Trigger celebratory confetti effect
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#E0A96D', '#2DD4BF', '#F7F5F0']
        });
      } catch (err) {
        // Confetti optional
      }

      // Scroll smoothly to results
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
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E0A96D]/15 text-[#E0A96D] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#E0A96D]/30">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Google Gemini Powered Studio</span>
        </div>
        
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
          Day-by-Day Itinerary Planner
        </h1>
        
        <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
          Transform your travel inspiration into a readable, day-by-day plan with scheduled morning, afternoon, and evening experiences, local dining spots, and practical tips.
        </p>
      </div>

      {/* 2. Planning Controls Form (no-print) */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl mb-12 no-print">
        
        <form onSubmit={handleGenerate} className="space-y-8">
          
          {/* Row 1: Destination & Duration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Destination Selector */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">
                Choose Destination
              </label>
              <select
                value={selectedDestId}
                onChange={(e) => setSelectedDestId(e.target.value)}
                className="w-full py-3.5 px-4 rounded-xl bg-white/5 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#E0A96D] cursor-pointer"
              >
                {DESTINATIONS.map((dest) => (
                  <option key={dest.id} value={dest.id} className="bg-[#0B101A] text-white">
                    {dest.name}, {dest.country} ({dest.category})
                  </option>
                ))}
              </select>
            </div>

            {/* Duration Selector */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  Trip Duration
                </label>
                <span className="text-sm font-bold text-[#E0A96D]">
                  {days} {days === 1 ? "Day" : "Days"}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="7"
                value={days}
                onChange={(e) => setDays(e.target.value)}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#E0A96D]"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-2 font-mono">
                <span>1 Day</span>
                <span>3 Days</span>
                <span>5 Days</span>
                <span>7 Days</span>
              </div>
            </div>

          </div>

          {/* Row 2: Travel Style Cards */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">
              Travel Philosophy & Style
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {STYLES.map((st) => (
                <button
                  type="button"
                  key={st.id}
                  onClick={() => setStyle(st.id)}
                  className={`p-4 rounded-2xl text-left border transition-all ${
                    style === st.id
                      ? "bg-[#E0A96D]/15 border-[#E0A96D] text-white shadow-lg"
                      : "bg-white/5 border-white/5 text-slate-300 hover:border-white/20 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm">{st.label}</span>
                    {style === st.id && <CheckCircle className="w-4 h-4 text-[#E0A96D]" />}
                  </div>
                  <p className="text-xs text-slate-400">{st.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Row 3: Pacing & Budget */}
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
                        ? "bg-[#E0A96D] text-slate-950 border-[#E0A96D]"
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
                Budget Tier
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full py-2.5 px-4 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#E0A96D] cursor-pointer"
              >
                {BUDGETS.map((b) => (
                  <option key={b} value={b} className="bg-[#0B101A] text-white">
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Error notice if needed */}
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Submit Action */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-400">
              Generating for <strong className="text-white">{selectedDestination.name}</strong> · {days} days · {style}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#E0A96D] text-slate-950 font-bold text-sm hover:bg-[#D49857] transition-all flex items-center justify-center gap-2 shadow-xl shadow-[#E0A96D]/20 disabled:opacity-50"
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

      {/* 3. Rendered Itinerary Section (Requirement 08) */}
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
            <div className="w-12 h-12 rounded-full bg-[#E0A96D]/15 flex items-center justify-center mx-auto mb-4 border border-[#E0A96D]/30">
              <Calendar className="w-6 h-6 text-[#E0A96D]" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-white mb-2">
              Ready to Craft Your Journey
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mb-6 font-light leading-relaxed">
              Select your parameters above and click <strong>Generate Day-by-Day Plan</strong> to receive a readable, formatted itinerary for {selectedDestination.name}.
            </p>
            <button
              onClick={() => handleGenerate()}
              className="px-6 py-3 rounded-full bg-[#E0A96D] text-slate-950 font-semibold text-xs hover:bg-[#D49857] transition-all inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate Sample 3-Day Kyoto Plan</span>
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
