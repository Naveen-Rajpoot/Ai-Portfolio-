import React from "react";
import { motion } from "motion/react";
import { GraduationCap, Award, BookOpen, Layers, Target, Clock } from "lucide-react";
import { personalInfo } from "../data";

export default function About() {
  const cards = [
    {
      icon: <GraduationCap className="w-5 h-5 text-indigo-400" />,
      title: "Scientific Foundation",
      subtitle: "JEE Calculus & Physics Journey",
      desc: "Harnessing rigorous scientific training to solve high-dimension mathematical equations and design efficient data structures."
    },
    {
      icon: <Target className="w-5 h-5 text-purple-400" />,
      title: "Futuristic Engineering",
      subtitle: "AI/ML & NLP Focus",
      desc: "Applying transformer vectors and local token models to build cognitive applications that simplify structured educational workflows."
    },
    {
      icon: <Award className="w-5 h-5 text-pink-400" />,
      title: "Product Execution",
      subtitle: "UX Polish & Animation Labs",
      desc: "Refining micro-animations, glassmorphic structures, and reliable backend proxies to deliver production-ready responsive products."
    }
  ];

  const [imageLoaded, setImageLoaded] = React.useState(false);
  const imgRef = React.useRef<HTMLImageElement>(null);

  React.useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      setImageLoaded(true);
    }
  }, []);

  return (
    <section
      id="about"
      className="py-24 bg-gray-50/50 dark:bg-[#030303]/40 border-b border-white/5 text-gray-900 dark:text-white relative overflow-hidden"
    >
      {/* Decorative background grid and gradient blob */}
      <div className="absolute inset-x-0 top-0 h-64 bg-grid-pattern opacity-[0.02] dark:opacity-[0.05] pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-white/5 dark:bg-white/5 backdrop-blur-md font-sans text-[10px] font-bold uppercase tracking-widest text-indigo-400 mb-3"
          >
            <BookOpen className="w-3.5 h-3.5" />
            SEC_ABOUT_ME // ORIGIN
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight"
          >
            Dual Focus: <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">Science & Code</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="h-1 w-24 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Narrative layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          
          {/* Profile Picture Card */}
          <div className="lg:col-span-4 flex justify-center w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group w-72 h-72 sm:w-80 sm:h-80 mx-auto rounded-full overflow-hidden border border-gray-200 dark:border-indigo-500/30 bg-white/5 dark:bg-black/40 backdrop-blur-md shadow-xl flex items-center justify-center"
            >
              {/* Premium skeleton loader rendered in the background */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-950/80">
                <div className="w-10 h-10 rounded-full border-2 border-indigo-500/30 border-t-indigo-400 animate-spin" />
                <span className="font-mono text-[9px] text-indigo-400/80 mt-3.5 uppercase tracking-widest animate-pulse font-bold">Syncing Core...</span>
              </div>
              
              <img
                ref={imgRef}
                src="/assets/profile_photo.jpg"
                alt="Naveen Rajpoot - AI/ML Engineer"
                onLoad={() => setImageLoaded(true)}
                className={`absolute inset-0 w-full h-full object-cover object-[50%_25%] transition-all duration-700 ease-out group-hover:scale-105 z-10 ${
                  imageLoaded ? "opacity-100 blur-0 scale-100" : "opacity-0 blur-md scale-95"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/10 to-transparent pointer-events-none z-20" />
              <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none z-30">
                <span className="font-mono text-[9px] uppercase tracking-widest text-indigo-400 font-extrabold bg-black/80 border border-indigo-500/30 px-3.5 py-1 rounded-full backdrop-blur-md">AI Architect // ME</span>
              </div>
            </motion.div>
          </div>

          {/* Narrative description */}
          <div className="lg:col-span-4 space-y-6">
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-xl sm:text-2xl font-sans font-extrabold tracking-tight text-gray-900 dark:text-white"
            >
              Building automated solutions while mastering scientific concepts.
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-slate-500 dark:text-slate-400 font-sans leading-relaxed text-sm"
            >
              {personalInfo.about}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-5 rounded-3xl border border-gray-200 dark:border-white/5 bg-white/5 dark:bg-white/5 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.02)] flex items-start gap-3.5"
            >
              <div className="p-2.5 bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 rounded-xl shrink-0 border border-white/5">
                <Clock className="w-4 h-4 text-indigo-400" />
              </div>
              <div className="text-left font-sans">
                <h4 className="font-sans font-extrabold text-xs tracking-tight text-gray-900 dark:text-white">Continuous Innovation Cycle</h4>
                <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-1 leading-relaxed">
                  My workflow operates on continuous feedback loops. I analyze production errors with analytical focus, pushing stateful optimizations that preserve user experiences.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Key capability cards */}
          <div className="lg:col-span-4 grid grid-cols-1 gap-5 md:col-span-2">
            {cards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative p-5 rounded-3xl border border-gray-200 dark:border-white/10 bg-white/5 dark:bg-[#030303]/40 backdrop-blur-xl hover:border-indigo-400/40 hover:bg-white/10 transition-all flex gap-3.5"
              >
                <div className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-indigo-400 shrink-0 group-hover:bg-indigo-500/10 group-hover:border-indigo-400/30 transition-all">
                  {card.icon}
                </div>
                <div className="text-left font-sans">
                  <span className="font-sans text-[9px] uppercase tracking-widest text-slate-500 font-bold">{card.subtitle}</span>
                  <h4 className="font-sans font-extrabold text-sm text-gray-900 dark:text-white mt-0.5 group-hover:text-indigo-400 transition-colors">{card.title}</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed mt-1">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
