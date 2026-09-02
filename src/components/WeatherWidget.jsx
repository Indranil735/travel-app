import React, { useState, useEffect } from "react";
import {
  Sun,
  Cloud,
  CloudSun,
  CloudRain,
  Snowflake,
  CloudLightning,
  CloudFog,
  Wind,
  Droplets,
  Thermometer,
  Calendar,
  Radio
} from "lucide-react";
import { getLiveWeather } from "../services/weatherService";

export default function WeatherWidget({ coordinates, locationName }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [unit, setUnit] = useState("C"); // 'C' | 'F'

  useEffect(() => {
    let active = true;
    async function fetchWeather() {
      if (!coordinates?.lat || !coordinates?.lon) return;
      setLoading(true);
      try {
        const data = await getLiveWeather(coordinates.lat, coordinates.lon, locationName);
        if (active) {
          setWeather(data);
          setLoading(false);
        }
      } catch (err) {
        if (active) setLoading(false);
      }
    }
    fetchWeather();
    return () => {
      active = false;
    };
  }, [coordinates, locationName]);

  const convertTemp = (tempC) => {
    if (tempC === null || tempC === undefined) return "--";
    if (unit === "F") {
      return Math.round((tempC * 9) / 5 + 32);
    }
    return tempC;
  };

  const getConditionIcon = (condition = "") => {
    const c = condition.toLowerCase();
    if (c.includes("rain") || c.includes("drizzle")) return <CloudRain className="w-8 h-8 text-sky-400" />;
    if (c.includes("snow")) return <Snowflake className="w-8 h-8 text-cyan-300" />;
    if (c.includes("thunder")) return <CloudLightning className="w-8 h-8 text-amber-400" />;
    if (c.includes("fog") || c.includes("mist")) return <CloudFog className="w-8 h-8 text-slate-400" />;
    if (c.includes("partly") || c.includes("scattered")) return <CloudSun className="w-8 h-8 text-amber-300" />;
    if (c.includes("cloud") || c.includes("overcast")) return <Cloud className="w-8 h-8 text-slate-300" />;
    return <Sun className="w-8 h-8 text-amber-400 animate-pulse" />;
  };

  if (loading) {
    return (
      <div className="glass-panel rounded-2xl p-6 border border-white/10 animate-pulse">
        <div className="h-6 w-36 bg-white/10 rounded mb-4" />
        <div className="h-16 w-24 bg-white/10 rounded mb-4" />
        <div className="grid grid-cols-3 gap-3">
          <div className="h-12 bg-white/5 rounded" />
          <div className="h-12 bg-white/5 rounded" />
          <div className="h-12 bg-white/5 rounded" />
        </div>
      </div>
    );
  }

  if (!weather) return null;

  return (
    <div className="glass-panel rounded-2xl p-6 border border-white/10 text-left relative overflow-hidden shadow-xl">
      
      {/* Background soft radial glow */}
      <div className="absolute -top-16 -right-16 w-36 h-36 bg-[#E0A96D]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header with Live Status & Unit Switcher */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-[10px] font-semibold text-emerald-300">
            <Radio className="w-2.5 h-2.5 animate-pulse" />
            <span>{weather.source || "Live Real-Time"}</span>
          </div>
          <span className="text-xs text-slate-400">Current Climate</span>
        </div>

        {/* C / F Unit Toggle */}
        <div className="flex items-center rounded-lg bg-white/5 p-0.5 border border-white/10 text-[11px] font-semibold">
          <button
            onClick={() => setUnit("C")}
            className={`px-2 py-0.5 rounded ${unit === "C" ? "bg-[#E0A96D] text-slate-950 shadow" : "text-slate-400 hover:text-white"}`}
          >
            °C
          </button>
          <button
            onClick={() => setUnit("F")}
            className={`px-2 py-0.5 rounded ${unit === "F" ? "bg-[#E0A96D] text-slate-950 shadow" : "text-slate-400 hover:text-white"}`}
          >
            °F
          </button>
        </div>
      </div>

      {/* Main Temperature & Condition Display */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="font-serif text-5xl sm:text-6xl font-bold text-white tracking-tight">
              {convertTemp(weather.temp)}°
            </span>
            <span className="text-xl font-light text-slate-400">{unit}</span>
          </div>
          <p className="text-sm font-medium text-slate-200 mt-1 capitalize">
            {weather.description || weather.condition}
          </p>
          <p className="text-xs text-slate-400">
            Feels like {convertTemp(weather.feelsLike)}°{unit}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
          {getConditionIcon(weather.condition)}
        </div>
      </div>

      {/* Secondary Metrics Bar */}
      <div className="grid grid-cols-2 gap-3 py-3 px-4 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 mb-6">
        <div className="flex items-center gap-2">
          <Droplets className="w-4 h-4 text-sky-400" />
          <div>
            <span className="text-[10px] uppercase text-slate-500 block">Humidity</span>
            <span className="font-semibold text-white">{weather.humidity}%</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Wind className="w-4 h-4 text-[#E0A96D]" />
          <div>
            <span className="text-[10px] uppercase text-slate-500 block">Wind Speed</span>
            <span className="font-semibold text-white">{weather.windSpeed} km/h</span>
          </div>
        </div>
      </div>

      {/* 5-Day Forecast Strip */}
      {weather.forecast && weather.forecast.length > 0 && (
        <div>
          <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-2">
            <Calendar className="w-3.5 h-3.5 text-[#E0A96D]" />
            <span>Upcoming Outlook</span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {weather.forecast.slice(0, 4).map((f, i) => (
              <div
                key={i}
                className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-center flex flex-col items-center justify-between text-xs"
              >
                <span className="text-[10px] text-slate-400 uppercase font-medium">{f.day}</span>
                <div className="my-1.5 scale-75 origin-center">
                  {getConditionIcon(f.condition)}
                </div>
                <span className="font-semibold text-white text-[11px]">
                  {f.high !== undefined ? `${convertTemp(f.high)}°` : `${convertTemp(f.temp)}°`}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
