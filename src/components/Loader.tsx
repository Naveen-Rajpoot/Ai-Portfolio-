import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal, Shield, Cpu, Activity, Disc } from "lucide-react";

interface LoaderProps {
  onComplete: () => void;
  key?: React.Key;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [percent, setPercent] = useState(0);
  const [isExpanding, setIsExpanding] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; speed: number; char: string }[]>([]);

  const bootSteps = [
    { label: "INITIALIZING AI CORE...", minPct: 0 },
    { label: "LOADING NEURAL NETWORK...", minPct: 20 },
    { label: "CONNECTING SYSTEMS...", minPct: 45 },
    { label: "VERIFYING SKILLS...", minPct: 70 },
    { label: "ACCESS GRANTED...", minPct: 90 },
  ];

  // Initialize background binary particles
  useEffect(() => {
    const arr = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100 + 100, // start below visible viewport
      size: Math.random() * 10 + 10,
      speed: Math.random() * 2 + 1,
      char: Math.random() > 0.5 ? "1" : "0"
    }));
    setParticles(arr);
  }, []);

  // Fast but premium progression (reaches 100% in around 750-850ms)
  useEffect(() => {
    let currentPct = 0;
    const interval = setInterval(() => {
      const increment = Math.floor(Math.random() * 6) + 4; // 4% to 9% per tick
      currentPct = Math.min(currentPct + increment, 100);
      setPercent(currentPct);

      if (currentPct >= 100) {
        clearInterval(interval);
        // Start the expansion burst at 100% before triggering onComplete
        setTimeout(() => {
          setIsExpanding(true);
          setTimeout(() => {
            onComplete();
          }, 350); // Burst expansion duration
        }, 300); // Wait on 100% briefly for readable feedback
      }
    }, 18); // very fast updates to fit under 1s maximum requirement

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-6 text-white overflow-hidden select-none"
    >
      {/* 1. HOLOGRAPHIC GRID BACKGROUND */}
      <div 
        className="absolute inset-0 opacity-[0.06] pointer-events-none" 
        style={{
          backgroundImage: "linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      {/* 2. GLOWING NEON FIELDS (Ambient backdrop circles) */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 opacity-15 blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-gradient-to-br from-cyan-600 to-blue-600 opacity-10 blur-[120px] pointer-events-none" />

      {/* 3. FLOATING TECHNICAL BINARY PARTICLES */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: "110%", x: `${p.x}%`, opacity: 0 }}
            animate={{ 
              y: "-10%", 
              opacity: [0, 0.4, 0.4, 0],
            }}
            transition={{
              duration: p.speed * 3,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute font-mono text-[10px] text-purple-400/50"
            style={{ fontSize: p.size }}
          >
            {p.char}
          </motion.div>
        ))}
      </div>

      {/* 4. METRIC TECH HEADERS (Top margins) */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between font-mono text-[9px] text-gray-500 tracking-widest sm:flex pointer-events-none">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
          <span>SYS_BOOT_RESONANCE_v4.2.14</span>
        </div>
        <div className="text-right">
          <span>COGNITIVE MATRIX SECURE // NODE_ONLINE</span>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="relative max-w-md w-full flex flex-col items-center justify-center space-y-12">
        
        {/* CENTERPIECE: CYBER AI INNER/OUTER ORB */}
        <div className="relative w-44 h-44 flex items-center justify-center">
          
          {/* Cyber scanner sweep line effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent w-full h-[2px] animate-bounce-slow pointer-events-none z-10" />

          {/* Outer Ring 1: Thick dashed vector scan border */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-indigo-400/30 w-full h-full"
          />

          {/* Ring 2: Medium circle with crosshair indicators */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            className="absolute inset-4 rounded-full border border-cyan-500/20 flex items-center justify-center"
          >
            {/* Tiny notch crosshairs */}
            <div className="absolute top-0 w-1 h-3 bg-cyan-400/30 rounded" />
            <div className="absolute bottom-0 w-1 h-3 bg-cyan-400/30 rounded" />
            <div className="absolute left-0 h-1 w-3 bg-cyan-400/30 rounded" />
            <div className="absolute right-0 h-1 w-3 bg-cyan-400/30 rounded" />
          </motion.div>

          {/* Ring 3: Tech hud circle inside */}
          <motion.div
            animate={{ rotate: 180 }}
            transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
            className="absolute inset-8 rounded-full border-2 border-double border-purple-500/20"
          />

          {/* Core Orb Container */}
          <motion.div
            animate={isExpanding ? {
              scale: 16,
              opacity: 0,
              filter: "blur(20px)",
              transition: { duration: 0.35, ease: "easeInOut" }
            } : {
              scale: [0.96, 1.04, 0.96],
              boxShadow: [
                "0 0 25px rgba(139, 92, 246, 0.4)",
                "0 0 50px rgba(6, 182, 212, 0.6)",
                "0 0 25px rgba(139, 92, 246, 0.4)"
              ]
            }}
            transition={isExpanding ? {} : {
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut"
            }}
            className="absolute w-24 h-24 rounded-full bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 flex items-center justify-center p-0.5 z-20 cursor-none"
          >
            {/* Glowing glossy overlay inside core */}
            <div className="absolute inset-0 rounded-full bg-radial-gradient from-white/30 to-transparent pointer-events-none" />
            
            {/* AI HUD Core content */}
            <div className="w-full h-full rounded-full bg-black/85 flex flex-col items-center justify-center relative overflow-hidden">
              {/* Radial subtle speed streaks inside core */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent animate-pulse" />
              
              <Cpu className="w-8 h-8 text-cyan-400 relative z-10 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)] animate-pulse" />
              
              {/* Spinning scanning arc segment inside */}
              <svg className="absolute inset-0 w-full h-full animate-spin" viewBox="0 0 100 100" style={{ animationDuration: "1.2s" }}>
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="url(#arcGlow)"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="90 200"
                />
                <defs>
                  <linearGradient id="arcGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>
        </div>

        {/* COMPREHENSIVE CYBER OPERATING SYSTEM LOGS */}
        <div className="w-full bg-gray-950/75 border border-white/5 backdrop-blur-md rounded-lg p-5 font-mono text-[10px] space-y-2 relative shadow-2xl">
          <div className="absolute top-2 right-3 flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-emerald-500 text-[8px] tracking-wider font-bold">ONLINE</span>
          </div>

          <div className="space-y-1.5 min-h-[90px]">
            {bootSteps.map((step, idx) => {
              const isDone = percent >= (bootSteps[idx + 1]?.minPct ?? 100);
              const isActive = percent >= step.minPct && !isDone;
              const isFuture = percent < step.minPct;

              return (
                <div 
                  key={idx} 
                  className={`flex items-center gap-3 transition-colors duration-200 ${
                    isDone ? "text-cyan-400" : isActive ? "text-indigo-400 font-extrabold" : "text-gray-700"
                  }`}
                >
                  <span className="shrink-0 w-10 flex select-none">
                    {isDone ? (
                      <span className="text-emerald-400 bg-emerald-950/60 px-1 py-0.5 rounded text-[8px] font-bold border border-emerald-500/20">
                        [ OK ]
                      </span>
                    ) : isActive ? (
                      <span className="text-indigo-400 bg-indigo-950/60 px-1 py-0.5 rounded text-[8px] font-bold border border-indigo-500/20 animate-pulse">
                        [ RUN ]
                      </span>
                    ) : (
                      <span className="text-gray-800 bg-gray-900/60 px-1 py-0.5 rounded text-[8px] font-bold">
                        [ -- ]
                      </span>
                    )}
                  </span>
                  
                  <span className="relative">
                    {step.label}
                    {isActive && (
                      <motion.span 
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6 }}
                        className="inline-block ml-1 w-1.5 h-3 bg-indigo-400 absolute top-0.5"
                      />
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* PROGRESS METRICS & LIQUID NEON PROGRESS BAR */}
        <div className="w-full space-y-3 px-1">
          
          <div className="flex items-center justify-between font-mono text-[10px] tracking-wide text-gray-400">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span>KERNEL_LOAD_OPTIMIZATION</span>
            </span>
            <span className="font-extrabold text-indigo-300 drop-shadow-[0_0_5px_rgba(168,85,247,0.4)] font-mono text-sm">
              {percent}%
            </span>
          </div>

          {/* Liquid glow container brackets */}
          <div className="flex items-center gap-1.5 w-full">
            <span className="text-indigo-500/60 font-mono text-xs font-bold leading-none select-none">[</span>
            
            <div className="flex-1 h-3.5 bg-gray-950 rounded border border-white/5 p-0.5 overflow-hidden relative shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)]">
              {/* Outer soft glow border */}
              <div className="absolute inset-0 rounded border border-cyan-500/10 pointer-events-none" />

              {/* Progress bar fill with glowing gradients */}
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${percent}%` }}
                transition={{ duration: 0.1 }}
                className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-sm relative shadow-[0_0_12px_rgba(168,85,247,0.7)]"
                style={{ width: `${percent}%` }}
              >
                {/* Flowing highlight streaks of digital data flow inside loader */}
                <div 
                  className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:12px_12px] animate-shimmer" 
                  style={{ animationDuration: "0.8s" }}
                />

                {/* Leading cyber pulse flare */}
                <div className="absolute top-0 right-0 bottom-0 w-2 bg-white blur-[2px] opacity-80" />
              </motion.div>
            </div>

            <span className="text-indigo-500/60 font-mono text-xs font-bold leading-none select-none">]</span>
          </div>
          
          <div className="text-center">
            <span className="font-mono text-[8px] text-gray-500 tracking-widest uppercase">
              SECURITY PROTOCOLS AUTHENTICATING • LOCALHOST ONLINE
            </span>
          </div>
        </div>

      </div>

      {/* 5. BOTTOM BRAND METADATA (Footer rails) */}
      <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between font-mono text-[8px] text-gray-500 tracking-widest pointer-events-none">
        <div>
          <span>LOC_ID_IN_REG: AP_EAST_3000</span>
        </div>
        <div>
          <span>SECURE SEC_CHNL // SHIELDED</span>
        </div>
      </div>
    </motion.div>
  );
}
