import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { cn } from '../utils';

export function ProductCard({ title, category, price, image, isLarge, onAddToCart, onMouseEnter }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    // Max rotation 16 degrees
    const rotateY = ((x - xc) / xc) * 16;
    const rotateX = -((y - yc) / yc) * 16;
    setTilt({ rotateX, rotateY, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, active: false });
  };

  return (
    <motion.div
      onMouseEnter={onMouseEnter}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
      className={cn(
        "relative overflow-hidden bg-[var(--color-surface)] border border-[var(--color-border-hairline)] hover:border-[var(--color-accent)]/40 transition-colors duration-500 flex flex-col justify-between group cursor-pointer h-full rounded-sm",
        isLarge ? "col-span-2 row-span-2 p-8" : "col-span-1 p-5"
      )}
    >
      {/* Decorative Gold Accent line at top */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[var(--color-accent)]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="flex flex-col h-full justify-between relative z-10">
        {/* Book Cover Container with 3D shadow depth */}
        <div className="flex-1 flex justify-center items-center py-6 relative">
          <div 
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative select-none"
            style={{ 
              perspective: 1200,
              transformStyle: 'preserve-3d'
            }}
          >
            {/* The 3D Book Block */}
            <div
              style={{
                transform: tilt.active 
                  ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(1.06, 1.06, 1.06)`
                  : 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
                transition: tilt.active ? 'none' : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
                transformStyle: 'preserve-3d',
              }}
              className="relative shadow-[0_20px_45px_rgba(0,0,0,0.85)] group-hover:shadow-[0_25px_50px_rgba(212,175,55,0.15)] transition-shadow duration-500 rounded-sm"
            >
              {/* Back Cover shadow layer */}
              <div 
                className="absolute inset-0 bg-black/60 rounded-sm"
                style={{
                  transform: 'translateZ(-6px)',
                  filter: 'blur(4px)'
                }}
              />

              {/* Front Cover (Image) */}
              <img 
                src={image || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop"} 
                alt={title}
                style={{
                  transform: 'translateZ(6px)',
                  backfaceVisibility: 'hidden'
                }}
                className={cn(
                  "object-cover rounded-sm border border-white/5 relative z-10", 
                  isLarge ? "h-72 w-48" : "h-48 w-32"
                )}
              />

              {/* 3D Pages Layer - Right Edge (Cream Paper) */}
              <div 
                className="absolute top-[1px] bottom-[1px] right-0 w-[12px] bg-[#f2ebd9] border-r border-[#dfd6be]/50 transition-opacity duration-300"
                style={{
                  transform: 'rotateY(90deg) translateZ(6px)',
                  transformOrigin: 'right center',
                  backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 1px, rgba(139,115,85,0.12) 1px, rgba(139,115,85,0.12) 2px)',
                }}
              />

              {/* 3D Pages Layer - Bottom Edge (Cream Paper) */}
              <div 
                className="absolute left-[1px] right-[1px] bottom-0 h-[12px] bg-[#f2ebd9] border-b border-[#dfd6be]/50 transition-opacity duration-300"
                style={{
                  transform: 'rotateX(-90deg) translateZ(6px)',
                  transformOrigin: 'center bottom',
                  backgroundImage: 'repeating-linear-gradient(180deg, transparent, transparent 1px, rgba(139,115,85,0.12) 1px, rgba(139,115,85,0.12) 2px)',
                }}
              />

              {/* 3D Pages Layer - Top Edge (Cream Paper) */}
              <div 
                className="absolute left-[1px] right-[1px] top-0 h-[12px] bg-[#f2ebd9] border-t border-[#dfd6be]/50 transition-opacity duration-300"
                style={{
                  transform: 'rotateX(90deg) translateZ(6px)',
                  transformOrigin: 'center top',
                  backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(139,115,85,0.12) 1px, rgba(139,115,85,0.12) 2px)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Text Info */}
        <div className="mt-4 flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-accent)] font-sans font-semibold mb-2">{category}</span>
          <h3 className={cn("font-serif text-[var(--color-text-primary)] tracking-wide group-hover:text-[var(--color-accent)] transition-colors duration-300", isLarge ? "text-2xl leading-tight" : "text-sm leading-snug line-clamp-2")}>
            {title}
          </h3>
          
          <div className="flex items-center justify-between mt-5 pt-3 border-t border-[var(--color-border-hairline)]">
            <span className="text-sm font-sans font-bold text-[var(--color-text-primary)]/90">Rs. {price}</span>
            <motion.button 
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart();
              }}
              className="flex items-center gap-1.5 bg-[#0A0A0C] border border-[var(--color-accent)]/20 hover:border-[var(--color-accent)]/80 px-3.5 py-1.5 rounded text-[10px] font-sans font-semibold tracking-wider text-[var(--color-accent)] uppercase transition-all duration-300"
            >
              <Plus size={12} />
              Add
            </motion.button>
          </div>
        </div>
      </div>

      {/* Page-peel paper curl effect in bottom-right corner */}
      <div className="absolute bottom-0 right-0 w-8 h-8 pointer-events-none overflow-hidden z-20">
        {/* Curled flap */}
        <div className="absolute bottom-0 right-0 w-10 h-10 bg-[var(--color-accent)] translate-x-10 translate-y-10 rotate-45 transition-transform duration-500 ease-out group-hover:translate-x-5 group-hover:translate-y-5 shadow-lg border-l border-t border-[#0A0A0C]/30" />
      </div>
    </motion.div>
  );
}
