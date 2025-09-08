import React, { useContext } from "react";
import { ChartBar, Zap, ShieldCheck } from "lucide-react";
import { ThemeContext } from "../context/ThemeContext.jsx";

// Features Section
export default function Features() {
  const { darkMode } = useContext(ThemeContext);

  const features = [
    {
      icon: <ChartBar className={`h-12 w-12 ${darkMode ? "text-white" : "text-gray-900"}`} />,
      title: "Advanced Charts",
      description:
        "Real-time interactive charts with multiple indicators and full customization options.",
    },
    {
      icon: <Zap className={`h-12 w-12 ${darkMode ? "text-white" : "text-gray-900"}`} />,
      title: "Fast Execution",
      description:
        "Execute trades instantly with ultra-low latency for maximum efficiency.",
    },
    {
      icon: <ShieldCheck className={`h-12 w-12 ${darkMode ? "text-white" : "text-gray-900"}`} />,
      title: "Secure Platform",
      description:
        "Enterprise-level security protocols to safeguard all your investments.",
    },
  ];

  return (
    <section
      id="features"
      className={`py-32 px-6 md:px-12 transition-colors duration-500 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <h2
        className={`text-4xl md:text-5xl font-bold text-center mb-20 ${
          darkMode ? "text-white" : "text-gray-900"
        }`}
      >
        Features
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {features.map((f, idx) => (
          <div
            key={idx}
            className={`relative p-10 rounded-2xl shadow-lg transform hover:scale-105 transition duration-500 text-center ${
              darkMode ? "bg-gray-800" : "bg-white"
            }`}
          >
            {/* Icon with gradient background */}
            <div className="mx-auto w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 to-yellow-500 shadow-xl mb-6">
              {f.icon}
            </div>

            {/* Title */}
            <h3
              className={`text-2xl md:text-3xl font-semibold mb-4 ${
                darkMode ? "text-white" : "text-gray-900"
              }`}
            >
              {f.title}
            </h3>

            {/* Description */}
            <p className={`text-base md:text-lg ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
              {f.description}
            </p>

            {/* Decorative gradient accent */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-yellow-400 to-yellow-200 rounded-full mt-6"></div>
          </div>
        ))}
      </div>
    </section>
  );
}
