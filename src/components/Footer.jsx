import React from "react";
import { Compass } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#06080D] text-slate-400 text-xs py-14 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full border theme-border flex items-center justify-center bg-white/5">
                <Compass className="w-4 h-4 theme-accent-text" />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-wider text-white">
                  TERRA
                </span>
                <span className="ml-2 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest theme-badge">
                  Bharat Edition
                </span>
              </div>
            </div>
            <p className="text-slate-400 font-light max-w-md leading-relaxed text-xs sm:text-sm">
              An editorial, design-led travel companion dedicated exclusively to exploring <strong>India</strong>. Featuring interactive subcontinent cartography, 4 Indian cultural themes, ₹ INR budget planning, live weather, and Google Gemini AI itineraries.
            </p>
          </div>

          {/* Core Features */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase">
              Bharat Features
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-[var(--theme-accent)] transition-colors">
                  Interactive India Map
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-[var(--theme-accent)] transition-colors">
                  12 Indian Sanctuaries Explorer
                </Link>
              </li>
              <li>
                <Link to="/itinerary" className="hover:text-[var(--theme-accent)] transition-colors">
                  Day-by-Day Itinerary Planner
                </Link>
              </li>
              <li>
                <span className="text-slate-500">₹ INR Trip Cost Estimator</span>
              </li>
              <li>
                <span className="text-slate-500">Indian Cultural Festival Calendar</span>
              </li>
            </ul>
          </div>

          {/* Integrated Technologies */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase">
              Integrated APIs
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Google Gemini 1.5 Flash AI</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                <span>OpenWeather &amp; Open-Meteo Live</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>Unsplash Dynamic Photography</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                <span>HTML5 Geolocation &amp; Nominatim IN</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} TERRA Bharat · Incredible India Travel Companion.</p>
          <div className="flex items-center gap-4">
            <span>Built with React + Tailwind CSS + Framer Motion</span>
            <span>·</span>
            <span>India Edition</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
