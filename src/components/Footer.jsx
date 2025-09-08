import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";

export default function Footer() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <footer
      className={`relative py-16 px-6 md:px-12 overflow-hidden transition-colors duration-500 ${
        darkMode ? "bg-gray-900 text-gray-300" : "bg-gray-50 text-gray-800"
      }`}
    >
      {/* Decorative gradient circles */}
      <div
        className={`absolute -top-16 -left-16 w-48 h-48 rounded-full filter blur-3xl ${
          darkMode ? "bg-yellow-400/20" : "bg-yellow-300/30"
        }`}
      ></div>
      <div
        className={`absolute -bottom-16 -right-16 w-64 h-64 rounded-full filter blur-3xl ${
          darkMode ? "bg-yellow-300/20" : "bg-yellow-400/30"
        }`}
      ></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Logo */}
        <p
          className={`text-3xl md:text-4xl font-extrabold ${
            darkMode ? "text-yellow-400" : "text-yellow-500"
          }`}
        >
          TradePro
        </p>

        {/* Navigation links */}
        <div className="flex gap-6 flex-wrap justify-center md:justify-start">
          {["Features", "Pricing", "Stats", "Testimonials", "Contact"].map(
            (link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`relative transition-all after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full ${
                  darkMode ? "text-gray-300 hover:text-yellow-400" : "text-gray-800 hover:text-yellow-500"
                }`}
              >
                {link}
              </a>
            )
          )}
        </div>
      </div>

      {/* Divider */}
      <div
        className={`border-t mt-12 ${
          darkMode ? "border-gray-700" : "border-gray-300"
        }`}
      ></div>

      {/* Copyright */}
      <p
        className={`text-center mt-8 text-sm md:text-base ${
          darkMode ? "text-gray-500" : "text-gray-600"
        }`}
      >
        © 2025 TradePro. All rights reserved.
      </p>
    </footer>
  );
}
