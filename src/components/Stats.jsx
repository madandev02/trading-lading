import React, { useContext } from "react";
import CountUp from "react-countup";
import { ThemeContext } from "../context/ThemeContext.jsx";

// Stats Section
export default function Stats() {
  const { darkMode } = useContext(ThemeContext);

  const stats = [
    { label: "Active Traders", value: 12000 },
    { label: "Volume Traded ($)", value: 5000000000 },
    { label: "Uptime (%)", value: 99.9 },
  ];

  return (
    <section
      id="stats"
      className={`py-32 px-6 md:px-12 relative overflow-hidden transition-colors duration-500 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2
          className={`text-4xl md:text-5xl font-bold mb-4 transition-colors duration-500`}
        >
          Platform Stats
        </h2>
        <p
          className={`text-lg md:text-xl transition-colors duration-500 ${
            darkMode ? "text-gray-400" : "text-gray-600"
          }`}
        >
          Real-time stats that show the strength and reliability of our platform.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className={`relative rounded-2xl p-12 shadow-xl transform transition duration-500 hover:scale-105 transition-colors ${
              darkMode ? "bg-gray-800/70 text-white" : "bg-gray-100 text-gray-900"
            }`}
            style={{ animationDelay: `${idx * 0.2}s`, animationName: "fadeUp" }}
          >
            <h3 className="text-4xl md:text-5xl font-extrabold mb-2 text-yellow-400">
              <CountUp
                end={stat.value}
                duration={2.5}
                separator=","
                decimals={stat.label.includes("%") ? 1 : 0}
              />
              {stat.label.includes("%") ? "%" : ""}
            </h3>
            <p
              className={`text-lg md:text-xl transition-colors duration-500 ${
                darkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              {stat.label}
            </p>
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
