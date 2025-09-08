// HeroRealtime.jsx
import React, { useEffect, useState, useRef, useContext } from "react";
import Chart from "react-apexcharts";
import { ThemeContext } from "../context/ThemeContext.jsx";

/**
 * HeroRealtime
 * - Displays real-time BTC/USDT candlestick chart
 * - Uses Binance WebSocket for live updates
 * - Keeps last 60 candles and updates smoothly
 * - Also shows current price, 24h change, and volume
 */
export default function HeroRealtime() {
  const { darkMode } = useContext(ThemeContext);

  const [candles, setCandles] = useState([]);
  const [marketData, setMarketData] = useState({
    price: 0,
    change: 0,
    volume: 0,
  });

  const wsCandlesRef = useRef(null);
  const wsTickerRef = useRef(null);
  const firstPriceRef = useRef(null);

  // Fetch initial candles from Binance
  const fetchInitialCandles = async () => {
    try {
      const res = await fetch(
        "https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1m&limit=60"
      );
      const data = await res.json();

      const formatted = data.map((d) => ({
        x: new Date(d[0]),
        y: [
          parseFloat(d[1]), // Open
          parseFloat(d[2]), // High
          parseFloat(d[3]), // Low
          parseFloat(d[4]), // Close
        ],
      }));

      setCandles(formatted);

      if (formatted.length > 0) {
        firstPriceRef.current = formatted[0].y[0]; // Save first open price
      }
    } catch (err) {
      console.error("Error fetching initial candles:", err);
    }
  };

  useEffect(() => {
    fetchInitialCandles();

    // --- WebSocket for candlestick updates ---
    wsCandlesRef.current = new WebSocket(
      "wss://stream.binance.com:9443/ws/btcusdt@kline_1m"
    );

    wsCandlesRef.current.onmessage = (event) => {
      const message = JSON.parse(event.data);
      const k = message.k;

      const newCandle = {
        x: new Date(k.t),
        y: [
          parseFloat(k.o),
          parseFloat(k.h),
          parseFloat(k.l),
          parseFloat(k.c),
        ],
      };

      setCandles((prev) => {
        if (!prev.length) return [newCandle];

        const updated = [...prev];

        // If last candle has same timestamp, replace it
        if (updated[updated.length - 1].x.getTime() === newCandle.x.getTime()) {
          updated[updated.length - 1] = newCandle;
        } else {
          updated.push(newCandle);
        }

        // Keep only last 60 candles
        return updated.slice(-60);
      });
    };

    // --- WebSocket for real-time price and volume ---
    wsTickerRef.current = new WebSocket(
      "wss://stream.binance.com:9443/ws/btcusdt@miniTicker"
    );

    wsTickerRef.current.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      const price = parseFloat(msg.c);
      const volume = parseFloat(msg.v);

      setMarketData({
        price,
        change:
          firstPriceRef.current
            ? (((price - firstPriceRef.current) / firstPriceRef.current) * 100).toFixed(2)
            : "0.00",
        volume,
      });
    };

    return () => {
      if (wsCandlesRef.current) wsCandlesRef.current.close();
      if (wsTickerRef.current) wsTickerRef.current.close();
    };
  }, []);

  // Chart configuration
  const chartOptions = {
    chart: {
      type: "candlestick",
      background: "transparent",
      animations: { enabled: false },
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    theme: {
      mode: darkMode ? "dark" : "light",
    },
    xaxis: {
      type: "datetime",
      labels: {
        style: {
          colors: darkMode ? "#e5e7eb" : "#374151",
        },
      },
      axisBorder: {
        color: darkMode ? "#4b5563" : "#e5e7eb",
      },
      axisTicks: {
        color: darkMode ? "#4b5563" : "#e5e7eb",
      },
    },
    yaxis: {
      tooltip: { enabled: true },
      labels: {
        style: {
          colors: darkMode ? "#e5e7eb" : "#374151",
        },
      },
    },
    grid: {
      borderColor: darkMode ? "#374151" : "#e5e7eb",
    },
    tooltip: {
      theme: darkMode ? "dark" : "light",
      y: {
        formatter: (value) => `$${value.toFixed(2)}`,
      },
    },
    plotOptions: {
      candlestick: {
        colors: {
          upward: "#16a34a",
          downward: "#dc2626",
        },
      },
    },
  };

  const series = [
    {
      data: candles,
    },
  ];

  return (
    <section
      className={`relative pt-28 pb-20 px-6 md:px-12 transition-colors duration-500 ${
        darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      }`}
    >
      {/* Glow background */}
      <div
        className={`absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full blur-3xl animate-pulse ${
          darkMode ? "bg-blue-600/20" : "bg-blue-300/20"
        }`}
      ></div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header with stats */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
              BTC/USDT{" "}
              <span className={darkMode ? "text-blue-400" : "text-blue-600"}>
                Realtime
              </span>
            </h1>
            <p className={darkMode ? "text-gray-400" : "text-gray-600"}>
              Live Bitcoin candlestick chart powered by Binance
            </p>

            <div className="flex items-center gap-8 mt-4">
              {/* Current Price */}
              <div>
                <p className="text-sm text-gray-400">Current Price</p>
                <p
                  className={`text-3xl font-bold ${
                    marketData.change >= 0 ? "text-green-500" : "text-red-500"
                  }`}
                >
                  ${marketData.price.toLocaleString()}
                </p>
              </div>

              {/* 24h Change */}
              <div>
                <p className="text-sm text-gray-400">24h Change</p>
                <p
                  className={`text-lg font-semibold ${
                    marketData.change >= 0 ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {marketData.change >= 0 ? "▲" : "▼"} {marketData.change}%
                </p>
              </div>

              {/* Volume */}
              <div>
                <p className="text-sm text-gray-400">Volume</p>
                <p className="text-lg font-medium text-sky-500">
                  {marketData.volume.toLocaleString()} BTC
                </p>
              </div>
            </div>
          </div>

          <button
            className={`relative px-8 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 transition ${
              darkMode
                ? "bg-yellow-500 text-gray-900 hover:bg-yellow-400"
                : "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
            }`}
          >
            🚀 Start Trading
          </button>
        </div>

        {/* Chart */}
        <div
          className={`rounded-2xl shadow-2xl border p-4 ${
            darkMode
              ? "bg-gray-800 border-gray-700"
              : "bg-gray-100 border-gray-200"
          }`}
          style={{ height: 420 }}
        >
          <Chart options={chartOptions} series={series} type="candlestick" height="100%" />
        </div>
      </div>
    </section>
  );
}
