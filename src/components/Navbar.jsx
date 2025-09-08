import React, { useState, useEffect, useContext } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { ThemeContext } from "../context/ThemeContext.jsx";

export default function Navbar() {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setHidden(currentY > lastScrollY && currentY > 80);
      setLastScrollY(currentY);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((currentY / docHeight) * 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { href: "#features", label: "Features" },
    { href: "#pricing", label: "Pricing" },
    { href: "#stats", label: "Stats" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-transform duration-500 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        className="h-1 bg-yellow-400 transition-all duration-200"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <a href="#" className="text-2xl font-bold text-gray-900 dark:text-yellow-400">
            TradePro
          </a>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8 text-gray-700 dark:text-gray-300 font-medium">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-yellow-400 transition">
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right section */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
              {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
            </button>

            <button className="bg-yellow-400 text-gray-900 px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition">
              Get Started
            </button>
          </div>

          {/* Mobile Menu */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-800 dark:text-gray-300 focus:outline-none"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {open && (
          <nav className="md:hidden bg-white/90 dark:bg-gray-800/95 px-6 py-6 space-y-4 text-gray-800 dark:text-gray-300 font-medium backdrop-blur-lg border-t border-gray-200 dark:border-gray-700">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="block hover:text-yellow-400 transition" onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition w-full"
            >
              {darkMode ? (
                <>
                  <Sun size={20} className="text-yellow-400" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon size={20} className="text-gray-800 dark:text-gray-300" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
