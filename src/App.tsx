/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import AestheticModules from "./components/AestheticModules";
import GithubActivity from "./components/GithubActivity";
import Contact from "./components/Contact";
import AIChatbot from "./components/AIChatbot";

export default function App() {
  const [loading, setLoading] = useState(() => {
    try {
      return !sessionStorage.getItem("naveen_portfolio_has_loaded");
    } catch {
      return true;
    }
  });
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState("hero");
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isMobile, setIsMobile] = useState(false);

  // Load and apply theme registry
  useEffect(() => {
    const savedTheme = localStorage.getItem("naveen_portfolio_theme");
    if (savedTheme === "light") {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    } else {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }

    // Check if client screen width represents mobile to toggle certain animations
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const toggleTheme = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("naveen_portfolio_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("naveen_portfolio_theme", "light");
    }
  };

  // Monitor mouse coordinates for magnetic / glow trailing effects
  useEffect(() => {
    if (isMobile) return;
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isMobile]);

  // Handle active section identification using an IntersectionObserver
  useEffect(() => {
    const sectionIds = ["hero", "about", "skills", "experience", "projects", "modules", "github", "contact"];
    const observers = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.25 }
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, [loading]);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="sys-loader" onComplete={() => {
            try {
              sessionStorage.setItem("naveen_portfolio_has_loaded", "true");
            } catch (e) {
              // Ignore
            }
            setLoading(false);
          }} />
        ) : (
          <motion.div
            key="sys-cabinet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100 font-sans cursor-default select-none relative overflow-x-hidden"
          >
            {/* Desktop mouse-following ambient neon glow back-blob */}
            {!isMobile && (
              <motion.div
                className="pointer-events-none fixed z-30 w-8 h-8 rounded-full bg-cyan-400/25 blur-[3px] border border-cyan-400/30 mix-blend-difference"
                animate={{
                  x: mousePos.x - 16,
                  y: mousePos.y - 16,
                }}
                transition={{
                  type: "spring",
                  damping: 35,
                  stiffness: 450,
                  mass: 0.2
                }}
              />
            )}

            {!isMobile && (
              <motion.div
                className="pointer-events-none fixed z-20 w-80 h-80 rounded-full bg-cyan-400/5 dark:bg-cyan-500/[0.03] blur-[120px]"
                animate={{
                  x: mousePos.x - 160,
                  y: mousePos.y - 160,
                }}
                transition={{
                  type: "spring",
                  damping: 50,
                  stiffness: 120,
                  mass: 0.8
                }}
              />
            )}

            {/* Global navigation menu */}
            <Navbar
              darkMode={darkMode}
              toggleTheme={toggleTheme}
              activeSection={activeSection}
              setActiveSection={setActiveSection}
            />

            {/* Core Section Blocks */}
            <main>
              <Hero />
              <About />
              <Skills />
              <Experience />
              <Projects />
              <AestheticModules />
              <GithubActivity />
              <Contact />
            </main>

            {/* Interactive AI Companion Chatbot Drawer */}
            <AIChatbot />

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

