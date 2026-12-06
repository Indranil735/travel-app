import React, { useState } from "react";
import HeroVideo from "../components/HeroVideo";
import LocationBanner from "../components/LocationBanner";
import IndiaMap from "../components/IndiaMap";
import DestinationExplorer from "../components/DestinationExplorer";
import IndiaCircuits from "../components/IndiaCircuits";
import CompareDestinations from "../components/CompareDestinations";
import FestivalCalendar from "../components/FestivalCalendar";
import TripCostEstimator from "../components/TripCostEstimator";
import { Sparkles, Compass, CloudSun, Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const [searchFilter, setSearchFilter] = useState("");

  const handleHeroSearch = (term) => {
    setSearchFilter(term);
  };

  return (
    <div className="w-full flex flex-col">
      {/* 1. Cinematic Hero with Looping Video */}
      <HeroVideo onSearchSubmit={handleHeroSearch} />

      {/* 2. Location Awareness Banner */}
      <LocationBanner />

      {/* 3. Interactive India Map Explorer */}
      <IndiaMap />

      {/* 4. India Destination Explorer */}
      <DestinationExplorer initialQuery={searchFilter} />

      {/* 5. Signature Multi-City Indian Circuits */}
      <IndiaCircuits />

      {/* 6. Side-by-Side Destination Comparison */}
      <CompareDestinations />

      {/* 7. Smart Bharat Trip Cost Estimator (₹ INR) */}
      <TripCostEstimator />

      {/* 6. Indian Cultural & Festival Calendar */}
      <FestivalCalendar />

      {/* 7. Architectural Pillars Banner */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-[var(--theme-accent-glow)] transition-all">
            <div className="w-12 h-12 rounded-2xl theme-badge flex items-center justify-center mb-6">
              <CloudSun className="w-6 h-6 theme-accent-text" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-2">
              Subcontinent Live Climate
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
              Real-time temperatures, monsoon humidity, wind speeds, and 5-day forecasts from high-altitude Ladakh passes to tropical Andaman bays.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-[var(--theme-accent-glow)] transition-all">
            <div className="w-12 h-12 rounded-2xl theme-badge flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6 theme-accent-text" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-2">
              Gemini Bharat Concierge
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
              Guidance on Vande Bharat rail routes, sacred temple etiquette, regional thalis, and custom day-by-day plans budgeted in ₹ INR.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-[var(--theme-accent-glow)] transition-all">
            <div className="w-12 h-12 rounded-2xl theme-badge flex items-center justify-center mb-6">
              <Compass className="w-6 h-6 theme-accent-text" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-2">
              4 Cultural Design Themes
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
              Switch effortlessly between Royal Rajputana, Vedic Terracotta, Monsoon Backwaters, and Himalayan Indigo aesthetics from the header.
            </p>
          </div>
        </div>
      </section>

      {/* 8. AI Itinerary CTA Section */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative rounded-3xl overflow-hidden glass-panel p-8 sm:p-14 border border-white/15 text-center flex flex-col items-center">
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              background:
                "linear-gradient(90deg, var(--theme-accent-glow) 0%, transparent 50%, var(--theme-accent-glow) 100%)",
            }}
          />

          <span className="text-xs uppercase tracking-widest theme-accent-text font-semibold mb-3">
            Intelligent Bharat Trip Crafting
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white max-w-3xl mb-4 leading-tight">
            Ready to Craft Your Readable Day-by-Day India Journey?
          </h2>

          <p className="max-w-2xl text-slate-300 text-sm sm:text-base font-light mb-8">
            Choose an Indian sanctuary, trip length, and pace. Receive an editorial timeline split into morning, afternoon, and evening experiences with ₹ INR estimates.
          </p>

          <Link
            to="/itinerary"
            className="px-8 py-4 rounded-full theme-accent-bg font-bold text-sm transition-all flex items-center gap-2 shadow-xl"
          >
            <Calendar className="w-4 h-4" />
            <span>Generate India Itinerary</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
