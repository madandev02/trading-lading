import React, { useContext } from "react";
import Navbar from "./components/Navbar.jsx";
import HeroRealtime from "./components/HeroRealtime.jsx";
import MarketSummary from "./components/MarketSummary.jsx";
import Features from "./components/Features.jsx";
import Stats from "./components/Stats.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Pricing from "./components/Pricing.jsx";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer.jsx";
import { ThemeContext } from "./context/ThemeContext.jsx";
import SupportChat from "./components/SupportChat.jsx";

export default function App() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"} transition-colors duration-500`}>
      <Navbar />
      <HeroRealtime />
      <MarketSummary darkMode={darkMode} />
      <Features darkMode={darkMode} />
      <Stats darkMode={darkMode} />
      <Testimonials darkMode={darkMode} />
      <Pricing darkMode={darkMode} />
      <CTA darkMode={darkMode} />
      <Footer darkMode={darkMode} />
      <SupportChat darkMode={darkMode} />
    </div>
  );
}
