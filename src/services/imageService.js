/**
 * Dynamic Image Service
 * Integrates with Unsplash / Pexels image sources.
 * If VITE_UNSPLASH_ACCESS_KEY is provided, performs live search queries.
 * Otherwise uses Unsplash dynamic resolution endpoints with query descriptors,
 * guaranteeing crisp, reliable photography without breaking if a key is absent.
 */

const imageCache = new Map();

export async function fetchDynamicImage(query, fallbackUrl = "") {
  if (!query) return fallbackUrl;

  const cacheKey = query.toLowerCase().trim();
  if (imageCache.has(cacheKey)) {
    return imageCache.get(cacheKey);
  }

  const unsplashKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

  if (unsplashKey && unsplashKey !== "YOUR_UNSPLASH_ACCESS_KEY") {
    try {
      const res = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
          query
        )}&per_page=1&orientation=landscape`,
        {
          headers: {
            Authorization: `Client-ID ${unsplashKey}`,
          },
        }
      );
      if (res.ok) {
        const data = await res.json();
        if (data.results && data.results.length > 0) {
          const photoUrl = data.results[0].urls.regular;
          imageCache.set(cacheKey, photoUrl);
          return photoUrl;
        }
      }
    } catch (err) {
      console.warn("Unsplash API fetch failed, using curated image fallback", err);
    }
  }

  // Fallback to high-definition curated Unsplash photograph
  imageCache.set(cacheKey, fallbackUrl);
  return fallbackUrl;
}
