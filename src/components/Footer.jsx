import React from "react";
import { Compass, Sparkles, Heart, ExternalLink, Code } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#06080D] text-slate-400 text-xs py-14 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full border border-[#E0A96D]/40 flex items-center justify-center bg-white/5">
                <Compass className="w-4 h-4 text-[#E0A96D]" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-wider text-white">
                TERRA
              </span>
            </div>
            <p className="text-slate-400 font-light max-w-md leading-relaxed text-xs sm:text-sm">
              An editorial, design-led travel web application engineered for the <strong>designesthetics</strong> Front-End Developer assignment. Built with considered layout, atmospheric motion, live weather, dynamic photography, and Google Gemini AI itinerary generation.
            </p>
          </div>

          {/* Core Features */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase">
              Core Capabilities
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-[#E0A96D] transition-colors">
                  Cinematic Hero Experience
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-[#E0A96D] transition-colors">
                  Destination Explorer & Filters
                </Link>
              </li>
              <li>
                <Link to="/itinerary" className="hover:text-[#E0A96D] transition-colors">
                  Day-by-Day Itinerary Planner
                </Link>
              </li>
              <li>
                <span className="text-slate-500">Live Atmospheric Weather</span>
              </li>
              <li>
                <span className="text-slate-500">Location Awareness & Distance</span>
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
                <span>OpenWeather & Open-Meteo Live</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>Unsplash Dynamic Photography</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                <span>HTML5 Geolocation & Nominatim</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Credits Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} TERRA · designesthetics Front-End Developer Assignment.</p>
          <div className="flex items-center gap-4">
            <span>Built with React + Tailwind CSS + Framer Motion</span>
            <span>·</span>
            <span>Production Deployment Ready</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
