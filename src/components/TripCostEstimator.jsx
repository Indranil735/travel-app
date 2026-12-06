import React, { useState, useMemo } from "react";
import { IndianRupee, Users, Calendar, Train, Plane, Hotel, Utensils, Ticket, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { DESTINATIONS } from "../data/destinations";

const STAY_TIERS = [
  { id: "backpacker", label: "Backpacker / Zostel", mult: 0.55, desc: "Boutique hostels & homestays" },
  { id: "heritage", label: "Heritage Haveli", mult: 1.0, desc: "Curated 3-4 star local properties" },
  { id: "palace", label: "Royal Palace Luxury", mult: 2.4, desc: "5-star heritage resorts & suites" },
];

const TRANSIT_MODES = [
  { id: "train", label: "Vande Bharat / 2AC Rail", perPerson: 2400, icon: Train },
  { id: "flight", label: "Domestic Economy Flight", perPerson: 6800, icon: Plane },
];

export default function TripCostEstimator() {
  const [destId, setDestId] = useState(DESTINATIONS[0].id);
  const [travelers, setTravelers] = useState(2);
  const [days, setDays] = useState(4);
  const [stayTier, setStayTier] = useState("heritage");
  const [transitMode, setTransitMode] = useState("train");

  const selectedDest = DESTINATIONS.find((d) => d.id === destId) || DESTINATIONS[0];
  const tierObj = STAY_TIERS.find((t) => t.id === stayTier) || STAY_TIERS[1];
  const transitObj = TRANSIT_MODES.find((m) => m.id === transitMode) || TRANSIT_MODES[0];

  const breakdown = useMemo(() => {
    const base = selectedDest.dailyBudgetBase || 3500;
    const roomsNeeded = Math.ceil(travelers / 2);

    const stayPerNight = Math.round(base * 0.55 * tierObj.mult);
    const stayTotal = stayPerNight * roomsNeeded * days;

    const foodPerPersonDay = Math.round(750 * (tierObj.id === "palace" ? 1.8 : tierObj.id === "backpacker" ? 0.75 : 1));
    const foodTotal = foodPerPersonDay * travelers * days;

    const activitiesTotal = Math.round(650 * travelers * days);
    const intercityTransit = transitObj.perPerson * travelers * 2; // round-trip estimate

    const total = stayTotal + foodTotal + activitiesTotal + intercityTransit;
    const perPerson = Math.round(total / travelers);

    return {
      stayTotal,
      foodTotal,
      activitiesTotal,
      intercityTransit,
      total,
      perPerson,
    };
  }, [selectedDest, travelers, days, tierObj, transitObj]);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-left">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-semibold uppercase tracking-wider mb-3 theme-accent-text border theme-border">
            <IndianRupee className="w-3.5 h-3.5" />
            <span>Smart Bharat Budget Planner</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            India Trip Cost Estimator
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl font-light">
            Benchmark realistic daily expenses in Indian Rupees (₹ INR) across stays, Vande Bharat rail vs. domestic flights, monument tickets, and regional cuisine.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Controls (7 Cols) */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
          {/* Destination & Travelers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-2">
                Select Indian Destination
              </label>
              <select
                value={destId}
                onChange={(e) => setDestId(e.target.value)}
                className="w-full py-3 px-4 rounded-xl bg-white/5 border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)] cursor-pointer"
              >
                {DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.id} className="bg-[#0B101A] text-white">
                    {d.name} ({d.state})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 theme-accent-text" />
                  <span>Travelers</span>
                </label>
                <span className="text-xs font-bold theme-accent-text">{travelers} {travelers === 1 ? "Guest" : "Guests"}</span>
              </div>
              <input
                type="range"
                min="1"
                max="6"
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[var(--theme-accent)]"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1.5 font-mono">
                <span>Solo</span>
                <span>Couple</span>
                <span>Group (4)</span>
                <span>Family (6)</span>
              </div>
            </div>
          </div>

          {/* Duration Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 theme-accent-text" />
                <span>Trip Length</span>
              </label>
              <span className="text-xs font-bold theme-accent-text">{days} Nights / {days + 1} Days</span>
            </div>
            <input
              type="range"
              min="2"
              max="10"
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[var(--theme-accent)]"
            />
          </div>

          {/* Stay Tier */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-2.5">
              Accommodation Style
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {STAY_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setStayTier(tier.id)}
                  className={`p-3.5 rounded-2xl text-left border transition-all ${
                    stayTier === tier.id
                      ? "theme-badge shadow-md"
                      : "bg-white/5 border-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  <div className="font-semibold text-xs text-white mb-0.5">{tier.label}</div>
                  <div className="text-[11px] text-slate-400 leading-snug">{tier.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Intercity Transit */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-2.5">
              Preferred Round-Trip Transit
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TRANSIT_MODES.map((mode) => {
                const Icon = mode.icon;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setTransitMode(mode.id)}
                    className={`p-3.5 rounded-2xl text-left border transition-all flex items-center gap-3 ${
                      transitMode === mode.id
                        ? "theme-badge shadow-md"
                        : "bg-white/5 border-white/5 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    <Icon className="w-5 h-5 theme-accent-text flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-xs text-white">{mode.label}</div>
                      <div className="text-[11px] text-slate-400">~₹{mode.perPerson.toLocaleString("en-IN")} one-way avg</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Summary Breakdown (5 Cols) */}
        <div className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 border border-white/15 flex flex-col justify-between relative overflow-hidden shadow-2xl">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold block mb-1">
              Estimated Total ({travelers} {travelers === 1 ? "Person" : "People"} · {days} Nights)
            </span>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-serif text-4xl sm:text-5xl font-bold text-white">
                ₹{breakdown.total.toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-slate-400">INR</span>
            </div>
            <p className="text-xs theme-accent-text font-medium mb-6">
              ~₹{breakdown.perPerson.toLocaleString("en-IN")} per traveler all-inclusive
            </p>

            {/* Line Items */}
            <div className="space-y-3 py-4 border-y border-white/10 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-2">
                  <Hotel className="w-4 h-4 theme-accent-text" />
                  <span>{tierObj.label} Stays</span>
                </span>
                <span className="font-semibold text-white">₹{breakdown.stayTotal.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-2">
                  <Utensils className="w-4 h-4 theme-accent-text" />
                  <span>Thalis, Cafes & Chai</span>
                </span>
                <span className="font-semibold text-white">₹{breakdown.foodTotal.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-2">
                  <Ticket className="w-4 h-4 theme-accent-text" />
                  <span>Monument Entry & Local Cabs</span>
                </span>
                <span className="font-semibold text-white">₹{breakdown.activitiesTotal.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-2">
                  {transitMode === "train" ? (
                    <Train className="w-4 h-4 theme-accent-text" />
                  ) : (
                    <Plane className="w-4 h-4 theme-accent-text" />
                  )}
                  <span>Round-Trip {transitMode === "train" ? "Rail" : "Flights"}</span>
                </span>
                <span className="font-semibold text-white">₹{breakdown.intercityTransit.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>

          <div className="pt-6 space-y-3">
            <Link
              to={`/itinerary?destination=${selectedDest.id}`}
              className="w-full py-3.5 px-5 rounded-xl theme-accent-bg font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Build {days}-Day Plan for {selectedDest.name.split(" ")[0]}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-[10px] text-slate-500 text-center">
              Estimates calibrated for seasonal Indian hospitality & ASI monument tariffs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
