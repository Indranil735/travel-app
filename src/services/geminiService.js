/**
 * Google Gemini AI Travel Assistant & Structured Itinerary Service
 * Implements:
 * 1. Conversational Chatbot (Requirement 07): Answers "how long to spend", "what to see", "when to go".
 * 2. Day-by-Day Itinerary Planner (Requirement 08): Generates structured multi-day itineraries
 *    rendered cleanly as interactive day-by-day cards instead of raw chat blocks.
 * 3. Resilient Fallback Engine: Provides rich, intelligent local responses if no API key is supplied.
 */

const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

/**
 * Ask conversational questions to Gemini
 */
export async function askGeminiChat(messages, destinationContext = null) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  const userLatest = messages[messages.length - 1]?.content || "";

  // If API key is available, call Gemini 1.5 Flash
  if (apiKey && apiKey !== "YOUR_GEMINI_API_KEY") {
    try {
      const systemContext = `You are TERRA's elite AI Travel Concierge. You provide thoughtful, sophisticated, and practical travel insights. 
${destinationContext ? `The visitor is currently exploring: ${destinationContext.name}, ${destinationContext.country}. Overview: ${destinationContext.overview}. Best season: ${destinationContext.bestSeason}. Currency: ${destinationContext.currency}. Famous places: ${destinationContext.famousPlaces?.map(p => p.name).join(", ")}.` : "Help the traveler explore destinations, choose where to go, and plan their journeys."}
Keep answers engaging, well-formatted with markdown bullet points, restrained, and direct. Focus on how long to spend, what to see, when to visit, culinary highlights, and insider cultural etiquette.`;

      const contents = [
        { role: "user", parts: [{ text: `${systemContext}\n\nVisitor Question: ${userLatest}` }] }
      ];

      const res = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 800,
          }
        })
      });

      if (res.ok) {
        const data = await res.json();
        const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (responseText) {
          return { text: responseText, source: "Google Gemini 1.5" };
        }
      }
    } catch (err) {
      console.warn("Gemini API call error, falling back to intelligent assistant engine", err);
    }
  }

  // Context-aware fallback response engine
  const destName = destinationContext?.name || "this destination";
  const lowerQ = userLatest.toLowerCase();

  let fallbackReply = "";

  if (lowerQ.includes("how long") || lowerQ.includes("duration") || lowerQ.includes("days")) {
    fallbackReply = `### Recommended Duration for **${destName}**

To truly absorb the rhythm and cultural depth of **${destName}**, we recommend:

* **Ideal Stay**: **4 to 6 full days** gives you ample time to discover iconic landmarks without feeling rushed.
* **Express Highlights**: **3 days** is sufficient to visit the primary highlights (such as ${destinationContext?.famousPlaces?.[0]?.name || "the historic center"} and ${destinationContext?.famousPlaces?.[1]?.name || "the local markets"}).
* **Slow Travel & Day Trips**: **7+ days** allows you to branch into surrounding valleys, nearby villages, and hidden culinary spots.

> *Concierge Tip:* Schedule major sights during early mornings (before 8:30 AM) and reserve late afternoons for unscripted wandering.`;
  } else if (lowerQ.includes("when to go") || lowerQ.includes("season") || lowerQ.includes("weather") || lowerQ.includes("month")) {
    fallbackReply = `### Best Season to Visit **${destName}**

* **Peak Window**: **${destinationContext?.bestSeason || "Spring & Autumn"}** offers the most comfortable temperatures and vibrant landscapes.
* **Atmosphere**: You'll enjoy crisp daylight, pleasant evenings for walking, and optimal lighting for photography.
* **Shoulder Season Advantage**: Visiting slightly outside peak holidays means significantly fewer crowds at ${destinationContext?.famousPlaces?.[0]?.name || "major attractions"} and more attentive local hospitality.`;
  } else if (lowerQ.includes("what to see") || lowerQ.includes("must see") || lowerQ.includes("places") || lowerQ.includes("attractions")) {
    const places = destinationContext?.famousPlaces || [];
    fallbackReply = `### Essential Sights in **${destName}**

Here are the top curated places you cannot miss:

${places.map((p, i) => `**${i + 1}. ${p.name}**  
*${p.tagline}*  
* **Why go**: ${p.description}  
* **Insider Tip**: ${p.insiderTip}  
* **Time to allocate**: ${p.recommendedDuration}
`).join("\n")}
`;
  } else if (lowerQ.includes("eat") || lowerQ.includes("food") || lowerQ.includes("dining") || lowerQ.includes("restaurant")) {
    fallbackReply = `### Culinary Discoveries in **${destName}**

Tasting the local gastronomic heritage is central to experiencing ${destName}:

* **Specialties to Seek Out**: Authentic local delicacies prepared with seasonal ingredients, roadside specialties, and family-run taverns.
* **Dining Etiquette**: ${destinationContext?.language === "Japanese" ? "Remember not to leave chopsticks standing upright in rice, and slurping noodles is a compliment to the chef!" : "Reservations for dinner are strongly recommended, especially for sunset seating."}
* **Beverages**: Sample regional wines or artisanal beverages native to the region.`;
  } else {
    fallbackReply = `### Welcome to ${destName}

**${destName}** (${destinationContext?.country || "World"}) is ${destinationContext?.tagline?.toLowerCase() || "a captivating destination"}.

* **Currency**: ${destinationContext?.currency || "Local currency"}
* **Language**: ${destinationContext?.language || "Official language"}
* **Best Season**: ${destinationContext?.bestSeason || "Spring & Autumn"}

You can ask me:
1. *"How long should I spend here?"*
2. *"What are the absolute must-see places?"*
3. *"When is the best time to visit?"*
4. *"Can you plan my 3-day itinerary?"*`;
  }

  return { text: fallbackReply, source: "TERRA Concierge Engine" };
}

