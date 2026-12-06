import React, { useState, useEffect } from "react";
import { Clock, Sunrise, Ticket, Lightbulb } from "lucide-react";
import { fetchDynamicImage } from "../services/imageService";

function PlaceCard({ place, destinationName }) {
  const [photoUrl, setPhotoUrl] = useState(place.fallbackImage);

  useEffect(() => {
    let active = true;
    async function resolveImage() {
      const url = await fetchDynamicImage(place.imageQuery, place.fallbackImage);
      if (active) setPhotoUrl(url);
    }
    resolveImage();
    return () => {
      active = false;
    };
  }, [place]);

  return (
    <div className="glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-[var(--theme-accent-glow)] transition-all duration-300 flex flex-col lg:flex-row group">
      
      {/* Dynamic Photo Container */}
      <div className="relative w-full lg:w-5/12 h-64 lg:h-auto min-h-[260px] overflow-hidden bg-slate-900 flex-shrink-0">
        <img
          src={photoUrl}
          alt={place.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80";
          }}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent lg:hidden" />
        
        {/* Category Pill */}
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 rounded-full glass-dropdown text-[11px] font-semibold theme-accent-text border border-white/15 backdrop-blur-md">
            {place.category}
          </span>
        </div>
      </div>

      {/* Place Details Content */}
      <div className="p-6 lg:p-8 flex flex-col justify-between flex-grow text-left">
        <div>
          {/* Header */}
          <div className="mb-2">
            <span className="text-[11px] font-medium tracking-widest uppercase text-slate-400">
              {destinationName} Landmark
            </span>
            <h4 className="font-serif text-2xl sm:text-3xl font-bold text-white group-hover:text-[var(--theme-accent)] transition-colors mt-0.5">
              {place.name}
            </h4>
            <p className="text-sm theme-accent-text italic font-serif mt-1">
              "{place.tagline}"
            </p>
          </div>

          {/* Detailed Narrative */}
          <p className="text-sm text-slate-300 font-light leading-relaxed my-4">
            {place.description}
          </p>

          {/* Quick Intelligence Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-5 py-4 border-y border-white/10 text-xs">
            
            <div className="flex items-start gap-2 text-slate-300">
              <Clock className="w-4 h-4 theme-accent-text flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-500 block font-semibold">
                  Duration
                </span>
                <span className="font-medium text-white">{place.recommendedDuration}</span>
              </div>
            </div>

            <div className="flex items-start gap-2 text-slate-300">
              <Sunrise className="w-4 h-4 theme-accent-text flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-500 block font-semibold">
                  Best Window
                </span>
                <span className="font-medium text-white leading-tight">{place.bestTimeToVisit}</span>
              </div>
            </div>

            <div className="flex items-start gap-2 text-slate-300">
              <Ticket className="w-4 h-4 theme-accent-text flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-500 block font-semibold">
                  Admission
                </span>
                <span className="font-medium text-white leading-tight">{place.entryFee}</span>
              </div>
            </div>

          </div>
        </div>

        {/* Insider Tip Box */}
        {place.insiderTip && (
          <div className="p-3.5 rounded-xl theme-badge flex items-start gap-3 text-xs">
            <Lightbulb className="w-4 h-4 theme-accent-text flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold theme-accent-text block mb-0.5 uppercase tracking-wider text-[10px]">
                Curator's Insider Tip
              </span>
              <p className="text-slate-300 leading-relaxed">
                {place.insiderTip}
              </p>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}

export default function FamousPlaces({ places = [], destinationName = "" }) {
  if (!places.length) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Notable Sanctuaries & Places
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Curated attractions with practical visiting hours, admission advice, and photography windows.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full glass-panel text-xs theme-accent-text font-medium border border-white/10 hidden sm:inline">
          {places.length} Highlights Curated
        </span>
      </div>

      <div className="space-y-6">
        {places.map((place) => (
          <PlaceCard key={place.id} place={place} destinationName={destinationName} />
        ))}
      </div>
    </div>
  );
}
