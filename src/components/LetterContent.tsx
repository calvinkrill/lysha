import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, 
  Sparkles, 
  BookOpen, 
  Smile, 
  Award, 
  Flower, 
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Info,
  RotateCcw,
  Compass,
  Check
} from "lucide-react";
import { 
  APOLOGY_MESSAGES, 
  REASONS_TO_LOVE, 
  ROMANTIC_PROMISES, 
  LoveReason, 
  PromisePledge 
} from "../data";

interface LetterContentProps {
  onForgivenessTriggered: (status: boolean) => void;
  isForgiven: boolean;
}

export default function LetterContent({ onForgivenessTriggered, isForgiven }: LetterContentProps) {
  const [activeTab, setActiveTab] = useState<"letters" | "reasons" | "promises" | "rose" | "final">("letters");
  
  // Chapter slider state (Tab 1)
  const [currentChapter, setCurrentChapter] = useState(0);

  // Reasons detail modal state (Tab 2)
  const [selectedReason, setSelectedReason] = useState<LoveReason | null>(null);

  // Promises completion state (Tab 3)
  const [completedPromises, setCompletedPromises] = useState<Record<string, boolean>>({});

  // Grow a Rose state (Tab 4)
  const [waterLevel, setWaterLevel] = useState(0);

  // Final Proposal state (Tab 5)
  const [noClicksCount, setNoClicksCount] = useState(0);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [showAlternativeNoPopup, setShowAlternativeNoPopup] = useState(false);
  const finalContainerRef = useRef<HTMLDivElement>(null);

  // For the runaway No button
  const handleNoButtonHoverOrTap = () => {
    if (noClicksCount < 6) {
      // Calculate random translation bounds
      const randomX = (Math.random() - 0.5) * 300; // -150px to 150px
      const randomY = (Math.random() - 0.5) * 150;  // -75px to 75px
      setNoButtonPosition({ x: randomX, y: randomY });
      setNoClicksCount((prev) => prev + 1);
    } else {
      setShowAlternativeNoPopup(true);
    }
  };

  const handleAltNoClick = () => {
    setShowAlternativeNoPopup(true);
  };

  // Water the rose animation
  const handleWaterRose = () => {
    if (waterLevel < 4) {
      setWaterLevel((prev) => prev + 1);
    }
  };

  const resetRose = () => {
    setWaterLevel(0);
  };

  // Toggle promise completion
  const togglePromise = (id: string) => {
    setCompletedPromises((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const allPromisesChecked = ROMANTIC_PROMISES.every(p => completedPromises[p.id]);

  return (
    <div className="relative w-full max-w-2xl mx-auto z-10 px-4 pb-16" id="apology-letter-container">
      {/* Container Card */}
      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.15 }}
        className="glossy-pink w-full rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(244,63,94,0.18)]"
      >
        {/* Shiny Gloss Header */}
        <div className="relative bg-gradient-to-r from-pink-950/40 via-[#180a13] to-pink-950/40 px-6 py-4 border-b border-pink-500/20 text-center flex flex-col items-center">
          <div className="absolute top-0 left-0 right-0 h-[10px] bg-gradient-to-r from-transparent via-pink-400 to-transparent opacity-40" />
          
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse glow-pink-sm" />
            <h1 className="font-serif italic text-pink-200 text-xl tracking-wider">A Letter for Lysha</h1>
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse glow-pink-sm" />
          </div>
          <p className="font-sans text-[10px] text-pink-400/60 uppercase tracking-widest mt-1">
            Handcrafted with love by Ryker
          </p>
        </div>

        {/* Dynamic Stepper Bar (Hearts Navigation) */}
        <div className="bg-black/40 border-b border-pink-500/10 px-4 py-3.5 flex justify-around items-center">
          <button 
            onClick={() => setActiveTab("letters")}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === "letters" ? "text-pink-400 scale-105" : "text-pink-500/50 hover:text-pink-400/80"}`}
            title="The Apology letters"
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-[10px] uppercase font-sans tracking-widest font-medium">Letters</span>
          </button>

          <div className="w-4 h-[1px] bg-pink-500/15" />

          <button 
            onClick={() => setActiveTab("reasons")}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === "reasons" ? "text-pink-400 scale-105" : "text-pink-500/50 hover:text-pink-400/80"}`}
            title="Why I adore you"
          >
            <Smile className="w-5 h-5" />
            <span className="text-[10px] uppercase font-sans tracking-widest font-medium">Adore</span>
          </button>

          <div className="w-4 h-[1px] bg-pink-500/15" />

          <button 
            onClick={() => setActiveTab("promises")}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === "promises" ? "text-pink-400 scale-105" : "text-pink-500/50 hover:text-pink-400/80"}`}
            title="My Promises to Lysha"
          >
            <Award className="w-5 h-5" />
            <span className="text-[10px] uppercase font-sans tracking-widest font-medium">Promises</span>
          </button>

          <div className="w-4 h-[1px] bg-pink-500/15" />

          <button 
            onClick={() => setActiveTab("rose")}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === "rose" ? "text-pink-400 scale-105" : "text-pink-500/50 hover:text-pink-400/80"}`}
            title="Nurture digital Rose"
          >
            <Flower className="w-5 h-5" />
            <span className="text-[10px] uppercase font-sans tracking-widest font-medium">Rose</span>
          </button>

          <div className="w-4 h-[1px] bg-pink-500/15" />

          <button 
            onClick={() => setActiveTab("final")}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === "final" ? "text-pink-400 scale-105" : "text-pink-500/50 hover:text-pink-400/80 animate-bounce"}`}
            title="Apology acceptance proposal"
          >
            <CheckCircle className="w-5 h-5 text-rose-500" />
            <span className="text-[10px] uppercase font-sans tracking-widest font-semibold text-rose-400">Forgive</span>
          </button>
        </div>

        {/* Tab Contents Container */}
        <div className="p-6 md:p-8 min-h-[350px] relative bg-gradient-to-b from-transparent to-[#0a0508]/65">
          <AnimatePresence mode="wait">
            
            {/* TAB 1: SINCERE LETTERS */}
            {activeTab === "letters" && (
              <motion.div
                key="tab-letters"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Chapter Banner */}
                <div className="flex justify-between items-center bg-pink-950/20 px-4 py-2 rounded-xl border border-pink-500/10">
                  <span className="font-sans text-xs text-pink-400 uppercase tracking-widest font-medium">
                    {APOLOGY_MESSAGES[currentChapter].chapter}
                  </span>
                  <span className="font-sans text-xs text-pink-500/60 font-mono">
                    {currentChapter + 1} / {APOLOGY_MESSAGES.length}
                  </span>
                </div>

                {/* Chapter Message Body */}
                <div className="space-y-4">
                  <h3 className="font-serif text-2xl md:text-3xl text-pink-100 font-medium tracking-wide">
                    {APOLOGY_MESSAGES[currentChapter].title}
                  </h3>
                  
                  <p className="font-sans text-pink-200/80 text-sm md:text-base leading-relaxed text-justify">
                    {APOLOGY_MESSAGES[currentChapter].text}
                  </p>

                  <div className="relative p-5 rounded-2xl bg-black/30 border-l-4 border-rose-500 italic text-pink-300 font-serif text-sm leading-relaxed mt-4">
                    "{APOLOGY_MESSAGES[currentChapter].quote}"
                  </div>
                </div>

                {/* Sliders buttons info */}
                <div className="flex justify-between items-center pt-4">
                  <button
                    disabled={currentChapter === 0}
                    onClick={() => setCurrentChapter((prev) => prev - 1)}
                    className="flex items-center gap-1.5 text-xs text-pink-400 disabled:text-pink-500/20 disabled:pointer-events-none hover:text-pink-300 font-medium uppercase tracking-wider bg-pink-950/30 px-3.5 py-2 rounded-lg border border-pink-500/15 transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  {currentChapter < APOLOGY_MESSAGES.length - 1 ? (
                    <button
                      onClick={() => setCurrentChapter((prev) => prev + 1)}
                      className="flex items-center gap-1.5 text-xs text-rose-300 hover:text-rose-200 font-medium uppercase tracking-wider bg-rose-950/40 hover:bg-rose-900/40 px-3.5 py-2 rounded-lg border border-rose-500/30 glow-pink-sm transition-all"
                    >
                      <span>Continue Reading</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setActiveTab("reasons")}
                      className="flex items-center gap-1.5 text-xs text-rose-300 hover:text-rose-200 font-medium uppercase tracking-wider bg-pink-950/30 border border-pink-500/20 px-3.5 py-2 rounded-lg transition-all animate-pulse"
                    >
                      <span>Why I Cherish You</span>
                      <ChevronRight className="w-4 h-4 text-pink-400" />
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {/* TAB 2: REASONS I ADORE YOU */}
            {activeTab === "reasons" && (
              <motion.div
                key="tab-reasons"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="font-serif text-2xl text-pink-100 font-medium tracking-wide">
                    Why I Love You, Lysha
                  </h3>
                  <p className="font-sans text-xs text-pink-400/70 tracking-wide mt-1">
                    Tap on each card to read the sweet notes I wrote for you.
                  </p>
                </div>

                {/* Bento Grid layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {REASONS_TO_LOVE.map((reason) => (
                    <motion.div
                      key={reason.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedReason(reason)}
                      className="relative p-4 rounded-2xl bg-black/40 border border-pink-500/10 hover:border-pink-500/45 cursor-pointer transition-all duration-300 flex items-start gap-3.5 group overflow-hidden"
                    >
                      {/* Background shimmers on hover */}
                      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="w-10 h-10 rounded-xl bg-pink-950/40 border border-pink-500/20 flex items-center justify-center text-xl text-pink-400 shrink-0">
                        {reason.emoji}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-base text-pink-200 group-hover:text-pink-100 transition-colors">
                          {reason.title}
                        </h4>
                        <p className="font-sans text-xs text-pink-400/75 tracking-normal mt-1 truncate">
                          {reason.shortDesc}
                        </p>
                        <span className="text-[10px] text-rose-400 font-sans tracking-widest uppercase inline-block mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          Read Full Note →
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Modal View details of selected reason */}
                <AnimatePresence>
                  {selectedReason && (
                    <motion.div 
                      className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-md"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <motion.div 
                        initial={{ scale: 0.9, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.9, y: 20 }}
                        className="glossy-pink w-full max-w-md rounded-2xl p-6 relative border border-pink-500/40 shadow-[0_0_40px_rgba(244,63,94,0.3)] bg-gradient-to-b from-[#140c11]/95 to-[#0b0408]"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {/* Decorative sparkles */}
                        <Sparkles className="absolute top-4 right-4 w-5 h-5 text-pink-400 animate-pulse" />

                        <div className="flex items-center gap-3.5 mb-4 border-b border-pink-500/20 pb-3">
                          <span className="text-3xl">{selectedReason.emoji}</span>
                          <div>
                            <h3 className="font-serif text-xl font-bold text-pink-100">{selectedReason.title}</h3>
                            <p className="font-sans text-xs text-pink-400/60 uppercase tracking-widest">A Sweet Note</p>
                          </div>
                        </div>

                        <p className="font-serif italic text-pink-200 text-sm md:text-base leading-relaxed text-justify mb-5 first-letter:text-3xl first-letter:font-bold first-letter:text-pink-400">
                          {selectedReason.fullMessage}
                        </p>

                        <div className="flex justify-end">
                          <button
                            onClick={() => setSelectedReason(null)}
                            className="bg-rose-950/60 hover:bg-rose-900/60 text-rose-300 text-xs uppercase tracking-widest font-sans font-bold px-5 py-2.5 rounded-lg border border-rose-500/40 glow-pink-sm transition-all cursor-pointer"
                          >
                            Close Note
                          </button>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => setActiveTab("promises")}
                    className="flex items-center gap-1.5 text-xs text-rose-300 hover:text-rose-200 font-medium uppercase tracking-wider bg-rose-950/40 border border-rose-500/30 px-3.5 py-2.5 rounded-lg glow-pink-sm transition-all"
                  >
                    <span>See My Promises</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* TAB 3: PROMISES / CONTINGENT ON WATER */}
            {activeTab === "promises" && (
              <motion.div
                key="tab-promises"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="font-serif text-2xl text-pink-100 font-medium tracking-wide">
                    My Promises to You
                  </h3>
                  <p className="font-sans text-xs text-pink-400/70 mt-1 leading-relaxed">
                    Lysha, saying sorry is not enough. I must show you that I will do better. Here are my 5 promises to protect our love. Tap each heart to lock them in!
                  </p>
                </div>

                <div className="space-y-3">
                  {ROMANTIC_PROMISES.map((promise) => {
                    const isChecked = completedPromises[promise.id];
                    return (
                      <motion.div
                        key={promise.id}
                        whileHover={{ scale: 1.01 }}
                        onClick={() => togglePromise(promise.id)}
                        className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex items-start gap-3.5 ${
                          isChecked 
                            ? "bg-rose-950/20 border-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.1)] text-pink-100" 
                            : "bg-black/35 border-pink-500/10 text-pink-300/70 hover:border-pink-500/25"
                        }`}
                      >
                        {/* Custom romantic heart checkbox */}
                        <div className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 border transition-all duration-300 ${
                          isChecked 
                            ? "bg-rose-500 border-rose-400 text-white" 
                            : "border-pink-500/35 bg-transparent"
                        }`}>
                          <Heart className={`w-3.5 h-3.5 ${isChecked ? "fill-white" : "fill-transparent"}`} />
                        </div>

                        <div>
                          <h4 className={`font-serif text-base font-medium ${isChecked ? "text-pink-100" : "text-pink-200"}`}>
                            {promise.title}
                          </h4>
                          <p className="font-sans text-xs text-pink-400/80 mt-1 leading-relaxed">
                            {promise.details}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Secret hint if she checks all of them */}
                {allPromisesChecked && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-pink-950/30 border border-pink-400/30 text-center space-y-1.5"
                  >
                    <p className="font-sans text-xs text-pink-200 font-medium">✨ I promise all of these to you! ✨</p>
                    <p className="font-sans text-[11px] text-pink-400/85">
                      Now, let's go water the special flower I planted for you.
                    </p>
                  </motion.div>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => setActiveTab("rose")}
                    className="flex items-center gap-1.5 text-xs text-rose-300 hover:text-rose-200 font-medium uppercase tracking-wider bg-rose-950/40 border border-rose-500/30 px-3.5 py-2.5 rounded-lg glow-pink-sm transition-all"
                  >
                    <span>Grow Your Rose</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* TAB 4: INTERACTIVE GROWING ROSE */}
            {activeTab === "rose" && (
              <motion.div
                key="tab-rose"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 flex flex-col items-center"
              >
                <div className="text-center w-full">
                  <h3 className="font-serif text-2xl text-pink-100 font-medium tracking-wide">
                    Grow Your Flower of Love
                  </h3>
                  <p className="font-sans text-xs text-pink-400/75 mt-1">
                    Love needs care to grow. Give sweet water droplets to make the flower bloom!
                  </p>
                </div>

                {/* Animated Growing Rose SVG Visualizer */}
                <div className="relative w-full max-w-[280px] aspect-[4/5] rounded-2xl bg-black/45 border border-pink-500/20 overflow-hidden flex flex-col justify-end p-4 shadow-[inset_0_2px_12px_rgba(0,0,0,0.8)]">
                  
                  {/* Decorative neon sparkles inside container */}
                  <div className="absolute top-4 left-4 flex gap-1 items-center bg-pink-950/40 px-2 py-1 rounded-md border border-pink-500/10 text-[9px] text-pink-300 select-none">
                    <Heart className="w-2.5 h-2.5 fill-pink-500" />
                    <span>Grow Progress: {waterLevel * 25}%</span>
                  </div>

                  {/* The Interactive Garden Ground and stem structure */}
                  <div className="flex-1 w-full flex items-center justify-center relative">
                    {/* The Sparkle Rain when fully grown */}
                    {waterLevel === 4 && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                      >
                        <Sparkles className="w-full h-[60%] text-pink-400 opacity-60 glow-pink-lg absolute animate-pulse" />
                      </motion.div>
                    )}

                    {/* Rose visual stages via CSS path rendering */}
                    <svg className="w-48 h-56 select-none" viewBox="0 0 100 120" fill="none">
                      {/* Soil Mound Base */}
                      <path d="M 12 112 Q 50 100 88 112 L 88 118 L 12 118 Z" fill="#2d1621" opacity="0.8" />
                      <line x1="12" y1="112" x2="88" y2="112" stroke="rgba(244,63,94,0.2)" strokeWidth="1" />

                      {/* --- STEM DEVELOPMENT --- */}
                      {waterLevel >= 1 && (
                        <motion.path 
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1 }}
                          d="M 50 112 Q 47 70 51 40" 
                          stroke="#15803d" 
                          strokeWidth="2.5" 
                          strokeLinecap="round"
                        />
                      )}

                      {/* --- LEAVES RENDER --- */}
                      {/* Left Leaf (appears at level 2) */}
                      {waterLevel >= 2 && (
                        <motion.path 
                          initial={{ scale: 0, rotate: -20 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ duration: 0.8 }}
                          d="M 49 85 C 30 84 25 74 48 71" 
                          fill="#166534" 
                          stroke="#15803d" 
                          strokeWidth="1"
                        />
                      )}
                      
                      {/* Right Leaf (appears at level 2) */}
                      {waterLevel >= 2 && (
                        <motion.path 
                          initial={{ scale: 0, rotate: 20 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                          d="M 50 68 C 68 64 74 76 50 78" 
                          fill="#166534" 
                          stroke="#15803d" 
                          strokeWidth="1"
                        />
                      )}

                      {/* --- BUD AND ROSE BLOSSOM DEVELOPMENT --- */}
                      
                      {/* LEVEL 0: Bare seed / tiny sprout */}
                      {waterLevel === 0 && (
                        <motion.path 
                          animate={{ scale: [1, 1.15, 1], y: [0, -1, 0] }}
                          transition={{ repeat: Infinity, duration: 3 }}
                          d="M 47 112 Q 50 105 53 112 Z" 
                          fill="#f43f5e" 
                        />
                      )}

                      {/* LEVEL 1: Tiny Green Shoot */}
                      {waterLevel === 1 && (
                        <motion.path 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          d="M 48 40 Q 51 34 53 40 Z" 
                          fill="#22c55e" 
                        />
                      )}

                      {/* LEVEL 2: Secret Pink Rose Bud */}
                      {waterLevel === 2 && (
                        <g>
                          <motion.path 
                            initial={{ scale: 0, y: 15 }}
                            animate={{ scale: 1, y: 0 }}
                            className="glow-pink-sm text-rose-500 fill-current"
                            d="M 51 40 Q 43 25 51 18 Q 59 25 51 40 Z" 
                          />
                          <path d="M 47 40 Q 51 42 55 40 L 51 30 Z" fill="#15803d" /> {/* Seeding guard */}
                        </g>
                      )}

                      {/* LEVEL 3: Semi-Opened Rose Blossom */}
                      {waterLevel === 3 && (
                        <g className="glow-pink-sm">
                          {/* Inner folded rose petals */}
                          <motion.path 
                            initial={{ scale: 0.7 }}
                            animate={{ scale: 1 }}
                            d="M 51 40 C 40 25 38 10 51 5 C 64 10 62 25 51 40 Z" 
                            fill="#fda4af" 
                          />
                          <path d="M 51 40 C 45 28 42 20 48 10 C 58 10 56 25 51 40 Z" fill="#f43f5e" />
                          <path d="M 51 40 C 56 28 58 20 54 10 C 44 10 46 25 51 40 Z" fill="#e11d48" />
                          
                          {/* Green bottom protector */}
                          <path d="M 44 41 Q 51 44 58 41 C 54 35 48 35 44 41 Z" fill="#166534" />
                        </g>
                      )}

                      {/* LEVEL 4: Full Royal Glowing Rose Blossom */}
                      {waterLevel === 4 && (
                        <g className="glow-pink-lg filter drop-shadow-[0_0_15px_rgba(244,63,94,0.7)]">
                          {/* Outer luxurious soft glowing pink petals */}
                          <motion.path 
                            initial={{ scale: 0.6, rotate: -20 }}
                            animate={{ scale: 1.1, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 100 }}
                            d="M 51 40 C 25 30 20 -5 51 0 C 82 -5 77 30 51 40" 
                            fill="#fff0f2" 
                            opacity="0.9"
                          />
                          {/* Side sprawling pink petals */}
                          <motion.path 
                            initial={{ scale: 0.5 }}
                            animate={{ scale: 1 }}
                            d="M 51 40 C 30 20 28 5 45 3 C 58 5 50 25 51 40" 
                            fill="#ff8da1" 
                          />
                          <motion.path 
                            initial={{ scale: 0.5 }}
                            animate={{ scale: 1 }}
                            d="M 51 40 C 72 20 74 5 57 3 C 44 5 52 25 51 40" 
                            fill="#f43f5e" 
                          />
                          {/* Heart deep center fold */}
                          <motion.path 
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ repeat: Infinity, duration: 4 }}
                            d="M 51 40 C 44 26 42 16 51 12 C 60 16 58 26 51 40" 
                            fill="#9f1239" 
                          />
                          {/* Green protective guard leaves */}
                          <path d="M 40 40 Q 51 45 62 40 L 51 48 Z" fill="#15803d" />
                        </g>
                      )}
                    </svg>

                    {/* Simple overlay messages for rose */}
                    <div className="absolute bottom-16 inset-x-0 text-center select-none">
                      {waterLevel === 0 && (
                        <span className="text-[10px] text-pink-400/50 bg-[#140c11]/80 px-2 py-0.5 rounded border border-pink-500/10 backdrop-blur">
                          Dry soil. Tap button to water!
                        </span>
                      )}
                      {waterLevel === 1 && (
                        <span className="text-[10px] text-green-400 bg-[#140c11]/80 px-2 py-0.5 rounded border border-pink-500/10 backdrop-blur">
                          The seed is growing! 🌱
                        </span>
                      )}
                      {waterLevel === 2 && (
                        <span className="text-[10px] text-pink-300 bg-[#140c11]/80 px-2 py-0.5 rounded border border-pink-500/10 backdrop-blur">
                          A pretty flower bud is here 🌷
                        </span>
                      )}
                      {waterLevel === 3 && (
                        <span className="text-[10px] text-pink-200 bg-[#140c11]/80 px-2 py-0.5 rounded border border-pink-500/10 backdrop-blur animate-pulse">
                          It is opening up! 🌸
                        </span>
                      )}
                      {waterLevel === 4 && (
                        <span className="text-[10px] text-green-200 bg-pink-950/80 px-2.5 py-1 rounded-full border border-pink-400/30 backdrop-blur font-semibold tracking-wider uppercase animate-bounce">
                          💖 Fully Grown! 💖
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Water level indicator meter */}
                  <div className="w-full bg-pink-950/20 rounded-full h-1.5 mt-2 border border-pink-500/10 flex overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-rose-500 to-pink-500 h-full transition-all duration-500" 
                      style={{ width: `${(waterLevel / 4) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Grow Actions */}
                <div className="flex gap-4 w-full justify-center">
                  {waterLevel < 4 ? (
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={handleWaterRose}
                      className="bg-gradient-to-r from-rose-600 to-pink-700 hover:from-rose-500 hover:to-pink-600 text-pink-50 font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-xl border border-pink-300/30 flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(244,63,94,0.35)] hover:shadow-[0_0_25px_rgba(244,63,94,0.55)] transition-all"
                    >
                      <span>Water the Plant</span>
                      <Heart className="w-4 h-4 fill-current text-white animate-pulse" />
                    </motion.button>
                  ) : (
                    <div className="flex flex-col items-center gap-3">
                      <p className="text-xs text-pink-300/80 italic font-serif">
                        Our pretty rose is fully grown! Thank you, Lysha.
                      </p>
                      
                      <div className="flex gap-3">
                        <button
                          onClick={resetRose}
                          className="bg-black/30 text-pink-400 hover:text-pink-300 text-[10px] uppercase tracking-widest font-sans px-3 py-2 rounded-lg border border-pink-500/10 hover:border-pink-500/20 flex items-center gap-1 transition-all"
                          title="Water again"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Water Again</span>
                        </button>
                        
                        <button
                          onClick={() => setActiveTab("final")}
                          className="bg-gradient-to-r from-rose-500 to-pink-700 hover:from-rose-400 hover:to-pink-600 text-pink-50 font-sans font-bold text-xs uppercase tracking-widest px-5 py-2.5 rounded-lg border border-pink-300/30 flex items-center gap-1.5 transition-all glow-pink-sm"
                        >
                          <span>Go to Yes or No</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* TAB 5: FINAL THE FORGIVENESS PROPOSAL */}
            {activeTab === "final" && (
              <motion.div
                key="tab-final"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 text-center select-none"
                ref={finalContainerRef}
              >
                {!isForgiven ? (
                  <>
                    {/* Proposal card */}
                    <div className="space-y-4">
                      <div className="w-16 h-16 rounded-full bg-pink-950/40 border border-rose-500/30 flex items-center justify-center mx-auto mb-2 glow-pink-sm animate-pulse">
                        <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
                      </div>

                      <h3 className="font-serif text-2xl md:text-3xl text-pink-100 font-medium tracking-wide">
                        Do you forgive me, Lysha?
                      </h3>
                      
                      <p className="font-sans text-pink-200/80 text-sm md:text-base leading-relaxed max-w-lg mx-auto">
                        I am so sorry for my mistake, Lysha. I love everything about you. I want to build a happy future with you. Will you forgive me and let me love you like before?
                      </p>

                      <p className="font-cursive text-pink-500/50 text-2xl mt-4">
                        Waiting for your sweet answer...
                      </p>
                    </div>

                    {/* YES & NO Actions layout */}
                    <div className="relative w-full min-h-[140px] flex items-center justify-center gap-6 mt-6 overflow-visible">
                      
                      {/* YES BUTTON - Big, shimmering and beautiful */}
                      <motion.button
                        whileHover={{ scale: 1.12, letterSpacing: "1px" }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onForgivenessTriggered(true)}
                        className="relative z-10 bg-gradient-to-r from-rose-500 via-pink-600 to-rose-600 hover:from-rose-400 hover:to-pink-500 text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-full border-2 border-pink-300/40 shadow-[0_0_30px_rgba(244,63,94,0.6)] cursor-pointer transition-all"
                        id="forgive-yes-button"
                      >
                        Yes, I Forgive You 💖
                        {/* Shimmer sparkle */}
                        <Sparkles className="absolute -top-2 -right-2 w-5 h-5 text-pink-200 animate-spin" />
                      </motion.button>

                      {/* NO BUTTON - Plays runaway when hovered/tapped */}
                      <motion.button
                        // Animate its runaway reposition coordinates
                        animate={{ 
                          x: noButtonPosition.x, 
                          y: noButtonPosition.y 
                        }}
                        transition={{ 
                          type: "spring", 
                          stiffness: 300, 
                          damping: 18 
                        }}
                        onMouseEnter={handleNoButtonHoverOrTap}
                        onTapStart={handleNoButtonHoverOrTap}
                        onClick={handleAltNoClick}
                        className="relative z-10 bg-[#160c12]/80 hover:bg-neutral-900 text-pink-400/60 font-medium text-xs px-5 py-3 rounded-full border border-pink-500/25 cursor-pointer backdrop-blur-md select-none transition-colors"
                        id="forgive-no-button"
                      >
                        {noClicksCount === 0 && "No 🥺"}
                        {noClicksCount > 0 && noClicksCount <= 2 && "Are you sure? 🤔"}
                        {noClicksCount > 2 && noClicksCount <= 4 && "You can't click this! 🤭"}
                        {noClicksCount > 4 && "No is blocked! 💖"}
                      </motion.button>
                    </div>

                    {/* Fun warning popup if she persists in clicking No */}
                    <AnimatePresence>
                      {showAlternativeNoPopup && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="p-4 rounded-xl bg-[#1d080f]/90 border border-pink-500/30 text-center max-w-sm mx-auto"
                        >
                          <Info className="w-5 h-5 text-rose-500 mx-auto mb-1.5" />
                          <p className="font-sans text-xs text-pink-200 leading-relaxed font-bold">
                            ⚠️ Button Blocked!
                          </p>
                          <p className="font-sans text-[11px] text-pink-400/90 mt-1 leading-relaxed">
                            Ryker blocked the 'No' button because he loves you too much to let you say no. Please click the happy 'Yes' button instead! 😉
                          </p>
                          <button 
                            onClick={() => setShowAlternativeNoPopup(false)}
                            className="text-[10px] text-pink-300 font-bold uppercase mt-2 hover:underline"
                          >
                            Dismiss
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  /* POST FORGIVENESS CELEBRATORY CARD */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 100, duration: 0.8 }}
                    className="space-y-6 py-6"
                  >
                    {/* Pulsing visual element */}
                    <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                      {/* Radiant Glow Ring animations */}
                      <span className="absolute inset-0 rounded-full bg-rose-500/20 blur-xl animate-pulse" />
                      <motion.div 
                        animate={{ scale: [1, 1.18, 1], rotate: [0, 5, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 2.8 }}
                        className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 border-2 border-pink-200 flex items-center justify-center shadow-[0_0_35px_rgba(244,63,94,0.8)]"
                      >
                        <Heart className="w-12 h-12 text-white fill-white shadow-inner" />
                      </motion.div>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-serif text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-pink-100 via-rose-300 to-pink-100 font-bold tracking-wide">
                        You Forgave Me! 💖
                      </h3>
                      
                      <div className="max-w-md mx-auto space-y-4">
                        <p className="font-cursive text-pink-200 text-3xl md:text-4xl">
                          Lysha &amp; Ryker
                        </p>
                        
                        <p className="font-sans text-pink-300/90 text-sm leading-relaxed text-center px-4">
                          "Together, holding hands, we will make our love stronger and happier. I am so happy you are in my life, Lysha. Thank you for forgiving me."
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-pink-950/20 border border-pink-500/10 text-[10px] uppercase font-sans tracking-widest text-pink-400/60 max-w-xs mx-auto">
                      Forever with You — From Ryker
                    </div>

                    <button
                      onClick={() => {
                        onForgivenessTriggered(false);
                        setActiveTab("letters");
                      }}
                      className="text-[10px] text-pink-500 hover:text-pink-400 underline tracking-widest font-sans uppercase block mx-auto cursor-pointer"
                    >
                      Reset Celebration / Re-read Notes
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Footer Credit & Signature indicating Ryker */}
        <div className="bg-black/60 border-t border-pink-500/10 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="font-sans text-[10px] text-pink-500/40 uppercase tracking-widest">
            Created with endless devotion by Ryker.
          </p>
          <div className="flex items-center gap-1.5 bg-rose-950/30 px-3 py-1 rounded-full border border-pink-500/10">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
            <span className="font-serif italic text-pink-300 text-[10px]">To Lysha, Forever</span>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
