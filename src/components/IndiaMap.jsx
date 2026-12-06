import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, Navigation, Sun, ArrowUpRight, Compass, Plane, Train, Utensils } from "lucide-react";
import { DESTINATIONS, REGIONS } from "../data/destinations";
import { useTravel } from "../context/TravelContext";
import { useTheme } from "../context/ThemeContext";
import { calculateDistance, formatDistance } from "../services/locationService";
import { getLiveWeather } from "../services/weatherService";

export default function IndiaMap() {
  const { userLocation, setIsLocationModalOpen } = useTravel();
  const { activeTheme } = useTheme();
  const [selectedRegion, setSelectedRegion] = useState("All India");
  const [activePin, setActivePin] = useState(DESTINATIONS[0]);
  const [weatherMap, setWeatherMap] = useState({});

  const displayedDestinations =
    selectedRegion === "All India"
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.region === selectedRegion);

  useEffect(() => {
    let isMounted = true;
    async function loadPinWeather() {
      if (!activePin || weatherMap[activePin.id]) return;
      try {
        const data = await getLiveWeather(
          activePin.coordinates.lat,
          activePin.coordinates.lon,
          activePin.name
        );
        if (isMounted) {
          setWeatherMap((prev) => ({ ...prev, [activePin.id]: data }));
        }
      } catch (err) {
        console.warn("Weather fetch error", err);
      }
    }
    loadPinWeather();
    return () => {
      isMounted = false;
    };
  }, [activePin, weatherMap]);

  const activeWeather = activePin ? weatherMap[activePin.id] : null;

  const distanceKm =
    userLocation && activePin
      ? calculateDistance(
          userLocation.lat,
          userLocation.lon,
          activePin.coordinates.lat,
          activePin.coordinates.lon
        )
      : null;

  // Estimate domestic flight or Vande Bharat train time from distance
  const getTransitEstimate = (km) => {
    if (km === null) return null;
    if (km < 40) return { mode: "Local Drive", time: "~45 mins" };
    if (km < 450) {
      const hrs = Math.max(1, Math.round(km / 72));
      return { mode: "Vande Bharat / Drive", time: `~${hrs} hrs` };
    }
    const flightHrs = (km / 680 + 0.6).toFixed(1);
    return { mode: "Domestic Flight", time: `~${flightHrs} hrs` };
  };

  const transit = getTransitEstimate(distanceKm);

  return (
    <section
      id="india-map-section"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-24 text-left"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-semibold uppercase tracking-wider mb-3 theme-accent-text border theme-border">
            <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "20s" }} />
            <span>Interactive Bharat Cartography</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Explore the Map of India
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl font-light">
            Navigate exclusively across India—from Ladakh's high passes to Kerala's backwaters and Andaman lagoons. Click any pin for live weather, airport/rail hubs, and local cuisine.
          </p>
        </div>

        {/* Region Filter Selector */}
        <div className="flex flex-wrap gap-1.5 glass-panel p-1.5 rounded-2xl border border-white/10">
          {REGIONS.map((region) => (
            <button
              key={region}
              onClick={() => {
                setSelectedRegion(region);
                const firstInRegion =
                  region === "All India"
                    ? DESTINATIONS[0]
                    : DESTINATIONS.find((d) => d.region === region);
                if (firstInRegion) setActivePin(firstInRegion);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                selectedRegion === region
                  ? "theme-accent-bg font-semibold shadow-lg"
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {region.replace(" India", "")}
            </button>
          ))}
        </div>
      </div>

      {/* Main Map Interactive Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Stylized Vector India Map (7 Cols) */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-5 sm:p-8 border border-white/10 relative overflow-hidden shadow-2xl min-h-[540px] flex flex-col justify-between">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-20"
            style={{ backgroundColor: activeTheme.accent }}
          />

          <div className="relative w-full h-[460px] sm:h-[520px] flex items-center justify-center">
            <svg
              viewBox="0 0 500 580"
              className="w-full h-full max-h-[500px] drop-shadow-2xl select-none"
              style={{ filter: "drop-shadow(0 0 24px rgba(0,0,0,0.85))" }}
              role="img"
              aria-label="Interactive Map of India Destinations"
            >
              <defs>
                <linearGradient id="indiaMapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1E293B" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#0F172A" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#090D16" stopOpacity="0.98" />
                </linearGradient>
                <pattern id="gridPattern" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    stroke="rgba(255,255,255,0.035)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>

              <rect width="500" height="580" fill="url(#gridPattern)" />

              {/* Geographically calibrated India Subcontinent Silhouette */}
              <path
                d="M 162,48
                   L 198,38 L 222,52 L 236,72 L 228,108 L 245,135
                   L 234,158 L 258,175 L 288,188 L 325,212 L 352,216
                   L 368,200 L 392,202 L 424,185 L 448,195 L 456,222
                   L 432,248 L 418,274 L 396,262 L 380,252 L 368,268
                   L 354,254 L 348,284 L 336,306 L 314,328 L 278,358
                   L 248,388 L 234,432 L 224,478 L 204,522 L 194,532
                   L 180,506 L 166,464 L 152,418 L 142,374 L 136,338
                   L 124,306 L 94,302 L 78,286 L 86,264 L 106,258
                   L 94,244 L 104,218 L 122,190 L 144,164 L 156,142
                   L 142,118 L 144,92 L 154,68 Z"
                fill="url(#indiaMapGrad)"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />

              {/* Andaman & Nicobar Islands Cluster */}
              <g opacity="0.85">
                <ellipse cx="436" cy="446" rx="4" ry="12" fill="url(#indiaMapGrad)" stroke="rgba(255,255,255,0.2)" />
                <ellipse cx="438" cy="472" rx="3.5" ry="9" fill="url(#indiaMapGrad)" stroke="rgba(255,255,255,0.2)" />
                <circle cx="442" cy="494" r="3" fill="url(#indiaMapGrad)" stroke="rgba(255,255,255,0.2)" />
              </g>

              {/* Lakshadweep Islands */}
              <g opacity="0.65">
                <circle cx="132" cy="472" r="2" fill="rgba(255,255,255,0.25)" />
                <circle cx="128" cy="484" r="1.8" fill="rgba(255,255,255,0.25)" />
                <circle cx="134" cy="496" r="1.8" fill="rgba(255,255,255,0.25)" />
              </g>

              {/* Subtle Golden Triangle & Coastal Route Arcs */}
              <path
                d="M 170,212 L 220,209 L 288,244"
                fill="none"
                stroke={activeTheme.accent}
                strokeOpacity="0.22"
                strokeDasharray="3 4"
                strokeWidth="1.2"
              />
              <path
                d="M 145,397 Q 158,450 178,493"
                fill="none"
                stroke="rgba(56, 189, 248, 0.2)"
                strokeDasharray="4 4"
                strokeWidth="1"
              />

              {/* Ocean Region Labels */}
              <text x="36" y="405" fill="rgba(255,255,255,0.2)" fontSize="9.5" letterSpacing="3" fontFamily="sans-serif">
                ARABIAN SEA
              </text>
              <text x="325" y="405" fill="rgba(255,255,255,0.2)" fontSize="9.5" letterSpacing="3" fontFamily="sans-serif">
                BAY OF BENGAL
              </text>
              <text x="155" y="562" fill="rgba(255,255,255,0.22)" fontSize="9.5" letterSpacing="3" fontFamily="sans-serif">
                INDIAN OCEAN
              </text>

              {/* User Origin Ring if available */}
              {userLocation && userLocation.lat >= 6 && userLocation.lat <= 37 && userLocation.lon >= 68 && userLocation.lon <= 97 && (
                <g opacity="0.75">
                  <circle
                    cx={((userLocation.lon - 68) / (97 - 68)) * 340 + 80}
                    cy={520 - ((userLocation.lat - 6) / (37 - 6)) * 450}
                    r="5"
                    fill="#34D399"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                </g>
              )}

              {/* Destination Pins plotted on map coordinates */}
              {displayedDestinations.map((dest) => {
                const isSelected = activePin?.id === dest.id;
                const cx = (dest.coordinates.mapX / 100) * 500;
                const cy = (dest.coordinates.mapY / 100) * 580;

                return (
                  <g
                    key={dest.id}
                    onClick={() => setActivePin(dest)}
                    className="cursor-pointer group"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActivePin(dest);
                      }
                    }}
                    aria-label={`Select ${dest.name}`}
                  >
                    {isSelected && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r="15"
                        fill="none"
                        stroke={activeTheme.accent}
                        strokeWidth="1.5"
                        className="animate-ping opacity-60"
                      />
                    )}

                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? "9" : "6"}
                      fill={isSelected ? activeTheme.accent : "#0F172A"}
                      stroke={isSelected ? "#FFFFFF" : activeTheme.accent}
                      strokeWidth={isSelected ? "2.5" : "1.8"}
                      className="transition-all duration-300"
                    />

                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? "3" : "2"}
                      fill={isSelected ? "#080B11" : "#FFFFFF"}
                    />

                    <text
                      x={cx + 11}
                      y={cy + 3.5}
                      fill={isSelected ? "#FFFFFF" : "rgba(226, 232, 240, 0.85)"}
                      fontSize={isSelected ? "11" : "9.5"}
                      fontWeight={isSelected ? "700" : "500"}
                      fontFamily="'Plus Jakarta Sans', sans-serif"
                      className="pointer-events-none drop-shadow"
                    >
                      {dest.name.split(" ")[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Bottom Map Legend */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full inline-block animate-pulse"
                style={{ backgroundColor: activeTheme.accent }}
              />
              <span>{displayedDestinations.length} Verified Indian Sanctuaries</span>
            </div>
            {!userLocation ? (
              <button
                onClick={() => setIsLocationModalOpen(true)}
                className="text-[11px] theme-accent-text hover:underline font-medium"
              >
                Set your Indian city to calculate flight & rail time →
              </button>
            ) : (
              <span className="text-[11px] text-slate-400 font-mono">
                Origin: {userLocation.name}
              </span>
            )}
          </div>
        </div>

        {/* Right Column: Active Pin Inspection Card (5 Cols) */}
        {activePin && (
          <div className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 border border-white/15 shadow-2xl relative overflow-hidden flex flex-col justify-between h-full animate-fade-in">
            <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-5 bg-slate-900 border border-white/10">
              <img
                src={activePin.heroFallbackImage}
                alt={activePin.name}
                className="w-full h-full object-cover object-center scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              <div className="absolute top-3 inset-x-3 flex items-center justify-between text-xs">
                <span className="px-3 py-1 rounded-full glass-dropdown text-[11px] font-semibold text-white border border-white/15">
                  {activePin.region}
                </span>
                <span className="px-2.5 py-1 rounded-full theme-badge text-[10px] font-bold uppercase tracking-wider">
                  {activePin.category}
                </span>
              </div>

              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-dropdown text-xs font-semibold text-white border border-white/15">
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>{activeWeather ? `${activeWeather.temp}°C` : "Loading..."}</span>
                {activeWeather && (
                  <span className="text-[10px] text-slate-300 font-normal">
                    · {activeWeather.condition}
                  </span>
                )}
              </div>

              {distanceKm !== null && (
                <div className="absolute bottom-3 right-3 flex items-center gap-1 px-3 py-1.5 rounded-full glass-panel text-[11px] font-medium text-slate-200">
                  <Navigation className="w-3 h-3 theme-accent-text" />
                  <span>{formatDistance(distanceKm)}</span>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">
                  {activePin.state}, India
                </span>
                <h3 className="font-serif text-3xl font-bold text-white mt-0.5">
                  {activePin.name}
                </h3>
                <p className="text-xs theme-accent-text italic font-serif mt-1">
                  "{activePin.tagline}"
                </p>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-light line-clamp-3">
                {activePin.overview}
              </p>

              {/* Transit Hubs & Estimated Travel Time (Top Indian App Inspired) */}
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2 text-[11px]">
                <div className="flex items-center gap-2 text-slate-300">
                  <Plane className="w-3.5 h-3.5 theme-accent-text flex-shrink-0" />
                  <span className="truncate">{activePin.nearestAirport}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Train className="w-3.5 h-3.5 theme-accent-text flex-shrink-0" />
                  <span className="truncate">{activePin.nearestRailway}</span>
                </div>
                {transit && (
                  <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Est. from {userLocation?.name}:</span>
                    <span className="font-semibold theme-accent-text">
                      {transit.mode} · {transit.time}
                    </span>
                  </div>
                )}
              </div>

              {/* Cuisine & Budget Strip */}
              <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-300">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] uppercase text-slate-500 font-semibold block">
                    Ideal Season
                  </span>
                  <span className="font-medium text-white text-[11px]">
                    {activePin.bestSeason.split("(")[0]}
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] uppercase text-slate-500 font-semibold block">
                    Daily Budget
                  </span>
                  <span className="font-medium text-white text-[11px]">{activePin.budgetTier}</span>
                </div>
              </div>

              {/* Signature Dish Preview */}
              {activePin.localDishes && (
                <div className="flex items-center gap-2 text-[11px] text-slate-300 bg-white/5 px-3 py-2 rounded-xl border border-white/5">
                  <Utensils className="w-3.5 h-3.5 theme-accent-text flex-shrink-0" />
                  <span className="truncate">
                    <strong className="text-white">Must-Try:</strong> {activePin.localDishes.slice(0, 2).join(", ")}
                  </span>
                </div>
              )}
            </div>

            <div className="pt-5 mt-4 border-t border-white/10 flex items-center gap-3">
              <Link
                to={`/destination/${activePin.id}`}
                className="flex-1 py-3 px-4 rounded-xl theme-accent-bg text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-lg"
              >
                <span>Explore Full Guide</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                to={`/itinerary?destination=${activePin.id}`}
                className="py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-medium border border-white/10 transition-all flex items-center gap-1.5"
              >
                <span>Plan Trip</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
