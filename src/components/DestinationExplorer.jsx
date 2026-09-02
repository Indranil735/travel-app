import React, { useState, useMemo } from "react";
import { Search, SlidersHorizontal, MapPin, Sparkles, RotateCcw, Compass, ArrowUpDown } from "lucide-react";
import { DESTINATIONS, CONTINENTS, CATEGORIES } from "../data/destinations";
import DestinationCard from "./DestinationCard";
import { useTravel } from "../context/TravelContext";
import { calculateDistance } from "../services/locationService";

export default function DestinationExplorer({ initialQuery = "" }) {
  const { userLocation } = useTravel();
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedContinent, setSelectedContinent] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("curated"); // curated | distance | name

  // Filter & Sort
  const filteredDestinations = useMemo(() => {
    let list = [...DESTINATIONS];

    // 1. Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.country.toLowerCase().includes(q) ||
          d.overview.toLowerCase().includes(q) ||
          d.tags.some((t) => t.toLowerCase().includes(q)) ||
          d.famousPlaces.some((p) => p.name.toLowerCase().includes(q))
      );
    }

    // 2. Continent filter
    if (selectedContinent !== "All") {
      list = list.filter((d) => d.continent === selectedContinent);
    }

    // 3. Category filter
    if (selectedCategory !== "All") {
      list = list.filter((d) => d.category === selectedCategory);
    }

    // 4. Sort
    if (sortBy === "distance" && userLocation) {
      list.sort((a, b) => {
        const distA = calculateDistance(userLocation.lat, userLocation.lon, a.coordinates.lat, a.coordinates.lon) || 999999;
        const distB = calculateDistance(userLocation.lat, userLocation.lon, b.coordinates.lat, b.coordinates.lon) || 999999;
        return distA - distB;
      });
    } else if (sortBy === "name") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [searchQuery, selectedContinent, selectedCategory, sortBy, userLocation]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedContinent("All");
    setSelectedCategory("All");
    setSortBy("curated");
  };

  return (
    <section id="explorer-section" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-24">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-semibold text-[#E0A96D] uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Curated Sanctuary Portfolio</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Destination Explorer
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl font-light">
            Filter through breathtaking destinations worldwide. Each location offers live atmospheric weather readings, verified famous places, and custom itinerary generation.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-xs text-slate-400">
            Showing <strong className="text-white font-medium">{filteredDestinations.length}</strong> of {DESTINATIONS.length} sanctuaries
          </div>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="glass-panel rounded-2xl p-5 border border-white/10 shadow-xl mb-10 space-y-4">
        
        {/* Top Row: Search Input + Sort Selector */}
        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <div className="relative flex-grow w-full">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by city, country, landscape or keyword..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E0A96D]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-white text-xs"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative w-full sm:w-auto">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full sm:w-auto py-2.5 pl-3 pr-8 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#E0A96D] appearance-none cursor-pointer"
              >
                <option value="curated" className="bg-[#0B101A]">Sort: Curated Ranking</option>
                <option value="distance" className="bg-[#0B101A]">Sort: Closest to Your Location</option>
                <option value="name" className="bg-[#0B101A]">Sort: Alphabetical (A-Z)</option>
              </select>
              <ArrowUpDown className="absolute right-3 top-3 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
            </div>

            {(searchQuery || selectedContinent !== "All" || selectedCategory !== "All" || sortBy !== "curated") && (
              <button
                onClick={resetFilters}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors flex-shrink-0"
                title="Reset all filters"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Middle Row: Continent Filters */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/5">
          <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mr-2">
            Region:
          </span>
          {CONTINENTS.map((continent) => (
            <button
              key={continent}
              onClick={() => setSelectedContinent(continent)}
              className={`px-3 py-1 rounded-lg text-xs transition-all ${
                selectedContinent === continent
                  ? "bg-[#E0A96D] text-slate-950 font-semibold shadow-md"
                  : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {continent}
            </button>
          ))}
        </div>

        {/* Bottom Row: Category / Vibe Filters */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/5">
          <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mr-2">
            Experience:
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs transition-all ${
                selectedCategory === cat
                  ? "bg-slate-200 text-slate-950 font-semibold shadow-md"
                  : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Destination Grid */}
      {filteredDestinations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      ) : (
        /* Empty Results State (Requirement: What happens when things go wrong) */
        <div className="glass-panel rounded-2xl p-12 text-center border border-white/10 max-w-lg mx-auto">
          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 border border-white/10">
            <Search className="w-6 h-6 text-slate-400" />
          </div>
          <h3 className="font-serif text-xl font-bold text-white mb-2">No Destinations Found</h3>
          <p className="text-xs text-slate-400 mb-6 leading-relaxed">
            We couldn't find any destinations matching your current filter criteria. Try adjusting your search query or selecting a different region.
          </p>
          <button
            onClick={resetFilters}
            className="px-5 py-2.5 rounded-xl bg-[#E0A96D] text-slate-950 text-xs font-semibold hover:bg-[#D49857] transition-all inline-flex items-center gap-2"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All Filters</span>
          </button>
        </div>
      )}

    </section>
  );
}
