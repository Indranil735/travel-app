import React, { useState } from "react";
import HeroVideo from "../components/HeroVideo";
import LocationBanner from "../components/LocationBanner";
import DestinationExplorer from "../components/DestinationExplorer";
import { Sparkles, Compass, ShieldCheck, CloudSun, Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const [searchFilter, setSearchFilter] = useState("");

  const handleHeroSearch = (term) => {
    setSearchFilter(term);
  };

  return (
    <div className="w-full flex flex-col">
      {/* 1. Cinematic Hero with Looping Video (Requirement 01) */}
      <HeroVideo onSearchSubmit={handleHeroSearch} />

      {/* 2. Location Awareness Banner (Requirement 04) */}
      <LocationBanner />

      {/* 3. Destination Explorer (Requirement 02) */}
      <DestinationExplorer initialQuery={searchFilter} />

      {/* 4. Architectural Pillars Banner */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          
          <div className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-[#E0A96D]/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#E0A96D]/15 border border-[#E0A96D]/30 flex items-center justify-center mb-6">
              <CloudSun className="w-6 h-6 text-[#E0A96D]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-2">
              Atmospheric Live Climate
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
              Real-time temperature readings, wind conditions, humidity, and 5-day forecasts queried directly from live meteorological networks.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-[#E0A96D]/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#E0A96D]/15 border border-[#E0A96D]/30 flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6 text-[#E0A96D]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-2">
              Google Gemini Intelligence
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
              Ask deep questions regarding local gastronomy, how long to spend, seasonal transitions, and receive custom structured day-by-day itineraries.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-[#E0A96D]/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#E0A96D]/15 border border-[#E0A96D]/30 flex items-center justify-center mb-6">
              <Compass className="w-6 h-6 text-[#E0A96D]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-2">
              Considered Design & Layout
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
              Built with restrained typography, fluid micro-interactions, dark glass aesthetics, and responsive layout across desktop, tablet, and mobile.
            </p>
          </div>

        </div>
      </section>

      {/* 5. AI Itinerary CTA Section */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative rounded-3xl overflow-hidden glass-panel p-8 sm:p-14 border border-white/15 text-center flex flex-col items-center">
          <div className="absolute inset-0 bg-gradient-to-r from-[#E0A96D]/10 via-transparent to-[#E0A96D]/10 pointer-events-none" />
          
          <span className="text-xs uppercase tracking-widest text-[#E0A96D] font-semibold mb-3">
            Intelligent Trip Crafting
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white max-w-3xl mb-4 leading-tight">
            Ready to Turn Exploration Into a Readable Day-by-Day Journey?
          </h2>

          <p className="max-w-2xl text-slate-300 text-sm sm:text-base font-light mb-8">
            Tell our AI your desired destination, pacing, and travel style. Get an editorial timeline broken down into morning, afternoon, and evening experiences.
          </p>

          <Link
            to="/itinerary"
            className="px-8 py-4 rounded-full bg-[#E0A96D] text-slate-950 font-bold text-sm hover:bg-[#D49857] transition-all flex items-center gap-2 shadow-xl shadow-[#E0A96D]/20"
          >
            <Calendar className="w-4 h-4" />
            <span>Generate Itinerary Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}
