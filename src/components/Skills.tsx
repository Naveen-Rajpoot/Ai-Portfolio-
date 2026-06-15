import React, { useState } from "react";
import { motion } from "motion/react";
import { Brain, Code2, Server, Laptop, ChevronRight, Sparkles, Layers } from "lucide-react";
import { skills } from "../data";
import { Skill } from "../types";
import { InteractiveGlowCard } from "./InteractiveGlowCard";

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | "AI/ML" | "Frontend" | "Backend" | "Other">("All");

  const categories = ["All", "AI/ML", "Frontend", "Backend", "Other"];

  const filteredSkills = selectedCategory === "All"
    ? skills
    : skills.filter(skill => skill.category === selectedCategory);

  // Split skills into Highlights (circular meters) versus General Stack (linear bars)
  const highlightedSkillNames = ["AI/ML (NLP, PyTorch, Gemini)", "React / Vite", "Python", "UI/UX Design"];
  const highlights = skills.filter(s => highlightedSkillNames.includes(s.name));
  const generalStack = filteredSkills.filter(s => !highlightedSkillNames.includes(s.name) || selectedCategory !== "All");

  const getIcon = (name: string) => {
    switch (name) {
      case "Brain": return <Brain className="w-5 h-5" />;
      case "Code2": return <Code2 className="w-5 h-5" />;
      case "Server": return <Server className="w-5 h-5" />;
      default: return <Laptop className="w-5 h-5" />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-white dark:bg-[#030303]/40 text-gray-900 dark:text-white border-b border-white/5 relative overflow-hidden">
      <div className="absolute top-[10%] left-[5%] w-[25vw] h-[25vw] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-white/5 dark:bg-white/5 backdrop-blur-md font-sans text-[10px] font-bold uppercase tracking-widest text-indigo-400 mb-3"
          >
            <Layers className="w-3.5 h-3.5" />
            SEC_ENGINE_CAPABILITIES // INTEL
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight"
          >
            System <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">Capabilities</span> & Stack
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-1 w-24 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Flagship Skills - CIRCULAR GAUGES */}
        <div className="mb-16">
          <div className="text-left mb-8">
            <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-500">Core Disciplines</span>
            <h3 className="font-sans font-extrabold text-lg text-gray-900 dark:text-white mt-1">Foundational Vectors</h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((skill, idx) => {
              const radius = 34;
              const circumference = 2 * Math.PI * radius;
              const strokeDashoffset = circumference - (skill.level / 100) * circumference;

              // Alternating indigo/purple for individual badges
              const progressStroke = idx % 2 === 0 ? "stroke-indigo-500" : "stroke-purple-500";

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <InteractiveGlowCard
                    glowColor="rgba(99, 102, 241, 0.15)"
                    borderColor="rgba(99, 102, 241, 0.4)"
                    className="h-full"
                  >
                    <div className="p-6 flex flex-col items-center text-center h-full w-full justify-center">
                      {/* Circular SVG Gauge */}
                      <div className="relative w-24 h-24 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                          {/* Gray track background */}
                          <circle
                            cx="48"
                            cy="48"
                            r={radius}
                            className="stroke-gray-100 dark:stroke-white/5"
                            strokeWidth="5"
                            fill="transparent"
                          />
                          {/* Active level circle */}
                          <motion.circle
                            cx="48"
                            cy="48"
                            r={radius}
                            className={progressStroke}
                            strokeWidth="5.5"
                            fill="transparent"
                            strokeDasharray={circumference}
                            initial={{ strokeDashoffset: circumference }}
                            whileInView={{ strokeDashoffset }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, delay: 0.2 }}
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute font-sans font-black text-sm text-gray-900 dark:text-white">
                          {skill.level}%
                        </div>
                      </div>

                      <span className="font-sans font-bold text-sm tracking-wide text-gray-900 dark:text-white mt-4">{skill.name}</span>
                      <span className="font-sans text-[10px] font-bold text-indigo-400 uppercase tracking-widest mt-1 opacity-80">{skill.category}</span>
                    </div>
                  </InteractiveGlowCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* General Tech Stack - Filterable LINEAR Progress Bars */}
        <div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 border-b border-white/5 pb-5">
            <div className="text-left">
              <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-500">Stack Inventory</span>
              <h3 className="font-sans font-extrabold text-lg text-gray-900 dark:text-white mt-1">Technical Matrix</h3>
            </div>

            {/* Category tabs */}
            <div className="flex flex-wrap gap-2" id="skill-categories">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat as any)}
                  id={`skill-filter-${cat}`}
                  className={`px-3.5 py-1.5 font-sans font-bold text-[10px] uppercase tracking-wider rounded-lg transition-all border ${
                    selectedCategory === cat
                      ? "bg-indigo-500/15 border-indigo-400 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                      : "bg-white/5 dark:bg-[#030303]/40 border-white/10 text-slate-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Animating Grid of Linear Progress Bars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {generalStack.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="flex flex-col text-left"
              >
                <div className="flex items-center justify-between mb-1.5 font-sans">
                  <span className="font-sans font-extrabold text-xs text-gray-800 dark:text-gray-200 flex items-center gap-1.5">
                    <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />
                    {skill.name}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-gray-500 dark:text-indigo-400">{skill.level}%</span>
                </div>

                <div className="w-full h-2 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden border border-white/[0.02]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
