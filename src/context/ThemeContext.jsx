import React, { createContext, useContext, useState, useEffect } from "react";

export const THEMES = {
  rajputana: {
    id: "rajputana",
    name: "Royal Rajputana",
    tagline: "Amber Gold & Midnight Palaces",
    icon: "👑",
    accent: "#E0A96D",
    accentHover: "#CCA162",
    accentGlow: "rgba(224, 169, 109, 0.25)",
    badgeBg: "rgba(224, 169, 109, 0.15)",
    textColor: "text-[#E0A96D]",
    borderColor: "border-[#E0A96D]/30",
  },
  terracotta: {
    id: "terracotta",
    name: "Vedic Terracotta",
    tagline: "Spiced Ochre, Clay & Sandstone",
    icon: "🪔",
    accent: "#E07A5F",
    accentHover: "#C8644A",
    accentGlow: "rgba(224, 122, 95, 0.25)",
    badgeBg: "rgba(224, 122, 95, 0.15)",
    textColor: "text-[#E07A5F]",
    borderColor: "border-[#E07A5F]/30",
  },
  monsoon: {
    id: "monsoon",
    name: "Monsoon Backwaters",
    tagline: "Kerala Emerald & Lotus Jade",
    icon: "🌴",
    accent: "#10B981",
    accentHover: "#059669",
    accentGlow: "rgba(16, 185, 129, 0.25)",
    badgeBg: "rgba(16, 185, 129, 0.15)",
    textColor: "text-[#10B981]",
    borderColor: "border-[#10B981]/30",
  },
  himalayan: {
    id: "himalayan",
    name: "Himalayan Indigo",
    tagline: "Alpine Mist & Glacial Cyan",
    icon: "🏔️",
    accent: "#38BDF8",
    accentHover: "#0284C7",
    accentGlow: "rgba(56, 189, 248, 0.25)",
    badgeBg: "rgba(56, 189, 248, 0.15)",
    textColor: "text-[#38BDF8]",
    borderColor: "border-[#38BDF8]/30",
  },
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [currentThemeId, setCurrentThemeId] = useState(() => {
    try {
      const saved = localStorage.getItem("terra_theme");
      return saved && THEMES[saved] ? saved : "rajputana";
    } catch {
      return "rajputana";
    }
  });

  const activeTheme = THEMES[currentThemeId] || THEMES.rajputana;

  useEffect(() => {
    try {
      localStorage.setItem("terra_theme", currentThemeId);
    } catch (e) {
      console.error(e);
    }

    // Apply CSS custom variables to document root
    const root = document.documentElement;
    root.style.setProperty("--theme-accent", activeTheme.accent);
    root.style.setProperty("--theme-accent-hover", activeTheme.accentHover);
    root.style.setProperty("--theme-accent-glow", activeTheme.accentGlow);
    root.style.setProperty("--theme-badge-bg", activeTheme.badgeBg);
  }, [currentThemeId, activeTheme]);

  return (
    <ThemeContext.Provider
      value={{
        activeTheme,
        currentThemeId,
        setTheme: setCurrentThemeId,
        allThemes: Object.values(THEMES),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
