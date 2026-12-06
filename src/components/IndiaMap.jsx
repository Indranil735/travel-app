import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  Navigation,
  Sun,
  ArrowUpRight,
  Compass,
  Plane,
  Train,
  Utensils,
  Layers,
  RotateCcw
} from "lucide-react";
import { DESTINATIONS, REGIONS } from "../data/destinations";
import { useTravel } from "../context/TravelContext";
import { useTheme } from "../context/ThemeContext";
import { calculateDistance, formatDistance } from "../services/locationService";
import { getLiveWeather } from "../services/weatherService";

const MAP_LAYERS = {
  dark: {
    id: "dark",
    label: "Midnight Atlas",
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    attribution: "&copy; OpenStreetMap &copy; CARTO"
  },
  voyager: {
    id: "voyager",
    label: "Classic Atlas",
    url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    attribution: "&copy; OpenStreetMap &copy; CARTO"
  },
  satellite: {
    id: "satellite",
    label: "Satellite Earth",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "Tiles &copy; Esri"
  }
};

const INDIA_BOUNDS = [
  [5.0, 66.0],
  [38.0, 99.0]
];

export default function IndiaMap() {
  const { userLocation, setIsLocationModalOpen } = useTravel();
  const { activeTheme } = useTheme();
  const [selectedRegion, setSelectedRegion] = useState("All India");
  const [activePin, setActivePin] = useState(DESTINATIONS[0]);
  const [mapStyle, setMapStyle] = useState("dark");
  const [weatherMap, setWeatherMap] = useState({});

  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const tileLayerRef = useRef(null);
  const markersLayerRef = useRef(null);
  const routeLayerRef = useRef(null);

  const displayedDestinations =
    selectedRegion === "All India"
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.region === selectedRegion);

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [22.2, 79.8],
      zoom: 5,
      minZoom: 4,
      maxZoom: 11,
      maxBounds: INDIA_BOUNDS,
      maxBoundsViscosity: 0.85,
      zoomControl: true,
      scrollWheelZoom: false
    });

    const layerCfg = MAP_LAYERS[mapStyle] || MAP_LAYERS.dark;
    tileLayerRef.current = L.tileLayer(layerCfg.url, {
      attribution: layerCfg.attribution,
      subdomains: "abcd",
      maxZoom: 19
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    routeLayerRef.current = L.layerGroup().addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Switch Map Tile Layer dynamically
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const cfg = MAP_LAYERS[mapStyle] || MAP_LAYERS.dark;
    tileLayerRef.current = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      subdomains: "abcd",
      maxZoom: 19
    }).addTo(map);
  }, [mapStyle]);

  // Render Destination Pins, User Origin & Flight/Rail Route Line
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    const routeLayer = routeLayerRef.current;
    if (!map || !markersLayer || !routeLayer) return;

    markersLayer.clearLayers();
    routeLayer.clearLayers();

    // 1. User origin marker + animated dashed route line
    if (userLocation && activePin) {
      const originIcon = L.divIcon({
        className: "terra-origin-icon",
        html: `<div style="width:14px;height:14px;border-radius:9999px;background:#10B981;border:2.5px solid #fff;box-shadow:0 0 12px #10B981;"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      });

      L.marker([userLocation.lat, userLocation.lon], { icon: originIcon })
        .bindTooltip(`Your Origin: ${userLocation.name}`, {
          direction: "top",
          offset: [0, -8],
          className: "terra-map-tooltip"
        })
        .addTo(routeLayer);

      // Draw geodesic route line between user origin and active Indian sanctuary
      L.polyline(
        [
          [userLocation.lat, userLocation.lon],
          [activePin.coordinates.lat, activePin.coordinates.lon]
        ],
        {
          color: activeTheme.accent,
          weight: 2.5,
          opacity: 0.85,
          dashArray: "6, 8"
        }
      ).addTo(routeLayer);
    }

    // 2. Plot filtered India destinations
    displayedDestinations.forEach((dest) => {
      const isSelected = activePin?.id === dest.id;
      const w = weatherMap[dest.id];
      const tempText = w ? `${w.temp}°C` : "";

      const pinHtml = `
        <div class="${isSelected ? "terra-marker-active" : ""}" style="
          display:flex;
          align-items:center;
          gap:5px;
          padding:${isSelected ? "5px 10px" : "4px 8px"};
          border-radius:9999px;
          background:${isSelected ? activeTheme.accent : "rgba(11, 16, 26, 0.92)"};
          color:${isSelected ? "#080B11" : "#F8FAFC"};
          border:1.5px solid ${isSelected ? "#FFFFFF" : activeTheme.accent};
          font-size:11px;
          font-weight:700;
          white-space:nowrap;
          box-shadow:0 4px 14px rgba(0,0,0,0.65);
          transform:translate(-50%, -50%);
          cursor:pointer;
        ">
          <span style="width:7px;height:7px;border-radius:9999px;background:${isSelected ? "#080B11" : activeTheme.accent};display:inline-block;"></span>
          <span>${dest.name.split(" ")[0]}</span>
          ${tempText ? `<span style="opacity:0.8;font-weight:600;">${tempText}</span>` : ""}
        </div>
      `;

      const icon = L.divIcon({
        className: "terra-custom-pin",
        html: pinHtml,
        iconSize: [0, 0],
        iconAnchor: [0, 0]
      });

      const marker = L.marker([dest.coordinates.lat, dest.coordinates.lon], {
        icon,
        zIndexOffset: isSelected ? 1000 : 100
      });

      marker.on("click", () => {
        setActivePin(dest);
        map.flyTo([dest.coordinates.lat, dest.coordinates.lon], Math.max(map.getZoom(), 6), {
          duration: 0.7
        });
      });

      marker.bindTooltip(`${dest.name} (${dest.state})`, {
        direction: "top",
        offset: [0, -14],
        className: "terra-map-tooltip"
      });

      marker.addTo(markersLayer);
    });
  }, [displayedDestinations, activePin, activeTheme, userLocation, weatherMap]);

  // Fetch live weather for active pin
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

  const handleRegionSelect = (region) => {
    setSelectedRegion(region);
    const matches =
      region === "All India"
        ? DESTINATIONS
        : DESTINATIONS.filter((d) => d.region === region);

    if (matches.length > 0) {
      setActivePin(matches[0]);
      if (mapInstanceRef.current) {
        if (region === "All India") {
          mapInstanceRef.current.flyTo([22.2, 79.8], 5, { duration: 0.7 });
        } else {
          const bounds = L.latLngBounds(
            matches.map((m) => [m.coordinates.lat, m.coordinates.lon])
          );
          mapInstanceRef.current.flyToBounds(bounds.pad(0.45), { maxZoom: 7, duration: 0.7 });
        }
      }
    }
  };

  const resetIndiaView = () => {
    setSelectedRegion("All India");
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([22.2, 79.8], 5, { duration: 0.7 });
    }
  };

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
            <span>Interactive Live India Cartography</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Explore the Map of India
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl font-light">
            Pan, zoom, and switch satellite or dark atlas layers across India. Click any sanctuary pin to draw live route paths, inspect local climate, and check airport &amp; rail connections.
          </p>
        </div>

        {/* Region Filter Selector */}
        <div className="flex flex-wrap gap-1.5 glass-panel p-1.5 rounded-2xl border border-white/10">
          {REGIONS.map((region) => (
            <button
              key={region}
              onClick={() => handleRegionSelect(region)}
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

      {/* Main Map & Inspection Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Live Leaflet Interactive Map (7 Cols) */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-4 sm:p-5 border border-white/10 relative overflow-hidden shadow-2xl flex flex-col">
          {/* Map Top Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
            <div className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 theme-accent-text" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1">
                Map View:
              </span>
              {Object.values(MAP_LAYERS).map((layer) => (
                <button
                  key={layer.id}
                  onClick={() => setMapStyle(layer.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                    mapStyle === layer.id
                      ? "theme-accent-bg font-semibold"
                      : "bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {layer.label}
                </button>
              ))}
            </div>

            <button
              onClick={resetIndiaView}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-[11px] flex items-center gap-1 border border-white/10 transition-colors"
              title="Reset to full India view"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Full India</span>
            </button>
          </div>

          {/* Real Leaflet Container */}
          <div
            ref={mapContainerRef}
            className="w-full h-[460px] sm:h-[510px] rounded-2xl overflow-hidden border border-white/10 z-10"
          />

          {/* Bottom Map Legend */}
          <div className="pt-4 mt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 px-1">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block"
                  style={{ backgroundColor: activeTheme.accent }}
                />
                <span>{displayedDestinations.length} Indian Sanctuaries</span>
              </span>
              {userLocation && (
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full inline-block bg-emerald-400" />
                  <span>Route from {userLocation.name}</span>
                </span>
              )}
            </div>

            {!userLocation ? (
              <button
                onClick={() => setIsLocationModalOpen(true)}
                className="text-[11px] theme-accent-text hover:underline font-medium"
              >
                Set your Indian city to draw route line →
              </button>
            ) : (
              <span className="text-[11px] text-slate-400 font-mono">
                Click any pin to fly &amp; inspect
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
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80";
                }}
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

              {/* Transit Hubs & Estimated Travel Time */}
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

              {activePin.localDishes && (
                <div className="flex items-center gap-2 text-[11px] text-slate-300 bg-white/5 px-3 py-2 rounded-xl border border-white/5">
                  <Utensils className="w-3.5 h-3.5 theme-accent-text flex-shrink-0" />
                  <span className="truncate">
                    <strong className="text-white">Must-Try:</strong>{" "}
                    {activePin.localDishes.slice(0, 2).join(", ")}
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
