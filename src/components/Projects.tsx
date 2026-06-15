import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Github, Globe, ArrowUpRight, Code, Sparkles, Filter } from "lucide-react";
import { projects } from "../data";
import { Project } from "../types";
import { InteractiveGlowCard } from "./InteractiveGlowCard";

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "ai" | "web" | "systems">("all");

  const categories: Array<{ id: "all" | "ai" | "web" | "systems"; label: string }> = [
    { id: "all", label: "All Projects" },
    { id: "ai", label: "AI & Neural Mills" },
    { id: "web", label: "Web Innovation" },
    { id: "systems", label: "Administrative Systems" }
  ];

  const filteredAndSearchedProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesCategory = selectedCategory === "all" || project.category === selectedCategory;
      const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            project.technologies.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section id="projects" className="py-24 bg-white dark:bg-[#030303]/40 text-gray-900 dark:text-white border-b border-white/5 relative overflow-hidden">
      <div className="absolute top-[25%] left-0 w-72 h-72 bg-indigo-400/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-white/5 dark:bg-white/5 backdrop-blur-md font-sans text-[10px] font-bold uppercase tracking-widest text-indigo-400 mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            SEC_GALLERY_OF_PRODUCTS // REGISTER
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight"
          >
            Curated Software <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 font-extrabold">Builds</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-1 w-24 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Controls Layout (Category Filters + Search bar) */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 mb-12 border border-white/10 p-6 rounded-3xl bg-white/5 dark:bg-[#030303]/40 backdrop-blur-xl">
          
          {/* Categories Tab Selector */}
          <div className="flex flex-wrap gap-2" id="project-categories">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                id={`project-filter-${cat.id}`}
                className={`px-3.5 py-2 font-sans font-bold text-[10px] uppercase tracking-wider rounded-lg transition-all border shrink-0 ${
                  selectedCategory === cat.id
                    ? "bg-indigo-500/15 border-indigo-400 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                    : "bg-white/5 dark:bg-[#030303]/40 border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Text Search Box */}
          <div className="relative flex-1 max-w-md w-full">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-450" />
            <input
              type="text"
              id="project-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by tech stack, name, keyword..."
              className="w-full bg-white/5 dark:bg-[#030303]/40 border border-white/10 rounded-xl py-2.5 pl-11 pr-4 font-sans text-xs font-semibold focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400/40 transition-all text-gray-800 dark:text-gray-200"
            />
          </div>

        </div>

        {/* Dynamic Project Grid Layout with Reordering animations */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="project-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredAndSearchedProjects.map((proj, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={proj.id}
                className="h-full"
              >
                <InteractiveGlowCard
                  glowColor="rgba(99, 102, 241, 0.15)"
                  borderColor="rgba(99, 102, 241, 0.4)"
                  className="h-full"
                >
                  {/* Banner Image overlay */}
                  <div className="relative h-44 overflow-hidden shrink-0">
                    <img
                      src={proj.imageUrl}
                      alt={proj.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#030303]/95 to-transparent opacity-85" />
                    
                    {/* Category Pill Tag */}
                    <span className="absolute top-4 right-4 bg-white/10 dark:bg-[#030303]/80 backdrop-blur-md border border-white/10 px-2.5 py-0.5 rounded-lg font-sans text-[9px] font-bold uppercase tracking-widest text-indigo-400">
                      {proj.category}
                    </span>
                  </div>

                  {/* Body Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between text-left relative">
                    <div>
                      <h3 className="font-sans font-extrabold text-base text-gray-900 dark:text-white group-hover:text-indigo-400 transition-colors">
                        {proj.title}
                      </h3>
                      
                      <p className="mt-3 text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-sans line-clamp-3">
                        {proj.description}
                      </p>
                    </div>

                    {/* List of used tech pills */}
                    <div className="mt-5">
                      <div className="flex flex-wrap gap-1.5 mb-5 select-none">
                        {proj.technologies.map(tech => (
                          <span key={tech} className="bg-white/5 border border-white/10 px-2.5 py-0.5 rounded text-[9px] font-mono font-bold text-slate-500 dark:text-slate-400">
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            id={`p-git-${proj.id}`}
                            className="flex items-center gap-1 text-[10px] uppercase tracking-widest font-sans font-bold text-slate-500 hover:text-indigo-400 transition-colors"
                          >
                            <Github className="w-4 h-4" />
                            Source
                          </a>
                        )}
                        
                        {proj.liveUrl && (
                          <button
                            id={`p-live-${proj.id}`}
                            className="ml-auto inline-flex items-center gap-1 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 text-[10px] uppercase tracking-widest font-sans font-bold border border-indigo-500/20 px-3 py-1.5 rounded-xl transition-all"
                          >
                            Launch
                            <Globe className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                  </div>
                </InteractiveGlowCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Fallback empty view */}
        {filteredAndSearchedProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-slate-500 py-16"
          >
            No matches found for your search parameters. Try searching "Python", "React" or "NLP".
          </motion.div>
        )}

      </div>
    </section>
  );
}
