import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { SplitText } from './ReactBits/SplitText';
import { BlurText } from './ReactBits/BlurText';
import { MagnetButton } from './ReactBits/MagnetButton';
export function HeroSection({ onExploreClick }) {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#0A0A0C] border-b border-[var(--color-border-hairline)]">
      
      {/* Background Video Loop */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover filter brightness-[0.32] contrast-[1.05]"
          src="/A_fast_paced_dynamic_D_moti.mp4"
        />
        {/* Cinematic Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0C]/80 via-transparent to-[#0A0A0C] z-10" />
        <div className="absolute inset-0 bg-radial-vignette pointer-events-none z-10"></div>
      </div>

      {/* Editorial Text Overlay */}
      <div className="relative z-20 text-center max-w-4xl px-6 flex flex-col items-center mt-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 0.7, y: 0 }}
          transition={{ duration: 1 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="h-[1px] w-6 bg-[var(--color-accent)]/60"></span>
          <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.45em] text-[var(--color-accent)] font-semibold">
            Premium Subcontinent Literary Archive
          </span>
          <span className="h-[1px] w-6 bg-[var(--color-accent)]/60"></span>
        </motion.div>
        
        <SplitText
          text="Tamaam"
          className="font-serif text-7xl md:text-9xl text-[var(--color-text-primary)] font-light leading-none mb-6 italic tracking-tight"
          delay={0.2}
          animationConfig={{
            container: {
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15, delayChildren: 0.2 },
              },
            },
            child: {
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0, transition: { duration: 1.3, ease: [0.16, 1, 0.3, 1] } },
            }
          }}
        />
        
        <BlurText
          text="Discover premium-bound volumes, hand-curated collections, and rare editions delivered straight to your study."
          className="font-serif text-base md:text-lg text-[var(--color-text-secondary)] italic max-w-lg mb-12 leading-relaxed font-light opacity-65"
          delay={0.6}
        />
        
        <MagnetButton
          onClick={onExploreClick}
          className="px-10 py-4.5 border border-[var(--color-accent)] text-[var(--color-accent)] font-sans text-xs uppercase tracking-[0.25em] hover:bg-[var(--color-accent)] hover:text-[#0A0A0C] transition-all duration-300 font-bold rounded-sm"
        >
          Explore Library
        </MagnetButton>
      </div>

      {/* Animated Scroll Down indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5, y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.2 }}
        onClick={onExploreClick}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer"
      >
        <span className="font-sans text-[8px] uppercase tracking-[0.3em] text-[var(--color-accent)]">Scroll Down</span>
        <ArrowDown size={14} className="text-[var(--color-accent)]" />
      </motion.div>
      
    </section>
  );
}
