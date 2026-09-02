import React, { useRef, useState } from "react";
import { Sparkles, ArrowDown, Search, Volume2, VolumeX, Compass } from "lucide-react";
import { Link } from "react-router-dom";

export default function HeroVideo({ onSearchSubmit }) {
  const [isMuted, setIsMuted] = useState(true);
  const [searchVal, setSearchVal] = useState("");
  const videoRef = useRef(null);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(searchVal);
    }
    const explorerEl = document.getElementById("explorer-section");
    if (explorerEl) {
      explorerEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full h-[90vh] min-h-[640px] max-h-[960px] overflow-hidden flex items-center justify-center">
      {/* 1. Looping Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        poster="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
      >
        {/* High quality compressed travel aerial loop */}
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-waves-crashing-on-a-black-sand-beach-41481-large.mp4"
          type="video/mp4"
        />
        {/* Alternate source */}
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-flying-over-a-foggy-forest-and-mountains-41480-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* 2. Editorial Cinematic Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#080B11] via-slate-950/50 to-slate-950/70 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#080B11]/30 to-[#080B11]/90 pointer-events-none" />

      {/* Sound Toggle Button (Bottom Right) */}
      <div className="absolute bottom-10 right-8 z-20 hidden sm:block">
        <button
          onClick={toggleSound}
          className="p-3 rounded-full glass-panel text-slate-300 hover:text-white hover:border-[#E0A96D]/50 transition-all shadow-lg backdrop-blur-md"
          title={isMuted ? "Unmute video sound" : "Mute video sound"}
          aria-label="Toggle sound"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#E0A96D]" />}
        </button>
      </div>

      {/* 3. Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        {/* Subtle Brand Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-white/10 text-xs font-medium text-[#E0A96D] mb-6 tracking-wider uppercase">
          <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '14s' }} />
          <span>Curated Global Journeys & AI Companion</span>
        </div>

        {/* Editorial Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white max-w-4xl text-balance leading-[1.1] mb-6">
          Explore the World With <span className="italic font-normal text-[#E0A96D]">Restraint</span> & Wonder.
        </h1>

        {/* Subhead */}
        <p className="max-w-2xl text-base sm:text-lg md:text-xl text-slate-300 font-light mb-10 text-balance leading-relaxed">
          Real-time weather, notable sanctuaries, location-aware travel distances, and intelligent day-by-day itineraries tailored by Google Gemini.
        </p>

        {/* Search Bar Input */}
        <form onSubmit={handleSearch} className="w-full max-w-xl mb-6">
          <div className="relative flex items-center shadow-2xl">
            <Search className="absolute left-4 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search by destination, climate, or vibe (e.g. Kyoto, Alps, Coastal)..."
              className="w-full pl-12 pr-32 py-4 rounded-full glass-dropdown text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#E0A96D] focus:border-transparent transition-all border border-white/15"
            />
            <button
              type="submit"
              className="absolute right-2 px-5 py-2.5 rounded-full bg-[#E0A96D] text-slate-950 font-semibold text-xs hover:bg-[#D49857] transition-all shadow-md"
            >
              Explore
            </button>
          </div>
        </form>

        {/* Quick Suggestion Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
          <span className="text-slate-500">Trending:</span>
          {["Kyoto", "Amalfi Coast", "Reykjavik", "Banff", "Oaxaca", "Santorini"].map((dest) => (
            <button
              key={dest}
              onClick={() => {
                setSearchVal(dest);
                if (onSearchSubmit) onSearchSubmit(dest);
                const el = document.getElementById("explorer-section");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/15 hover:text-white transition-colors border border-white/5"
            >
              {dest}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Scroll Cue Down */}
      <a
        href="#explorer-section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-slate-400 hover:text-white transition-colors group"
      >
        <span className="text-[11px] tracking-widest uppercase mb-2 group-hover:text-[#E0A96D] transition-colors">
          Scroll to explore
        </span>
        <ArrowDown className="w-4 h-4 animate-bounce text-[#E0A96D]" />
      </a>
    </section>
  );
}
