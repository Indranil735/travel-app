/**
 * Google Gemini AI Travel Assistant & Structured Itinerary Service - India Edition
 * Implements:
 * 1. Conversational Chatbot: Specialized in Indian travel logistics, trains, etiquette, and cuisine.
 * 2. Day-by-Day Itinerary Planner: Generates structured multi-day itineraries in ₹ INR.
 * 3. Resilient Fallback Engine: High-quality local Indian travel intelligence.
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
      const systemContext = `You are TERRA's elite AI Travel Concierge for India. You provide thoughtful, sophisticated, culturally aware, and practical travel insights across India.
${destinationContext ? `The visitor is currently exploring: ${destinationContext.name}, ${destinationContext.state}, India. Overview: ${destinationContext.overview}. Best season: ${destinationContext.bestSeason}. Currency: Indian Rupee (₹). Budget: ${destinationContext.budgetTier}. Famous places: ${destinationContext.famousPlaces?.map(p => p.name).join(", ")}.` : "Help the traveler explore India, choose where to go, book trains, respect temple etiquette, and plan journeys."}
Keep answers engaging, formatted with clean markdown bullet points, restrained, and direct. Focus on how long to spend, what to see, when to visit, train travel tips (Vande Bharat/Shatabdi), regional culinary delicacies, and sacred cultural etiquette.`;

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
          return { text: responseText, source: "Google Gemini 1.5 (India Specialist)" };
        }
      }
    } catch (err) {
      console.warn("Gemini API call error, falling back to intelligent assistant engine", err);
    }
  }

  // Context-aware fallback response engine for India
  const destName = destinationContext?.name || "this Indian destination";
  const stateName = destinationContext?.state || "India";
  const lowerQ = userLatest.toLowerCase();

  let fallbackReply = "";

  if (lowerQ.includes("how long") || lowerQ.includes("duration") || lowerQ.includes("days")) {
    fallbackReply = `### Recommended Duration for **${destName}**

To fully experience the spiritual depth, architecture, and rhythm of **${destName}**, we recommend:

* **Ideal Duration**: **3 to 4 full days** allows you to discover iconic monuments without feeling rushed by travel logistics.
* **Express Highlights**: **2 days** is sufficient for core landmarks (such as ${destinationContext?.famousPlaces?.[0]?.name || "the primary historic center"}).
* **Slow Exploration**: **5+ days** allows you to explore surrounding craft villages, regional sanctuaries, and unhurried culinary walks.

> *Concierge Tip:* In India, schedule major temple and heritage monument visits for sunrise (6:30 AM - 8:30 AM) to experience serene stillness and beat midday warmth.`;
  } else if (lowerQ.includes("when to go") || lowerQ.includes("season") || lowerQ.includes("weather") || lowerQ.includes("month")) {
    fallbackReply = `### Best Season to Visit **${destName}**

* **Optimal Window**: **${destinationContext?.bestSeason || "October to March"}** offers pleasant daytime temperatures and cool, atmospheric evenings.
* **Monsoon Magic**: If you love mist, waterfalls, and lush tropical vegetation, visiting between July and September offers dramatic scenery, especially in hilly or coastal terrains.
* **Shoulder Season Advantage**: Visiting in February or late October avoids peak holiday rush at ${destinationContext?.famousPlaces?.[0]?.name || "major attractions"}.`;
  } else if (lowerQ.includes("what to see") || lowerQ.includes("must see") || lowerQ.includes("places") || lowerQ.includes("attractions")) {
    const places = destinationContext?.famousPlaces || [];
    fallbackReply = `### Essential Sights in **${destName}** (${stateName})

Here are the top curated sanctuaries you cannot miss:

${places.map((p, i) => `**${i + 1}. ${p.name}**  
*${p.tagline}*  
* **Why visit**: ${p.description}  
* **Curator's Tip**: ${p.insiderTip}  
* **Estimated Duration**: ${p.recommendedDuration}
`).join("\n")}
`;
  } else if (lowerQ.includes("eat") || lowerQ.includes("food") || lowerQ.includes("dining") || lowerQ.includes("restaurant") || lowerQ.includes("cuisine")) {
    fallbackReply = `### Culinary Heritage of **${destName}**

Exploring the gastronomic diversity of ${stateName} is unforgettable:

* **Regional Delicacies**: Sample authentic local specialties prepared with regional spices, pure desi ghee, or coconut milk bases.
* **Street Gastronomy**: Enjoy piping hot chai served in traditional clay cups (kulhad), freshly fried snacks, and artisanal local sweets.
* **Dining Etiquette**: Vegetarian and Jain options are abundantly available throughout India; eating with your right hand is traditional and welcomed.`;
  } else {
    fallbackReply = `### Welcome to ${destName}, ${stateName}

**${destName}** is ${destinationContext?.tagline?.toLowerCase() || "a captivating destination in India"}.

* **Region**: ${destinationContext?.region || "India"}
* **Currency**: Indian Rupee (₹)
* **Estimated Daily Budget**: ${destinationContext?.budgetTier || "₹3,000 - ₹7,000 / day"}
* **Best Season**: ${destinationContext?.bestSeason || "October to March"}

You can ask me:
1. *"How long should I stay in ${destName}?"*
2. *"What are the top must-visit places?"*
3. *"When is the best season to visit?"*
4. *"Can you plan my 3-day day-by-day itinerary?"*`;
  }

  return { text: fallbackReply, source: "TERRA Bharat Concierge" };
}

/**
 * Generate Structured Day-by-Day Itinerary for India
 * Returns a JSON object structured day-by-day, morning/afternoon/evening,
 * with budgeting in Indian Rupees (₹ INR).
 */
