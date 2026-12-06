import React, { useState } from "react";
import { Calendar, Sparkles, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const FESTIVALS = [
  {
    name: "Dev Deepawali (Festival of Lights)",
    destinationId: "varanasi-kashi",
    location: "Varanasi, Uttar Pradesh",
    month: "November (Kartik Purnima)",
    tagline: "One million earthen lamps (diyas) illuminating the holy Ganga riverfront",
    description: "Celebrated fifteen days after Diwali, all 84 ghats of Varanasi are bathed in the golden light of over one million clay lamps, believed to be the night gods descend from heaven to bathe in the Ganga.",
    insiderTip: "Book a boat 2 months in advance; the river is completely packed with thousands of spectators watching the celestial reflections."
  },
  {
    name: "Pushkar Camel Fair & Desert Carnival",
    destinationId: "jaipur-rajasthan",
    location: "Pushkar & Jaipur, Rajasthan",
    month: "Late October / November",
    tagline: "Fifty thousand decorated camels, desert musicians, and sacred lake dip",
    description: "One of the world's largest camel and livestock fairs. Sand dunes transform into a vibrant carnival with turbans, mustache competitions, folk dance, and hot air ballooning over desert temples.",
    insiderTip: "Arrive 3 days prior to the official opening date to watch pastoral Raika herders arriving with camel caravans across the dunes."
  },
  {
    name: "Durga Puja & Carnival (UNESCO Heritage)",
    destinationId: "kolkata-bengal",
    location: "Kolkata, West Bengal",
    month: "September / October (Sharad Utsav)",
    tagline: "World's grandest public art exhibition and carnival across 3,000 pandals",
    description: "Inscribed on UNESCO's Representative List of Intangible Cultural Heritage. The entire metropolis transforms into a 24-hour illuminated open-air art installation with temporary temples (pandals) crafted from eco-materials.",
    insiderTip: "Pandal-hop between 1:00 AM and 5:00 AM on midnight walks to enjoy the awe-inspiring architecture without daytime queues."
  },
  {
    name: "Nehru Trophy Snake Boat Race (Vallam Kali)",
    destinationId: "kerala-backwaters",
    location: "Alleppey (Punnamada Lake), Kerala",
    month: "August (Second Saturday)",
    tagline: "Chundam Vallams with 100 oarsmen slicing through backwater spray",
    description: "A high-octane 1.4-kilometer sprint of traditional snake boats (Chundam Vallams) spanning 30 to 35 meters in length, rowed in synchronized rhythm to the cadence of Vanchipattu (boat songs).",
    insiderTip: "Purchase VIP pavilion tickets directly from the district tourism office in Alleppey for covered grandstand seating."
  },
  {
    name: "Hemis & Ladakh Monastery Festival",
    destinationId: "ladakh-himalayas",
    location: "Hemis Gompa, Ladakh",
    month: "June / July",
    tagline: "Mystic Cham sacred mask dances celebrating Guru Padmasambhava",
    description: "Monks in elaborate brocade robes and hand-carved painted masks enact the triumph of wisdom over ignorance to the deep drone of long Tibetan brass horns (dungchen) in the monastery courtyard.",
    insiderTip: "Secure a shaded courtyard seat early in the morning and carry a sun hat, as high altitude UV rays are very intense."
  }
];

export default function FestivalCalendar() {
  const [activeTab, setActiveTab] = useState(0);

  const selectedFest = FESTIVALS[activeTab];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-left">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-semibold uppercase tracking-wider mb-3 theme-accent-text border theme-border">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Living Traditions & Seasons</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Indian Cultural & Festival Calendar
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl font-light">
            Plan your travel journey to coincide with India's most extraordinary spectacles—from million-lamp ghat aartis to high-altitude Tibetan sacred mask dances.
          </p>
        </div>
      </div>

      {/* Interactive Festival Showcase */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl relative overflow-hidden">
        
        {/* Festival Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-white/10 scrollbar-none">
          {FESTIVALS.map((fest, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                activeTab === idx
                  ? "theme-accent-bg font-bold shadow-lg"
                  : "bg-white/5 border-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span>{fest.name.split("(")[0]}</span>
            </button>
          ))}
        </div>

        {/* Active Festival Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full theme-badge text-xs font-bold uppercase tracking-wider">
                {selectedFest.month}
              </span>
              <span className="px-3 py-1 rounded-full glass-panel text-xs text-slate-300 font-medium flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 theme-accent-text" />
                {selectedFest.location}
              </span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              {selectedFest.name}
            </h3>

            <p className="text-sm sm:text-base theme-accent-text font-serif italic">
              "{selectedFest.tagline}"
            </p>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
              {selectedFest.description}
            </p>

            {/* Insider Secret Callout */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-200">
              <strong className="text-amber-300 block mb-1 uppercase tracking-wider text-[10px]">
                Traveler's Field Note
              </strong>
              <p className="font-light leading-relaxed">{selectedFest.insiderTip}</p>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-center justify-center p-6 rounded-2xl bg-white/5 border border-white/10 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#E0A96D]/15 border border-[#E0A96D]/30 flex items-center justify-center">
              <Calendar className="w-7 h-7 theme-accent-text" />
            </div>
            <div>
              <span className="text-[10px] uppercase text-slate-400 font-semibold tracking-wider block">
                Destination
              </span>
              <h4 className="font-serif text-xl font-bold text-white mt-0.5">
                {selectedFest.location.split(",")[0]}
              </h4>
            </div>
            <Link
              to={`/destination/${selectedFest.destinationId}`}
              className="w-full py-3 px-4 rounded-xl theme-accent-bg text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md"
            >
              <span>Explore {selectedFest.location.split(",")[0]}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>

      </div>

    </section>
  );
}
