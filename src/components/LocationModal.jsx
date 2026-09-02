import React, { useState, useEffect } from "react";
import { MapPin, Navigation, Search, X, Check, AlertCircle, Loader2 } from "lucide-react";
import { useTravel } from "../context/TravelContext";
import { searchCities } from "../services/locationService";

export default function LocationModal() {
  const {
    userLocation,
    locationStatus,
    locationError,
    requestLocation,
    setManualLocation,
    isLocationModalOpen,
    setIsLocationModalOpen
  } = useTravel();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);

  // Debounced search for cities
  useEffect(() => {
    if (!query || query.trim().length < 2) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setSearching(true);
      const cities = await searchCities(query);
      setResults(cities);
      setSearching(false);
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isLocationModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg glass-dropdown rounded-2xl p-6 shadow-2xl border border-white/15 text-slate-100">
        
        {/* Close Button */}
        <button
          onClick={() => setIsLocationModalOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title & Context */}
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-[#E0A96D]/15 flex items-center justify-center border border-[#E0A96D]/30">
            <MapPin className="w-5 h-5 text-[#E0A96D]" />
          </div>
          <div>
            <h3 className="text-xl font-serif font-bold text-white">Location Awareness</h3>
            <p className="text-xs text-slate-400">Discover distance and flight paths from where you are</p>
          </div>
        </div>

        <p className="text-xs text-slate-300 mb-6 leading-relaxed">
          Allow browser location access or choose any global home city. We use this to calculate real-world travel distances to destinations worldwide.
        </p>

        {/* Geolocation Button */}
        <button
          onClick={requestLocation}
          disabled={locationStatus === "loading"}
          className="w-full mb-4 py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#E0A96D] to-[#CCA162] hover:brightness-105 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#E0A96D]/10 disabled:opacity-50"
        >
          {locationStatus === "loading" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Detecting your location...</span>
            </>
          ) : (
            <>
              <Navigation className="w-4 h-4" />
              <span>Use My Current Location</span>
            </>
          )}
        </button>

        {/* Denied Permission / Error State handling */}
        {locationStatus === "denied" && (
          <div className="mb-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold mb-0.5">Location permission was not granted</p>
              <p className="text-slate-300">
                You can search and select your city manually below. The app will work completely!
              </p>
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-[#0B101A] px-3 text-slate-400 font-medium">Or choose manually</span>
          </div>
        </div>

        {/* Search input */}
        <div className="relative mb-3">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type any city (e.g. London, New York, Tokyo, Sydney)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E0A96D]"
          />
          {searching && (
            <Loader2 className="absolute right-3.5 top-3 w-4 h-4 animate-spin text-slate-400" />
          )}
        </div>

        {/* Search results list */}
        {results.length > 0 && (
          <div className="max-h-48 overflow-y-auto space-y-1 mb-4 pr-1">
            {results.map((city, idx) => (
              <button
                key={idx}
                onClick={() => setManualLocation(city)}
                className="w-full text-left p-2.5 rounded-lg hover:bg-white/10 text-xs text-slate-200 flex items-center justify-between transition-colors"
              >
                <div className="flex items-center gap-2 truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#E0A96D] flex-shrink-0" />
                  <span className="truncate">{city.displayName || `${city.name}, ${city.country}`}</span>
                </div>
                <span className="text-[10px] text-slate-400 uppercase">Select</span>
              </button>
            ))}
          </div>
        )}

        {/* Current Selected Location Indicator */}
        {userLocation && (
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-300">Active Location:</span>
              <span className="font-semibold text-white">
                {userLocation.displayName || userLocation.name}
              </span>
            </div>
            <button
              onClick={() => setIsLocationModalOpen(false)}
              className="text-[#E0A96D] hover:underline text-xs"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
