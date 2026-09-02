import React from "react";
import { Link } from "react-router-dom";
import { Heart, Compass, Sparkles, Calendar, ArrowRight, Trash2 } from "lucide-react";
import { useTravel } from "../context/TravelContext";
import { DESTINATIONS } from "../data/destinations";
import DestinationCard from "../components/DestinationCard";
import ItineraryViewer from "../components/ItineraryViewer";

export default function FavoritesPage() {
  const { favorites, toggleFavorite, activeItinerary, setActiveItinerary } = useTravel();

  const savedDestinations = DESTINATIONS.filter((d) => favorites.includes(d.id));

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left space-y-16">
      
      {/* 1. Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/15 text-rose-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-rose-500/30">
          <Heart className="w-3.5 h-3.5 fill-rose-400" />
          <span>Personal Sanctuary Collection</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Saved Destinations & Itineraries
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-light mt-2 max-w-2xl">
          Quickly review your bookmarked destinations with live weather readings and access your saved day-by-day itineraries.
        </p>
      </div>

      {/* 2. Saved Destinations Section */}
      <div>
        <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
          <h2 className="font-serif text-2xl font-bold text-white">
            Bookmarked Destinations ({savedDestinations.length})
          </h2>
          <Link
            to="/"
            className="text-xs text-[#E0A96D] hover:underline flex items-center gap-1 font-medium"
          >
            <span>Discover more destinations</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {savedDestinations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {savedDestinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        ) : (
          <div className="glass-panel rounded-3xl p-12 text-center border border-white/10 max-w-md mx-auto">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 border border-white/10">
              <Heart className="w-6 h-6 text-slate-500" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-2">No Saved Destinations Yet</h3>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Browse our portfolio of destinations and click the heart icon on any card to save it to your wishlist.
            </p>
            <Link
              to="/"
              className="px-6 py-3 rounded-full bg-[#E0A96D] text-slate-950 font-semibold text-xs hover:bg-[#D49857] transition-all inline-flex items-center gap-2"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Browse Destinations</span>
            </Link>
          </div>
        )}
      </div>

      {/* 3. Saved Itinerary Section */}
      {activeItinerary && (
        <div>
          <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#E0A96D]" />
              <h2 className="font-serif text-2xl font-bold text-white">
                Saved AI Travel Itinerary
              </h2>
            </div>
            <button
              onClick={() => setActiveItinerary(null)}
              className="text-xs text-slate-400 hover:text-rose-400 flex items-center gap-1 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Remove Saved Plan</span>
            </button>
          </div>

          <ItineraryViewer itinerary={activeItinerary} />
        </div>
      )}

    </div>
  );
}
