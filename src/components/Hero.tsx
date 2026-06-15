import React, { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Github, Mail, Sparkles, Send, Terminal, Cpu, Database } from "lucide-react";
import { personalInfo } from "../data";

export default function Hero() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [mainImg, setMainImg] = useState(personalInfo.avatar);

  useEffect(() => {
    setMainImg(personalInfo.avatar);
  }, [personalInfo.avatar]);
  const words = personalInfo.roles;
  const loopNum = useRef(0);
  const typingSpeed = useRef(120);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mousePos = useRef({ x: 0, y: 0 });

  // Rotating typing sequence
  useEffect(() => {
    let ticker = setInterval(() => {
      handleTyping();
    }, typingSpeed.current);

    return () => clearInterval(ticker);
  }, [displayText, isDeleting]);

  const handleTyping = () => {
    let i = loopNum.current % words.length;
    let fullTxt = words[i];
    let updatedTxt = isDeleting
      ? fullTxt.substring(0, displayText.length - 1)
      : fullTxt.substring(0, displayText.length + 1);

    setDisplayText(updatedTxt);

    if (isDeleting) {
      typingSpeed.current = 60;
    }

    if (!isDeleting && updatedTxt === fullTxt) {
      setIsDeleting(true);
      typingSpeed.current = 1500; // Delay before deleting
    } else if (isDeleting && updatedTxt === "") {
      setIsDeleting(false);
      loopNum.current++;
      typingSpeed.current = 100;
    }
  };

  // Quantum Particle Starfield Canvas Logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      radius: number;
      color: string;
      speedX: number;
      speedY: number;
      originalX: number;
      originalY: number;
    }> = [];

    const handleResize = () => {
      canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.offsetHeight || 600;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const particleCount = Math.min(60, Math.floor((canvas.width * canvas.height) / 10000));
      for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        particles.push({
          x,
          y,
          originalX: x,
          originalY: y,
          radius: Math.random() * 2 + 0.5,
          color: i % 2 === 0 ? "rgba(99, 102, 241, 0.45)" : "rgba(168, 85, 247, 0.45)",
          speedX: (Math.random() - 0.5) * 0.4,
          speedY: (Math.random() - 0.5) * 0.4,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Mouse interactive background attraction
      particles.forEach((p, idx) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap-around borders
        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

        // Interactive mouse gravity effect
        const dx = mousePos.current.x - p.x;
        const dy = mousePos.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 180) {
          const force = (180 - dist) / 180;
          p.x -= dx * force * 0.03;
          p.y -= dy * force * 0.03;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Draw light connecting webs
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const distConnect = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
          if (distConnect < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - distConnect / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    animate();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mousePos.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    canvas.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (canvas) {
        canvas.removeEventListener("mousemove", handleMouseMove);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleScrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-white dark:bg-black text-gray-900 dark:text-white"
    >
      {/* Background radial gradient spotlight & canvas starfield */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-50 dark:opacity-85">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-indigo-600/15 dark:bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-purple-600/15 dark:bg-purple-600/20 rounded-full blur-[150px]" />
        <div className="absolute top-[20%] right-[15%] w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Credentials Panel */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white/5 dark:bg-white/5 backdrop-blur-md mb-6 w-fit"
            >
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse inline-block" />
              <span className="font-mono text-3xs uppercase tracking-widest font-bold text-indigo-500 dark:text-indigo-400 flex items-center gap-1.5">
                AVAILABLE FOR INNOVATION 2026 // N.R.
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-sans font-extrabold tracking-tighter leading-tight text-gray-900 dark:text-white"
            >
              Building the
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 font-extrabold pr-2 drop-shadow-[0_2px_15px_rgba(129,140,248,0.15)]">
                AI Future
              </span>
            </motion.h1>

            {/* Simulated interactive text typing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 flex items-center gap-2 h-10"
            >
              <span className="font-mono text-gray-500 text-sm sm:text-base">$ whoami:</span>
              <span className="font-mono text-lg sm:text-2xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                {displayText}
              </span>
              <span className="w-2.5 h-6 bg-indigo-500 animate-blink relative bottom-0.5" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-4 text-slate-500 dark:text-slate-400 text-base sm:text-lg max-w-xl font-sans leading-relaxed"
            >
              {personalInfo.tagline} Naveen Rajpoot is pivoting modern machine learning frameworks and high-fidelity modular user interfaces to build robust products from India.
            </motion.p>

            {/* Call To Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-4"
              id="hero-actions"
            >
              <button
                onClick={handleScrollToProjects}
                id="cta-view-projects"
                className="group relative px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-[0_4px_20px_rgba(79,70,229,0.35)] cursor-pointer overflow-hidden flex items-center gap-2 border border-white/10"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explore Projects
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>

              <button
                onClick={handleScrollToContact}
                id="cta-contact-direct"
                className="group px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-bold text-xs uppercase tracking-widest text-slate-300 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-2 cursor-pointer backdrop-blur-md"
              >
                Get In Touch
                <Send className="w-4 h-4 text-indigo-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </motion.div>

            {/* Social Icons & Live Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-8 flex items-center gap-4 border-t border-white/5 pt-6"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                id="social-github-link"
                className="p-2.5 rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/50 hover:bg-white/10 transition-all backdrop-blur-md"
                title="GitHub Identity"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                id="social-email-link"
                className="p-2.5 rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/50 hover:bg-white/10 transition-all backdrop-blur-md"
                title="Direct eMail"
              >
                <Mail className="w-5 h-5" />
              </a>

              <div className="h-5 w-px bg-white/10 shrink-0" />

              <div className="flex items-center gap-2 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
                <span className="font-mono text-3xs font-semibold uppercase tracking-wider text-indigo-400">
                  READY_TO_LAUNCH
                </span>
              </div>
            </motion.div>
          </div>

          {/* Futuristic 3D CSS Cubic Hologram Frame & Profile Photo */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[420px] sm:min-h-[460px]">
            {/* Perspective parent container for 3D tilt hover */}
            <div className="relative w-full max-w-[350px] sm:max-w-[390px] aspect-square flex items-center justify-center" style={{ perspective: 1200 }}>
              
              {/* Outer orbit rings and background glowing fields */}
              <div className="absolute inset-0 border border-dashed border-indigo-400/10 dark:border-indigo-400/5 rounded-full animate-spin-slow pointer-events-none z-0" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 opacity-60 blur-3xl pointer-events-none z-0" />

              {/* SINGLE HERO PROFILE IMAGE CONTAINER */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  y: [0, -10, 0] // Smooth floating animation
                }}
                whileHover={{
                  scale: 1.05,
                  rotateX: 8,
                  rotateY: -8,
                  z: 20
                }}
                transition={{
                  initial: { duration: 0.8, delay: 0.2 },
                  animate: {
                    y: {
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  },
                  whileHover: { duration: 0.3, ease: "easeOut" }
                }}
                className="relative w-64 h-64 sm:w-76 sm:h-76 rounded-full bg-white/5 dark:bg-black/60 shadow-[0_20px_50px_rgba(99,102,241,0.25)] flex items-center justify-center group/main cursor-pointer border border-indigo-400/30 z-20"
              >
                {/* Image Border Glow Glow Ring */}
                <div className="absolute -inset-0.5 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 opacity-20 group-hover/main:opacity-75 blur-[6px] transition-opacity duration-500" />
                
                {/* True Image Capsule */}
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-gray-100 dark:bg-black/40">
                  <img
                    src={mainImg}
                    alt="Naveen Rajpoot - Profile"
                    onError={() => {
                      setMainImg("https://avatars.githubusercontent.com/u/141287702?v=4");
                    }}
                    className="w-full h-full object-cover object-top transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle edge illumination overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/10" />
                </div>
              </motion.div>

              {/* Decorative Corner Vectors or Tech Indicators wrapper */}
              <div className="absolute inset-x-[-15px] inset-y-[-15px] pointer-events-none z-10">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-indigo-500 rounded-tl-xl opacity-60" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-purple-500 rounded-br-xl opacity-60" />
              </div>
              
              {/* Futuristic floating stats widget */}
              <div className="absolute -left-4 bottom-6 z-40 bg-white/5 dark:bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-gray-200/30 dark:border-white/10 shadow-lg flex items-center gap-2 animate-bounce-slow">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[9px] font-bold text-gray-800 dark:text-gray-300">SYSTEMS ACTIVE</span>
              </div>
            </div>
          </div>

        </div>

        {/* Live Metrics Grid banner */}
        <div className="mt-20 border-t border-b border-white/5 py-8" id="live-hero-metrics">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {personalInfo.stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                className="flex flex-col items-center justify-center p-2"
              >
                <span className="text-3xl sm:text-4xl font-sans font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-sm">
                  {stat.value}
                </span>
                <span className="mt-1 font-sans text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400 font-bold">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
