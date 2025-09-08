import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";

export default function Testimonials() {
  const { darkMode } = useContext(ThemeContext);

  const testimonials = [
    { name: "Alice", text: "TradePro helped me maximize profits with ease!" },
    { name: "Bob", text: "The charts and analytics are top-notch." },
    { name: "Charlie", text: "Fast execution and secure platform, highly recommended." },
  ];

  return (
    <section
      id="testimonials"
      className={`py-32 px-6 md:px-12 transition-colors duration-500 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <h2
        className={`text-4xl md:text-5xl font-bold text-center mb-20 transition-colors duration-500 ${
          darkMode ? "text-white" : "text-gray-900"
        }`}
      >
        What Our Users Say
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {testimonials.map((t, idx) => (
          <div
            key={idx}
            className={`relative p-10 rounded-2xl shadow-xl transform transition duration-500 hover:scale-105 hover:shadow-2xl ${
              darkMode ? "bg-gray-800/70 text-gray-200" : "bg-white text-gray-700"
            } text-center`}
            style={{ animationDelay: `${idx * 0.2}s`, animationName: "fadeUp" }}
          >
            {/* Testimonial text */}
            <p className="mb-6 text-lg md:text-xl italic">{`"${t.text}"`}</p>

            {/* Name */}
            <h4 className={`font-semibold text-xl md:text-2xl`}>
              {t.name}
            </h4>

            {/* Decorative accent line */}
            <div className="w-16 h-1 bg-gradient-to-r from-yellow-400 to-yellow-200 rounded-full mx-auto mt-4"></div>
          </div>
        ))}
      </div>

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
