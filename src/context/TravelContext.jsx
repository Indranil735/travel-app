import React, { createContext, useContext, useState, useEffect } from "react";
import { requestBrowserLocation } from "../services/locationService";
import { DESTINATIONS } from "../data/destinations";

const TravelContext = createContext(null);
const VALID_DEST_IDS = new Set(DESTINATIONS.map((d) => d.id));
const DEFAULT_INDIA_FAVORITES = ["varanasi-kashi", "jaipur-rajasthan", "kerala-backwaters"];

export function TravelProvider({ children }) {
  // 1. User Location state
  const [userLocation, setUserLocation] = useState(() => {
    try {
      const saved = localStorage.getItem("terra_user_location");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [locationStatus, setLocationStatus] = useState("idle"); // idle | loading | success | denied | error
  const [locationError, setLocationError] = useState(null);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  // 2. Favorites state (auto-migrated to valid India destination IDs)
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("terra_favorites");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((id) => VALID_DEST_IDS.has(id));
          return valid.length > 0 ? valid : DEFAULT_INDIA_FAVORITES;
        }
      }
      return DEFAULT_INDIA_FAVORITES;
    } catch {
      return DEFAULT_INDIA_FAVORITES;
    }
  });

  // 3. Active AI Itinerary
  const [activeItinerary, setActiveItinerary] = useState(() => {
    try {
      const saved = localStorage.getItem("terra_itinerary");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // 4. Global AI Chat Drawer state
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatDestination, setChatDestination] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem("terra_favorites", JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  useEffect(() => {
    if (userLocation) {
      try {
        localStorage.setItem("terra_user_location", JSON.stringify(userLocation));
      } catch (e) {
        console.error(e);
      }
    }
  }, [userLocation]);

  useEffect(() => {
    if (activeItinerary) {
      try {
        localStorage.setItem("terra_itinerary", JSON.stringify(activeItinerary));
      } catch (e) {
        console.error(e);
      }
    }
  }, [activeItinerary]);

  const toggleFavorite = (destId) => {
    setFavorites((prev) =>
      prev.includes(destId) ? prev.filter((id) => id !== destId) : [...prev, destId]
    );
  };

  const isFavorite = (destId) => favorites.includes(destId);

  const requestLocation = async () => {
    setLocationStatus("loading");
    setLocationError(null);
    try {
      const loc = await requestBrowserLocation();
      setUserLocation(loc);
      setLocationStatus("success");
    } catch (err) {
      console.warn("Location permission not granted:", err.message);
      setLocationStatus("denied");
      setLocationError(err.message || "Location access was not granted");
    }
  };

  const setManualLocation = (cityObj) => {
    setUserLocation({
      name: cityObj.name,
      country: cityObj.country || "India",
      displayName: cityObj.displayName,
      lat: cityObj.lat,
      lon: cityObj.lon,
      isUserLocation: false
    });
    setLocationStatus("success");
    setLocationError(null);
    setIsLocationModalOpen(false);
  };

  const openChatForDestination = (destination) => {
    setChatDestination(destination);
    setIsChatOpen(true);
  };

  return (
    <TravelContext.Provider
      value={{
        userLocation,
        locationStatus,
        locationError,
        requestLocation,
        setManualLocation,
        isLocationModalOpen,
        setIsLocationModalOpen,
        favorites,
        toggleFavorite,
        isFavorite,
        activeItinerary,
        setActiveItinerary,
        isChatOpen,
        setIsChatOpen,
        chatDestination,
        setChatDestination,
        openChatForDestination,
      }}
    >
      {children}
    </TravelContext.Provider>
  );
}

export function useTravel() {
  const context = useContext(TravelContext);
  if (!context) {
    throw new Error("useTravel must be used within a TravelProvider");
  }
  return context;
}
