/**
 * Location Awareness Service
 * Handles browser geolocation, reverse geocoding, distance calculation (Haversine formula),
 * and manual city search for users who deny permission or explore from elsewhere.
 */

const PRESET_CITIES = [
  { name: "New York", country: "United States", lat: 40.7128, lon: -74.0060 },
  { name: "London", country: "United Kingdom", lat: 51.5074, lon: -0.1278 },
  { name: "Tokyo", country: "Japan", lat: 35.6762, lon: 139.6503 },
  { name: "Paris", country: "France", lat: 48.8566, lon: 2.3522 },
  { name: "Sydney", country: "Australia", lat: -33.8688, lon: 151.2093 },
  { name: "San Francisco", country: "United States", lat: 37.7749, lon: -122.4194 },
  { name: "Berlin", country: "Germany", lat: 52.5200, lon: 13.4050 },
  { name: "Singapore", country: "Singapore", lat: 1.3521, lon: 103.8198 },
  { name: "Dubai", country: "United Arab Emirates", lat: 25.2048, lon: 55.2708 },
  { name: "Toronto", country: "Canada", lat: 43.6532, lon: -79.3832 },
  { name: "Bengaluru", country: "India", lat: 12.9716, lon: 77.5946 },
  { name: "Mumbai", country: "India", lat: 19.0760, lon: 72.8777 },
  { name: "Delhi", country: "India", lat: 28.6139, lon: 77.2090 },
  { name: "São Paulo", country: "Brazil", lat: -23.5505, lon: -46.6333 },
];

/**
 * Calculate great-circle distance between two points in kilometers (Haversine formula)
 */
export function calculateDistance(lat1, lon1, lat2, lon2) {
  if (!lat1 || !lon1 || !lat2 || !lon2) return null;
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

/**
 * Format distance in human-friendly string (km or mi)
 */
export function formatDistance(km) {
  if (km === null || km === undefined) return null;
  if (km < 10) return "Near you";
  return `${km.toLocaleString()} km away`;
}

/**
 * Reverse geocode latitude and longitude to City / Country
 */
export async function reverseGeocode(lat, lon) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`,
      { headers: { "Accept-Language": "en" } }
    );
    if (res.ok) {
      const data = await res.json();
      const city =
        data.address?.city ||
        data.address?.town ||
        data.address?.village ||
        data.address?.state_district ||
        data.address?.state ||
        "Your Location";
      const country = data.address?.country || "";
      return {
        name: city,
        country: country,
        displayName: country ? `${city}, ${country}` : city,
        lat,
        lon
      };
    }
  } catch (err) {
    console.warn("Reverse geocode failed:", err);
  }

  return {
    name: "Detected Location",
    country: "",
    displayName: "Current Location",
    lat,
    lon
  };
}

/**
 * Request user's location via browser Geolocation API
 */
export function requestBrowserLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by your browser"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const details = await reverseGeocode(latitude, longitude);
        resolve({
          ...details,
          lat: latitude,
          lon: longitude,
          isUserLocation: true
        });
      },
      (error) => {
        let message = "Location access denied";
        if (error.code === error.POSITION_UNAVAILABLE) message = "Location information unavailable";
        if (error.code === error.TIMEOUT) message = "Location request timed out";
        reject(new Error(message));
      },
      { timeout: 10000, enableHighAccuracy: false }
    );
  });
}

/**
 * Search cities worldwide (via Nominatim + Preset fallbacks)
 */
export async function searchCities(query) {
  if (!query || query.trim().length < 2) return [];
  const q = query.toLowerCase().trim();

  // 1. Check matching presets first
  const matchedPresets = PRESET_CITIES.filter(
    (c) => c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)
  );

  // 2. Fetch live geocoding results
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`,
      { headers: { "Accept-Language": "en" } }
    );
    if (res.ok) {
      const data = await res.json();
      const liveResults = data.map((item) => ({
        name: item.address?.city || item.address?.town || item.display_name.split(",")[0],
        country: item.address?.country || "",
        displayName: item.display_name,
        lat: parseFloat(item.lat),
        lon: parseFloat(item.lon)
      }));

      // Combine and deduplicate
      const combined = [...liveResults];
      for (const p of matchedPresets) {
        if (!combined.some((c) => c.name.toLowerCase() === p.name.toLowerCase())) {
          combined.push({
            ...p,
            displayName: `${p.name}, ${p.country}`
          });
        }
      }
      return combined.slice(0, 6);
    }
  } catch (err) {
    console.warn("Geocoding search failed, using presets", err);
  }

  return matchedPresets.map((p) => ({
    ...p,
    displayName: `${p.name}, ${p.country}`
  }));
}
