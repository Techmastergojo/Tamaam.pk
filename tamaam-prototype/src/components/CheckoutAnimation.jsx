import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Truck, BookOpen, Sparkles } from 'lucide-react';

export function CheckoutAnimation({ onComplete }) {
  const [phase, setPhase] = useState('packaging'); // packaging -> departing -> success

  useEffect(() => {
    // Phase 1: packaging (box falls into truck)
    // Phase 2: departing (truck drives off screen)
    const departTimer = setTimeout(() => {
      setPhase('departing');
    }, 1800);

    // Phase 3: success (checkmark & message)
    const successTimer = setTimeout(() => {
      setPhase('success');
    }, 3600);

    return () => {
      clearTimeout(departTimer);
      clearTimeout(successTimer);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[150] bg-[#0A0A0C]/98 backdrop-blur-md flex flex-col items-center justify-center overflow-hidden p-6 select-none">
      {/* Editorial Decorative border */}
      <div className="absolute inset-4 border border-[var(--color-accent)]/10 pointer-events-none rounded"></div>

      <AnimatePresence mode="wait">
        {phase !== 'success' ? (
          <motion.div
            key="animation-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center w-full max-w-lg"
          >
            {/* The Stage */}
            <div className="relative w-full h-64 border-b border-[var(--color-accent)]/20 flex items-end justify-center overflow-hidden mb-8">
              
              {/* Stars/Sparkles in the background */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ opacity: [0.2, 0.8, 0.2] }}
                    transition={{ duration: 2 + i, repeat: Infinity }}
                    className="absolute bg-[var(--color-accent)] rounded-full"
                    style={{
                      width: 2 + (i % 2) * 2,
                      height: 2 + (i % 2) * 2,
                      top: `${15 + i * 12}%`,
                      left: `${10 + i * 16}%`,
                    }}
                  />
                ))}
              </div>

              {/* Road / Ground Lines */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--color-accent)]/30 to-transparent"></div>

              {/* Step 1: The Book Box Falling down */}
              {phase === 'packaging' && (
                <motion.div
                  initial={{ y: -150, opacity: 0, rotate: -10 }}
                  animate={{ y: -45, opacity: 1, rotate: 0 }}
                  transition={{ 
                    type: 'spring', 
                    damping: 12, 
                    stiffness: 100, 
                    delay: 0.2 
                  }}
                  className="absolute z-20 flex flex-col items-center"
                >
                  {/* Premium Editorial Box Design */}
                  <div className="w-16 h-16 bg-[#16161a] border border-[var(--color-accent)]/50 rounded flex flex-col items-center justify-center shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
                    <BookOpen size={20} className="text-[var(--color-accent)] mb-1" />
                    <span className="font-sans text-[7px] tracking-[0.1em] text-white/50 uppercase">TAMAAM</span>
                    {/* Ribbon ties */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-full bg-[#854d0e]/60"></div>
                    <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-0.5 bg-[#854d0e]/60"></div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: The Delivery Truck */}
              <motion.div
                initial={{ x: -300 }}
                animate={
                  phase === 'packaging'
                    ? { x: -25 } // Centered
                    : { x: 400 } // Drives off-screen
                }
                transition={
                  phase === 'packaging'
                    ? { type: 'spring', damping: 15, stiffness: 80 }
                    : { ease: [0.42, 0, 0.58, 1], duration: 1.5 }
                }
                className="absolute bottom-1 z-10 flex items-end"
              >
                {/* Smoke Puffs (only when departing) */}
                {phase === 'departing' && (
                  <div className="absolute -left-6 bottom-4 flex flex-col space-y-1">
                    {[...Array(4)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0.8, scale: 0.4, x: 0 }}
                        animate={{ opacity: 0, scale: 1.5, x: -40, y: -10 }}
                        transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }}
                        className="w-3 h-3 bg-white/20 rounded-full blur-[2px]"
                      />
                    ))}
                  </div>
                )}

                {/* Custom SVG Truck in Velvet Nocturne style */}
                <svg width="120" height="70" viewBox="0 0 120 70" className="drop-shadow-[0_4px_10px_rgba(212,175,55,0.15)]">
                  {/* Truck Cabin */}
                  <path d="M70,30 L95,30 L108,45 L108,58 L70,58 Z" fill="#141418" stroke="var(--color-accent)" strokeWidth="1.5" />
                  <rect x="74" y="34" width="12" height="10" rx="1" fill="#0A0A0C" stroke="var(--color-accent)" strokeWidth="1" />
                  {/* Orange Headlight */}
                  <polygon points="107,48 114,46 114,52 107,50" fill="#f97316" className="animate-pulse" />
                  
                  {/* Cargo Bed */}
                  <rect x="10" y="20" width="60" height="38" rx="2" fill="#1c1917" stroke="var(--color-accent)" strokeWidth="1.5" />
                  
                  {/* Gold Logo text on cargo side */}
                  <text x="40" y="42" fill="var(--color-accent)" fontSize="7" fontFamily="Cormorant Garamond, serif" letterSpacing="2" textAnchor="middle">
                    TAMAAM
                  </text>
                  <line x1="20" y1="46" x2="60" y2="46" stroke="var(--color-accent)" strokeWidth="0.5" strokeDasharray="2 2" />

                  {/* Wheels */}
                  <circle cx="30" cy="58" r="8" fill="#0A0A0C" stroke="var(--color-accent)" strokeWidth="1.5" />
                  <circle cx="30" cy="58" r="3" fill="var(--color-accent)" />
                  
                  <circle cx="88" cy="58" r="8" fill="#0A0A0C" stroke="var(--color-accent)" strokeWidth="1.5" />
                  <circle cx="88" cy="58" r="3" fill="var(--color-accent)" />
                </svg>
              </motion.div>
            </div>

            <motion.h2
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="font-serif text-lg md:text-xl text-[var(--color-accent)] tracking-widest uppercase text-center"
            >
              {phase === 'packaging' ? 'Securing your package...' : 'Departing warehouse...'}
            </motion.h2>
            <p className="font-sans text-xs text-[var(--color-text-secondary)] uppercase tracking-[0.2em] mt-2">
              Tamaam Courier Express
            </p>
          </motion.div>
        ) : (
          /* Success Screen */
          <motion.div
            key="success-stage"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            className="flex flex-col items-center text-center max-w-md"
          >
            {/* Sparkles / Gold Burst */}
            <div className="relative mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 10, stiffness: 80, delay: 0.1 }}
                className="text-[var(--color-accent)] bg-[var(--color-accent)]/5 border border-[var(--color-accent)]/40 p-6 rounded-full"
              >
                <CheckCircle2 size={64} className="stroke-[1.5]" />
              </motion.div>
              
              {/* Floating Sparkle Icons */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 15, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-2 -right-2 text-orange-500"
              >
                <Sparkles size={20} />
              </motion.div>
            </div>

            <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-text-primary)] font-light tracking-wide mb-3">
              Order Dispatched!
            </h2>
            <p className="font-sans text-sm text-[var(--color-text-secondary)] mb-2 leading-relaxed">
              Bhai, ready ho jao! Your books have been successfully packaged and sent via **Cash on Delivery**.
            </p>
            <p className="font-sans text-xs text-[var(--color-accent)]/80 mb-8 uppercase tracking-widest font-semibold">
              Estimated Delivery: 2-3 Working Days
            </p>

            {/* Premium Button to Return */}
            <motion.button
              whileHover={{ scale: 1.03, borderColor: 'var(--color-accent)' }}
              whileTap={{ scale: 0.98 }}
              onClick={onComplete}
              className="px-8 py-3.5 border border-[var(--color-accent)]/30 hover:border-[var(--color-accent)] text-[var(--color-accent)] rounded font-sans text-xs tracking-[0.2em] uppercase bg-[var(--color-accent)]/5 hover:bg-[var(--color-accent)]/10 transition-all duration-300 font-semibold"
            >
              Return to Library
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
