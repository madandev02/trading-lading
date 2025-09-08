import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";

export default function CTA() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <section
      id="contact"
      className={`py-32 px-6 md:px-12 text-center rounded-3xl mx-6 md:mx-12 my-16 shadow-2xl relative overflow-hidden transition-colors duration-500 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-r from-yellow-400 to-yellow-300 text-gray-900"
      }`}
      style={{
        animationName: "fadeUp",
        animationDuration: "1s",
        animationFillMode: "forwards",
      }}
    >
      {/* Decorative glow circles */}
      <div
        className={`absolute -top-16 -left-16 w-48 h-48 rounded-full filter blur-3xl transition-colors duration-500 ${
          darkMode ? "bg-gray-700/20" : "bg-yellow-200/30"
        }`}
      ></div>
      <div
        className={`absolute -bottom-16 -right-16 w-64 h-64 rounded-full filter blur-3xl transition-colors duration-500 ${
          darkMode ? "bg-gray-800/20" : "bg-yellow-300/30"
        }`}
      ></div>

      {/* Content */}
      <h2 className={`text-4xl md:text-5xl font-extrabold mb-6 transition-colors duration-500`}>
        Ready to start trading?
      </h2>
      <p
        className={`mb-8 text-lg md:text-xl transition-colors duration-500 ${
          darkMode ? "text-gray-300" : "text-gray-900/90"
        }`}
      >
        Join thousands of traders using TradePro to grow their investments.
      </p>

      <button
        className={`px-8 py-4 rounded-xl font-bold transition transform hover:scale-105 shadow-lg ${
          darkMode
            ? "bg-yellow-500 text-gray-900 hover:bg-yellow-400"
            : "bg-gray-900 text-yellow-400 hover:bg-gray-800"
        }`}
      >
        Get Started Now
      </button>

      {/* Fade-up animation keyframes */}
      <style jsx>{`
        @keyframes fadeUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