export async function generateStructuredItinerary({
  destination,
  days = 3,
  style = "Royal & Heritage",
  pace = "Balanced",
  budget = "Comfortable Boutique"
}) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (apiKey && apiKey !== "YOUR_GEMINI_API_KEY") {
    try {
      const prompt = `You are an elite Indian luxury travel curator. Create a structured day-by-day itinerary for ${days} days in ${destination.name}, ${destination.state}, India.
Travel Style: ${style}. Pace: ${pace}. Budget tier: ${budget}.
Attractions available in ${destination.name}: ${destination.famousPlaces?.map(p => p.name).join(", ")}.

CRITICAL: Output ONLY a valid JSON object matching this exact schema, without markdown code fences or backticks:
{
  "tripTitle": "${days}-Day ${style} Odyssey in ${destination.name}",
  "summary": "2-3 evocative sentences capturing the essence of the journey.",
  "estimatedDailyBudget": "₹3,500 - ₹6,500 INR per person",
  "packingHighlights": ["Breathable cotton attire", "Temple-appropriate scarves", "Slip-on footwear"],
  "days": [
    {
      "dayNumber": 1,
      "title": "Title for the day",
      "theme": "Theme of the day",
      "morning": {
        "time": "07:30 - 11:00",
        "activity": "Morning activity",
        "description": "Engaging description of what to see and do",
        "location": "Specific place name"
      },
      "afternoon": {
        "time": "13:30 - 16:30",
        "activity": "Afternoon activity",
        "description": "Engaging description of what to see and do",
        "location": "Specific place name"
      },
      "evening": {
        "time": "17:30 - 20:30",
        "activity": "Evening experience or sunset aarti / promenade",
        "description": "Engaging description of evening stroll or dinner",
        "location": "Specific place name"
      },
      "diningSuggestion": {
        "name": "Recommended dining or dish",
        "cuisine": "Regional Indian Cuisine",
        "tip": "Insider recommendation"
      },
      "insiderTip": "A clever practical tip for this day in India"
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
            return { ...parsed, generatedBy: "Google Gemini AI (India Edition)" };
          }
        }
      }
    } catch (err) {
      console.warn("Gemini Itinerary generation fallback activated", err);
    }
  }

  // Resilient High-Quality Curated Indian Day-by-Day Itinerary Engine
  return generateCuratedIndiaItineraryFallback(destination, days, style, pace);
}

function generateCuratedIndiaItineraryFallback(destination, daysCount, style, pace) {
  const places = destination.famousPlaces || [];
  const days = [];

  for (let i = 1; i <= Math.min(daysCount, 7); i++) {
    const p1 = places[(i - 1) % places.length] || {
      name: `${destination.name} Heritage Quarter`,
      tagline: "Exploring sacred avenues",
      description: "Immerse in the timeless architecture, local markets, and scenic river or hill viewpoints.",
      insiderTip: "Arrive early to capture quiet streetscapes."
    };
    const p2 = places[i % places.length] || places[0];

    days.push({
      dayNumber: i,
      title: i === 1 ? `Arrival & First Impressions of ${destination.name}` : i === daysCount ? `Farewell Vistas & Artisan Bazaars` : `Immersion in ${destination.name}'s Cultural Wonders`,
      theme: i === 1 ? "Sacred Beginnings & Monumental Vistas" : i % 2 === 0 ? "Heritage Architecture & Bazaars" : "Spiritual Ceremonies & Local Gastronomy",
      morning: {
        time: "07:30 - 11:00",
        activity: `Sunrise Exploration of ${p1.name}`,
        description: p1.description,
        location: p1.name
      },
      afternoon: {
        time: "13:30 - 16:30",
        activity: `Discovery Tour of ${p2.name}`,
        description: `Visit ${p2.name}. ${p2.tagline}. Take time to admire the craftsmanship, carvings, and regional history.`,
        location: p2.name
      },
      evening: {
        time: "17:30 - 20:30",
        activity: `Sunset Promenade & Gastronomic Dining`,
        description: `Stroll through the illuminated district, soaking in the evening prayer chants or sunset views before enjoying authentic regional fare.`,
        location: `${destination.name} Heritage Quarter`
      },
      diningSuggestion: {
        name: `Authentic ${destination.name} Traditional Kitchen`,
        cuisine: `${destination.state} Traditional Thali`,
        tip: "Enjoy the seasonal thali featuring regional breads and artisanal sweets."
      },
      insiderTip: p1.insiderTip || "Remove footwear before entering sanctums and carry socks for warm stone floors."
    });
  }

  return {
    tripTitle: `${daysCount}-Day ${style} Odyssey in ${destination.name}`,
    summary: `A curated ${daysCount}-day journey across ${destination.name}, ${destination.state}, balancing sacred monument discoveries, authentic local cuisine, and restorative pacing.`,
    estimatedDailyBudget: "₹3,500 - ₹7,000 INR per person",
    packingHighlights: [
      "Light breathable cotton or linen clothing",
      "Temple-friendly shawl or scarf for head/shoulder coverage",
      "Slip-on shoes for frequent temple visits",
      "Hand sanitizer and reusable water bottle"
    ],
    days,
    generatedBy: "TERRA Bharat Curated Itinerary Engine"
  };
}
