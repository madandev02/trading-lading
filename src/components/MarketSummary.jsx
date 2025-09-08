import React, { useEffect, useState, useRef, useContext } from "react";
import ApexCharts from "apexcharts";
import { ThemeContext } from "../context/ThemeContext.jsx";

const ASSETS = [
  { symbol: "BTCUSDT", name: "BTC/USDT", type: "crypto" },
  { symbol: "ETHUSDT", name: "ETH/USDT", type: "crypto" },
  { symbol: "AAPL", name: "Apple (AAPL)", type: "stock" },
  { symbol: "TSLA", name: "Tesla (TSLA)", type: "stock" },
];

// ----------------------
// Large candlestick chart
// ----------------------
function LargeChart({ asset, data, darkMode }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  const getOptions = (candles) => ({
    chart: {
      type: "candlestick",
      height: 400,
      toolbar: { show: true },
      background: darkMode ? "#1e293b" : "#ffffff",
      animations: { enabled: false }, // IMPORTANT: no flicker
    },
    series: [{ data: candles }],
    title: {
      text: `${asset.name} Detailed Chart`,
      align: "left",
      style: { color: darkMode ? "#fff" : "#000" },
    },
    xaxis: {
      type: "category",
      labels: { style: { colors: darkMode ? "#fff" : "#000" } },
    },
    yaxis: {
      tooltip: { enabled: true },
      labels: { style: { colors: darkMode ? "#fff" : "#000" } },
    },
    plotOptions: {
      candlestick: {
        colors: {
          upward: darkMode ? "#22c55e" : "#16a34a",
          downward: darkMode ? "#ef4444" : "#dc2626",
        },
      },
    },
    grid: { borderColor: darkMode ? "#334155" : "#e5e7eb" },
  });

  useEffect(() => {
    if (!chartRef.current) return;

    if (!chartInstance.current) {
      // Create chart only once
      chartInstance.current = new ApexCharts(chartRef.current, getOptions(data));
      chartInstance.current.render();
    } else {
      // Update only data to avoid flicker
      chartInstance.current.updateSeries([{ data }], true);
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
        chartInstance.current = null;
      }
    };
  }, [data, darkMode]);

  return <div ref={chartRef}></div>;
}

// ----------------------
// MarketSummary component
// ----------------------
export default function MarketSummary() {
  const { darkMode } = useContext(ThemeContext);
  const [prices, setPrices] = useState({});
  const [changes, setChanges] = useState({});
  const [chartsData, setChartsData] = useState({});
  const [selectedAsset, setSelectedAsset] = useState(null);

  const previousPricesRef = useRef({});

  // Fetch candles for crypto
  const fetchCryptoData = async (symbol) => {
    try {
      const resp = await fetch(
        `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=1m&limit=30`
      );
      const raw = await resp.json();
      return raw.map((k) => ({
        x: new Date(k[0]).toLocaleTimeString(),
        y: [
          parseFloat(k[1]),
          parseFloat(k[2]),
          parseFloat(k[3]),
          parseFloat(k[4]),
        ],
      }));
    } catch (err) {
      console.error("Crypto fetch error:", err);
      return [];
    }
  };

  // Simulated stock data
  const simulateData = (symbol, base) =>
    Array.from({ length: 30 }, (_, i) => {
      const change = (Math.random() - 0.5) * 2;
      const open = base + change;
      const close = open + (Math.random() - 0.5) * 3;
      const high = Math.max(open, close) + Math.random() * 2;
      const low = Math.min(open, close) - Math.random() * 2;
      return { x: `T${i}`, y: [open, high, low, close] };
    });

  // Fetch all assets
  const fetchAllData = async () => {
    const newPrices = {};
    const newCharts = {};
    const newChanges = {};

    for (const asset of ASSETS) {
      let data = [];

      if (asset.type === "crypto") {
        data = await fetchCryptoData(asset.symbol);
      } else if (asset.type === "stock") {
        const base = asset.symbol === "AAPL" ? 175 : 750;
        data = simulateData(asset.symbol, base);
      }

      if (data.length) {
        const last = data[data.length - 1].y[3];
        const prev = previousPricesRef.current[asset.symbol] || last;
        const change = ((last - prev) / prev) * 100;

        newPrices[asset.symbol] = last;
        newCharts[asset.symbol] = data;
        newChanges[asset.symbol] = change;
      }
    }

    setPrices(newPrices);
    setChartsData((prev) => ({ ...prev, ...newCharts })); // merge to avoid reset
    setChanges(newChanges);
    previousPricesRef.current = newPrices;

    // Set default selected asset only once
    if (!selectedAsset && ASSETS.length > 0) {
      setSelectedAsset(ASSETS[0]);
    }
  };

  useEffect(() => {
    fetchAllData();
    const interval = setInterval(fetchAllData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className={`py-12 px-6 md:px-12 transition-colors duration-500 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Market Overview</h2>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ASSETS.map((asset) => {
            const price = prices[asset.symbol];
            const change = changes[asset.symbol];
            const isUp = change >= 0;

            return (
              <button
                key={asset.symbol}
                onClick={() => setSelectedAsset(asset)}
                className={`p-4 rounded-xl shadow-lg text-left transition transform hover:scale-105 ${
                  darkMode
                    ? selectedAsset?.symbol === asset.symbol
                      ? "bg-gray-800 ring-2 ring-blue-400"
                      : "bg-gray-700"
                    : selectedAsset?.symbol === asset.symbol
                    ? "bg-white ring-2 ring-blue-400"
                    : "bg-gray-100"
                }`}
              >
                <h3 className="text-lg font-semibold">{asset.name}</h3>
                <p className="text-xl font-bold mt-2">
                  {price ? `$${price.toLocaleString()}` : "Loading..."}
                </p>
                {change !== undefined && (
                  <p
                    className={`text-sm font-medium mt-1 ${
                      isUp ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {isUp ? "▲" : "▼"} {change.toFixed(2)}%
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Large chart */}
        {selectedAsset &&
          chartsData[selectedAsset.symbol] &&
          chartsData[selectedAsset.symbol].length > 0 && (
            <div
              className={`mt-12 p-6 rounded-2xl shadow-2xl transition-colors duration-500 ${
                darkMode ? "bg-gray-800" : "bg-white"
              }`}
            >
              <LargeChart
                asset={selectedAsset}
                data={chartsData[selectedAsset.symbol]}
                darkMode={darkMode}
              />
            </div>
          )}
      </div>
    </section>
  );
}
