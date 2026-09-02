import React, { useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  Utensils,
  Lightbulb,
  Printer,
  Bookmark,
  Share2,
  Sparkles,
  CheckCircle2,
  SunMedium,
  Sunset,
  Moon
} from "lucide-react";
import { useTravel } from "../context/TravelContext";

export default function ItineraryViewer({ itinerary, onRegenerate }) {
  const { setActiveItinerary } = useTravel();
  const [selectedDay, setSelectedDay] = useState(1);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!itinerary || !itinerary.days || itinerary.days.length === 0) {
    return null;
  }

  const handleSave = () => {
    setActiveItinerary(itinerary);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  const currentDayData = itinerary.days.find((d) => d.dayNumber === selectedDay) || itinerary.days[0];

  return (
    <div className="w-full space-y-8 animate-fade-in text-left">
      
      {/* 1. Trip Header Overview Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/15 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#E0A96D]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E0A96D]/20 text-[#E0A96D] text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{itinerary.generatedBy || "AI Generated Itinerary"}</span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {itinerary.tripTitle}
            </h2>

            <p className="text-sm sm:text-base text-slate-300 font-light mt-3 max-w-3xl leading-relaxed">
              {itinerary.summary}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 flex-wrap flex-shrink-0 no-print">
            <button
              onClick={handleSave}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                savedSuccess
                  ? "bg-emerald-500 text-slate-950 shadow-md"
                  : "bg-white/10 hover:bg-white/15 text-white border border-white/10"
              }`}
            >
              {savedSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Saved to App</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4 text-[#E0A96D]" />
                  <span>Save Plan</span>
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/10 text-xs font-medium flex items-center gap-2 transition-all"
              title="Print or save as PDF"
            >
              <Printer className="w-4 h-4 text-slate-300" />
              <span>Print / PDF</span>
            </button>

            {onRegenerate && (
              <button
                onClick={onRegenerate}
                className="px-4 py-2.5 rounded-xl bg-[#E0A96D] text-slate-950 hover:bg-[#D49857] text-xs font-semibold flex items-center gap-2 transition-all shadow-md"
              >
                <Sparkles className="w-4 h-4" />
                <span>Adjust Parameters</span>
              </button>
            )}
          </div>
        </div>

        {/* Intelligence Highlights: Budget & Packing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/10 text-xs text-slate-300">
          {itinerary.estimatedDailyBudget && (
            <div className="flex items-center gap-2">
              <span className="text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                Est. Daily Budget:
              </span>
              <span className="font-semibold text-[#E0A96D] bg-[#E0A96D]/10 px-2.5 py-1 rounded-md">
                {itinerary.estimatedDailyBudget}
              </span>
            </div>
          )}

          {itinerary.packingHighlights && itinerary.packingHighlights.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                Packing Focus:
              </span>
              <div className="flex flex-wrap gap-1">
                {itinerary.packingHighlights.slice(0, 3).map((item, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded bg-white/5 text-[11px] text-slate-300">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

      {/* 2. Day-by-Day Interactive Tabs (Requirement 08) */}
      <div className="no-print">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {itinerary.days.map((day) => (
            <button
              key={day.dayNumber}
              onClick={() => setSelectedDay(day.dayNumber)}
              className={`px-5 py-3 rounded-2xl text-xs font-semibold transition-all flex flex-col items-start min-w-[130px] border ${
                selectedDay === day.dayNumber
                  ? "bg-[#E0A96D] text-slate-950 border-[#E0A96D] shadow-lg shadow-[#E0A96D]/20 scale-102"
                  : "glass-panel text-slate-300 border-white/10 hover:border-white/20 hover:text-white"
              }`}
            >
              <span className="text-[10px] uppercase tracking-wider opacity-80">
                Day {day.dayNumber}
              </span>
              <span className="font-serif font-bold text-sm truncate max-w-[110px]">
                {day.theme || `Day ${day.dayNumber}`}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Detailed Day Timeline View */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl space-y-8">
        
        {/* Day Header */}
        <div className="border-b border-white/10 pb-4">
          <div className="flex items-center gap-2 text-xs text-[#E0A96D] uppercase tracking-wider font-semibold mb-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Day {currentDayData.dayNumber} of {itinerary.days.length}</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            {currentDayData.title || currentDayData.theme}
          </h3>
          {currentDayData.theme && (
            <p className="text-xs text-slate-400 mt-0.5 italic font-serif">
              Focus: {currentDayData.theme}
            </p>
          )}
        </div>

        {/* Day Part Timeline: Morning, Afternoon, Evening */}
        <div className="space-y-6">
          
          {/* Morning */}
          {currentDayData.morning && (
            <div className="flex flex-col sm:flex-row gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center flex-shrink-0">
                <SunMedium className="w-6 h-6 text-amber-400" />
              </div>
              <div className="flex-grow">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-amber-300">
                    Morning
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#E0A96D]" />
                    {currentDayData.morning.time || "08:30 - 11:30"}
                  </span>
                </div>
                <h4 className="font-serif text-lg font-bold text-white mb-1">
                  {currentDayData.morning.activity}
                </h4>
                {currentDayData.morning.location && (
                  <p className="text-xs text-[#E0A96D] flex items-center gap-1 mb-2 font-medium">
                    <MapPin className="w-3 h-3" />
                    {currentDayData.morning.location}
                  </p>
                )}
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  {currentDayData.morning.description}
                </p>
              </div>
            </div>
          )}

          {/* Afternoon */}
          {currentDayData.afternoon && (
            <div className="flex flex-col sm:flex-row gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center flex-shrink-0">
                <Sunset className="w-6 h-6 text-sky-400" />
              </div>
              <div className="flex-grow">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-sky-300">
                    Afternoon
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#E0A96D]" />
                    {currentDayData.afternoon.time || "13:00 - 16:30"}
                  </span>
                </div>
                <h4 className="font-serif text-lg font-bold text-white mb-1">
                  {currentDayData.afternoon.activity}
                </h4>
                {currentDayData.afternoon.location && (
                  <p className="text-xs text-[#E0A96D] flex items-center gap-1 mb-2 font-medium">
                    <MapPin className="w-3 h-3" />
                    {currentDayData.afternoon.location}
                  </p>
                )}
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  {currentDayData.afternoon.description}
                </p>
              </div>
            </div>
          )}

          {/* Evening */}
          {currentDayData.evening && (
            <div className="flex flex-col sm:flex-row gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center flex-shrink-0">
                <Moon className="w-6 h-6 text-indigo-400" />
              </div>
              <div className="flex-grow">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-indigo-300">
                    Evening
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#E0A96D]" />
                    {currentDayData.evening.time || "18:00 - 21:00"}
                  </span>
                </div>
                <h4 className="font-serif text-lg font-bold text-white mb-1">
                  {currentDayData.evening.activity}
                </h4>
                {currentDayData.evening.location && (
                  <p className="text-xs text-[#E0A96D] flex items-center gap-1 mb-2 font-medium">
                    <MapPin className="w-3 h-3" />
                    {currentDayData.evening.location}
                  </p>
                )}
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  {currentDayData.evening.description}
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Dining & Insider Tip Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/10">
          
          {currentDayData.diningSuggestion && (
            <div className="p-4 rounded-2xl bg-[#E0A96D]/5 border border-[#E0A96D]/20 flex items-start gap-3 text-xs">
              <div className="w-8 h-8 rounded-lg bg-[#E0A96D]/20 flex items-center justify-center flex-shrink-0">
                <Utensils className="w-4 h-4 text-[#E0A96D]" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#E0A96D] block mb-0.5">
                  Dining Recommendation
                </span>
                <h5 className="font-bold text-white text-sm">
                  {currentDayData.diningSuggestion.name}
                </h5>
                <p className="text-slate-300 text-xs mt-0.5">
                  {currentDayData.diningSuggestion.cuisine} · {currentDayData.diningSuggestion.tip}
                </p>
              </div>
            </div>
          )}

          {currentDayData.insiderTip && (
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3 text-xs">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                <Lightbulb className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 block mb-0.5">
                  Day {currentDayData.dayNumber} Practical Tip
                </span>
                <p className="text-slate-200 text-xs leading-relaxed">
                  {currentDayData.insiderTip}
                </p>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