/**
 * Generate Structured Day-by-Day Itinerary (Requirement 08)
 * Returns a JSON object structured day-by-day, morning/afternoon/evening,
 * ready to render into an editorial timeline component.
 */
export async function generateStructuredItinerary({
  destination,
  days = 3,
  style = "Balanced Cultural",
  pace = "Moderate",
  budget = "Comfortable"
}) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (apiKey && apiKey !== "YOUR_GEMINI_API_KEY") {
    try {
      const prompt = `You are a world-class travel curator. Create a structured day-by-day itinerary for ${days} days in ${destination.name}, ${destination.country}.
Travel Style: ${style}. Pace: ${pace}. Budget tier: ${budget}.
Attractions available in ${destination.name}: ${destination.famousPlaces?.map(p => p.name).join(", ")}.

CRITICAL: Output ONLY a valid JSON object matching this exact schema, without markdown code fences or backticks:
{
  "tripTitle": "${days}-Day ${style} Expedition in ${destination.name}",
  "summary": "2-3 sentence evocative summary of the trip.",
  "estimatedDailyBudget": "$150 - $220 USD per person",
  "packingHighlights": ["Comfortable walking footwear", "Light layers", "Universal power adapter"],
  "days": [
    {
      "dayNumber": 1,
      "title": "Title for the day",
      "theme": "Theme of the day",
      "morning": {
        "time": "08:30 - 11:30",
        "activity": "Main morning activity",
        "description": "Engaging description of what to see and do",
        "location": "Specific place name"
      },
      "afternoon": {
        "time": "13:00 - 16:30",
        "activity": "Afternoon activity",
        "description": "Engaging description of what to see and do",
        "location": "Specific place name"
      },
      "evening": {
        "time": "18:00 - 21:00",
        "activity": "Evening experience or sunset viewpoint",
        "description": "Engaging description of evening stroll or dinner",
        "location": "Specific place name"
      },
      "diningSuggestion": {
        "name": "Recommended dining or dish",
        "cuisine": "Local specialty",
        "tip": "Insider recommendation"
      },
      "insiderTip": "A clever practical tip for this day"
    }
  ]
}`;

      const res = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 2500,
            responseMimeType: "application/json"
          }
        })
      });

      if (res.ok) {
        const data = await res.json();
        const jsonText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (jsonText) {
          const cleaned = jsonText.replace(/```json/g, "").replace(/```/g, "").trim();
          const parsed = JSON.parse(cleaned);
          if (parsed.days && Array.isArray(parsed.days)) {
            return { ...parsed, generatedBy: "Google Gemini AI" };
          }
        }
      }
    } catch (err) {
      console.warn("Gemini Itinerary generation fallback activated", err);
    }
  }

  // Resilient High-Quality Curated Day-by-Day Itinerary Engine
  return generateCuratedItineraryFallback(destination, days, style, pace);
}

function generateCuratedItineraryFallback(destination, daysCount, style, pace) {
  const places = destination.famousPlaces || [];
  const days = [];

  for (let i = 1; i <= Math.min(daysCount, 7); i++) {
    const p1 = places[(i - 1) % places.length] || {
      name: `${destination.name} Cultural Quarter`,
      tagline: "Exploring heritage avenues",
      description: "Immerse in the timeless architecture, local markets, and scenic viewpoints.",
      insiderTip: "Arrive early to capture quiet streetscapes."
    };
    const p2 = places[i % places.length] || places[0];

    days.push({
      dayNumber: i,
      title: i === 1 ? `Arrival & Introduction to ${destination.name}` : i === daysCount ? `Farewell Vistas & Local Artisans` : `Deep Immersion: Highlights of ${destination.name}`,
      theme: i === 1 ? "First Impressions & Iconic Landmarks" : i % 2 === 0 ? "Nature & Scenic Exploration" : "Cultural Heritage & Gastronomy",
      morning: {
        time: "08:30 - 11:45",
        activity: `Explore ${p1.name}`,
        description: p1.description,
        location: p1.name
      },
      afternoon: {
        time: "13:30 - 16:45",
        activity: `Discovery Tour of ${p2.name}`,
        description: `Visit ${p2.name}. ${p2.tagline}. Take time to admire the views and surrounding landscape.`,
        location: p2.name
      },
      evening: {
        time: "18:00 - 21:00",
        activity: `Sunset Promenade & Gastronomic Dinner`,
        description: `Stroll through the illuminated district, enjoying twilight views and stopping for aperitifs before an evening feast.`,
        location: `${destination.name} Harbor / Historic District`
      },
      diningSuggestion: {
        name: `Authentic ${destination.name} Table`,
        cuisine: destination.country + " Regional Cuisine",
        tip: "Ask the chef for the daily seasonal harvest or freshly caught specialty."
      },
      insiderTip: p1.insiderTip || "Wear supportive footwear and always carry a reusable water bottle."
    });
  }

  return {
    tripTitle: `${daysCount}-Day ${style} Journey in ${destination.name}`,
    summary: `A carefully curated ${daysCount}-day itinerary through ${destination.name}, ${destination.country}, balancing iconic architectural landmarks, local culinary discoveries, and leisurely pacing.`,
    estimatedDailyBudget: destination.budgetTier.includes("Luxury") ? "$320 - $500 USD / day" : "$140 - $220 USD / day",
    packingHighlights: [
      "Comfortable broken-in walking shoes",
      "Breathable daytime layers and a windproof jacket",
      "Universal plug adapter and camera extra battery",
      "Refillable insulated water bottle"
    ],
    days,
    generatedBy: "TERRA Curated Itinerary Engine"
  };
}
