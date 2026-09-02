import React from "react";
import { MapPin, Navigation, Sparkles, SlidersHorizontal } from "lucide-react";
import { useTravel } from "../context/TravelContext";

export default function LocationBanner() {
  const { userLocation, setIsLocationModalOpen, requestLocation, locationStatus } = useTravel();

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-30">
      <div className="glass-dropdown rounded-2xl p-4 sm:p-5 border border-white/10 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-3.5 text-left w-full sm:w-auto">
          <div className="w-10 h-10 rounded-xl bg-[#E0A96D]/15 flex items-center justify-center border border-[#E0A96D]/30 flex-shrink-0">
            <Navigation className="w-5 h-5 text-[#E0A96D]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E0A96D]">
                Location Awareness
              </span>
              {userLocation?.isUserLocation && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-medium">
                  Live GPS
                </span>
              )}
            </div>
            <p className="text-sm text-slate-200">
              {userLocation ? (
                <>
                  Exploring from <strong className="text-white">{userLocation.displayName || userLocation.name}</strong>. Destinations now display exact distances.
                </>
              ) : (
                "Set your location to see flight distances and nearby travel wonders."
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          {!userLocation && (
            <button
              onClick={requestLocation}
              disabled={locationStatus === "loading"}
              className="px-4 py-2 rounded-xl bg-[#E0A96D] text-slate-950 text-xs font-semibold hover:bg-[#D49857] transition-all flex items-center gap-1.5 shadow-md whitespace-nowrap"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Share Location</span>
            </button>
          )}

          <button
            onClick={() => setIsLocationModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-medium border border-white/10 transition-all flex items-center gap-1.5 whitespace-nowrap"
          >
            <MapPin className="w-3.5 h-3.5 text-[#E0A96D]" />
            <span>{userLocation ? "Change City" : "Choose Manually"}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
