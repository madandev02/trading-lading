import React, { useState, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";

// Pricing Section
export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const { darkMode } = useContext(ThemeContext);

  const plans = [
    {
      title: "Basic",
      price: "$29/mo",
      features: ["Real-time charts", "1 trading pair", "Email support"],
    },
    {
      title: "Pro",
      price: "$99/mo",
      features: ["All Basic features", "5 trading pairs", "Priority support"],
      popular: true,
    },
    {
      title: "Enterprise",
      price: "$299/mo",
      features: [
        "All Pro features",
        "Unlimited trading pairs",
        "Dedicated account manager",
      ],
    },
  ];

  return (
    <section
      id="pricing"
      className={`py-32 px-6 md:px-12 transition-colors duration-500 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <h2
        className={`text-4xl md:text-5xl font-bold text-center mb-20 transition-colors duration-500`}
      >
        Pricing Plans
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {plans.map((plan, idx) => {
          const isSelected = selectedPlan === plan.title;
          return (
            <div
              key={idx}
              onClick={() => setSelectedPlan(plan.title)}
              className={`relative p-10 rounded-2xl transform transition duration-500 cursor-pointer 
                ${
                  plan.popular
                    ? "bg-gradient-to-tr from-yellow-400 to-yellow-300 text-gray-900 shadow-2xl"
                    : darkMode
                    ? "bg-gray-800 text-white shadow-lg"
                    : "bg-white text-gray-900 shadow-lg"
                }
                ${isSelected ? "ring-4 ring-yellow-400" : ""}
                hover:scale-105 hover:shadow-2xl`}
              style={{ animationDelay: `${idx * 0.2}s`, animationName: "fadeUp" }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <span className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-gray-900 text-yellow-400 px-4 py-1 rounded-full text-sm font-bold shadow-md">
                  Most Popular
                </span>
              )}

              {/* Title */}
              <h3 className={`text-2xl md:text-3xl font-semibold mb-4`}>
                {plan.title}
              </h3>

              {/* Price */}
              <p className={`text-3xl md:text-4xl font-bold mb-6`}>
                {plan.price}
              </p>

              {/* Features */}
              <ul className="mb-8 space-y-3">
                {plan.features.map((f, i) => (
                  <li
                    key={i}
                    className={`text-lg transition-colors duration-500 ${
                      darkMode ? "text-gray-500" : "text-gray-700"
                    }`}
                  >
                    {f}
                  </li>
                ))}
              </ul>

              {/* Subscribe Button */}
              <button
                className={`px-6 py-3 rounded-lg font-semibold transition w-full
                  ${
                    plan.popular
                      ? darkMode
                        ? "bg-gray-900 text-yellow-400 hover:bg-gray-800"
                        : "bg-gray-900 text-yellow-400 hover:bg-gray-800"
                      : darkMode
                      ? "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
                      : "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
                  }`}
              >
                Subscribe
              </button>
            </div>
          );
        })}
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
