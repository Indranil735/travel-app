import React from "react";
import { Link } from "react-router-dom";
import { Route, Clock, IndianRupee, ArrowRight, Sparkles, MapPin } from "lucide-react";

const CIRCUITS = [
  {
    id: "golden-triangle",
    title: "The Royal Golden Triangle",
    duration: "5 - 6 Days",
    budget: "₹24,000 - ₹48,000",
    season: "Oct – Mar",
    vibe: "Mughal Marvels & Rajput Palaces",
    stops: [
      { label: "New Delhi", destId: null },
      { label: "Agra (Taj Mahal)", destId: "agra-uttarpradesh" },
      { label: "Jaipur (Pink City)", destId: "jaipur-rajasthan" },
      { label: "Udaipur Extension", destId: "udaipur-rajasthan" },
    ],
    primaryDestId: "jaipur-rajasthan",
    summary: "India's quintessential heritage corridor linking marble Mughal masterpieces with pink sandstone forts and royal Aravalli lake palaces."
  },
  {
    id: "sacred-ganga",
    title: "Sacred Ganga Spiritual Trail",
    duration: "5 Days",
    budget: "₹15,000 - ₹32,000",
    season: "Sep – Apr",
    vibe: "Himalayan Yoga & Eternal Ghats",
    stops: [
      { label: "Rishikesh", destId: "rishikesh-uttarakhand" },
      { label: "Varanasi (Kashi)", destId: "varanasi-kashi" },
      { label: "Sarnath", destId: "varanasi-kashi" },
    ],
    primaryDestId: "varanasi-kashi",
    summary: "Trace the sacred River Ganga from tranquil Himalayan meditation ashrams in Rishikesh to dusk Maha Aarti along ancient Kashi ghats."
  },
  {
    id: "deccan-coastal",
    title: "Southern Heritage & Backwaters",
    duration: "7 - 8 Days",
    budget: "₹28,000 - ₹58,000",
    season: "Oct – Feb",
    vibe: "Boulders, Beaches & Lagoons",
    stops: [
      { label: "Hampi Ruins", destId: "hampi-karnataka" },
      { label: "Goa Shores", destId: "goa-coastal" },
      { label: "Kerala Backwaters", destId: "kerala-backwaters" },
    ],
    primaryDestId: "kerala-backwaters",
    summary: "Journey from Vijayanagara granite empires and Konkan Portuguese quarters down to emerald kettuvallam houseboats and Munnar tea hills."
  },
  {
    id: "east-clouds",
    title: "Bengal to the Abode of Clouds",
    duration: "6 Days",
    budget: "₹22,000 - ₹45,000",
    season: "Oct – May",
    vibe: "Colonial Culture & Living Root Bridges",
    stops: [
      { label: "Kolkata", destId: "kolkata-bengal" },
      { label: "Shillong & Cherrapunji", destId: "meghalaya-northeast" },
      { label: "Nongriat Root Bridges", destId: "meghalaya-northeast" },
    ],
    primaryDestId: "meghalaya-northeast",
    summary: "Combine Kolkata's literary cafes and Victoria Memorial with Meghalaya's 340m waterfalls and Khasi bio-engineered root bridges."
  }
];

export default function IndiaCircuits() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-left">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-semibold uppercase tracking-wider mb-3 theme-accent-text border theme-border">
            <Route className="w-3.5 h-3.5" />
            <span>Curated Multi-City Routes</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Signature Indian Travel Circuits
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl font-light">
            Classic multi-destination routes curated like top Indian expedition planners—click any stop to explore or craft its day-by-day itinerary.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CIRCUITS.map((circuit) => (
          <div
            key={circuit.id}
            className="glass-panel rounded-3xl p-6 sm:p-7 border border-white/10 hover:border-[var(--theme-accent-glow)] transition-all flex flex-col justify-between space-y-5 shadow-xl"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full theme-badge text-[11px] font-semibold">
                  {circuit.vibe}
                </span>
                <span className="text-xs text-slate-400 font-mono">Best: {circuit.season}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {circuit.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                {circuit.summary}
              </p>

              {/* Interactive Route Stops Stepper */}
              <div className="flex flex-wrap items-center gap-2 py-3 border-y border-white/10">
                {circuit.stops.map((stop, idx) => (
                  <React.Fragment key={stop.label}>
                    {stop.destId ? (
                      <Link
                        to={`/destination/${stop.destId}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-xs text-white transition-colors"
                      >
                        <MapPin className="w-3 h-3 theme-accent-text" />
                        <span>{stop.label}</span>
                      </Link>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-xs text-slate-300">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        <span>{stop.label}</span>
                      </span>
                    )}
                    {idx < circuit.stops.length - 1 && (
                      <ArrowRight className="w-3 h-3 text-slate-500 flex-shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-4 text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 theme-accent-text" />
                  <strong>{circuit.duration}</strong>
                </span>
                <span className="flex items-center gap-1.5">
                  <IndianRupee className="w-3.5 h-3.5 theme-accent-text" />
                  <strong>{circuit.budget}</strong>
                </span>
              </div>

              <Link
                to={`/itinerary?destination=${circuit.primaryDestId}`}
                className="px-4 py-2 rounded-xl theme-accent-bg text-xs font-bold inline-flex items-center gap-1.5 transition-all shadow-md"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Plan This Circuit</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
