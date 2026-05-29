import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles, Feather, RefreshCw, Mail, ArrowRight, Play, Compass, Wifi, WifiOff } from "lucide-react";
import BackgroundGlows from "./components/BackgroundGlows";
import Envelope from "./components/Envelope";
import LetterContent from "./components/LetterContent";
import { ENVELOPE_DESIGNS } from "./data";

type AppPhase = "intro" | "splash" | "main";

export default function App() {
  const [phase, setPhase] = useState<AppPhase>(() => {
    // Check if the user has already loaded the app once
    try {
      const hasSeen = localStorage.getItem("lysha_intro_seen");
      return hasSeen === "true" ? "main" : "intro";
    } catch {
      return "intro";
    }
  });
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isForgiven, setIsForgiven] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Monitor network status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Countdown timer for individual splash screen seconds
  useEffect(() => {
    if (phase !== "splash") return;

    setCountdown(10); // Reset countdown on entry
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setPhase("main");
          try {
            localStorage.setItem("lysha_intro_seen", "true");
          } catch (e) {
            console.error(e);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [phase]);

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
  };

  const handleForgivenessChange = (status: boolean) => {
    setIsForgiven(status);
  };

  const handleResetAll = () => {
    setIsEnvelopeOpen(false);
    setIsForgiven(false);
    try {
      localStorage.removeItem("lysha_intro_seen");
    } catch (e) {
      console.error(e);
    }
    setPhase("intro");
  };

  // Fun, changing messages corresponding to each second of the splash countdown
  const getSplashMessage = (seconds: number) => {
    switch (seconds) {
      case 10: return "Getting things ready for you...";
      case 9: return "Making everything pretty and pink...";
      case 8: return "Thinking about our happy memories...";
      case 7: return "Opening Ryker's honest thoughts...";
      case 6: return "Watering your special digital rose...";
      case 5: return "Polishing the shiny layouts...";
      case 4: return "Writing you sweet love notes...";
      case 3: return "Making 5 promises for you...";
      case 2: return "Putting notes inside the envelope...";
      case 1: return "Almost there... get ready, Lysha! 💖";
      default: return "Ready for the sweetest girl...";
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[#070406] text-pink-100 flex flex-col justify-between overflow-x-hidden font-sans">
      
      {/* Absolute floating ambient backgrounds, grids, and heart particle showers */}
      <BackgroundGlows triggerCelebration={isForgiven} />

      {/* Decorative Brand Top Bar */}
      <header className="relative w-full px-6 py-4 z-20 flex justify-between items-center select-none gap-4">
        <div className="flex items-center gap-3">
          <motion.div 
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-full bg-pink-950/40 border border-pink-500/20 flex items-center justify-center">
              <Feather className="w-4 h-4 text-pink-400 glow-pink-sm" />
            </div>
            <div>
              <p className="font-serif italic text-pink-300 text-xs tracking-wider">A Sweet Gift</p>
              <p className="font-sans text-[8px] text-pink-500/50 uppercase tracking-widest leading-none">For Lysha</p>
            </div>
          </motion.div>

          {/* Connection Status Indicator */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-pink-950/20 border border-pink-500/10 backdrop-blur-sm shadow-sm"
          >
            {isOnline ? (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
                <Wifi className="w-3 h-3 text-emerald-400/90" />
                <span className="text-[8px] text-emerald-400/90 font-mono uppercase tracking-widest leading-none">Online</span>
              </>
            ) : (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse shadow-[0_0_6px_rgba(244,63,94,0.8)]" />
                <WifiOff className="w-3 h-3 text-rose-400/90" />
                <span className="text-[8px] text-rose-400/90 font-mono uppercase tracking-widest leading-none">Offline Ok</span>
              </>
            )}
          </motion.div>
        </div>

        {/* Global actions: Restart button visible once loaded */}
        <AnimatePresence>
          {phase === "main" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center gap-2"
            >
              <button
                onClick={handleResetAll}
                className="px-3.5 py-1.5 rounded-full bg-pink-950/25 hover:bg-pink-900/40 border border-pink-500/15 text-pink-300 hover:text-pink-100 text-[10px] uppercase font-sans tracking-widest flex items-center gap-1.5 leading-none transition-all cursor-pointer shadow-sm z-20"
                title="Seal the envelope letter again"
              >
                <RefreshCw className="w-3 h-3 text-pink-400" />
                <span>Re-read Gift</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Container Area */}
      <main className="flex-1 w-full flex flex-col items-center justify-center py-6 px-4 z-10 relative">
        <AnimatePresence mode="wait">
          
          {/* STAGE 1: INTRO LOVE MESSAGE FROM RYKER */}
          {phase === "intro" && (
            <motion.div
              key="intro-screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -40, filter: "blur(6px)" }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="w-full max-w-xl"
            >
              <div className="glossy-pink rounded-3xl p-6 md:p-8 space-y-6 text-center border border-pink-500/25 relative overflow-hidden bg-gradient-to-b from-[#140b10]/95 via-[#0c0408]/90 to-[#12080f]/95 shadow-[0_20px_50px_rgba(244,63,94,0.2)]">
                {/* Visual heart badge header */}
                <div className="relative w-16 h-16 mx-auto flex items-center justify-center mb-2">
                  <span className="absolute inset-0 rounded-full bg-rose-500/15 blur-md animate-ping" style={{ animationDuration: "3s" }} />
                  <div className="relative w-12 h-12 rounded-full bg-pink-950/40 border border-pink-500/30 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-rose-500 fill-rose-500 animate-pulse glow-pink-sm" />
                  </div>
                </div>

                {/* Photo of Lysha */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative w-32 h-40 mx-auto rounded-2xl overflow-hidden border-2 border-pink-500/40 shadow-[0_10px_30px_rgba(244,63,94,0.3)]"
                >
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets%2F23368e21ff6f469fbe3b6cd7a12f765a%2Fb942109c29074e878fba42908c54e5d9?format=webp&width=800&height=1200"
                    alt="Lysha"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-rose-500/10" />
                </motion.div>

                {/* Main Heading to Lysha */}
                <div className="space-y-1">
                  <h1 className="font-cursive text-pink-200 text-5xl md:text-6xl glow-pink-sm tracking-wide">
                    To My Dearest Lysha
                  </h1>
                  <p className="font-sans text-[10px] text-pink-500/60 uppercase tracking-[0.25em] font-semibold">
                    A special message before you enter
                  </p>
                </div>

                {/* Heartfelt love message body */}
                <div className="space-y-4 text-justify px-2 md:px-6">
                  <p className="font-serif italic text-pink-100 text-base md:text-lg leading-relaxed first-letter:text-4xl first-letter:font-bold first-letter:text-rose-400 first-letter:mr-2 first-letter:float-left">
                    Before you open the envelope, I want to tell you how much I love you and how much you mean to me, Lysha.
                  </p>
                  <p className="font-sans text-pink-300/80 text-sm md:text-base leading-relaxed">
                    You are my everything. You make my days happy and warm. Your smile is the most important thing to me, and I will always love you no matter what we go through.
                  </p>
                  <p className="font-sans text-pink-300/80 text-sm md:text-base leading-relaxed">
                    I made this simple website for you. I want to say sorry for my mistake, and I want to show you how much I love being with you.
                  </p>
                </div>

                <div className="w-16 h-[1px] bg-pink-500/20 mx-auto rounded-full my-1" />

                {/* Devoted Signature */}
                <p className="font-cursive text-pink-400 text-3xl tracking-wide">
                  Endlessly yours, Ryker
                </p>

                {/* Tap to enter button */}
                <motion.button
                  whileHover={{ scale: 1.05, shadow: "0px 0px 20px rgba(244,63,94,0.5)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setPhase("splash")}
                  className="w-full sm:w-auto bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-400 hover:to-pink-500 text-white font-sans font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full border border-pink-300/30 flex items-center justify-center gap-2.5 mx-auto cursor-pointer glow-pink-sm transition-all"
                  id="intro-proceed-button"
                >
                  <Sparkles className="w-4 h-4 text-pink-100 animate-spin" />
                  <span>Open Ryker's Gift</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* STAGE 2: 10-SECOND ROMANTIC SPLASH PAGE */}
          {phase === "splash" && (
            <motion.div
              key="splash-screen"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, y: -20, filter: "blur(5px)" }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="w-full max-w-md text-center space-y-8"
            >
              {/* Massive pulsing, spinning glowing heart visual */}
              <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
                
                {/* Layer 1: Hyper-pulsing background fog */}
                <span className="absolute inset-0 rounded-full bg-rose-500/10 blur-xl animate-pulse" style={{ animationDuration: "1s" }} />

                {/* Layer 2: Rotating starry cosmic dashed outline */}
                <motion.div 
                  className="absolute inset-0 rounded-full border border-dashed border-pink-500/30" 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                />

                {/* Layer 3: Nested glowing pink rings */}
                <div className="absolute inset-4 rounded-full border border-pink-500/20 flex items-center justify-center" />
                <div className="absolute inset-8 rounded-full border border-rose-500/10 flex items-center justify-center" />

                {/* Layer 4: The Core Heart beating fast */}
                <motion.div
                  animate={{ 
                    scale: [1, 1.15, 1],
                    rotate: [0, 2, -2, 0]
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 0.8, // heartbeat frequency
                    ease: "easeInOut" 
                  }}
                  className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 border border-pink-200 flex items-center justify-center shadow-[0_0_40px_rgba(244,63,94,0.7)]"
                >
                  <Heart className="w-12 h-12 text-white fill-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]" />
                </motion.div>

                {/* Overlay Sparkles */}
                <Sparkles className="absolute top-2 right-2 w-6 h-6 text-pink-300 animate-bounce" />
                <Sparkles className="absolute bottom-4 left-0 w-4 h-4 text-pink-400 animate-pulse" />
              </div>

              {/* Loader Countdown details */}
              <div className="space-y-3">
                <div className="font-cursive text-pink-200 text-4xl glow-pink-sm">
                  Unlocking Joy in {countdown}s
                </div>

                <div className="h-6 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={`msg-${countdown}`}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="font-sans text-xs text-pink-400/80 tracking-wide"
                    >
                      {getSplashMessage(countdown)}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              {/* Progress Slider Line (10-second fill) */}
              <div className="w-full max-w-[300px] h-2 bg-pink-950/40 rounded-full mx-auto border border-pink-500/10 relative overflow-hidden shadow-inner">
                <motion.div 
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.8)]"
                  initial={{ width: "0%" }}
                  animate={{ width: `${((11 - countdown) / 10) * 100}%` }}
                  transition={{ duration: 1, ease: "linear" }}
                />
              </div>

              {/* Devoted text footnote */}
              <p className="font-mono text-[9px] text-pink-500/25 uppercase tracking-widest leading-none">
                Apology Interface Decrypted • Securing Heartbeat Links • Ryker to Lysha
              </p>
            </motion.div>
          )}

          {/* STAGE 3: THE ORIGINAL MAIN INTERACTIVE APOLOGY SITE */}
          {phase === "main" && (
            <div className="w-full">
              <AnimatePresence mode="wait">
                
                {/* Phase 3A: Sealed Envelope initially */}
                {!isEnvelopeOpen ? (
                  <motion.div
                    key="envelope-section"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -40, scale: 0.9, filter: "blur(4px)" }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="w-full flex items-center justify-center animate-fade-in"
                  >
                    <Envelope 
                      isOpen={isEnvelopeOpen}
                      onOpen={handleOpenEnvelope}
                      signature={ENVELOPE_DESIGNS.signature}
                      sealedText={ENVELOPE_DESIGNS.sealedText}
                      openHint={ENVELOPE_DESIGNS.openHint}
                    />
                  </motion.div>
                ) : (
                  /* Phase 3B: Opened Envelope sliding out the Letter Content */
                  <motion.div
                    key="letter-section"
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 60 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} // smooth custom elastic slide out
                    className="w-full"
                  >
                    <LetterContent 
                      onForgivenessTriggered={handleForgivenessChange}
                      isForgiven={isForgiven}
                    />
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          )}

        </AnimatePresence>
      </main>

      {/* Persistent Decorative Footer */}
      <footer className="relative w-full py-6 px-6 text-center select-none z-10 border-t border-pink-950/15">
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px] pointer-events-none" />
        <div className="relative max-w-lg mx-auto space-y-1.5">
          <p className="font-serif italic text-pink-300/40 text-xs text-center">
            "I love you because you make my heart so warm and happy."
          </p>
          <div className="flex justify-center items-center gap-1.5 text-[9px] text-pink-500/30 uppercase tracking-widest font-sans">
            <span>Made with Love</span>
            <Heart className="w-2.5 h-2.5 fill-pink-500/20 text-pink-500/20" />
            <span>Dedicated to Lysha, from Ryker</span>
          </div>
          <p className="text-[8px] text-pink-500/15 uppercase tracking-widest font-mono">
            Love Site for Lysha — Created by Ryker
          </p>
        </div>
      </footer>

    </div>
  );
}
