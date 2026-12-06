import React from "react";
import { MapPin, Navigation } from "lucide-react";
import { useTravel } from "../context/TravelContext";

export default function LocationBanner() {
  const { userLocation, setIsLocationModalOpen, requestLocation, locationStatus } = useTravel();

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-30">
      <div className="glass-dropdown rounded-2xl p-4 sm:p-5 border border-white/10 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 text-left w-full sm:w-auto">
          <div className="w-10 h-10 rounded-xl theme-badge flex items-center justify-center flex-shrink-0">
            <Navigation className="w-5 h-5 theme-accent-text" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider theme-accent-text">
                India Location Awareness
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
                  Exploring India from <strong className="text-white">{userLocation.displayName || userLocation.name}</strong>. Live distances &amp; transit times active.
                </>
              ) : (
                "Set your Indian city to calculate flight & Vande Bharat rail distances across Bharat."
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          {!userLocation && (
            <button
              onClick={requestLocation}
              disabled={locationStatus === "loading"}
              className="px-4 py-2 rounded-xl theme-accent-bg text-xs font-semibold transition-all flex items-center gap-1.5 shadow-md whitespace-nowrap"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Share Location</span>
            </button>
          )}

          <button
            onClick={() => setIsLocationModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-medium border border-white/10 transition-all flex items-center gap-1.5 whitespace-nowrap"
          >
            <MapPin className="w-3.5 h-3.5 theme-accent-text" />
            <span>{userLocation ? "Change City" : "Choose Indian City"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
