import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon, Menu, X, Terminal } from "lucide-react";
import { personalInfo } from "../data";

interface NavbarProps {
  darkMode: boolean;
  toggleTheme: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navbar({ darkMode, toggleTheme, activeSection, setActiveSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Timeline" },
    { id: "projects", label: "Projects" },
    { id: "modules", label: "Vision & Services" },
    { id: "github", label: "Intelligence" },
    { id: "contact", label: "Contact" }
  ];

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/5 py-3 bg-white/5 dark:bg-black/40 backdrop-blur-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick("hero")}>
            <div className="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-sans font-bold text-sm shadow-[0_0_15px_rgba(99,102,241,0.4)] relative border border-white/20">
              <img
                src={personalInfo.avatar}
                alt="NR Logo Avatar"
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const initials = document.getElementById("nav-avatar-initials");
                  if (initials) initials.style.display = 'flex';
                }}
              />
              <span id="nav-avatar-initials" style={{ display: 'none' }} className="absolute inset-0 flex items-center justify-center text-white font-sans font-extrabold text-xs">NR</span>
            </div>
            <span className="font-sans font-bold text-base tracking-tight text-gray-900 dark:text-white flex items-center gap-1.5 hover:text-indigo-400 dark:hover:text-indigo-400 transition-colors">
              NAVEEN RAJPOOT <span className="font-mono text-xs text-indigo-400 font-normal">//2026</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-item-${item.id}`}
                  className={`px-3.5 py-1.5 font-sans text-xs uppercase tracking-widest font-semibold rounded-md transition-all relative ${
                    active
                      ? "text-indigo-500 dark:text-indigo-400 bg-indigo-500/10 dark:bg-indigo-500/10 border border-indigo-500/20"
                      : "text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400"
                    />
                  )}
                </button>
              );
            })}

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              id="theme-toggle-desktop"
              className="ml-3 p-2 rounded-full border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:text-indigo-400 dark:hover:text-indigo-400 hover:border-indigo-400/50 hover:bg-indigo-500/10 transition-all cursor-pointer"
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleTheme}
              id="theme-toggle-mobile"
              className="p-2 rounded-full border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 transition-all cursor-pointer"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              id="hamburger-menu-toggle"
              className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-b border-white/5 bg-white/5 dark:bg-black/60 backdrop-blur-xl"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navItems.map((item) => {
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-4 py-2.5 font-sans text-sm uppercase tracking-widest font-bold rounded-lg ${
                      active
                        ? "text-indigo-400 bg-indigo-500/10 border border-indigo-500/20"
                        : "text-gray-650 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
