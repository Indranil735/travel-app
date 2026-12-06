/**
 * Location Awareness Service - India Edition
 * Handles browser geolocation, reverse geocoding, distance calculation (Haversine formula),
 * and manual city search tailored across Indian cities and states.
 */

const PRESET_INDIAN_CITIES = [
  { name: "New Delhi", country: "India", state: "Delhi", lat: 28.6139, lon: 77.2090 },
  { name: "Mumbai", country: "India", state: "Maharashtra", lat: 19.0760, lon: 72.8777 },
  { name: "Bengaluru", country: "India", state: "Karnataka", lat: 12.9716, lon: 77.5946 },
  { name: "Kolkata", country: "India", state: "West Bengal", lat: 22.5726, lon: 88.3639 },
  { name: "Chennai", country: "India", state: "Tamil Nadu", lat: 13.0827, lon: 80.2707 },
  { name: "Hyderabad", country: "India", state: "Telangana", lat: 17.3850, lon: 78.4867 },
  { name: "Pune", country: "India", state: "Maharashtra", lat: 18.5204, lon: 73.8567 },
  { name: "Ahmedabad", country: "India", state: "Gujarat", lat: 23.0225, lon: 72.5714 },
  { name: "Jaipur", country: "India", state: "Rajasthan", lat: 26.9124, lon: 75.7873 },
  { name: "Kochi", country: "India", state: "Kerala", lat: 9.9312, lon: 76.2673 },
  { name: "Chandigarh", country: "India", state: "Punjab/Haryana", lat: 30.7333, lon: 76.7794 },
  { name: "Lucknow", country: "India", state: "Uttar Pradesh", lat: 26.8467, lon: 80.9462 },
  { name: "Varanasi", country: "India", state: "Uttar Pradesh", lat: 25.3176, lon: 82.9739 },
  { name: "Guwahati", country: "India", state: "Assam", lat: 26.1445, lon: 91.7362 },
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
 * Format distance in human-friendly string (km)
 */
export function formatDistance(km) {
  if (km === null || km === undefined) return null;
  if (km < 15) return "Nearby you";
  return `${km.toLocaleString()} km from you`;
}

/**
 * Reverse geocode latitude and longitude to City / State / Country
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
        "India";
      const state = data.address?.state || "";
      const country = data.address?.country || "India";
      return {
        name: city,
        state: state,
        country: country,
        displayName: state ? `${city}, ${state}` : `${city}, ${country}`,
        lat,
        lon
      };
    }
  } catch (err) {
    console.warn("Reverse geocode failed:", err);
  }

  return {
    name: "Detected Location",
    state: "",
    country: "India",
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
 * Search Indian cities (via Nominatim + Preset Indian cities)
 */
export async function searchCities(query) {
  if (!query || query.trim().length < 2) return [];
  const q = query.toLowerCase().trim();

  // 1. Check matching presets first
  const matchedPresets = PRESET_INDIAN_CITIES.filter(
    (c) => c.name.toLowerCase().includes(q) || (c.state && c.state.toLowerCase().includes(q))
  );

  // 2. Fetch live geocoding results
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&q=${encodeURIComponent(query)}&limit=6&addressdetails=1`,
      { headers: { "Accept-Language": "en" } }
    );
    if (res.ok) {
      const data = await res.json();
      const liveResults = data.map((item) => ({
        name: item.address?.city || item.address?.town || item.display_name.split(",")[0],
        state: item.address?.state || "",
        country: "India",
        displayName: item.display_name.split(",").slice(0, 3).join(","),
        lat: parseFloat(item.lat),
        lon: parseFloat(item.lon)
      }));

      const combined = [...liveResults];
      for (const p of matchedPresets) {
        if (!combined.some((c) => c.name.toLowerCase() === p.name.toLowerCase())) {
          combined.push({
            ...p,
            displayName: `${p.name}, ${p.state}`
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
    displayName: `${p.name}, ${p.state}`
  }));
}
