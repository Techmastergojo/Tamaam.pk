import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

export function HeroIntro({ onComplete }) {
  const [hasStarted, setHasStarted] = useState(false);
  const [videoFaded, setVideoFaded] = useState(false);
  const [isMuted, setIsMuted] = useState(false); // Play with sound by default
  const [isLoading, setIsLoading] = useState(true);
  const videoRef = useRef(null);

  // Safety fallback: if video doesn't load/play in 5 seconds, allow skip or auto-skip
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleStart = () => {
    setHasStarted(true);
    // Give it a brief moment to render video, then play
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.muted = isMuted;
        videoRef.current.play().catch((err) => {
          console.log("Playback failed, muting and retrying:", err);
          videoRef.current.muted = true;
          setIsMuted(true);
          videoRef.current.play();
        });
      }
    }, 100);
  };

  const handleSkip = () => {
    setVideoFaded(true);
  };

  const handleVideoEnded = () => {
    setVideoFaded(true);
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#09090b] overflow-hidden select-none">
      <AnimatePresence mode="wait">
        {!hasStarted ? (
          /* Premium Editorial Gate */
          <motion.div
            key="gate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#09090b] p-6 text-center"
          >
            {/* Ambient Background Glow */}
            <div className="absolute w-[300px] h-[300px] bg-gold/5 rounded-full blur-[120px] pointer-events-none"></div>

            <motion.h1
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="font-serif text-5xl md:text-7xl text-gold font-light tracking-[0.3em] uppercase mb-4"
            >
              TAMAAM.PK
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="font-sans text-xs uppercase tracking-[0.25em] text-text mb-16"
            >
              Curated literature • Cinematic experience
            </motion.p>

            <div className="flex flex-col sm:flex-row gap-4 z-10">
              <motion.button
                whileHover={{ scale: 1.03, borderColor: '#d97706' }}
                whileTap={{ scale: 0.98 }}
                onClick={handleStart}
                className="px-8 py-4 border border-gold/40 text-gold bg-gold/5 hover:bg-gold/10 rounded font-sans text-xs tracking-[0.2em] uppercase transition-all duration-300 font-semibold shadow-[0_0_30px_rgba(217,119,6,0.1)]"
              >
                Enter Experience (With Sound)
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03, borderColor: 'rgba(255,255,255,0.3)' }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSkip}
                className="px-8 py-4 border border-white/10 text-muted hover:text-text rounded font-sans text-xs tracking-[0.2em] uppercase transition-all duration-300"
              >
                Skip straight to store
              </motion.button>
            </div>
          </motion.div>
        ) : (
          /* Video & Curtain Split Wrapper */
          <div key="experience" className="absolute inset-0 w-full h-full">
            {/* The Curtains (sitting behind the video, but will split once video fades out) */}
            <div className="absolute inset-0 flex z-10 pointer-events-none">
              <motion.div
                initial={{ x: "0%" }}
                animate={videoFaded ? { x: "-100%" } : { x: "0%" }}
                transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                className="w-1/2 h-full bg-[#09090b] border-r border-white/5 will-change-transform"
              />
              <motion.div
                initial={{ x: "0%" }}
                animate={videoFaded ? { x: "100%" } : { x: "0%" }}
                transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                onAnimationComplete={() => {
                  if (videoFaded) {
                    onComplete();
                  }
                }}
                className="w-1/2 h-full bg-[#09090b] border-l border-white/5 will-change-transform"
              />
            </div>

            {/* Video container on top */}
            <AnimatePresence>
              {!videoFaded && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="absolute inset-0 z-20 flex items-center justify-center p-4 md:p-8 bg-[#09090b]"
                >
                  {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#09090b] z-30">
                      <div className="w-10 h-10 border-2 border-gold/20 border-t-gold rounded-full animate-spin"></div>
                    </div>
                  )}

                  <video
                    ref={videoRef}
                    src="/A_fast_paced_dynamic_D_moti.mp4"
                    playsInline
                    webkit-playsinline="true"
                    preload="auto"
                    onCanPlay={() => setIsLoading(false)}
                    onEnded={handleVideoEnded}
                    className="w-full h-full object-cover rounded border border-white/5 shadow-[0_0_80px_rgba(217,119,6,0.15)] will-change-transform"
                  />

                  {/* Gradient Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-[#09090b] pointer-events-none opacity-50"></div>

                  {/* Sound Toggle */}
                  <button
                    onClick={toggleMute}
                    className="absolute bottom-8 left-8 pointer-events-auto bg-[#131316]/80 hover:bg-[#1c1c20] border border-white/10 hover:border-gold/50 p-3 rounded-full text-gold transition-all duration-300"
                  >
                    {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  </button>

                  {/* Skip button */}
                  <button
                    onClick={handleSkip}
                    className="absolute bottom-8 right-8 pointer-events-auto bg-[#131316]/80 hover:bg-[#1c1c20] border border-white/10 hover:border-gold px-6 py-2.5 rounded text-gold font-sans font-medium text-xs tracking-widest uppercase transition-all duration-300"
                  >
                    Skip Intro
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
