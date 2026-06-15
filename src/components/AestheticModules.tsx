import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Award, Cpu, Globe, Rocket, Palette, Quote, Calendar, Bookmark,
  ArrowUpRight, Heart, ChevronDown, ChevronUp, ShieldAlert,
  GraduationCap
} from "lucide-react";
import {
  services, startupVision, certifications, achievements,
  testimonials, blogPosts, faqs
} from "../data";
import { InteractiveGlowCard } from "./InteractiveGlowCard";

export default function AestheticModules() {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const toggleFAQ = (idx: number) => {
    setActiveFAQ(activeFAQ === idx ? null : idx);
  };

  const nextTestimonial = () => {
    setTestimonialIdx((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setTestimonialIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "Cpu": return <Cpu className="w-6 h-6 text-indigo-450" />;
      case "Globe": return <Globe className="w-6 h-6 text-purple-450" />;
      case "Rocket": return <Rocket className="w-6 h-6 text-pink-450" />;
      default: return <Palette className="w-6 h-6 text-indigo-455" />;
    }
  };

  return (
    <section id="modules" className="py-24 bg-gray-50/50 dark:bg-[#030303]/40 text-gray-900 dark:text-white border-b border-white/5 relative overflow-hidden">
      <div className="absolute top-[30%] right-[5%] w-[30vw] h-[30vw] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[30%] left-[5%] w-[30vw] h-[30vw] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-32">

        {/* 1. SERVICES SECTION */}
        <div id="services-sub">
          <div className="text-left mb-12">
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded">SEC_SERVICES // PROVISIONS</span>
            <h3 className="font-sans font-extrabold text-2xl sm:text-4xl text-gray-900 dark:text-white mt-3 tracking-tight">Technical Provision Matrix</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-2 max-w-xl">Advanced high-intensity components designed to fuel scale and accelerate interactive engagement.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((srv) => (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="h-full"
              >
                <InteractiveGlowCard
                  glowColor="rgba(147, 51, 234, 0.12)"
                  borderColor="rgba(147, 51, 234, 0.35)"
                  className="h-full"
                >
                  <div className="p-6 flex flex-col justify-between h-full w-full text-left">
                    <div>
                      <div className="p-3 bg-white/5 border border-white/10 rounded-xl w-fit mb-4">
                        {getServiceIcon(srv.icon)}
                      </div>
                      <h4 className="font-sans font-extrabold text-base text-gray-900 dark:text-white group-hover:text-indigo-400 transition-colors">{srv.title}</h4>
                      <p className="text-slate-500 dark:text-slate-400 text-xs mt-2 leading-relaxed">{srv.description}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/5 text-left">
                      <span className="font-sans italic text-3xs text-indigo-400 block">{srv.benefit}</span>
                    </div>
                  </div>
                </InteractiveGlowCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. STARTUP VISION SECTION */}
        <div id="vision-sub">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 text-left space-y-4">
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded">SEC_VENTURE // INCEPTION</span>
              <h3 className="font-sans font-extrabold text-2xl sm:text-4xl text-gray-900 dark:text-white tracking-tight">The Startup Vision</h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">{startupVision.narrative}</p>
              
              <div className="flex items-center gap-3 bg-indigo-500/10 px-4 py-2 rounded-2xl border border-indigo-500/25 w-fit">
                <Rocket className="w-5 h-5 text-indigo-400 animate-pulse" />
                <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-indigo-300">Target launch: 2026/Q4</span>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {startupVision.values.map((v, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-5 rounded-3xl border border-white/10 bg-white/5 dark:bg-[#030303]/35 backdrop-blur-xl text-left space-y-3"
                >
                  <div className="w-7 h-7 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-mono font-bold text-xs">
                    0{idx + 1}
                  </div>
                  <h4 className="font-sans font-extrabold text-sm text-gray-900 dark:text-white">{v.title}</h4>
                  <p className="text-slate-400 text-3xs leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. CERTIFICATIONS & ACHIEVEMENTS BENTO */}
        <div id="credentials-sub" className="grid grid-cols-1 lg:grid-cols-12 gap-12 font-sans">
          
          {/* Certifications (left panel) */}
          <div className="lg:col-span-6 text-left">
            <div className="mb-8">
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded">SEC_CREDENTIALS // AUDITS</span>
              <h3 className="font-sans font-extrabold text-lg sm:text-xl text-gray-900 dark:text-white mt-3">Elite Certifications</h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="p-4 rounded-2xl border border-white/10 bg-white/5 dark:bg-[#030303]/35 backdrop-blur-xl hover:border-indigo-400/40 transition-all flex items-center gap-4"
                >
                  <img
                    src={cert.image}
                    alt={cert.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover border border-white/10"
                  />
                  <div>
                    <h4 className="font-sans font-extrabold text-xs text-gray-900 dark:text-white">{cert.name}</h4>
                    <div className="flex items-center gap-2 mt-1 font-sans text-[10px] text-slate-400 font-medium">
                      <span>{cert.issuer}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-500" />
                      <span>{cert.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements (right panel) */}
          <div className="lg:col-span-6 text-left">
            <div className="mb-8">
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-pink-400 bg-pink-500/10 px-2.5 py-1 rounded">SEC_LAURELS // HONORS</span>
              <h3 className="font-sans font-extrabold text-lg sm:text-xl text-gray-900 dark:text-white mt-3">Logical Achievements</h3>
            </div>

            <div className="space-y-4">
              {achievements.map((ach) => (
                <InteractiveGlowCard
                  key={ach.title}
                  glowColor="rgba(244, 63, 94, 0.12)"
                  borderColor="rgba(244, 63, 94, 0.35)"
                  scaleOnHover={true}
                >
                  <div className="p-4 flex flex-col justify-between w-full h-full text-left">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans text-[9px] font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full">{ach.badge}</span>
                      <span className="font-sans text-[10px] text-slate-500 font-bold">{ach.date}</span>
                    </div>
                    <h4 className="font-sans font-extrabold text-xs text-slate-900 dark:text-slate-100 mt-2">{ach.title}</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-3xs mt-1 leading-relaxed">{ach.description}</p>
                  </div>
                </InteractiveGlowCard>
              ))}
            </div>
          </div>

        </div>

        {/* 5. TESTIMONIALS SLIDER */}
        <InteractiveGlowCard
          id="testimonials-sub"
          glowColor="rgba(99, 102, 241, 0.15)"
          borderColor="rgba(99, 102, 241, 0.4)"
          className="max-w-4xl mx-auto"
        >
          <div className="p-8 sm:p-12 text-center w-full h-full relative flex flex-col justify-between">
            <Quote className="absolute top-6 right-8 w-24 h-24 text-gray-400/5 pointer-events-none" />
            
            <div className="text-center mb-8">
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-indigo-400">TESTIMONIALS</span>
            </div>

            <div className="min-h-40 flex flex-col justify-center text-center">
              <p className="font-sans italic text-base sm:text-lg text-gray-700 dark:text-gray-200 leading-relaxed font-semibold">
                "{testimonials[testimonialIdx].quote}"
              </p>
              
              <div className="mt-8 flex items-center justify-center gap-3">
                <img
                  src={testimonials[testimonialIdx].avatar}
                  alt={testimonials[testimonialIdx].name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border-2 border-indigo-400"
                />
                <div className="text-left font-sans">
                  <h4 className="font-sans font-extrabold text-xs text-gray-900 dark:text-white leading-none">{testimonials[testimonialIdx].name}</h4>
                  <p className="text-slate-500 dark:text-slate-455 text-3xs mt-1">{testimonials[testimonialIdx].role}, <span className="text-indigo-400 font-bold">{testimonials[testimonialIdx].company}</span></p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 mt-8">
              <button
                onClick={prevTestimonial}
                className="p-2 border border-white/10 bg-white/5 rounded-full hover:border-indigo-400 text-slate-300 hover:text-indigo-400 transition-colors cursor-pointer"
              >
                &larr;
              </button>
              <span className="font-sans text-3xs font-bold text-slate-400">{testimonialIdx + 1} / {testimonials.length}</span>
              <button
                onClick={nextTestimonial}
                className="p-2 border border-white/10 bg-white/5 rounded-full hover:border-indigo-400 text-slate-300 hover:text-indigo-400 transition-colors cursor-pointer"
              >
                &rarr;
              </button>
            </div>
          </div>
        </InteractiveGlowCard>

        {/* 6. BLOG SECTIONS */}
        <div id="blog-sub">
          <div className="text-left mb-12">
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded">SEC_LOGS // TECHNICAL_PAPERS</span>
            <h3 className="font-sans font-extrabold text-2xl sm:text-4xl text-gray-900 dark:text-white mt-3 tracking-tight">Publications & Insights</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-2 max-w-xl">Deconstructions of frontend compilation logic, local chatbot models, and scientific calculations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <div
                key={post.title}
                className="group p-6 rounded-3xl border border-white/10 bg-white/5 dark:bg-[#030303]/40 backdrop-blur-xl hover:border-indigo-400/50 hover:bg-white/10 transition-all text-left flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-sans text-[10px] text-slate-405 font-bold">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h4 className="font-sans font-extrabold text-sm text-gray-900 dark:text-white mt-3 group-hover:text-indigo-400 transition-colors line-clamp-2">
                    {post.title}
                  </h4>
                  
                  <p className="text-slate-500 dark:text-slate-400 text-3xs mt-2 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between">
                  <div className="flex gap-1.5 font-sans">
                    {post.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="text-4xs font-sans font-bold text-slate-400">{tag}</span>
                    ))}
                  </div>
                  <span className="text-indigo-400 hover:text-indigo-300 font-sans font-bold text-4xs flex items-center gap-0.5 cursor-pointer uppercase tracking-widest">
                    Read &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 7. FAQ ACCORDION */}
        <div id="faq-sub" className="max-w-3xl mx-auto text-left">
          <div className="text-center mb-12">
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded">SEC_FAQ // INTERJECT</span>
            <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-gray-900 dark:text-white mt-3">FAQ Matrix Protocols</h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-white/10 rounded-2xl bg-white/5 dark:bg-[#030303]/40 backdrop-blur-xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-sans font-extrabold text-xs sm:text-sm text-gray-900 dark:text-white hover:text-indigo-400 transition-colors outline-none cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {activeFAQ === idx ? <ChevronUp className="w-4 h-4 text-indigo-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                </button>
                
                <AnimatePresence>
                  {activeFAQ === idx && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden bg-white/5 dark:bg-[#030303]/20"
                    >
                      <p className="p-5 border-t border-white/5 text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-sans">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
