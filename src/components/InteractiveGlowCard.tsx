import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface InteractiveGlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string; // e.g. "rgba(99,102,241,0.15)" (indigo-500/15)
  borderColor?: string; // e.g. "rgba(99,102,241,0.3)" (indigo-500/30)
  scaleOnHover?: boolean;
  id?: string;
  key?: React.Key;
}

export function InteractiveGlowCard({
  children,
  className = "",
  glowColor = "rgba(99,102,241,0.12)",
  borderColor = "rgba(99, 102, 241, 0.35)",
  scaleOnHover = true,
  id,
}: InteractiveGlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for normalized cursor position relative to card (0 to 1)
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Responsive spring physics configuration
  const springConfig = { damping: 20, stiffness: 150, mass: 0.6 };
  const floatX = useSpring(x, springConfig);
  const floatY = useSpring(y, springConfig);

  // 3D Tilt bounds: maps normalized coordinates to mild, elegant rotation angle (max 8 degrees)
  const rotateX = useTransform(floatY, [0, 1], [8, -8]);
  const rotateY = useTransform(floatX, [0, 1], [-8, 8]);

  // Track raw pixel coordinates relative to the card for radial gradient spotlights
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Boundary-safe coordinate offsets
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / width);
    y.set(mouseY / height);

    setCoords({ x: mouseX, y: mouseY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Smoothly reset 3D rotation back to center
    x.set(0.5);
    y.set(0.5);
  };

  // Generate floating micro-particles
  const [particles, setParticles] = useState<Array<{ id: number; left: number; top: number; size: number; delay: number }>>([]);

  useEffect(() => {
    const tempParticles = Array.from({ length: 5 }).map((_, idx) => ({
      id: idx,
      left: 10 + Math.random() * 80, // keep within margin bounds
      top: 20 + Math.random() * 60,
      size: Math.random() * 2 + 1.5,
      delay: Math.random() * 1.5,
    }));
    setParticles(tempParticles);
  }, []);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: rotateX,
        rotateY: rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      whileHover={scaleOnHover ? { scale: 1.02, translateZ: 8 } : {}}
      className={`relative group flex flex-col justify-between transition-all duration-300 ${className}`}
      id={id}
    >
      {/* BACKGROUND PORT: High-fidelity Glow Aura underneath */}
      <div
        className="absolute -inset-[1.5px] rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-[8px] z-0"
        style={{
          background: `radial-gradient(circle 140px at ${coords.x}px ${coords.y}px, ${borderColor}, transparent 80%)`,
        }}
      />

      {/* Spotlight Backplane Glow (behind content) */}
      <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none z-0">
        <div
          className="absolute w-[280px] h-[280px] rounded-full blur-[45px] pointer-events-none mix-blend-screen opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
            left: coords.x - 140,
            top: coords.y - 140,
          }}
        />
      </div>

      {/* Floating Sparkles effect */}
      {isHovered && (
        <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none z-20">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute bg-indigo-400/50 rounded-full"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -35, 0],
                opacity: [0, 0.7, 0],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: p.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Interactive Glassmorphism lens reflection highlight */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"
        style={{
          background: `radial-gradient(circle 90px at ${coords.x}px ${coords.y}px, rgba(255, 255, 255, 0.06) 0%, transparent 80%)`,
        }}
      />

      {/* Subtle border highlight line */}
      <div className="absolute inset-0 rounded-3xl border border-white/10 group-hover:border-indigo-400/25 pointer-events-none transition-colors duration-500 z-35" />

      {/* Main card inner container */}
      <div 
        className="relative z-10 w-full h-full flex flex-col justify-between"
        style={{ transform: "translateZ(10px)", transformStyle: "preserve-3d" }}
      >
        {children}
      </div>
    </motion.div>
  );
}
