import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Compass, MapPin, Sparkles, Heart, Menu, X, Calendar } from "lucide-react";
import { useTravel } from "../context/TravelContext";

export default function Navbar() {
  const { userLocation, setIsLocationModalOpen, favorites, setIsChatOpen } = useTravel();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Identity */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-full border border-[#E0A96D]/40 flex items-center justify-center bg-luxury-dark/80 group-hover:border-[#E0A96D] transition-colors">
              <Compass className="w-5 h-5 text-[#E0A96D] group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <div>
              <span className="font-serif text-2xl tracking-wider font-semibold text-white group-hover:text-[#E0A96D] transition-colors">
                TERRA
              </span>
              <span className="hidden sm:block text-[10px] tracking-[0.25em] text-luxury-muted uppercase">
                Designesthetics Travel
              </span>
            </div>
          </Link>

          {/* Center Navigation Links */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <Link
              to="/"
              className={`transition-colors py-1 ${
                isActive("/") ? "text-[#E0A96D] border-b-2 border-[#E0A96D]" : "text-slate-300 hover:text-white"
              }`}
            >
              Destinations
            </Link>
            <Link
              to="/itinerary"
              className={`flex items-center gap-1.5 transition-colors py-1 ${
                isActive("/itinerary") ? "text-[#E0A96D] border-b-2 border-[#E0A96D]" : "text-slate-300 hover:text-white"
              }`}
            >
              <Calendar className="w-4 h-4 text-[#E0A96D]" />
              AI Itinerary Planner
            </Link>
            <button
              onClick={() => setIsChatOpen(true)}
              className="flex items-center gap-1.5 text-slate-300 hover:text-[#E0A96D] transition-colors py-1"
            >
              <Sparkles className="w-4 h-4 text-[#E0A96D]" />
              AI Concierge
            </button>
            <Link
              to="/favorites"
              className={`flex items-center gap-1.5 transition-colors py-1 ${
                isActive("/favorites") ? "text-[#E0A96D] border-b-2 border-[#E0A96D]" : "text-slate-300 hover:text-white"
              }`}
            >
              <Heart className="w-4 h-4 text-rose-400" />
              <span>Saved</span>
              {favorites.length > 0 && (
                <span className="ml-1 px-1.5 py-0.2 text-[11px] font-semibold bg-[#E0A96D]/20 text-[#E0A96D] rounded-full">
                  {favorites.length}
                </span>
              )}
            </Link>
          </div>

          {/* Right Action: Location Awareness Pill */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center space-x-2 px-3.5 py-2 rounded-full glass-panel-light text-xs font-medium text-slate-200 hover:bg-white/10 hover:border-[#E0A96D]/40 transition-all border border-white/10"
              title="Click to detect or change your location"
            >
              <MapPin className="w-3.5 h-3.5 text-[#E0A96D]" />
              <span>
                {userLocation ? userLocation.displayName || userLocation.name : "Choose Location"}
              </span>
            </button>

            <button
              onClick={() => setIsChatOpen(true)}
              className="px-4 py-2 rounded-full text-xs font-semibold bg-[#E0A96D] text-slate-950 hover:bg-[#D49857] transition-all flex items-center gap-1.5 shadow-lg shadow-[#E0A96D]/15"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5"
              aria-label="Set Location"
            >
              <MapPin className="w-5 h-5 text-[#E0A96D]" />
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
            Explore Destinations
          </Link>
          <Link
            to="/itinerary"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-white/10"
          >
            <Calendar className="w-4 h-4 text-[#E0A96D]" />
            AI Itinerary Planner
          </Link>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setIsChatOpen(true);
            }}
            className="flex items-center gap-2 w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-white/10"
          >
            <Sparkles className="w-4 h-4 text-[#E0A96D]" />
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
            <span className="px-2 py-0.5 text-xs bg-[#E0A96D]/20 text-[#E0A96D] rounded-full">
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
              <MapPin className="w-4 h-4 text-[#E0A96D]" />
              <span>Location: {userLocation?.name || "Not set (Tap to choose)"}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
