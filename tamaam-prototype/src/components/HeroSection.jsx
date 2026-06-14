import React from 'react';
import { motion } from 'framer-motion';

export function HeroSection({ onExploreClick }) {
  return (
    <section className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center border-b border-[var(--color-border-hairline)] bg-[#0A0A0C]">
      {/* Background Video Loop */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-[1.02] filter brightness-[0.35]"
          src="/A_fast_paced_dynamic_D_moti.mp4"
        />
        {/* Velvet Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0C]/30 via-[#0A0A0C]/75 to-[#0A0A0C] z-10" />
      </div>

      {/* Editorial Text Overlay */}
      <div className="relative z-20 text-center max-w-4xl px-6 flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 0.6, y: 0 }}
          transition={{ duration: 1 }}
          className="font-sans text-xs uppercase tracking-[0.4em] text-[var(--color-accent)] mb-4"
        >
          Curated Pakistani Literary Archives
        </motion.span>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="font-serif text-6xl md:text-8xl text-[var(--color-text-primary)] font-light leading-none mb-6 italic"
        >
          Tamaam
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-serif text-lg md:text-xl text-[var(--color-text-secondary)] italic max-w-xl mb-10 leading-relaxed font-light"
        >
          A cinematic gateway to the subcontinent's most treasured prints and intellectual collections.
        </motion.p>
        
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={onExploreClick}
          className="px-8 py-4 border border-[var(--color-accent)] text-[var(--color-accent)] font-sans text-xs uppercase tracking-[0.2em] hover:bg-[var(--color-accent)] hover:text-[#0A0A0C] transition-all duration-300 font-semibold"
        >
          Explore Library
        </motion.button>
      </div>
    </section>
  );
}
