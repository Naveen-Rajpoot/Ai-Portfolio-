import React, { useState } from "react";
import { motion } from "motion/react";
import { GraduationCap, Award, Briefcase, Network, Activity } from "lucide-react";
import { timelineEvents } from "../data";

export default function Experience() {
  const [filter, setFilter] = useState<"all" | "experience" | "education" | "achievement" >("all");

  const filteredEvents = filter === "all"
    ? timelineEvents
    : timelineEvents.filter(evt => evt.type === filter);

  const getIcon = (type: string) => {
    switch (type) {
      case "experience":
        return <Briefcase className="w-4 h-4 text-indigo-400" />;
      case "education":
        return <GraduationCap className="w-4 h-4 text-purple-400" />;
      default:
        return <Award className="w-4 h-4 text-pink-400" />;
    }
  };

  return (
    <section id="experience" className="py-24 bg-gray-50/50 dark:bg-[#030303]/40 text-gray-900 dark:text-white border-b border-white/5 relative overflow-hidden">
      <div className="absolute right-0 top-[20%] w-[300px] h-[300px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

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
            <Activity className="w-3.5 h-3.5" />
            SEC_TIMELINE_MATRIX // LEDGER
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight"
          >
            Milestone Chronology & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">Growth</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-1 w-24 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mx-auto mt-4 rounded-full"
          />

          {/* Timeline filter selector tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8" id="timeline-filters">
            {["all", "experience", "education", "achievement"].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t as any)}
                id={`timeline-filter-${t}`}
                className={`px-3.5 py-1.5 font-sans font-bold text-[10px] uppercase tracking-wider rounded-lg transition-all border ${
                  filter === t
                    ? "bg-indigo-500/15 border-indigo-400 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                    : "bg-white/5 dark:bg-[#030303]/40 border-white/10 text-slate-400 hover:text-white hover:bg-white/10"
                }`}
              >
                {t === "all" ? "Show All" : t}
              </button>
            ))}
          </div>
        </div>

        {/* Chronological Vertical Timeline path */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical central structural spine line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-indigo-400 via-purple-400 to-pink-500 opacity-20 dark:opacity-35 transform -translate-x-1/2" />

          <div className="space-y-12">
            {filteredEvents.map((evt, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={evt.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-stretch ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Central Node Dot Indicator */}
                  <div className="absolute left-4 sm:left-1/2 w-8 h-8 rounded-full border border-indigo-500/30 bg-white dark:bg-[#030303] flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.2)] transform -translate-x-1/2 z-10">
                    {getIcon(evt.type)}
                  </div>

                  {/* Empty spatial spacer column for desktop layout balance */}
                  <div className="hidden sm:block w-1/2" />

                  {/* Narrative Card block */}
                  <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-8">
                    <div className="group relative p-6 rounded-3xl border border-white/10 bg-white/5 dark:bg-[#030303]/40 backdrop-blur-xl hover:border-indigo-400/40 hover:bg-white/10 transition-all shadow-[0_4px_30px_rgba(0,0,0,0.01)] text-left">
                      
                      {/* Interactive hover glow wrapper */}
                      <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-indigo-500/0 to-indigo-500/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <div className="flex items-center justify-between gap-2 mb-2 font-sans">
                        <span className="font-mono text-[10px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2.5 py-0.5 rounded">
                          {evt.year}
                        </span>
                        <span className="font-sans text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                          {evt.type}
                        </span>
                      </div>

                      <h3 className="font-sans font-extrabold text-base text-gray-900 dark:text-white group-hover:text-indigo-400 transition-colors">
                        {evt.title}
                      </h3>
                      
                      <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                        {evt.subtitle}
                      </p>

                      <p className="mt-3 text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-sans">
                        {evt.description}
                      </p>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

          {filteredEvents.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-slate-500 py-12 font-sans text-sm"
            >
              No timeline items matched your dynamic filter selection.
            </motion.div>
          )}
        </div>

      </div>
    </section>
  );
}
