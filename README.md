# TERRA Bharat · Design-Led India Travel Explorer & AI Companion

[![React](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC.svg)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8.2-646CFF.svg)](https://vitejs.dev/)
[![Google Gemini](https://img.shields.io/badge/AI-Google%20Gemini%201.5-8E75C2.svg)](https://ai.google.dev/)
[![Live Demo](https://img.shields.io/badge/Live-GitHub%20Pages-success.svg)](https://indranil735.github.io/travel-app/)

An editorial, design-led travel web application dedicated exclusively to exploring **India**, engineered for the **designesthetics Front-End Developer Assignment**. Built with considered typography, an interactive India vector map, 4 Indian cultural design themes, ₹ INR trip budgeting, live atmospheric weather, and structured day-by-day AI itineraries powered by Google Gemini.

🔗 **Live Application**: [https://indranil735.github.io/travel-app/](https://indranil735.github.io/travel-app/)

---

## 🌟 Features & Capabilities

### 01. Cinematic India Landing Experience
* **Looping Background Video Hero**: High-definition mountain and coastal travel aerial loop with user-controlled mute/unmute toggle and instant search.
* **4 Cultural Design Themes**: Switch themes instantaneously from the navbar:
  * 👑 **Royal Rajputana** (Amber Gold & Midnight)
  * 🪔 **Vedic Terracotta** (Spiced Ochre & Sandstone)
  * 🌴 **Monsoon Backwaters** (Kerala Emerald & Jade)
  * 🏔️ **Himalayan Indigo** (Glacial Cyan & Alpine Slate)

### 02. Interactive India Cartography (`IndiaMap.jsx`)
* **100% India-Focused Subcontinent Map**: Interactive vector map covering North, South, East, West, and North-East India plus the Andaman & Nicobar Islands.
* **Live Pin Inspection**: Click any sanctuary marker to inspect live weather, airport/railway hubs, domestic flight or Vande Bharat rail time estimates, and signature local dishes.

### 03. India Destination Explorer (`DestinationExplorer.jsx`)
* **12 Curated Indian Sanctuaries**: Varanasi (Kashi), Jaipur, Ladakh (Leh & Pangong), Kerala Backwaters & Munnar, Hampi, Goa, Kolkata, Udaipur, Meghalaya, Rishikesh, Agra, and Andaman Islands.
* **Regional & Experience Filters**: Filter by Indian zones (*North, South, West, East, North-East*) and experiences (*Royal & Heritage, Spiritual & Sacred, Himalayan, Coastal & Backwaters, Culinary & Culture, Nature & Wildlife*).
* **Smart Distance Sorting**: Sort sanctuaries closest to your Indian city.

### 04. Famous Places, Transit Hubs & Etiquette (`DestinationDetail.jsx`)
* Rich attraction cards with dynamic photography, visiting hours, duration, admission fees in ₹ INR, and curator insider tips.
* **How to Reach**: Nearest airport & major railway station / Vande Bharat Express hub.
* **Signature Cuisine**: Curated regional specialties to try.
* **Interactive Etiquette & Packing Checklist**: Saveable checkboxes for temple dress codes, footwear, UPI/cash readiness, and high-altitude prep.

### 05. Smart Bharat Trip Cost Estimator (`TripCostEstimator.jsx`)
* Benchmark realistic trip budgets in **Indian Rupees (₹ INR)** across traveler count, duration, stay tier (*Backpacker/Zostel*, *Heritage Haveli*, *Royal Palace Luxury*), and transit mode (*Vande Bharat/2AC Rail* vs. *Domestic Flight*).

### 06. Indian Cultural & Festival Calendar (`FestivalCalendar.jsx`)
* Curated guide to marquee spectacles including *Dev Deepawali (Varanasi)*, *Pushkar Camel Fair*, *Durga Puja (Kolkata)*, *Nehru Trophy Snake Boat Race (Alleppey)*, and *Hemis Monastery Festival (Ladakh)*.

### 07. Location Awareness & Live Weather
* **HTML5 Geolocation & Indian Metro Presets**: Detects GPS location or lets visitors pick from New Delhi, Mumbai, Bengaluru, Kolkata, Chennai, Hyderabad, Pune, Jaipur, etc.
* **Dual-Engine Real-Time Weather**: Supports `VITE_OPENWEATHER_API_KEY` with a zero-config live **Open-Meteo** fallback displaying live temperatures (°C/°F), humidity, wind speed, and 5-day outlooks.

### 08. Google Gemini AI Concierge & Day-by-Day Itinerary Planner
* Context-aware chatbot for Indian train tips, temple etiquette, regional food, and best travel seasons.
* Generates structured **Morning, Afternoon, and Evening** timelines budgeted in ₹ INR with dining recommendations, practical tips, and **Print / Export to PDF**.

---

## 🚀 Running Locally

```bash
npm install
npm run dev
```
Open `http://localhost:5173`.

### Production Build & GitHub Pages Deploy
```bash
npm run build
npm run deploy
```

### Optional Environment Variables
Copy `.env.example` to `.env.local` to provide your own keys (the app runs seamlessly out of the box using live zero-key fallbacks if omitted):
```env
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_OPENWEATHER_API_KEY=your_openweather_api_key
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key
```
