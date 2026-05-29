import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

interface CelebrationHeart {
  id: number;
  x: number;
  scale: number;
  duration: number;
  color: string;
}

interface BackgroundGlowsProps {
  triggerCelebration: boolean;
}

export default function BackgroundGlows({ triggerCelebration }: BackgroundGlowsProps) {
  const [backgroundHearts, setBackgroundHearts] = useState<FloatingHeart[]>([]);
  const [celebrationHearts, setCelebrationHearts] = useState<CelebrationHeart[]>([]);

  // Generate gentle background floating hearts
  useEffect(() => {
    const hearts: FloatingHeart[] = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      y: 110,                 // start below screen
      size: Math.random() * 15 + 10, // size in px
      delay: Math.random() * 10,
      duration: Math.random() * 12 + 15, // speed
    }));
    setBackgroundHearts(hearts);
  }, []);

  // Generate dynamic cascading hearts once celebration is triggered
  useEffect(() => {
    if (!triggerCelebration) return;

    let idCounter = 0;
    const colors = ["#f43f5e", "#ec4899", "#ff8da1", "#fda4af", "#fff0f2"];

    const interval = setInterval(() => {
      const newHearts = Array.from({ length: 4 }).map(() => ({
        id: idCounter++,
        x: Math.random() * 100, // percentage
        scale: Math.random() * 0.8 + 0.6,
        duration: Math.random() * 3 + 2.5, // 2.5 to 5.5s fall duration
        color: colors[Math.floor(Math.random() * colors.length)]
      }));

      setCelebrationHearts((prev) => [...prev.slice(-80), ...newHearts]);
    }, 150);

    return () => clearInterval(interval);
  }, [triggerCelebration]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Dark Mysterious Background with Soft Ambient Pink Spotlights */}
      <div className="absolute inset-0 bg-[#070406] transition-colors duration-1000" />

      {/* Floating Ambient Glow Dots */}
      <div className="absolute top-[15%] left-[10%] w-[35vw] h-[35vw] rounded-full bg-rose-900/10 blur-[130px] animate-pulse" style={{ animationDuration: "12s" }} />
      <div className="absolute bottom-[10%] right-[5%] w-[45vw] h-[45vw] rounded-full bg-pink-900/10 blur-[150px] animate-pulse" style={{ animationDuration: "18s" }} />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full bg-rose-950/5 blur-[180px]" />

      {/* Subtle Grid Accent for the Gloss Theme */}
      <div className="absolute inset-0 select-none bg-[linear-gradient(rgba(244,63,94,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(244,63,94,0.015)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)] opacity-80" />

      {/* Continuous Romantic Floating Background Hearts */}
      {backgroundHearts.map((heart) => (
        <motion.div
          key={`bg-heart-${heart.id}`}
          className="absolute text-pink-600/10 pointer-events-none select-none"
          initial={{ x: `${heart.x}%`, y: "110%", scale: 0.5, rotate: 0 }}
          animate={{
            y: ["115%", "-15%"],
            scale: [0.5, 1, 0.8],
            rotate: [0, 45, -45, 0],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "easeInOut",
          }}
          style={{ width: heart.size, height: heart.size }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}

      {/* Celebration Heart Cascade Rain */}
      <AnimatePresence>
        {celebrationHearts.map((h) => (
          <motion.div
            key={`celebration-heart-${h.id}`}
            className="absolute pointer-events-none select-none drop-shadow-[0_0_8px_rgba(244,63,94,0.5)]"
            initial={{ x: `${h.x}%`, y: "-10%", scale: 0, opacity: 0, rotate: Math.random() * 360 }}
            animate={{
              y: "110%",
              scale: h.scale,
              opacity: [0, 1, 1, 0.8, 0],
              rotate: Math.random() * 360 + 120,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: h.duration,
              ease: "linear"
            }}
            style={{
              width: "24px",
              height: "24px",
              color: h.color,
            }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
