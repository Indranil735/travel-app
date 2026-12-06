import React, { useState, useEffect } from "react";
import { MapPin, Navigation, Search, X, Check, AlertCircle, Loader2 } from "lucide-react";
import { useTravel } from "../context/TravelContext";
import { searchCities } from "../services/locationService";

const QUICK_INDIAN_HUBS = [
  { name: "New Delhi", state: "Delhi", country: "India", displayName: "New Delhi, Delhi", lat: 28.6139, lon: 77.2090 },
  { name: "Mumbai", state: "Maharashtra", country: "India", displayName: "Mumbai, Maharashtra", lat: 19.0760, lon: 72.8777 },
  { name: "Bengaluru", state: "Karnataka", country: "India", displayName: "Bengaluru, Karnataka", lat: 12.9716, lon: 77.5946 },
  { name: "Kolkata", state: "West Bengal", country: "India", displayName: "Kolkata, West Bengal", lat: 22.5726, lon: 88.3639 },
  { name: "Chennai", state: "Tamil Nadu", country: "India", displayName: "Chennai, Tamil Nadu", lat: 13.0827, lon: 80.2707 },
  { name: "Hyderabad", state: "Telangana", country: "India", displayName: "Hyderabad, Telangana", lat: 17.3850, lon: 78.4867 },
];

export default function LocationModal() {
  const {
    userLocation,
    locationStatus,
    requestLocation,
    setManualLocation,
    isLocationModalOpen,
    setIsLocationModalOpen
  } = useTravel();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);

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
        <button
          onClick={() => setIsLocationModalOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full theme-badge flex items-center justify-center">
            <MapPin className="w-5 h-5 theme-accent-text" />
          </div>
          <div>
            <h3 className="text-xl font-serif font-bold text-white">Indian Origin Awareness</h3>
            <p className="text-xs text-slate-400">Calculate flight &amp; rail distances from your Indian city</p>
          </div>
        </div>

        <p className="text-xs text-slate-300 mb-5 leading-relaxed">
          Allow browser GPS access or pick any city in India. We compute real-world travel distances and domestic flight or Vande Bharat rail estimates to all 12 sanctuaries.
        </p>

        <button
          onClick={requestLocation}
          disabled={locationStatus === "loading"}
          className="w-full mb-4 py-3.5 px-4 rounded-xl theme-accent-bg font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-lg disabled:opacity-50"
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

        {locationStatus === "denied" && (
          <div className="mb-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold mb-0.5">Location permission was not granted</p>
              <p className="text-slate-300">
                No problem—select your Indian city manually below to unlock all distance &amp; transit estimates!
              </p>
            </div>
          </div>
        )}

        {/* Quick Metro Hubs */}
        <div className="mb-4">
          <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold block mb-2">
            Quick Indian Metros:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_INDIAN_HUBS.map((hub) => (
              <button
                key={hub.name}
                onClick={() => setManualLocation(hub)}
                className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-xs text-slate-200 transition-colors"
              >
                {hub.name}
              </button>
            ))}
          </div>
        </div>

        <div className="relative my-3">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-[#0B101A] px-3 text-slate-400 font-medium">Or search any Indian city</span>
          </div>
        </div>

        <div className="relative mb-3">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type an Indian city (e.g. Pune, Jaipur, Kochi, Ahmedabad)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)]"
          />
          {searching && (
            <Loader2 className="absolute right-3.5 top-3 w-4 h-4 animate-spin text-slate-400" />
          )}
        </div>

        {results.length > 0 && (
          <div className="max-h-44 overflow-y-auto space-y-1 mb-4 pr-1">
            {results.map((city, idx) => (
              <button
                key={idx}
                onClick={() => setManualLocation(city)}
                className="w-full text-left p-2.5 rounded-lg hover:bg-white/10 text-xs text-slate-200 flex items-center justify-between transition-colors"
              >
                <div className="flex items-center gap-2 truncate">
                  <MapPin className="w-3.5 h-3.5 theme-accent-text flex-shrink-0" />
                  <span className="truncate">{city.displayName || `${city.name}, ${city.state || "India"}`}</span>
                </div>
                <span className="text-[10px] text-slate-400 uppercase">Select</span>
              </button>
            ))}
          </div>
        )}

        {userLocation && (
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-300">Active Origin:</span>
              <span className="font-semibold text-white">
                {userLocation.displayName || userLocation.name}
              </span>
            </div>
            <button
              onClick={() => setIsLocationModalOpen(false)}
              className="theme-accent-text hover:underline text-xs"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
