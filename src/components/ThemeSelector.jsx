import React, { useState, useRef, useEffect } from "react";
import { Palette, Check } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function ThemeSelector() {
  const { activeTheme, currentThemeId, setTheme, allThemes } = useTheme();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel-light text-xs font-medium text-slate-200 hover:border-white/20 transition-all border border-white/10"
        title="Change Visual Theme & Aesthetic"
        aria-label="Theme selector"
      >
        <span className="text-sm">{activeTheme.icon}</span>
        <span className="hidden lg:inline text-xs font-semibold">{activeTheme.name.split(" ")[1] || activeTheme.name}</span>
        <span
          className="w-2 h-2 rounded-full inline-block ml-0.5"
          style={{ backgroundColor: activeTheme.accent }}
        />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 glass-dropdown rounded-2xl p-2.5 shadow-2xl border border-white/15 z-50 animate-fade-in text-left">
          <div className="px-3 py-1.5 border-b border-white/10 mb-1 flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1">
              <Palette className="w-3 h-3" /> Cultural Aesthetics
            </span>
            <span className="text-[9px] text-slate-500 font-mono">India Edition</span>
          </div>

          <div className="space-y-1">
            {allThemes.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setTheme(t.id);
                  setOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl flex items-center justify-between transition-all text-xs ${
                  currentThemeId === t.id
                    ? "bg-white/10 text-white font-semibold"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-base">{t.icon}</span>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-medium text-white">{t.name}</span>
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: t.accent }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 block line-clamp-1">
                      {t.tagline}
                    </span>
                  </div>
                </div>
                {currentThemeId === t.id && (
                  <Check className="w-3.5 h-3.5 text-white flex-shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
