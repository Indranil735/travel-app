import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Compass, MapPin, Sparkles, Heart, Menu, X, Calendar, Map as MapIcon } from "lucide-react";
import { useTravel } from "../context/TravelContext";
import ThemeSelector from "./ThemeSelector";

export default function Navbar() {
  const { userLocation, setIsLocationModalOpen, favorites, setIsChatOpen } = useTravel();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  const scrollToMap = () => {
    setMobileMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById("india-map-section")?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      document.getElementById("india-map-section")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Identity */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-full border theme-border flex items-center justify-center bg-luxury-dark/80 transition-colors">
              <Compass className="w-5 h-5 theme-accent-text group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-2xl tracking-wider font-semibold text-white transition-colors">
                  TERRA
                </span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest theme-badge">
                  Bharat
                </span>
              </div>
              <span className="hidden sm:block text-[10px] tracking-[0.22em] text-luxury-muted uppercase">
                India Travel Companion
              </span>
            </div>
          </Link>

          {/* Center Navigation Links */}
          <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link
              to="/"
              className={`transition-colors py-1 ${
                isActive("/") ? "theme-accent-text border-b-2 border-[var(--theme-accent)]" : "text-slate-300 hover:text-white"
              }`}
            >
              Sanctuaries
            </Link>
            <button
              onClick={scrollToMap}
              className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors py-1"
            >
              <MapIcon className="w-4 h-4 theme-accent-text" />
              <span>India Map</span>
            </button>
            <Link
              to="/itinerary"
              className={`flex items-center gap-1.5 transition-colors py-1 ${
                isActive("/itinerary") ? "theme-accent-text border-b-2 border-[var(--theme-accent)]" : "text-slate-300 hover:text-white"
              }`}
            >
              <Calendar className="w-4 h-4 theme-accent-text" />
              <span>Itinerary</span>
            </Link>
            <button
              onClick={() => setIsChatOpen(true)}
              className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors py-1"
            >
              <Sparkles className="w-4 h-4 theme-accent-text" />
              <span>AI Guide</span>
            </button>
            <Link
              to="/favorites"
              className={`flex items-center gap-1.5 transition-colors py-1 ${
                isActive("/favorites") ? "theme-accent-text border-b-2 border-[var(--theme-accent)]" : "text-slate-300 hover:text-white"
              }`}
            >
              <Heart className="w-4 h-4 text-rose-400" />
              <span>Saved</span>
              {favorites.length > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 text-[11px] font-semibold theme-badge rounded-full">
                  {favorites.length}
                </span>
              )}
            </Link>
          </div>

          {/* Right Action: Theme Selector + Location Pill + Ask AI */}
          <div className="hidden sm:flex items-center space-x-2.5">
            <ThemeSelector />

            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full glass-panel-light text-xs font-medium text-slate-200 hover:bg-white/10 transition-all border border-white/10"
              title="Click to detect or change your Indian city"
            >
              <MapPin className="w-3.5 h-3.5 theme-accent-text" />
              <span className="max-w-[115px] truncate">
                {userLocation ? userLocation.name : "Your City"}
              </span>
            </button>

            <button
              onClick={() => setIsChatOpen(true)}
              className="px-4 py-2 rounded-full text-xs font-semibold theme-accent-bg transition-all flex items-center gap-1.5 shadow-lg"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-2">
            <ThemeSelector />
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5"
              aria-label="Set Location"
            >
              <MapPin className="w-5 h-5 theme-accent-text" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-dropdown border-b border-white/10 px-4 pt-3 pb-6 space-y-3 animate-fade-in">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-white/10"
          >
            Explore India Sanctuaries
          </Link>
          <button
            onClick={scrollToMap}
            className="flex items-center gap-2 w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-white/10"
          >
            <MapIcon className="w-4 h-4 theme-accent-text" />
            Interactive India Map
          </button>
          <Link
            to="/itinerary"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-white/10"
          >
            <Calendar className="w-4 h-4 theme-accent-text" />
            AI Itinerary Planner
          </Link>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setIsChatOpen(true);
            }}
            className="flex items-center gap-2 w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-white/10"
          >
            <Sparkles className="w-4 h-4 theme-accent-text" />
            AI Concierge Assistant
          </button>
          <Link
            to="/favorites"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-white/10"
          >
            <span className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-400" />
              Saved Destinations
            </span>
            <span className="px-2 py-0.5 text-xs theme-badge rounded-full">
              {favorites.length}
            </span>
          </Link>
          <div className="pt-3 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsLocationModalOpen(true);
              }}
              className="flex items-center gap-2 w-full px-3 py-2 rounded-lg bg-white/5 text-sm text-slate-300"
            >
              <MapPin className="w-4 h-4 theme-accent-text" />
              <span>Origin City: {userLocation?.name || "Not set (Tap to choose)"}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
