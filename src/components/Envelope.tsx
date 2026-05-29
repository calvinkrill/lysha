import React, { useState } from "react";
import { motion } from "motion/react";
import { Heart, Mail, Sparkles, Feather } from "lucide-react";

interface EnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
  signature: string;
  sealedText: string;
  openHint: string;
}

export default function Envelope({ isOpen, onOpen, signature, sealedText, openHint }: EnvelopeProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Trigger the opening
  const handleSealClick = () => {
    if (!isOpen) {
      onOpen();
    }
  };

  return (
    <div 
      className="relative w-full max-w-[500px] aspect-[4/3] mx-auto z-10 select-none px-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      id="apology-envelope-wrapper"
    >
      {/* Front instruction tooltip floating gently above envelope */}
      {!isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="absolute -top-16 left-0 right-0 text-center pointer-events-none z-20"
        >
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-pink-950/40 border border-pink-500/30 text-pink-300 text-xs tracking-wider uppercase glossy-pink glow-pink-sm font-sans">
            <Sparkles className="w-3h-3 text-pink-400 animate-pulse" />
            <span>{openHint}</span>
          </div>
        </motion.div>
      )}

      {/* Main 3D Interactive Envelope Container */}
      <motion.div
        animate={isOpen ? {
          scale: 0.95,
          y: 40,
          opacity: 0.4,
          filter: "blur(1px)",
          pointerEvents: "none"
        } : {
          scale: isHovered ? 1.02 : 1.0,
          y: isHovered ? -5 : 0,
          rotate: isHovered ? [0, -1, 1, 0] : 0
        }}
        transition={{ 
          type: "spring", 
          stiffness: 150, 
          damping: 20,
          rotate: { duration: 0.5, repeat: isHovered ? Infinity : 0, repeatDelay: 3 }
        }}
        className="relative w-full h-full rounded-2xl bg-[#110b0f] border border-pink-500/20 shadow-[0_20px_50px_rgba(244,63,94,0.15)] overflow-hidden cursor-pointer"
        onClick={handleSealClick}
      >
        {/* Envelope back styling, texture lines */}
        <div className="absolute inset-0 bg-[#0e080c] opacity-90" />
        <div className="absolute inset-x-0 bottom-0 top-[40%] bg-[linear-gradient(210deg,rgba(244,63,94,0.1)_0%,transparent_60%)]" />

        {/* Diagonal Folding Styling Lines (Triangular appearance of back folded flaps) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Side Flaps */}
          <path d="M 0 0 L 45 50 L 0 100" fill="none" stroke="rgba(244, 63, 94, 0.15)" strokeWidth="1" />
          <path d="M 100 0 L 55 50 L 100 100" fill="none" stroke="rgba(244, 63, 94, 0.15)" strokeWidth="1" />
          {/* Bottom Flap */}
          <path d="M 0 100 L 50 48 L 100 100" fill="rgba(14, 8, 12, 0.95)" stroke="rgba(244, 63, 94, 0.25)" strokeWidth="1.5" />
        </svg>

        {/* Heart Watermark at the corner */}
        <div className="absolute top-4 left-6 text-pink-950/20 font-serif italic text-sm flex items-center gap-1.5 select-none">
          <Feather className="w-3.5 h-3.5 stroke-1" />
          <span>Private Correspondence</span>
        </div>

        {/* Recipient Details (Beautiful typography at the center of envelope) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10">
          <motion.h2 
            className="font-cursive text-pink-200 text-5xl md:text-6xl glow-pink-sm tracking-wide select-none"
            animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            Lysha
          </motion.h2>

          <p className="font-serif italic text-pink-400/60 text-xs md:text-sm tracking-widest mt-2 select-none uppercase">
            Personal &amp; Heartfelt
          </p>

          <div className="w-12 h-[1px] bg-pink-500/20 mt-4 rounded-full" />
          
          <p className="font-sans text-[10px] md:text-xs text-pink-500/40 uppercase tracking-widest mt-3">
            {sealedText}
          </p>
        </div>

        {/* Sender details on bottom left */}
        <div className="absolute bottom-4 left-6 text-pink-500/50 text-[10px] tracking-wider select-none font-sans flex items-center gap-1">
          <span>From:</span>
          <span className="text-pink-300 font-medium">Ryker</span>
        </div>

        {/* Top Folded Flap covering the envelope before opening */}
        <svg 
          className="absolute inset-x-0 top-0 w-full h-[52%] origin-top transition-transform duration-700 ease-in-out pointer-events-none"
          viewBox="0 0 100 50" 
          preserveAspectRatio="none"
          style={{
            transform: isOpen ? "scaleY(-1) translateY(-1%)" : "scaleY(1)",
            zIndex: isOpen ? 5 : 12,
            filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.4))"
          }}
        >
          <polygon 
            points="0,0 50,48 100,0" 
            fill="#140c11" 
            stroke="rgba(244, 63, 94, 0.35)" 
            strokeWidth="0.8" 
          />
        </svg>

        {/* Wax Rose/Heart Seal - The interactive button */}
        {!isOpen && (
          <div className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
            <motion.button
              onClick={(e) => {
                e.stopPropagation(); // Prevent duplicate triggers
                handleSealClick();
              }}
              whileHover={{ scale: 1.15, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="relative w-16 h-16 rounded-full bg-gradient-to-br from-rose-500 to-pink-700 border-2 border-pink-300 flex items-center justify-center shadow-[0_0_25px_rgba(244,63,94,0.6),inset_0_2px_4px_rgba(255,255,255,0.4)] transition-all duration-300"
              id="envelope-wax-seal"
            >
              {/* Seal Ring */}
              <div className="absolute inset-1 rounded-full border border-pink-400/40 border-dashed" />
              
              {/* Outer Glow ripples */}
              <span className="absolute -inset-2 rounded-full border border-pink-500/30 animate-ping opacity-60" style={{ animationDuration: "2s" }} />

              {/* Heart Icon inside seal */}
              <Heart className="w-6 h-6 text-pink-50 fill-pink-50 glow-pink-sm" />

              {/* Tiny Sparkles around */}
              <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-pink-200 animate-bounce" />
            </motion.button>
          </div>
        )}
      </motion.div>

      {/* Decorative Signature at the very bottom */}
      <div className="text-center mt-6">
        <p className="font-cursive text-pink-500/40 text-2xl tracking-widest">{signature}</p>
        <span className="text-[10px] text-pink-500/25 tracking-widest font-sans uppercase">Handcrafted for her</span>
      </div>
    </div>
  );
}
