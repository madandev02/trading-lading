import React, { useState, useContext, useRef, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MessageCircle, X } from "lucide-react";

export default function SupportChat() {
  const { darkMode } = useContext(ThemeContext);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "support", text: "👋 Welcome to TradePro Support! How can we assist you today?" },
  ]);
  const [inputValue, setInputValue] = useState("");

  const chatEndRef = useRef(null);

  // Auto-scroll 
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage = { from: "user", text: inputValue.trim() };
    setMessages((prev) => [...prev, newMessage]);
    setInputValue("");

    // Response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: "support",
          text: "Thank you for your message! Our team will respond shortly. 🚀",
        },
      ]);
    }, 800);
  };

  return (
    <>
      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className={`fixed bottom-20 right-6 w-80 sm:w-96 h-[470px] flex flex-col rounded-2xl overflow-hidden shadow-2xl border backdrop-blur-xl z-50
              ${darkMode ? "bg-gray-900/95 border-gray-800" : "bg-white/90 border-gray-200"}`}
          >
            {/* Header */}
            <div
              className={`flex justify-between items-center px-5 py-4 font-semibold text-lg ${
                darkMode
                  ? "bg-gray-800 text-gray-100 border-b border-gray-700"
                  : "bg-gray-100 text-gray-900 border-b border-gray-200"
              }`}
            >
              <span className="flex items-center gap-2">
                Support
                <span
                  className={`w-2 h-2 rounded-full ${
                    darkMode ? "bg-green-400" : "bg-green-500"
                  }`}
                ></span>
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:scale-110 transition-transform"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 support-chat">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`max-w-[85%] px-4 py-2 rounded-lg text-sm font-medium shadow ${
                    msg.from === "user"
                      ? darkMode
                        ? "bg-green-600 text-white self-end ml-auto"
                        : "bg-green-500 text-white self-end ml-auto"
                      : darkMode
                      ? "bg-gray-700 text-gray-100 self-start"
                      : "bg-gray-200 text-gray-900 self-start"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              <div ref={chatEndRef}></div>
            </div>

            {/* Input */}
            <div
              className={`flex items-center p-3 border-t ${
                darkMode ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-gray-50"
              }`}
            >
              <input
                type="text"
                placeholder="Type your message..."
                className={`flex-1 px-3 py-2 rounded-lg text-sm focus:outline-none transition ${
                  darkMode
                    ? "bg-gray-900 text-white placeholder-gray-400"
                    : "bg-white text-gray-900 placeholder-gray-500"
                }`}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleSend}
                className={`ml-3 p-2 rounded-lg shadow-md transition ${
                  darkMode
                    ? "bg-green-600 hover:bg-green-500"
                    : "bg-green-500 hover:bg-green-400"
                }`}
              >
                <Send className="w-4 h-4 text-white" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen((prev) => !prev)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 250, damping: 15 }}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center shadow-lg border overflow-hidden group z-50
          ${
            darkMode
              ? "bg-gray-900 border-green-500/30 hover:border-green-400/60"
              : "bg-white border-green-400/40 hover:border-green-500/70"
          }`}
      >
        {/* Glow Halo */}
        <span
          className={`absolute inset-0 rounded-full blur-md opacity-70 transition duration-300 group-hover:opacity-100 ${
            darkMode ? "bg-green-500/50" : "bg-green-400/40"
          }`}
        ></span>

        {/* Icon */}
        <span
          className={`relative z-10 flex items-center justify-center w-full h-full ${
            darkMode ? "text-green-400" : "text-green-600"
          }`}
        >
          <MessageCircle className="w-6 h-6" />
        </span>
      </motion.button>
    </>
  );
}
