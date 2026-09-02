/**
 * Curated world destinations dataset with rich famous places,
 * geographic coordinates for live weather and distance calculations,
 * best seasons, cultural etiquette, and dynamic Unsplash query hints.
 */

export const DESTINATIONS = [
  {
    id: "kyoto-japan",
    name: "Kyoto",
    country: "Japan",
    continent: "Asia",
    tagline: "Ancient imperial sanctuaries and whispering bamboo groves",
    category: "Culture",
    coordinates: {
      lat: 35.0116,
      lon: 135.7681
    },
    heroImageQuery: "kyoto japan pagoda temple spring cherry blossom",
    heroFallbackImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1920&q=80",
    overview: "Kyoto served as Japan's capital for over a millennium. Today, it remains the cultural heartbeat of the nation, boasting more than 2,000 Buddhist temples and Shinto shrines, pristine Zen rock gardens, preserved wooden machiya architecture, and the refined culinary artistry of Kaiseki dining.",
    bestSeason: "March to May (Sakura) & October to November (Autumn Maples)",
    timezone: "UTC+9 (JST)",
    currency: "Japanese Yen (¥)",
    language: "Japanese",
    budgetTier: "$$$ (Moderate - High)",
    climateType: "Temperate humid",
    tags: ["UNESCO World Heritage", "Zen Temples", "Culinary Arts", "Kimono Culture"],
    famousPlaces: [
      {
        id: "fushimi-inari",
        name: "Fushimi Inari-taisha",
        tagline: "Endless crimson corridors winding up sacred Mount Inari",
        category: "Shinto Shrine",
        description: "Famous for its ten thousand vibrant vermilion Torii gates stretching 4 kilometers through forested mountain paths, dedicated to the Shinto deity of harvest and prosperity.",
        imageQuery: "fushimi inari torii gates kyoto",
        fallbackImage: "https://images.unsplash.com/photo-1478436127897-769e00d2c715?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Sunrise (6:00 AM - 7:30 AM) to experience serene stillness before tour crowds arrive",
        recommendedDuration: "2.5 - 3 hours",
        insiderTip: "Hike past the crowded Senbon Torii to the Yotsutsuji intersection for roasted green tea and sweeping views over Kyoto.",
        entryFee: "Free admission (Open 24 hours)"
      },
      {
        id: "arashiyama-bamboo",
        name: "Arashiyama Bamboo Grove",
        tagline: "Towering green stalks rustling in the morning breeze",
        category: "Natural Wonder",
        description: "A breathtaking natural sanctuary where towering stalks of bamboo soar into the canopy, designated by Japan's Ministry of Environment as one of the '100 Soundscapes of Japan'.",
        imageQuery: "arashiyama bamboo forest kyoto",
        fallbackImage: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "7:00 AM or late afternoon under filtered golden light",
        recommendedDuration: "1.5 hours",
        insiderTip: "Visit the adjoining Okochi Sanso Villa gardens at the end of the grove for quiet matcha overlooking the Hozu River ravine.",
        entryFee: "Grove: Free / Okochi Villa: ¥1,000"
      },
      {
        id: "kinkaku-ji",
        name: "Kinkaku-ji (The Golden Pavilion)",
        tagline: "Gold leaf reflection mirrored in the Mirror Pond",
        category: "Zen Buddhist Temple",
        description: "A Zen temple whose top two floors are entirely coated in brilliant gold leaf, standing gracefully beside Kyoko-chi (Mirror Pond) surrounded by Japanese pine islands.",
        imageQuery: "kinkakuji golden pavilion kyoto",
        fallbackImage: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Late afternoon when the lowering sun illuminates the gold leaf facade",
        recommendedDuration: "1 hour",
        insiderTip: "Stand near the southern shoreline of the pond for the iconic symmetrical reflection shot without obstructing barriers.",
        entryFee: "¥500 per adult"
      },
      {
        id: "gion-district",
        name: "Gion Historic Geisha Quarter",
        tagline: "Stone-paved alleys, wooden lanterns, and tea ceremonies",
        category: "Historic Neighborhood",
        description: "Kyoto's legendary entertainment quarter with preserved 17th-century wooden machiya townhouses, exclusive Ochaya (tea houses), and willow-lined Shirakawa canal.",
        imageQuery: "gion kyoto street lantern evening",
        fallbackImage: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Dusk (5:30 PM - 7:00 PM) when paper lanterns are lit",
        recommendedDuration: "2 hours",
        insiderTip: "Please respect local etiquette: photography is forbidden on private side alleys (Hanamikoji) to protect working Geiko and Maiko.",
        entryFee: "Free to wander"
      }
    ]
  },
  {
    id: "amalfi-italy",
    name: "Amalfi Coast",
    country: "Italy",
    continent: "Europe",
    tagline: "Pastel cliffside villages tumbling into the Tyrrhenian Sea",
    category: "Coastal",
    coordinates: {
      lat: 40.6340,
      lon: 14.6027
    },
    heroImageQuery: "positano amalfi coast italy cliff pastel houses mediterranean sea",
    heroFallbackImage: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1920&q=80",
    overview: "A 50-kilometer stretch of mountainous coastline in Campania, southern Italy. Renowned for dramatic limestone cliffs plunging into turquoise waters, terraced lemon groves, bougainvillea-draped balconies, and historic maritime towns.",
    bestSeason: "May to June & September to October (Warm water, gentle crowds)",
    timezone: "UTC+1 (CET)",
    currency: "Euro (€)",
    language: "Italian",
    budgetTier: "$$$$ (Luxury)",
    climateType: "Mediterranean sunny",
    tags: ["UNESCO World Heritage", "Scenic Coastal Drives", "Limoncello", "Cliffside Architecture"],
    famousPlaces: [
      {
        id: "positano-cliff",
        name: "Positano Village & Spiaggia Grande",
        tagline: "Cascading pink and terracotta villas over emerald coves",
        category: "Historic Coastal Village",
        description: "The crown jewel of the coast, built vertically onto steep rock faces. A maze of cobblestone stairways lined with handmade ceramic boutiques, linen tailors, and seaside cafes.",
        imageQuery: "positano amalfi coast beach cliff",
        fallbackImage: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Late afternoon golden hour followed by aperitivo at sunset",
        recommendedDuration: "Half to full day",
        insiderTip: "Take the water taxi from Spiaggia Grande to Fornillo beach for a much calmer swim away from the main harbor bustle.",
        entryFee: "Free access / Sunbeds €25-€50"
      },
      {
        id: "path-of-gods",
        name: "Sentiero degli Dei (Path of the Gods)",
        tagline: "High-altitude hiking trail suspended between clouds and sea",
        category: "Scenic Mountain Trail",
        description: "A historic shepherd's trail carved high above the coast between Bomerano and Nocelle, offering uninterrupted panoramic vistas of the entire Sorrentine Peninsula and Capri.",
        imageQuery: "amalfi coast hiking path of gods mountains sea",
        fallbackImage: "https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Early morning (8:00 AM) to avoid midday Mediterranean heat",
        recommendedDuration: "3.5 - 4 hours (7.8 km)",
        insiderTip: "Hike from Bomerano to Nocelle (downhill gradient) and stop at Lemon Point kiosk in Nocelle for fresh iced granita al limone.",
        entryFee: "Free trail"
      },
      {
        id: "villa-rufolo",
        name: "Villa Rufolo & Gardens (Ravello)",
        tagline: "Romantic cliffside gardens that inspired Richard Wagner",
        category: "Historic Villa & Botanical Gardens",
        description: "Perched 365 meters above the sea in the serene hilltop village of Ravello, Villa Rufolo features moorish cloisters and terraced gardens floating over the sapphire Gulf of Salerno.",
        imageQuery: "villa rufolo ravello amalfi coast terrace pine tree",
        fallbackImage: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Midday when sea mist clears, or during the summer evening Ravello Chamber Music Festival",
        recommendedDuration: "2 hours",
        insiderTip: "Frame your photo between the iconic stone umbrella pine tree and the two Byzantine domes below.",
        entryFee: "€8 per adult"
      }
    ]
  },
  {
    id: "reykjavik-iceland",
    name: "Reykjavik & South Coast",
    country: "Iceland",
    continent: "Europe",
    tagline: "Land of geothermal springs, dancing auroras, and black sands",
    category: "Adventure",
    coordinates: {
      lat: 64.1466,
      lon: -21.9426
    },
    heroImageQuery: "iceland landscape waterfall northern lights black sand beach",
    heroFallbackImage: "https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1920&q=80",
    overview: "The world's northernmost capital city is the gateway to ethereal volcanic wonders: geothermal mineral lagoons, thunderous glacial waterfalls, basalt sea stacks, and the celestial magic of the Aurora Borealis.",
    bestSeason: "September to March (Northern Lights) & June to August (Midnight Sun)",
    timezone: "UTC+0 (GMT)",
    currency: "Icelandic Króna (kr)",
    language: "Icelandic / English",
    budgetTier: "$$$$ (High)",
    climateType: "Subpolar oceanic",
    tags: ["Aurora Borealis", "Geothermal Lagoons", "Glaciers", "Volcanic Landscapes"],
    famousPlaces: [
      {
        id: "blue-lagoon",
        name: "The Blue Lagoon & Silica Spa",
        tagline: "Geothermal mineral waters surrounded by black volcanic basalt",
        category: "Geothermal Spa",
        description: "Luminous, milky-cyan waters naturally heated by underground volcanic lava fields. Rich in silica, algae, and minerals that nourish the skin at an idyllic 38°C (100°F).",
        imageQuery: "blue lagoon iceland geothermal spa steam",
        fallbackImage: "https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Sunset or winter night under the stars with potential Aurora viewing",
        recommendedDuration: "3 hours",
        insiderTip: "Book at least 3-4 weeks ahead; coat your hair thoroughly with the complimentary leave-in conditioner to prevent mineral stiffness.",
        entryFee: "From 9,990 ISK (~$70 USD)"
      },
      {
        id: "reynisfjara",
        name: "Reynisfjara Black Sand Beach",
        tagline: "Basalt column cliffs and surging North Atlantic breakers",
        category: "Geological Wonder",
        description: "A world-renowned volcanic coastline featuring jet-black volcanic pebbles, towering geometric basalt rock formations (Gardar), and sea stacks rising from the foam.",
        imageQuery: "reynisfjara black sand beach iceland basalt columns",
        fallbackImage: "https://images.unsplash.com/photo-1476610182048-b716b8818848?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Morning or stormy overcast days for dramatic, moody contrast",
        recommendedDuration: "1.5 hours",
        insiderTip: "STAY WELL BACK from the shoreline: sneaker waves can pull unsuspecting visitors into icy currents in seconds.",
        entryFee: "Free access"
      },
      {
        id: "seljalandsfoss",
        name: "Seljalandsfoss & Gljúfrabúi",
        tagline: "A 60-meter glacial veil you can walk completely behind",
        category: "Glacial Waterfall",
        description: "Originating from the Eyjafjallajökull glacier volcano, this dramatic cascade drops 60 meters over a cavernous cliff, allowing visitors to walk behind the rushing curtain of water.",
        imageQuery: "seljalandsfoss waterfall iceland sunset cavern",
        fallbackImage: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Mid-afternoon on sunny days to catch vibrant double rainbows in the spray",
        recommendedDuration: "2 hours",
        insiderTip: "Pack full waterproof outerwear and walk 500 meters further north to discover the hidden cavern waterfall Gljúfrabúi.",
        entryFee: "Parking fee: 1,000 ISK"
      }
    ]
  },
  {
    id: "cape-town-south-africa",
    name: "Cape Town",
    country: "South Africa",
    continent: "Africa",
    tagline: "Where dramatic mountain ridges meet two colliding oceans",
    category: "Coastal",
    coordinates: {
      lat: -33.9249,
      lon: 18.4241
    },
    heroImageQuery: "cape town south africa table mountain camps bay ocean",
    heroFallbackImage: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1920&q=80",
    overview: "Cradled beneath the flat sandstone summit of Table Mountain, the 'Mother City' fuses dramatic Atlantic coastal scenery, world-class Cape Dutch vineyards, diverse African-Malay heritage, and wildlife sanctuaries.",
    bestSeason: "November to March (Warm summer, outdoor beach lifestyle)",
    timezone: "UTC+2 (SAST)",
    currency: "South African Rand (R)",
    language: "English / Afrikaans / Xhosa",
    budgetTier: "$$ (Affordable - Moderate)",
    climateType: "Mediterranean coastal",
    tags: ["Table Mountain", "Cape Point", "Boulders Penguins", "Stellenbosch Wine"],
    famousPlaces: [
      {
        id: "table-mountain",
        name: "Table Mountain Aerial Cableway",
        tagline: "A 360-degree rotating ascent to a cloud-wrapped summit",
        category: "Natural Landmark",
        description: "One of the New7Wonders of Nature, this ancient 1,086-meter plateau boasts over 1,500 fynbos floral species and sweeping views over the Atlantic Ocean, Lion's Head, and Robben Island.",
        imageQuery: "table mountain cape town cable car summit view",
        fallbackImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Early morning before the 'tablecloth' cloud blanket rolls in",
        recommendedDuration: "3 - 4 hours",
        insiderTip: "Check the live summit webcam before going up; tickets purchased online skip the initial box office queue.",
        entryFee: "Return ticket ~R420 ($23 USD)"
      },
      {
        id: "boulders-beach",
        name: "Boulders Beach Penguin Colony",
        tagline: "Protected granite coves home to wild African jackass penguins",
        category: "Wildlife Reserve",
        description: "Tucked inside False Bay in Simon's Town, wind-sheltered inlets of white sand and ancient giant granite boulders shelter a breeding colony of over 2,500 endangered African penguins.",
        imageQuery: "boulders beach penguins south africa cape town",
        fallbackImage: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Late afternoon when adult penguins return from ocean feeding runs",
        recommendedDuration: "1.5 - 2 hours",
        insiderTip: "Take the boardwalk to Foxy Beach for the main viewing platforms, then swim alongside penguins at the adjacent Boulders public swimming beach.",
        entryFee: "SANParks conservation fee ~R190 ($10 USD)"
      },
      {
        id: "cape-point",
        name: "Cape Point & Cape of Good Hope",
        tagline: "The rugged southwestern tip of the African continent",
        category: "National Park",
        description: "Towering sea cliffs, churning maritime currents, roaming mountain zebras, and the historic Flying Dutchman Funicular leading to the historic lighthouse overlooking Diaz Beach.",
        imageQuery: "cape of good hope south africa cliffs ocean waves",
        fallbackImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Midday with clear sun for high-contrast ocean viewpoints",
        recommendedDuration: "Half day (drive via Chapman's Peak)",
        insiderTip: "Drive south via the famous Chapman's Peak toll road for one of the most stunning ocean cliff drives on Earth.",
        entryFee: "R376 per adult"
      }
    ]
  },
  {
    id: "banff-canada",
    name: "Banff & Canadian Rockies",
    country: "Canada",
    continent: "North America",
    tagline: "Glacial turquoise alpine lakes framed by jagged limestone peaks",
    category: "Nature",
    coordinates: {
      lat: 51.1784,
      lon: -115.5708
    },
    heroImageQuery: "moraine lake banff national park canada turquoise water mountains",
    heroFallbackImage: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1920&q=80",
    overview: "Canada's oldest national park encompasses 6,641 square kilometers of untamed Rocky Mountain wilderness: glacier-fed lakes radiating surreal turquoise hues from rock flour, geothermal hot springs, and wildlife corridors.",
    bestSeason: "June to September (Hiking & lake canoeing) & December to April (Powder skiing)",
    timezone: "UTC-7 (MST)",
    currency: "Canadian Dollar ($ CAD)",
    language: "English / French",
    budgetTier: "$$$ (Moderate - High)",
    climateType: "Subarctic continental alpine",
    tags: ["Glacial Lakes", "Rocky Mountains", "Wildlife Safari", "Canoeing"],
    famousPlaces: [
      {
        id: "moraine-lake",
        name: "Moraine Lake & Valley of Ten Peaks",
        tagline: "The world's most vivid glacial turquoise mirror",
        category: "Glacial Alpine Lake",
        description: "Situated at 1,884 meters elevation, this iconic glacier-fed lake shines an intense azure-turquoise from glacial silt reflecting sunlight against ten snow-dusted 3,000-meter peaks.",
        imageQuery: "moraine lake valley ten peaks banff canoe",
        fallbackImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Sunrise (6:00 AM) when the rising sun illuminates the tips of the peaks in crimson gold",
        recommendedDuration: "3 - 4 hours",
        insiderTip: "Private vehicles are restricted; book the Parks Canada shuttle or Moraine Lake Bus Company well in advance.",
        entryFee: "Park pass $11 CAD/day + shuttle fare"
      },
      {
        id: "lake-louise",
        name: "Lake Louise & Plain of Six Glaciers",
        tagline: "Emerald waters guarded by Mount Victoria and Fairmont grandeur",
        category: "Alpine Wilderness",
        description: "Surrounded by soaring snow-capped amphitheaters, Lake Louise offers iconic red canoe rentals on calm mirror waters and scenic backcountry trails leading to high-elevation Swiss-style tea houses.",
        imageQuery: "lake louise banff canoe mountains reflection",
        fallbackImage: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Morning before 9:00 AM or late afternoon",
        recommendedDuration: "Half day (canoe + Agnes Tea House hike)",
        insiderTip: "Hike the 3.6 km trail up to Lake Agnes Tea House for freshly baked tea scones; carry cash as electricity is unavailable on the mountain.",
        entryFee: "Included in National Park pass"
      }
    ]
  },
  {
    id: "oaxaca-mexico",
    name: "Oaxaca City & Valleys",
    country: "Mexico",
    continent: "North America",
    tagline: "Indigenous gastronomy, smoky mezcal palenques, and Zapotec pyramids",
    category: "Culinary",
    coordinates: {
      lat: 17.0732,
      lon: -96.7266
    },
    heroImageQuery: "oaxaca mexico colorful streets santo domingo church colonial",
    heroFallbackImage: "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=1920&q=80",
    overview: "Designated a UNESCO World Heritage site, Oaxaca is Mexico's culinary soul. Famous for complex multi-ingredient mole negro, artisanal wild agave mezcal, vibrant textile cooperatives, and ancient pre-Columbian Zapotec civilizations.",
    bestSeason: "October to March (Warm dry days, cultural festivals like Día de los Muertos)",
    timezone: "UTC-6 (CST)",
    currency: "Mexican Peso ($ MXN)",
    language: "Spanish / Zapotec",
    budgetTier: "$$ (Affordable)",
    climateType: "Semi-arid subtropical highland",
    tags: ["Gastronomic Capital", "Mezcal Tasting", "Zapotec Ruins", "Textile Weaving"],
    famousPlaces: [
      {
        id: "monte-alban",
        name: "Monte Albán Zapotec Acropolis",
        tagline: "Pre-Columbian pyramids leveled into a mountain peak",
        category: "Archaeological Sanctuary",
        description: "Founded around 500 BC on an engineered mountain ridge 400 meters above the valley floor, this majestic ceremonial center features observatories, stone carved Danzantes, and ball courts.",
        imageQuery: "monte alban pyramids oaxaca mexico",
        fallbackImage: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "8:30 AM right as gates open for solitary exploration before tour buses arrive",
        recommendedDuration: "3 hours",
        insiderTip: "Hire a licensed local Zapotec guide at the entrance gate to understand the astronomical alignments embedded in the stones.",
        entryFee: "90 MXN (~$5 USD)"
      },
      {
        id: "mercado-20-nov",
        name: "Mercado 20 de Noviembre & Pasillo de Humo",
        tagline: "The famous 'Hall of Smoke' sizzled with tasajo and cecina",
        category: "Culinary Epicenter",
        description: "A sensory food hall filled with vendors grilling marinated strips of tasajo (beef) and cecina (spiced pork) over charcoal grills, accompanied by handmade tlayudas and fresh guacamole.",
        imageQuery: "mexican food market oaxaca tlayuda grill",
        fallbackImage: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Lunchtime (1:00 PM - 3:00 PM) for peak grill atmosphere",
        recommendedDuration: "1.5 hours",
        insiderTip: "Order grilled spring onions (cebollitas) and charred chili peppers with grilled Oaxaca string cheese (quesillo).",
        entryFee: "Free entry / Meals $5-$10 USD"
      },
      {
        id: "hierve-el-agua",
        name: "Hierve el Agua Petrified Falls",
        tagline: "Mineral infinity pools perched on edge of mountain canyons",
        category: "Geothermal Natural Wonder",
        description: "Two calcified cliff formations that resemble roaring waterfalls frozen in stone, formed over thousands of years by carbonated mineral springs feeding cliffside turquoise pools.",
        imageQuery: "hierve el agua petrified waterfall oaxaca mineral pools",
        fallbackImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Morning to swim in the mineral-rich cliff edge infinity pools",
        recommendedDuration: "Half day excursion from Oaxaca City",
        insiderTip: "Combine this trip with an artisanal mezcal distillery tour in Santiago Matatlán along the highway.",
        entryFee: "50 MXN entrance fee"
      }
    ]
  },
  {
    id: "santorini-greece",
    name: "Santorini (Thira)",
    country: "Greece",
    continent: "Europe",
    tagline: "Whitewashed cubist architecture and cobalt Aegean caldera vistas",
    category: "Coastal",
    coordinates: {
      lat: 36.3932,
      lon: 25.4615
    },
    heroImageQuery: "santorini greece oia blue domes sunset caldera white buildings",
    heroFallbackImage: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1920&q=80",
    overview: "Born of one of the largest volcanic eruptions in recorded history, Santorini captivates visitors with whitewashed cycladic houses clinging to multi-colored cliffs 300 meters above a drowned caldera, world-class Assyrtiko wines, and legendary sunsets.",
    bestSeason: "April to June & September to November (Warm seas, pleasant evening breezes)",
    timezone: "UTC+2 (EET)",
    currency: "Euro (€)",
    language: "Greek / English",
    budgetTier: "$$$$ (Luxury)",
    climateType: "Mediterranean dry",
    tags: ["Caldera Sunsets", "Blue Domes", "Assyrtiko Wine", "Volcanic Beaches"],
    famousPlaces: [
      {
        id: "oia-caldera",
        name: "Oia Sunset Castle Point",
        tagline: "World-famous cycladic blue domes overlooking the volcanic basin",
        category: "Iconic Viewpoint",
        description: "The northernmost tip of the island features whitewashed windmill villas and three iconic cobalt blue church domes carved into the cliff face, leading down to the Venetian castle ruins.",
        imageQuery: "santorini oia blue domes church aegean",
        fallbackImage: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Early morning (7:00 AM) for tranquil photography or sunset for festive golden glow",
        recommendedDuration: "2 - 3 hours",
        insiderTip: "Dine down at Ammoudi Bay after sunset; order grilled octopus dried right on the dock lines.",
        entryFee: "Free access"
      },
      {
        id: "akrotiri-ruins",
        name: "Akrotiri Minoan Prehistoric Ruins",
        tagline: "The Bronze Age Pompeii of the Aegean",
        category: "Archaeological Excavation",
        description: "A remarkably preserved Minoan settlement frozen under volcanic ash during the 16th century BC eruption, revealing multi-story houses, fresco wall murals, and intricate drainage systems.",
        imageQuery: "akrotiri santorini archaeological ruins ancient",
        fallbackImage: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Midday when the covered bioclimatic canopy provides refreshing shade from the sun",
        recommendedDuration: "2 hours",
        insiderTip: "Walk 15 minutes further to Red Beach right after exploring the ruins.",
        entryFee: "€12 per adult"
      }
    ]
  },
  {
    id: "queenstown-new-zealand",
    name: "Queenstown & Southern Lakes",
    country: "New Zealand",
    continent: "Oceania",
    tagline: "The alpine adventure capital nestled along Lake Wakatipu",
    category: "Adventure",
    coordinates: {
      lat: -45.0312,
      lon: 168.6626
    },
    heroImageQuery: "queenstown new zealand lake wakatipu mountains remakables",
    heroFallbackImage: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1920&q=80",
    overview: "Surrounded by the jagged peaks of The Remarkables and crystal waters of lightning-shaped Lake Wakatipu, Queenstown is the world's premier adventure destination for bungee jumping, jet boating, heliskiing, and Pinot Noir wine tours in Gibbston Valley.",
    bestSeason: "December to February (Summer hiking & lake sports) & June to August (Winter ski season)",
    timezone: "UTC+12 (NZST)",
    currency: "New Zealand Dollar ($ NZD)",
    language: "English / Te Reo Māori",
    budgetTier: "$$$ (Moderate - High)",
    climateType: "Temperate oceanic alpine",
    tags: ["Adventure Sports", "Lord of the Rings Scenery", "Bungy Jumping", "Alpine Lakes"],
    famousPlaces: [
      {
        id: "milford-sound",
        name: "Milford Sound (Piopiotahi) Cruise",
        tagline: "Rudyard Kipling's proclaimed Eighth Wonder of the World",
        category: "Glacial Fjord",
        description: "Carved by ancient glaciers inside Fiordland National Park, sheer vertical rock faces rise 1,200 meters directly out of inky black waters with cascading waterfalls and fur seal colonies.",
        imageQuery: "milford sound new zealand fjord waterfall mitre peak",
        fallbackImage: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Rainy days! Rain creates hundreds of temporary waterfalls thundering down the granite cliffs",
        recommendedDuration: "Full-day coach/fly trip from Queenstown",
        insiderTip: "Opt for the small-boat nature cruise that gets close enough to Stirling Falls for a refreshing glacial shower.",
        entryFee: "Cruises start around $115 NZD"
      },
      {
        id: "skyline-queenstown",
        name: "Skyline Gondola & Bob's Peak Luge",
        tagline: "Panoramic 220-degree alpine views and gravity-fueled luge runs",
        category: "Scenic Lookout & Recreation",
        description: "Rising 450 meters above Queenstown, the steepest cable car lift in the Southern Hemisphere delivers visitors to panoramic decks overlooking Lake Wakatipu, Cecil Peak, and The Remarkables range.",
        imageQuery: "skyline gondola queenstown lake wakatipu view",
        fallbackImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Late afternoon so you can ride the luge tracks then catch sunset over the mountains",
        recommendedDuration: "2.5 hours",
        insiderTip: "Purchase at least 3 luge rides on your combo ticket; one ride is never enough once you master the banked curves.",
        entryFee: "Gondola + 3 Luge rides ~$79 NZD"
      }
    ]
  },
  {
    id: "bali-indonesia",
    name: "Bali (Ubud & Uluwatu)",
    country: "Indonesia",
    continent: "Asia",
    tagline: "Terraced emerald rice fields, sacred water temples, and surf breaks",
    category: "Culture",
    coordinates: {
      lat: -8.5069,
      lon: 115.2625
    },
    heroImageQuery: "bali indonesia ubud rice terrace palm trees tropical",
    heroFallbackImage: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1920&q=80",
    overview: "Known as the Island of the Gods, Bali mesmerizes with mystical Hindu stone temples, terraced emerald rice valleys sculpted by ancient subak irrigation, holistic yoga retreats in Ubud, and sunset clifftop temples in Uluwatu.",
    bestSeason: "April to October (Dry season, golden sunshine and breezy nights)",
    timezone: "UTC+8 (WITA)",
    currency: "Indonesian Rupiah (Rp)",
    language: "Indonesian / Balinese / English",
    budgetTier: "$ (Budget - Moderate)",
    climateType: "Tropical humid",
    tags: ["Spiritual Sanctuaries", "Rice Terraces", "Clifftop Sunsets", "Wellness & Spa"],
    famousPlaces: [
      {
        id: "tegallalang-terraces",
        name: "Tegallalang Rice Terraces (Ubud)",
        tagline: "Cascading emerald amphitheater carved into tropical valleys",
        category: "Agricultural Heritage",
        description: "Ancient stepped paddy terraces cultivated using the UNESCO-recognized 9th-century communal Subak water irrigation philosophy, flanked by swaying coconut palms and bamboo bridges.",
        imageQuery: "tegallalang rice terrace ubud bali palm trees morning",
        fallbackImage: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "Sunrise (6:30 AM) when morning mist hovers between palm fronds",
        recommendedDuration: "2 hours",
        insiderTip: "Walk deeper across the bridge to the far eastern ridge where farmers harvest without crowds.",
        entryFee: "25,000 IDR (~$1.70 USD)"
      },
      {
        id: "uluwatu-temple",
        name: "Uluwatu Clifftop Temple & Kecak Dance",
        tagline: "Dramatic sea temple 70 meters above churning Indian Ocean waves",
        category: "Sea Temple & Cultural Performance",
        description: "Perched dramatically on the precipice of a limestone cliff, this 11th-century temple hosts hypnotic sunset Kecak fire dances reenacting the Ramayana against crashing ocean surf.",
        imageQuery: "uluwatu temple cliff ocean bali sunset",
        fallbackImage: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80",
        bestTimeToVisit: "5:00 PM to explore the cliff walkways before the 6:00 PM sunset Kecak dance",
        recommendedDuration: "3 hours",
        insiderTip: "Secure glasses, hats, and shiny jewellery: the resident Macaque monkeys are adept pickpockets.",
        entryFee: "Temple: 50,000 IDR / Dance: 150,000 IDR"
      }
    ]
  }
];

export const CONTINENTS = ["All", "Europe", "Asia", "North America", "Africa", "Oceania"];
export const CATEGORIES = ["All", "Culture", "Coastal", "Adventure", "Nature", "Culinary"];
