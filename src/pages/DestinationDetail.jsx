import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  Compass,
  MapPin,
  Sparkles,
  Heart,
  ArrowLeft,
  Calendar,
  Globe,
  Coins,
  MessageSquare,
  Clock,
  Sun,
  Share2
} from "lucide-react";
import { DESTINATIONS } from "../data/destinations";
import { useTravel } from "../context/TravelContext";
import WeatherWidget from "../components/WeatherWidget";
import FamousPlaces from "../components/FamousPlaces";
import { calculateDistance, formatDistance } from "../services/locationService";
import { fetchDynamicImage } from "../services/imageService";

export default function DestinationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userLocation, toggleFavorite, isFavorite, openChatForDestination } = useTravel();

  const destination = DESTINATIONS.find((d) => d.id === id);

  const [heroImage, setHeroImage] = useState(destination?.heroFallbackImage || "");
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (destination) {
      let isMounted = true;
      async function resolveHero() {
        const url = await fetchDynamicImage(destination.heroImageQuery, destination.heroFallbackImage);
        if (isMounted) setHeroImage(url);
      }
      resolveHero();
      return () => {
        isMounted = false;
      };
    }
  }, [destination]);

  if (!destination) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center">
        <h2 className="font-serif text-3xl font-bold text-white mb-4">Destination Not Found</h2>
        <p className="text-slate-400 mb-8">The requested travel destination could not be located in our portfolio.</p>
        <Link
          to="/"
          className="px-6 py-3 rounded-full bg-[#E0A96D] text-slate-950 font-semibold text-sm hover:bg-[#D49857] transition-all"
        >
          Return to Explorer
        </Link>
      </div>
    );
  }

  const favorited = isFavorite(destination.id);

  const distanceKm = userLocation
    ? calculateDistance(
        userLocation.lat,
        userLocation.lon,
        destination.coordinates.lat,
        destination.coordinates.lon
      )
    : null;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div className="w-full pb-24 text-left">
      
      {/* 1. Cinematic Destination Hero Banner */}
      <div className="relative w-full h-[65vh] min-h-[480px] max-h-[700px] overflow-hidden bg-slate-950">
        <img
          src={heroImage}
          alt={destination.name}
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080B11] via-slate-950/60 to-slate-950/40" />

        {/* Top Floating Navigation */}
        <div className="absolute top-6 inset-x-4 sm:inset-x-8 max-w-7xl mx-auto flex items-center justify-between z-20">
          <Link
            to="/"
            className="px-4 py-2 rounded-full glass-dropdown text-xs font-semibold text-slate-200 hover:text-white border border-white/15 flex items-center gap-2 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Destinations</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2.5 rounded-full glass-dropdown text-slate-200 hover:text-white border border-white/15 transition-all text-xs"
              title="Share link"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => toggleFavorite(destination.id)}
              className={`p-2.5 rounded-full glass-dropdown border border-white/15 transition-all ${
                favorited ? "text-rose-500 scale-105" : "text-slate-200 hover:text-white"
              }`}
              title={favorited ? "Saved" : "Save destination"}
            >
              <Heart className={`w-4 h-4 ${favorited ? "fill-rose-500" : ""}`} />
            </button>
          </div>
        </div>

        {/* Hero Title and Badges */}
        <div className="absolute bottom-10 inset-x-4 sm:inset-x-8 max-w-7xl mx-auto z-20">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full bg-[#E0A96D] text-slate-950 text-xs font-bold uppercase tracking-wider">
              {destination.category}
            </span>
            <span className="px-3 py-1 rounded-full glass-panel text-xs text-slate-300 font-medium">
              {destination.continent}
            </span>
            {distanceKm !== null && (
              <span className="px-3 py-1 rounded-full glass-panel text-xs text-[#E0A96D] font-medium flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {formatDistance(distanceKm)} from you
              </span>
            )}
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight">
            {destination.name}
          </h1>
          <p className="text-base sm:text-xl text-[#E0A96D] font-serif italic mt-2">
            {destination.tagline}
          </p>
        </div>
      </div>

      {/* Share Notification Alert */}
      {copiedLink && (
        <div className="fixed top-24 right-8 z-50 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold shadow-2xl animate-fade-in">
          Link copied to clipboard!
        </div>
      )}

      {/* 2. Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left 2 Columns: Overview, Highlights, Famous Places, Quick Actions */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Overview Narrative */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-4">
              <h3 className="font-serif text-2xl font-bold text-white">
                About the Sanctuary
              </h3>
              <p className="text-slate-300 font-light leading-relaxed text-sm sm:text-base">
                {destination.overview}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {destination.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Practical Travel Intelligence Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="glass-panel p-4 rounded-2xl border border-white/10">
                <span className="text-slate-500 uppercase tracking-wider text-[10px] block font-semibold mb-1">
                  Optimal Season
                </span>
                <span className="font-medium text-white">{destination.bestSeason}</span>
              </div>

              <div className="glass-panel p-4 rounded-2xl border border-white/10">
                <span className="text-slate-500 uppercase tracking-wider text-[10px] block font-semibold mb-1">
                  Local Currency
                </span>
                <span className="font-medium text-white">{destination.currency}</span>
              </div>

              <div className="glass-panel p-4 rounded-2xl border border-white/10">
                <span className="text-slate-500 uppercase tracking-wider text-[10px] block font-semibold mb-1">
                  Language Spoken
                </span>
                <span className="font-medium text-white">{destination.language}</span>
              </div>

              <div className="glass-panel p-4 rounded-2xl border border-white/10">
                <span className="text-slate-500 uppercase tracking-wider text-[10px] block font-semibold mb-1">
                  Budget Expectation
                </span>
                <span className="font-medium text-white">{destination.budgetTier}</span>
              </div>
            </div>

            {/* Famous Places (Requirement 03) */}
            <FamousPlaces
              places={destination.famousPlaces}
              destinationName={destination.name}
            />

            {/* Inline AI Trip Planning Callout */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-[#E0A96D]/30 relative overflow-hidden bg-gradient-to-br from-white/5 to-[#E0A96D]/10">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <span className="text-xs font-semibold text-[#E0A96D] uppercase tracking-wider block mb-1">
                    AI Itinerary Generation
                  </span>
                  <h4 className="font-serif text-2xl font-bold text-white">
                    Plan Your {destination.name} Journey
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-lg">
                    Generate a full day-by-day morning, afternoon, and evening plan tailored to your duration and travel pace.
                  </p>
                </div>

                <Link
                  to={`/itinerary?destination=${destination.id}`}
                  className="px-6 py-3.5 rounded-full bg-[#E0A96D] text-slate-950 font-bold text-xs hover:bg-[#D49857] transition-all flex items-center gap-2 shadow-xl whitespace-nowrap flex-shrink-0"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Build Itinerary</span>
                </Link>
              </div>
            </div>

          </div>

          {/* Right Column: Live Weather & Assistant Callout */}
          <div className="space-y-6">
            
            {/* Live Weather Widget (Requirement 05) */}
            <WeatherWidget
              coordinates={destination.coordinates}
              locationName={destination.name}
            />

            {/* AI Assistant Card (Requirement 07) */}
            <div className="glass-panel p-6 rounded-3xl border border-white/10 text-left space-y-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#E0A96D]/15 border border-[#E0A96D]/30 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-[#E0A96D]" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-white">
                    {destination.name} AI Guide
                  </h4>
                  <p className="text-xs text-slate-400">Powered by Google Gemini</p>
                </div>
              </div>

              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Have questions about packing, how long to spend, local culinary spots, or etiquette in {destination.name}? Our conversational concierge is ready.
              </p>

              <div className="space-y-2 pt-2">
                <button
                  onClick={() => openChatForDestination(destination)}
                  className="w-full py-3 px-4 rounded-xl bg-white/10 hover:bg-[#E0A96D] text-white hover:text-slate-950 text-xs font-semibold flex items-center justify-center gap-2 transition-all border border-white/10"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Ask AI About {destination.name}</span>
                </button>

                <Link
                  to={`/itinerary?destination=${destination.id}`}
                  className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-medium flex items-center justify-center gap-2 transition-all border border-white/5"
                >
                  <Calendar className="w-4 h-4 text-[#E0A96D]" />
                  <span>Craft Day-by-Day Plan</span>
                </Link>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
