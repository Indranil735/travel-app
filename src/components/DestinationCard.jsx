import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Sun, Cloud, CloudRain, Snowflake, CloudLightning, ArrowUpRight, MapPin, Compass } from "lucide-react";
import { useTravel } from "../context/TravelContext";
import { getLiveWeather } from "../services/weatherService";
import { calculateDistance, formatDistance } from "../services/locationService";
import { fetchDynamicImage } from "../services/imageService";

export default function DestinationCard({ destination }) {
  const { userLocation, toggleFavorite, isFavorite, openChatForDestination } = useTravel();
  const [weather, setWeather] = useState(null);
  const [imageUrl, setImageUrl] = useState(destination.heroFallbackImage);

  const favorited = isFavorite(destination.id);

  useEffect(() => {
    let isMounted = true;
    async function loadWeather() {
      try {
        const data = await getLiveWeather(
          destination.coordinates.lat,
          destination.coordinates.lon,
          destination.name
        );
        if (isMounted) setWeather(data);
      } catch (err) {
        console.warn("Weather load error", err);
      }
    }
    loadWeather();
    return () => {
      isMounted = false;
    };
  }, [destination]);

  useEffect(() => {
    let isMounted = true;
    async function loadImage() {
      try {
        const url = await fetchDynamicImage(destination.heroImageQuery, destination.heroFallbackImage);
        if (isMounted) setImageUrl(url);
      } catch {
        // Fallback already set
      }
    }
    loadImage();
    return () => {
      isMounted = false;
    };
  }, [destination]);

  const distanceKm = userLocation
    ? calculateDistance(
        userLocation.lat,
        userLocation.lon,
        destination.coordinates.lat,
        destination.coordinates.lon
      )
    : null;

  const renderWeatherIcon = () => {
    if (!weather) return <Sun className="w-3.5 h-3.5 text-amber-400 animate-pulse" />;
    const cond = weather.condition.toLowerCase();
    if (cond.includes("rain") || cond.includes("drizzle")) return <CloudRain className="w-3.5 h-3.5 text-sky-400" />;
    if (cond.includes("snow")) return <Snowflake className="w-3.5 h-3.5 text-cyan-300" />;
    if (cond.includes("thunder")) return <CloudLightning className="w-3.5 h-3.5 text-amber-400" />;
    if (cond.includes("cloud") || cond.includes("overcast")) return <Cloud className="w-3.5 h-3.5 text-slate-300" />;
    return <Sun className="w-3.5 h-3.5 text-amber-400" />;
  };

  return (
    <div className="group relative rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-[var(--theme-accent-glow)] transition-all duration-500 flex flex-col h-full hover:-translate-y-1.5 shadow-xl">
      {/* Top Image Container */}
      <div className="relative h-64 w-full overflow-hidden bg-slate-900">
        <img
          src={imageUrl}
          alt={destination.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80";
          }}
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

        {/* Top Floating Badges */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-dropdown text-xs font-semibold text-white shadow-md border border-white/15">
            {renderWeatherIcon()}
            <span>{weather ? `${weather.temp}°C` : "Loading..."}</span>
            {weather && (
              <span className="text-[10px] text-slate-300 font-normal hidden sm:inline">
                · {weather.condition}
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(destination.id);
            }}
            className={`p-2 rounded-full glass-dropdown border border-white/15 transition-all ${
              favorited ? "text-rose-500 scale-110" : "text-slate-300 hover:text-white"
            }`}
            aria-label={favorited ? "Remove from saved" : "Save destination"}
          >
            <Heart className={`w-4 h-4 ${favorited ? "fill-rose-500" : ""}`} />
          </button>
        </div>

        {/* Distance Badge & Category */}
        <div className="absolute bottom-3 inset-x-3 flex items-center justify-between z-10 text-xs">
          <span className="px-2.5 py-1 rounded-full theme-badge font-medium backdrop-blur-md">
            {destination.category}
          </span>

          {distanceKm !== null && (
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full glass-panel text-[11px] text-slate-300 font-medium">
              <MapPin className="w-3 h-3 theme-accent-text" />
              {formatDistance(distanceKm)}
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-grow justify-between text-left">
        <div>
          <div className="flex items-baseline justify-between gap-2 mb-1">
            <h3 className="font-serif text-2xl font-bold text-white transition-colors truncate">
              {destination.name}
            </h3>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-medium flex-shrink-0">
              {destination.state}
            </span>
          </div>

          <p className="text-xs theme-accent-text italic mb-3 font-serif">
            "{destination.tagline}"
          </p>

          <p className="text-xs text-slate-300 line-clamp-2 mb-4 leading-relaxed">
            {destination.overview}
          </p>

          <div className="mb-4">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold block mb-1.5">
              Curated Highlights ({destination.famousPlaces?.length || 0})
            </span>
            <div className="flex flex-wrap gap-1">
              {destination.famousPlaces?.slice(0, 2).map((place) => (
                <span
                  key={place.id}
                  className="px-2 py-0.5 rounded bg-white/5 text-[11px] text-slate-300 border border-white/5 truncate max-w-[170px]"
                >
                  {place.name}
                </span>
              ))}
              {destination.famousPlaces?.length > 2 && (
                <span className="px-1.5 py-0.5 text-[10px] text-slate-400">
                  +{destination.famousPlaces.length - 2} more
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
          <Link
            to={`/destination/${destination.id}`}
            className="flex-1 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-[var(--theme-accent)] text-white hover:text-slate-950 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
          >
            <span>Explore Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={() => openChatForDestination(destination)}
            className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white text-xs font-medium border border-white/10 transition-all flex items-center gap-1"
            title="Ask AI about this destination"
          >
            <Compass className="w-3.5 h-3.5 theme-accent-text" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>
        </div>
      </div>
    </div>
  );
}
