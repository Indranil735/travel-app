import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  Sparkles,
  Heart,
  ArrowLeft,
  Calendar,
  MessageSquare,
  Share2,
  Plane,
  Train,
  Utensils,
  CheckSquare,
  Square
} from "lucide-react";
import { DESTINATIONS } from "../data/destinations";
import { useTravel } from "../context/TravelContext";
import WeatherWidget from "../components/WeatherWidget";
import FamousPlaces from "../components/FamousPlaces";
import { calculateDistance, formatDistance } from "../services/locationService";
import { fetchDynamicImage } from "../services/imageService";

export default function DestinationDetail() {
  const { id } = useParams();
  const { userLocation, toggleFavorite, isFavorite, openChatForDestination } = useTravel();

  const destination = DESTINATIONS.find((d) => d.id === id);

  const [heroImage, setHeroImage] = useState(destination?.heroFallbackImage || "");
  const [copiedLink, setCopiedLink] = useState(false);
  const [checkedItems, setCheckedItems] = useState({});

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
        <h2 className="font-serif text-3xl font-bold text-white mb-4">Indian Sanctuary Not Found</h2>
        <p className="text-slate-400 mb-8">The requested destination could not be located in our Bharat portfolio.</p>
        <Link
          to="/"
          className="px-6 py-3 rounded-full theme-accent-bg font-semibold text-sm transition-all"
        >
          Return to India Explorer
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

  // Context-aware Indian checklist items
  const etiquetteChecklist = [
    "Carry a light scarf or shawl for temple & sanctum dress codes",
    "Wear slip-on shoes for smooth entry at shrines & heritage halls",
    "Keep offline UPI & small ₹100/₹200 cash notes for local boats & bazaars",
    destination.category === "Himalayan"
      ? "Allow 48 hrs altitude acclimatization & carry thermal wind layers"
      : "Carry reusable insulated water bottle & breathable cotton wear"
  ];

  const toggleCheck = (idx) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="w-full pb-24 text-left">
      {/* 1. Cinematic Destination Hero Banner */}
      <div className="relative w-full h-[65vh] min-h-[480px] max-h-[700px] overflow-hidden bg-slate-950">
        <img
          src={heroImage}
          alt={destination.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1920&q=80";
          }}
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
            <span>All Indian Sanctuaries</span>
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
            <span className="px-3 py-1 rounded-full theme-accent-bg text-xs font-bold uppercase tracking-wider">
              {destination.category}
            </span>
            <span className="px-3 py-1 rounded-full glass-panel text-xs text-slate-200 font-medium">
              {destination.state} · {destination.region}
            </span>
            {distanceKm !== null && (
              <span className="px-3 py-1 rounded-full glass-panel text-xs theme-accent-text font-medium flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {formatDistance(distanceKm)}
              </span>
            )}
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight">
            {destination.name}
          </h1>
          <p className="text-base sm:text-xl theme-accent-text font-serif italic mt-2">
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
          {/* Left 2 Columns */}
          <div className="lg:col-span-2 space-y-10">
            {/* Overview Narrative */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-4">
              <h3 className="font-serif text-2xl font-bold text-white">
                About {destination.name}
              </h3>
              <p className="text-slate-300 font-light leading-relaxed text-sm sm:text-base">
                {destination.overview}
              </p>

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
                  Languages Spoken
                </span>
                <span className="font-medium text-white">{destination.language}</span>
              </div>

              <div className="glass-panel p-4 rounded-2xl border border-white/10">
                <span className="text-slate-500 uppercase tracking-wider text-[10px] block font-semibold mb-1">
                  Daily Budget
                </span>
                <span className="font-medium text-white">{destination.budgetTier}</span>
              </div>
            </div>

            {/* How to Reach & Culinary Highlights (India App Inspired) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-3">
                <h4 className="font-serif text-xl font-bold text-white">How to Reach</h4>
                <div className="space-y-2.5 text-xs text-slate-300">
                  <div className="flex items-start gap-2.5">
                    <Plane className="w-4 h-4 theme-accent-text flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase text-slate-500 block font-semibold">Nearest Airport</span>
                      <span className="text-white font-medium">{destination.nearestAirport}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Train className="w-4 h-4 theme-accent-text flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase text-slate-500 block font-semibold">Major Railhead / Transit</span>
                      <span className="text-white font-medium">{destination.nearestRailway}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-3">
                <div className="flex items-center gap-2">
                  <Utensils className="w-4 h-4 theme-accent-text" />
                  <h4 className="font-serif text-xl font-bold text-white">Signature Cuisine</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {destination.localDishes?.map((dish, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-200 font-medium"
                    >
                      {dish}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Famous Places */}
            <FamousPlaces
              places={destination.famousPlaces}
              destinationName={destination.name}
            />

            {/* Inline AI Trip Planning Callout */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border theme-border relative overflow-hidden">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <span className="text-xs font-semibold theme-accent-text uppercase tracking-wider block mb-1">
                    AI Itinerary Generation
                  </span>
                  <h4 className="font-serif text-2xl font-bold text-white">
                    Plan Your {destination.name} Journey
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-lg">
                    Generate a full day-by-day morning, afternoon, and evening plan in ₹ INR tailored to your pace.
                  </p>
                </div>

                <Link
                  to={`/itinerary?destination=${destination.id}`}
                  className="px-6 py-3.5 rounded-full theme-accent-bg font-bold text-xs transition-all flex items-center gap-2 shadow-xl whitespace-nowrap flex-shrink-0"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Build Itinerary</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Live Weather, AI Guide, & Packing Checklist */}
          <div className="space-y-6">
            <WeatherWidget
              coordinates={destination.coordinates}
              locationName={destination.name}
            />

            {/* AI Assistant Card */}
            <div className="glass-panel p-6 rounded-3xl border border-white/10 text-left space-y-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl theme-badge flex items-center justify-center">
                  <Sparkles className="w-5 h-5 theme-accent-text" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-white">
                    {destination.name.split(" ")[0]} AI Guide
                  </h4>
                  <p className="text-xs text-slate-400">Powered by Google Gemini</p>
                </div>
              </div>

              <p className="text-xs text-slate-300 font-light leading-relaxed">
                Ask about train timings, temple dress codes, local street food, or how many days to spend in {destination.name}.
              </p>

              <div className="space-y-2 pt-2">
                <button
                  onClick={() => openChatForDestination(destination)}
                  className="w-full py-3 px-4 rounded-xl bg-white/10 hover:bg-[var(--theme-accent)] text-white hover:text-slate-950 text-xs font-semibold flex items-center justify-center gap-2 transition-all border border-white/10"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Ask AI About {destination.name.split(" ")[0]}</span>
                </button>

                <Link
                  to={`/itinerary?destination=${destination.id}`}
                  className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-medium flex items-center justify-center gap-2 transition-all border border-white/5"
                >
                  <Calendar className="w-4 h-4 theme-accent-text" />
                  <span>Craft Day-by-Day Plan</span>
                </Link>
              </div>
            </div>

            {/* Interactive Bharat Travel & Etiquette Checklist */}
            <div className="glass-panel p-6 rounded-3xl border border-white/10 text-left space-y-4 shadow-xl">
              <div>
                <span className="text-[10px] uppercase tracking-wider theme-accent-text font-semibold block">
                  Smart Prep
                </span>
                <h4 className="font-serif text-lg font-bold text-white">
                  Etiquette &amp; Packing Checklist
                </h4>
              </div>

              <div className="space-y-2.5">
                {etiquetteChecklist.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => toggleCheck(idx)}
                    className="w-full text-left flex items-start gap-2.5 text-xs p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors"
                  >
                    {checkedItems[idx] ? (
                      <CheckSquare className="w-4 h-4 theme-accent-text flex-shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                    )}
                    <span className={checkedItems[idx] ? "line-through text-slate-500" : "text-slate-200"}>
                      {item}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
