import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Scale, Sun, Plane, Train, Utensils, IndianRupee, ArrowUpRight, Calendar } from "lucide-react";
import { DESTINATIONS } from "../data/destinations";
import { getLiveWeather } from "../services/weatherService";
import { useTravel } from "../context/TravelContext";
import { calculateDistance, formatDistance } from "../services/locationService";

export default function CompareDestinations() {
  const { userLocation } = useTravel();
  const [leftId, setLeftId] = useState("varanasi-kashi");
  const [rightId, setRightId] = useState("kerala-backwaters");
  const [weatherCache, setWeatherCache] = useState({});

  const leftDest = DESTINATIONS.find((d) => d.id === leftId) || DESTINATIONS[0];
  const rightDest = DESTINATIONS.find((d) => d.id === rightId) || DESTINATIONS[3];

  useEffect(() => {
    let active = true;
    async function loadBoth() {
      const targets = [leftDest, rightDest];
      for (const dest of targets) {
        if (!weatherCache[dest.id]) {
          try {
            const w = await getLiveWeather(dest.coordinates.lat, dest.coordinates.lon, dest.name);
            if (active) {
              setWeatherCache((prev) => ({ ...prev, [dest.id]: w }));
            }
          } catch {
            // ignore
          }
        }
      }
    }
    loadBoth();
    return () => {
      active = false;
    };
  }, [leftDest, rightDest, weatherCache]);

  const renderColumn = (dest, selectedId, onChangeId) => {
    const w = weatherCache[dest.id];
    const dist = userLocation
      ? calculateDistance(userLocation.lat, userLocation.lon, dest.coordinates.lat, dest.coordinates.lon)
      : null;

    return (
      <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-5 flex flex-col justify-between">
        <div className="space-y-4">
          <select
            value={selectedId}
            onChange={(e) => onChangeId(e.target.value)}
            className="w-full py-3 px-4 rounded-xl bg-white/5 border border-white/15 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)] cursor-pointer"
          >
            {DESTINATIONS.map((d) => (
              <option key={d.id} value={d.id} className="bg-[#0B101A] text-white">
                {d.name} ({d.state})
              </option>
            ))}
          </select>

          <div className="relative h-44 rounded-2xl overflow-hidden border border-white/10">
            <img
              src={dest.heroFallbackImage}
              alt={dest.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80";
              }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full theme-badge text-[11px] font-semibold">
                {dest.region}
              </span>
              {dist !== null && (
                <span className="px-2.5 py-1 rounded-full glass-dropdown text-[11px] text-slate-200">
                  {formatDistance(dist)}
                </span>
              )}
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-amber-400" /> Live Weather
              </span>
              <span className="font-semibold text-white">
                {w ? `${w.temp}°C · ${w.condition}` : "Loading..."}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
              <span className="text-slate-400 flex items-center gap-1.5">
                <IndianRupee className="w-3.5 h-3.5 theme-accent-text" /> Daily Budget
              </span>
              <span className="font-semibold text-white">{dest.budgetTier}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 gap-2">
              <span className="text-slate-400 flex items-center gap-1.5 flex-shrink-0">
                <Calendar className="w-3.5 h-3.5 theme-accent-text" /> Best Season
              </span>
              <span className="font-medium text-white text-right truncate">
                {dest.bestSeason.split("(")[0]}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1.5">
              <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                <Plane className="w-3.5 h-3.5 theme-accent-text flex-shrink-0" />
                <span className="truncate text-slate-200">{dest.nearestAirport}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                <Train className="w-3.5 h-3.5 theme-accent-text flex-shrink-0" />
                <span className="truncate text-slate-200">{dest.nearestRailway}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5">
              <span className="text-slate-400 flex items-center gap-1.5 mb-1.5">
                <Utensils className="w-3.5 h-3.5 theme-accent-text" /> Signature Dishes
              </span>
              <div className="flex flex-wrap gap-1">
                {dest.localDishes?.slice(0, 3).map((dish) => (
                  <span key={dish} className="px-2 py-0.5 rounded bg-white/5 text-[11px] text-slate-200">
                    {dish}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Link
          to={`/destination/${dest.id}`}
          className="w-full py-3 rounded-xl theme-accent-bg text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
        >
          <span>Open {dest.name.split(" ")[0]} Guide</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    );
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-left">
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-semibold uppercase tracking-wider mb-3 theme-accent-text border theme-border">
          <Scale className="w-3.5 h-3.5" />
          <span>Head-to-Head Comparison</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Compare Indian Sanctuaries
        </h2>
        <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl font-light">
          Undecided between mountains, heritage forts, or tropical lagoons? Compare live weather, transit hubs, daily ₹ INR costs, and cuisine side by side.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {renderColumn(leftDest, leftId, setLeftId)}
        {renderColumn(rightDest, rightId, setRightId)}
      </div>
    </section>
  );
}
