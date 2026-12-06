import React, { useRef, useState } from "react";
import { ArrowDown, Search, Volume2, VolumeX, Compass } from "lucide-react";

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
        poster="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1920&q=80"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-flying-over-a-foggy-forest-and-mountains-41480-large.mp4"
          type="video/mp4"
        />
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-waves-crashing-on-a-black-sand-beach-41481-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* 2. Editorial Cinematic Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#080B11] via-slate-950/55 to-slate-950/75 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#080B11]/30 to-[#080B11]/90 pointer-events-none" />

      {/* Sound Toggle Button */}
      <div className="absolute bottom-10 right-8 z-20 hidden sm:block">
        <button
          onClick={toggleSound}
          className="p-3 rounded-full glass-panel text-slate-300 hover:text-white transition-all shadow-lg backdrop-blur-md border border-white/15"
          title={isMuted ? "Unmute ambient video sound" : "Mute ambient video sound"}
          aria-label="Toggle sound"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 theme-accent-text" />}
        </button>
      </div>

      {/* 3. Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-white/10 text-xs font-medium theme-accent-text mb-6 tracking-wider uppercase">
          <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "14s" }} />
          <span>Incredible Bharat · Curated Indian Sanctuaries</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white max-w-4xl text-balance leading-[1.1] mb-6">
          Journey Through the <span className="italic font-normal theme-accent-text">Timeless</span> Soul of India.
        </h1>

        <p className="max-w-2xl text-base sm:text-lg md:text-xl text-slate-300 font-light mb-10 text-balance leading-relaxed">
          Explore an interactive India map, live atmospheric weather across 12 iconic sanctuaries, airport &amp; rail hubs, ₹ INR trip budgets, and AI-crafted day-by-day itineraries.
        </p>

        {/* Search Bar Input */}
        <form onSubmit={handleSearch} className="w-full max-w-xl mb-6">
          <div className="relative flex items-center shadow-2xl">
            <Search className="absolute left-4 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search India by city, state, or vibe (e.g. Varanasi, Ladakh, Kerala, Rajasthan)..."
              className="w-full pl-12 pr-32 py-4 rounded-full glass-dropdown text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)] focus:border-transparent transition-all border border-white/15"
            />
            <button
              type="submit"
              className="absolute right-2 px-5 py-2.5 rounded-full theme-accent-bg font-semibold text-xs transition-all shadow-md"
            >
              Explore India
            </button>
          </div>
        </form>

        {/* Quick Suggestion Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
          <span className="text-slate-500">Trending in India:</span>
          {["Varanasi", "Jaipur", "Ladakh", "Kerala", "Hampi", "Meghalaya"].map((dest) => (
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
        href="#india-map-section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-slate-400 hover:text-white transition-colors group"
      >
        <span className="text-[11px] tracking-widest uppercase mb-2 group-hover:text-[var(--theme-accent)] transition-colors">
          Scroll to India Map
        </span>
        <ArrowDown className="w-4 h-4 animate-bounce theme-accent-text" />
      </a>
    </section>
  );
}
