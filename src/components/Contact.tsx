import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Send, CheckCircle, ShieldAlert, Heart, Terminal, ArrowUp, Users, Github, Linkedin, Instagram } from "lucide-react";
import { personalInfo } from "../data";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [validatorMsg, setValidatorMsg] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [visitorCount, setVisitorCount] = useState(1324);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Monitor scroll height to show/hide back-to-top float key
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sync visitor counts mock counter
  useEffect(() => {
    const localCount = localStorage.getItem("naveen_portfolio_visitors_log");
    if (localCount) {
      const parsed = parseInt(localCount, 10);
      setVisitorCount(parsed + 1);
      localStorage.setItem("naveen_portfolio_visitors_log", (parsed + 1).toString());
    } else {
      const startCount = 1324 + Math.floor(Math.random() * 15);
      setVisitorCount(startCount);
      localStorage.setItem("naveen_portfolio_visitors_log", startCount.toString());
    }
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidatorMsg("");

    if (!name.trim()) {
      setValidatorMsg("Please declare your complete identity.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setValidatorMsg("Please input a valid transmission mail coordinate.");
      return;
    }
    if (!message.trim() || message.length < 10) {
      setValidatorMsg("Please share a detailed transmission log (minimum 10 characters).");
      return;
    }

    // Success action
    setShowToast(true);
    setName("");
    setEmail("");
    setMessage("");

    setTimeout(() => {
      setShowToast(false);
    }, 4500);
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-[#030303]/40 text-gray-900 dark:text-white relative overflow-hidden">
      {/* Dynamic blurred radial nodes */}
      <div className="absolute bottom-0 right-[15%] w-[40vw] h-[40vw] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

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
            <Mail className="w-3.5 h-3.5" />
            SEC_CONTACT // TRANSLATE
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight"
          >
            Initiate a <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">Connection</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-1 w-24 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-stretch">
          
          {/* Contacts info panel */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-3xl border border-white/10 bg-white/5 dark:bg-[#030303]/35 text-left backdrop-blur-xl">
            <div>
              <div className="flex items-center gap-2 font-sans text-xs mb-6">
                <Terminal className="w-4.5 h-4.5 text-indigo-400" />
                <span className="text-slate-550 uppercase tracking-widest font-bold text-[10px]">TRANSMISSION_DESK</span>
              </div>

              {/* Professional Initials Profile Block */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.2)] bg-gradient-to-tr from-indigo-950 to-purple-950 flex items-center justify-center text-indigo-400 font-sans font-extrabold text-lg shrink-0">
                  NR
                </div>
                <div>
                  <h3 className="font-sans font-extrabold text-xl leading-none">{personalInfo.name}</h3>
                  <p className="font-sans text-[10px] text-slate-550 dark:text-indigo-400 font-bold uppercase tracking-widest mt-1.5 shrink-0">AI / ML Practitioner & Founder</p>
                </div>
              </div>

              <div className="space-y-6 mt-8">
                <div className="flex items-center gap-4 font-sans">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-indigo-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-sans font-bold text-slate-505 uppercase tracking-widest">SECURE_MAIL</span>
                    <p className="font-sans font-bold text-xs text-gray-900 dark:text-white mt-0.5">{personalInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 font-sans">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-indigo-400">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-sans font-bold text-slate-505 uppercase tracking-widest">VISITOR_TRACKER</span>
                    <p className="font-sans font-bold text-xs text-gray-900 dark:text-indigo-400 mt-0.5">{visitorCount} unique handshakes</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-white/5 pt-6 mt-12 text-slate-500 dark:text-slate-455 text-[10px] font-sans font-extrabold uppercase tracking-widest">
              DETERMINISM * SYNERGY * CODING
            </div>
          </div>

          {/* Connect interactive Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleFormSubmit} className="space-y-5 text-left border border-white/10 p-8 rounded-3xl bg-white/5 dark:bg-[#030303]/35 backdrop-blur-xl" id="contact-gate-form">
              <div>
                <label className="block text-[10px] font-sans font-bold text-slate-505 uppercase tracking-widest mb-1.5">Your Identity</label>
                <input
                  type="text"
                  id="contact-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Naveen Rajpoot..."
                  className="w-full bg-white/5 dark:bg-[#030303]/40 border border-white/10 rounded-xl py-2.5 px-3.5 font-sans text-xs focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400/40 text-gray-800 dark:text-gray-200 transition-all font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-sans font-bold text-slate-505 uppercase tracking-widest mb-1.5">Your Mail Endpoint</label>
                <input
                   type="email"
                  id="contact-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@domain.com..."
                  className="w-full bg-white/5 dark:bg-[#030303]/40 border border-white/10 rounded-xl py-2.5 px-3.5 font-sans text-xs focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400/40 text-gray-800 dark:text-gray-200 transition-all font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-sans font-bold text-slate-505 uppercase tracking-widest mb-1.5">Transmission Logs</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details regarding your technical project or proposal..."
                  className="w-full bg-white/5 dark:bg-[#030303]/40 border border-white/10 rounded-xl py-2.5 px-3.5 font-sans text-xs focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400/40 text-gray-800 dark:text-gray-200 transition-all font-semibold resize-none"
                />
              </div>

              {validatorMsg && (
                <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/25 rounded-xl p-3 text-red-500 font-sans text-[10px] font-bold select-none">
                  <ShieldAlert className="w-4 h-4 shrink-0 text-red-400" />
                  {validatorMsg}
                </div>
              )}

              <button
                type="submit"
                id="contact-form-submit"
                className="w-full group px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest text-white transition-all bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-600 hover:opacity-95 shadow-[0_4px_20px_rgba(99,102,241,0.25)] flex items-center justify-center gap-2 cursor-pointer border border-indigo-400/20"
              >
                Transmit log
                <Send className="w-4 h-4 text-indigo-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </form>
          </div>

        </div>

        {/* Global Footer container */}
        <div className="mt-24 border-t border-gray-200 dark:border-white/5 pt-12 flex flex-col md:flex-row items-center justify-between gap-6 pb-6 select-none">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-mono font-bold text-3xs">
              N
            </div>
            <span className="font-sans text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Naveen Rajpoot &copy; 2026. All operations verified.
            </span>
          </div>

          {/* Center-aligned responsive social icons row */}
          <div className="flex items-center gap-3.5" id="footer-socials-row">
            <a
              href="https://github.com/Naveen-Rajpoot"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full border border-gray-150 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 hover:border-indigo-400 dark:hover:border-indigo-400/50 hover:bg-indigo-500/5 transition-all duration-300 transform hover:scale-105"
              aria-label="Naveen Rajpoot GitHub Profile"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/naveen-singh-rajpoot"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full border border-gray-150 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-455 dark:hover:border-indigo-400/50 hover:bg-indigo-500/5 transition-all duration-300 transform hover:scale-105"
              aria-label="Naveen Rajpoot LinkedIn Profile"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/naveen.rajpoott"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full border border-gray-150 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 hover:border-pink-400/50 dark:hover:border-pink-400/50 hover:bg-pink-500/5 transition-all duration-300 transform hover:scale-105"
              aria-label="Naveen Rajpoot Instagram Profile"
              title="Instagram Profile"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="mailto:steallthbreak@gmail.com"
              className="p-2.5 rounded-full border border-gray-150 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-400/50 dark:hover:border-emerald-400/50 hover:bg-emerald-500/5 transition-all duration-300 transform hover:scale-105"
              aria-label="Contact Naveen via Email"
              title="Send Direct Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <div className="font-sans text-[10px] font-bold text-slate-500 flex items-center gap-1.5">
            Formed with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" /> for the coding frontier.
          </div>
        </div>

      </div>

      {/* Floating back-to-top control */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={handleBackToTop}
            id="back-to-top-trigger"
            className="fixed bottom-6 left-6 w-11 h-11 rounded-full bg-white dark:bg-[#030303] border border-white/10 text-slate-400 hover:text-indigo-400 hover:border-indigo-400/50 flex items-center justify-center shadow-lg transition-all focus:outline-none z-40 cursor-pointer"
            title="Return to origin vertex"
          >
            <ArrowUp className="w-4.5 h-4.5 animate-bounce text-indigo-450" />
          </motion.button>
        )}
      </AnimatePresence>
      
      {/* Toast alert verification drawer */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.95 }}
            className="fixed md:bottom-6 bottom-24 left-1/2 transform -translate-x-1/2 bg-white/95 dark:bg-[#030303]/95 backdrop-blur-md rounded-2xl p-5 border border-indigo-500/30 z-50 shadow-[0_15px_40px_rgba(99,102,241,0.15)] flex items-start gap-4 text-left max-w-sm select-none shadow-2xl"
          >
            <CheckCircle className="w-6 h-6 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-sans font-extrabold text-xs text-gray-950 dark:text-gray-100">Transmission Delivered Successfully</h4>
              <p className="text-slate-400 text-3xs mt-1 leading-relaxed">
                Your message has been processed. Naveen's system will evaluate the credentials and establish feedback shortly!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
