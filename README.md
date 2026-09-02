# TERRA · Design-Led World Travel & AI Companion

[![React](https://img.shields.io/badge/React-18.3-blue.svg)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC.svg)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8.2-646CFF.svg)](https://vitejs.dev/)
[![Google Gemini](https://img.shields.io/badge/AI-Google%20Gemini%201.5-8E75C2.svg)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

An editorial, design-led travel web application engineered for the **designesthetics Front-End Developer Assignment**. Built with considered layout, restraint, typographic rhythm, live atmospheric weather, location awareness, dynamic high-resolution photography, and an intelligent day-by-day itinerary planner powered by Google Gemini AI.

---

## 🌟 Core Requirements & Features

### 01. Landing Experience
* **Looping Hero Video**: A cinematic, high-definition background video loop capturing natural landscapes, designed to draw visitors in and invite them to scroll.
* **Ambient Sound Toggle**: User-controlled audio mute/unmute toggle.
* **Instant Search & Jump**: Search input with trending destination shortcuts that smoothly scrolls down to the explorer.

### 02. Destination Explorer
* **Filter by Region**: Multi-continent filtering across Europe, Asia, North America, Africa, and Oceania.
* **Filter by Experience**: Categories including *Culture*, *Coastal*, *Adventure*, *Nature*, and *Culinary*.
* **Smart Sorting**: Sort destinations by curated ranking, alphabetical order, or closest distance to the user.
* **Dedicated Sanctuary Pages**: Each destination features its own detailed page with climate statistics, cultural etiquette, language, currency, and high-resolution photography.

### 03. Famous Places & Experiences (Not a Bare List)
* Rather than a plain list of names, notable attractions are presented as **rich experiential cards** featuring:
  * Dynamic high-definition photography
  * Category tags (*Shinto Shrine*, *Natural Wonder*, *Glacial Alpine Lake*, etc.)
  * **Recommended Duration** (e.g., *2.5 - 3 hours*)
  * **Optimal Visiting Window** (e.g., *Sunrise 6:00 AM - 7:30 AM before tour crowds*)
  * **Admission & Entry Fees**
  * **Curator's Insider Tip** (e.g., specific photography viewpoints, secret garden tea houses, avoiding sneaker waves)

### 04. Location Awareness & Proximity
* **HTML5 Geolocation**: Prompts the visitor for their browser location and displays live GPS status.
* **Reverse Geocoding**: Automatically resolves latitude and longitude to the visitor's city and country.
* **Distance Calculation**: Computes real-world flight/travel distance using the Haversine formula (e.g., *"9,540 km from you"*).
* **Manual City Search**: If location permission is denied or if the visitor wants to explore from elsewhere, an instant modal search allows selecting any global city (London, New York, Tokyo, Sydney, Paris, etc.).

### 05. Real-Time Weather Integration
* **Live Atmospheric Readings**: Fetches actual real-world temperature, "feels like" temperature, humidity percentage, wind speed (km/h), condition descriptions, and upcoming 5-day forecasts.
* **Dual-Engine Architecture**:
  * Supports **OpenWeatherMap API** via `VITE_OPENWEATHER_API_KEY`.
  * Features a zero-configuration live fallback to **Open-Meteo API** (requires no key, 100% reliable real-time meteorological data worldwide).
* **Unit Switcher**: Seamless toggle between Celsius (°C) and Fahrenheit (°F).

### 06. Dynamic Imagery
* Destination and attraction photographs are dynamically resolved from image sources (**Unsplash / Pexels**) rather than hardcoded static files.
* Supports `VITE_UNSPLASH_ACCESS_KEY` for live image search queries, backed by curated high-resolution photographic fallbacks.

### 07. Google Gemini AI Conversational Assistant
* An interactive, slide-over AI Concierge powered by **Google Gemini 1.5 Flash**.
* Context-aware: recognizes which destination the visitor is currently viewing.
* Answers essential traveler questions:
  * *"How long should I spend in Kyoto?"*
  * *"What are the top must-see landmarks?"*
  * *"When is the best season to visit for weather and festivals?"*
  * *"What authentic regional delicacies must I try?"*
* Formats responses in clean markdown with actionable bullet points.

### 08. Structured Day-by-Day Itinerary Planning (Not a Block of Chat Text)
* Dedicated trip-planning studio where travelers customize:
  * **Destination**
  * **Trip Duration** (1 to 7 Days)
  * **Travel Philosophy** (Balanced Cultural, Culinary & Gastronomic, Active Adventure, Slow Travel & Wellness, Romantic & Scenic)
  * **Pacing** (Relaxed, Balanced, Fast-Paced)
  * **Budget Tier** (Mindful Budget, Comfortable, Boutique Luxury)
* **Visual Day-by-Day Timeline**:
  * Organized by interactive day tabs (Day 1, Day 2, Day 3...)
  * Broken down into **Morning**, **Afternoon**, and **Evening** blocks with scheduled hours, activity descriptions, and specific locations
  * Dedicated **Dining Recommendation** and daily **Insider Practical Tip**
  * Estimated daily budget and packing recommendations
  * **Print / Export to PDF** formatted with clean print-ready CSS stylesheets
  * **Save Plan** locally for quick retrieval

---

## 🎨 Visual Design & Typography

In alignment with designesthetics' design-led philosophy, the interface avoids default templates in favor of bespoke craftsmanship:
* **Palette**: Midnight Slate (`#080B11`), Warm Champagne Gold (`#E0A96D`), Cream Sand (`#F7F5F0`), with frosted glassmorphism overlays.
* **Typography**:
  * *Playfair Display & Cormorant Garamond*: Editorial serif headlines evoking luxury travel publications.
  * *Plus Jakarta Sans*: Crisp, legible modern sans-serif for body copy and UI navigation.
* **Motion & Polish**: Restrained arrival fades, subtle pulse indicators, hover card elevations, and celebratory confetti upon itinerary generation.
* **State Design (When Things Go Wrong)**:
  * Denied location permissions gracefully explain how to search manually without blocking the user.
  * Empty search results display a clear recovery button ("Reset All Filters").
  * Network/API rate limits seamlessly drop into local curated fallback intelligence.

---

## 🛠️ Tech Stack & Dependencies

* **Frontend Framework**: React 18
* **Styling**: Tailwind CSS 3.4 + PostCSS + Autoprefixer
* **Icons**: Lucide React
* **Routing**: React Router DOM (v7)
* **Animation & Micro-interactions**: Framer Motion & Canvas-Confetti
* **Build Tool**: Vite 8

---

## 🚀 Getting Started Locally

### Prerequisites
* Node.js 18+ installed on your machine.
* npm (comes with Node.js).

### Installation & Launch

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/travel-app.git
   cd travel-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables (Optional)**:
   The application works out of the box with zero configuration thanks to built-in live API fallbacks. To connect your personal API keys, copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Add your keys:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   VITE_OPENWEATHER_API_KEY=your_openweather_api_key_here
   VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here
   ```

4. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

5. **Open in VS Code**:
   ```bash
   code .
   ```

---

## 📦 Building & Deploying

### Production Build
```bash
npm run build
```
The optimized production bundle will be generated in the `dist/` directory.

### Deploying to Vercel (Recommended)
1. Install the Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project root.
3. Add any environment variables (`VITE_GEMINI_API_KEY`, etc.) in the Vercel project settings dashboard.

*(The repository includes a pre-configured `vercel.json` and `public/_redirects` to handle client-side routing on any host without 404 errors).*

### Deploying to Netlify
1. Connect your GitHub repository to Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`

---

## 📋 Evaluation Checklist

| Assignment Requirement | Status | Implementation Details |
| :--- | :---: | :--- |
| **01. Landing experience** | ✅ Complete | Looping video hero with muted toggle, editorial typography, and scroll cue |
| **02. Destination explorer** | ✅ Complete | Multi-filter (continent, category), live search, sorting, and dedicated detail pages |
| **03. Famous places** | ✅ Complete | Rich cards with photo, hours, duration, tips, and fees (not a bare list) |
| **04. Location awareness** | ✅ Complete | Browser geolocation + reverse geocode + distance in km + manual city search modal |
| **05. Real-time weather** | ✅ Complete | OpenWeather API integration + live Open-Meteo fallback + 5-day forecast + °C/°F toggle |
| **06. Dynamic images** | ✅ Complete | Dynamic resolution via Unsplash API with cached fallbacks |
| **07. AI chatbot** | ✅ Complete | Google Gemini conversational assistant for travel duration, sights, and timing |
| **08. Itinerary planning** | ✅ Complete | Day-by-day morning/afternoon/evening timeline with dining recommendations and print export |
| **Responsive design** | ✅ Complete | Fully tested across mobile (375px), tablet (768px), and wide desktop (1440px) |
| **Design aesthetics** | ✅ Complete | Bespoke serif typography, dark luxury palette, and restrained animations |
| **No committed secrets** | ✅ Complete | Environment variables in `.env.local` strictly excluded in `.gitignore` |

---

## 📄 License
MIT © designesthetics Travel Assignment Submission
