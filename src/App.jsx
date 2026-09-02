import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { TravelProvider } from "./context/TravelContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LocationModal from "./components/LocationModal";
import ChatbotDrawer from "./components/ChatbotDrawer";
import Home from "./pages/Home";
import DestinationDetail from "./pages/DestinationDetail";
import ItineraryPage from "./pages/ItineraryPage";
import FavoritesPage from "./pages/FavoritesPage";

export default function App() {
  return (
    <TravelProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-[#080B11] text-slate-100 font-sans selection:bg-[#E0A96D] selection:text-slate-950">
          {/* Top Sticky Navbar */}
          <Navbar />

          {/* Main Routing Views */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/destination/:id" element={<DestinationDetail />} />
              <Route path="/itinerary" element={<ItineraryPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              {/* Fallback to Home */}
              <Route path="*" element={<Home />} />
            </Routes>
          </main>

          {/* Global Location Awareness Modal */}
          <LocationModal />

          {/* Global Conversational Chatbot Drawer */}
          <ChatbotDrawer />

          {/* Editorial Footer */}
          <Footer />
        </div>
      </Router>
    </TravelProvider>
  );
}
