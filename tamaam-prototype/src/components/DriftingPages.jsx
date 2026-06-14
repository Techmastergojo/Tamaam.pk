import React from 'react';
import { motion } from 'framer-motion';

export function DriftingPages() {
  const pages = Array.from({ length: 6 });
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none opacity-[0.12]">
      {pages.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-12 h-16 border border-[var(--color-text-secondary)]/30 rounded-sm bg-[#0D0D10]/80 flex flex-col justify-between p-1.5"
          initial={{ 
            x: `${Math.random() * 100}vw`, 
            y: '-20vh', 
            rotate: Math.random() * 360,
            opacity: 0 
          }}
          animate={{ 
            y: '120vh', 
            rotate: [0, 180, 360],
            opacity: [0, 0.8, 0.8, 0] 
          }}
          transition={{ 
            duration: 18 + Math.random() * 12, 
            repeat: Infinity, 
            delay: i * 3.5,
            ease: "linear" 
          }}
        >
          {/* Mock lines of writing */}
          <div className="space-y-1">
            <div className="w-full h-[1px] bg-[var(--color-text-secondary)]/30" />
            <div className="w-4/5 h-[1px] bg-[var(--color-text-secondary)]/30" />
            <div className="w-full h-[1px] bg-[var(--color-text-secondary)]/30" />
            <div className="w-3/4 h-[1px] bg-[var(--color-text-secondary)]/30" />
          </div>
          {/* Page number at bottom */}
          <div className="w-full text-center text-[5px] text-[var(--color-text-secondary)]/30 leading-none">
            {Math.floor(Math.random() * 200)}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
