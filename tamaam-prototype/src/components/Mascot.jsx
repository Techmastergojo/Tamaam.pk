import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Mascot({ currentAction = 'idle', contextData = null }) {
  // Dynamic Urdu/English dialogues
  const generateMessage = (action, data) => {
    if (action === 'add_to_cart' && data) {
      const cat = (data.category || '').toLowerCase();
      if (cat.includes('psychology') || cat.includes('self')) {
        return `Ah, "${data.title}". Finally fixing your life, I see? Acha decision hai!`;
      }
      if (cat.includes('fantasy') || cat.includes('fiction')) {
        return `"${data.title}"? Escaping reality again. Don't worry, your secrets are safe with me!`;
      }
      return `Oho! "${data.title}" added. Paisa phenk, tamaasha dekh!`;
    }
    if (action === 'hover_product' && data) {
      return `Hmm... looking at "${data.title}"? It is a masterpiece. Khareed lo!`;
    }
    if (action === 'checkout') {
      return "Bhai, ready to order? Cash on Delivery is ready!";
    }
    if (action === 'checkout_success') {
      return "Mubarak ho! Order placed. Books are on the way! 🎉";
    }
    if (action === 'remove') {
      return "Oye! Why did you remove it? Dil badal gaya? 😉";
    }
    return "Welcome to Tamaam! Kese ho? Scroll down to discover treasures.";
  };

  const [message, setMessage] = useState(() => generateMessage(currentAction, contextData));
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const msg = generateMessage(currentAction, contextData);
    setMessage(msg);
  }, [currentAction, contextData]);

  // Track scroll position to update looking direction & display scroll-specific messages
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const pct = window.scrollY / totalHeight;
        setScrollPercent(pct);

        // Scroll checkpoints dialogue updates
        if (window.scrollY < 100) {
          setMessage("Welcome to Tamaam! Kese ho? Scroll down to discover treasures.");
        } else if (pct > 0.3 && pct < 0.6) {
          setMessage("Aha! Deep reading is a fine choice. Pick a classic!");
        } else if (pct > 0.85) {
          setMessage("Directly from my personal library to yours! Let's get these books packed.");
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [animateProps, setAnimateProps] = useState({
    y: [0, -4, 0],
    rotate: 0,
    scale: 1
  });

  const [animTransition, setAnimTransition] = useState({
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut"
  });

  useEffect(() => {
    if (currentAction === 'add_to_cart') {
      setAnimateProps({
        y: [0, -20, 0],
        rotate: [0, -10, 10, 0],
        scale: [1, 1.15, 1]
      });
      setAnimTransition({
        duration: 0.5,
        ease: "easeOut"
      });
    } else if (currentAction === 'checkout') {
      setAnimateProps({
        y: [0, -35, 0],
        rotate: [0, 360],
        scale: [1, 1.25, 1]
      });
      setAnimTransition({
        duration: 0.7,
        ease: "easeInOut"
      });
    } else if (currentAction === 'remove') {
      setAnimateProps({
        x: [0, -10, 10, -5, 5, 0]
      });
      setAnimTransition({
        duration: 0.4,
        ease: "easeInOut"
      });
    } else {
      setAnimateProps({
        y: [0, -4, 0],
        rotate: 0,
        scale: 1
      });
      setAnimTransition({
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      });
    }
  }, [currentAction]);

  // Adjust eyes y offset dynamically based on scroll
  const eyeOffset = scrollPercent * 2; // offset by 0 to 2 pixels

  return (
    <div className="fixed bottom-8 right-8 z-[60] flex flex-col items-end pointer-events-none space-y-3">
      {/* Editorial speech bubble */}
      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="bg-[#141418] border border-[var(--color-accent)]/30 text-[var(--color-text-primary)] px-4 py-2.5 rounded-xl max-w-[240px] shadow-2xl pointer-events-auto text-xs font-sans tracking-wide leading-relaxed border-editorial"
          >
            <div className="absolute right-6 -bottom-1.5 w-3 h-3 bg-[#141418] border-r border-b border-[var(--color-accent)]/20 rotate-45"></div>
            {message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ali Bhai Pixel Art Mascot */}
      <motion.div
        animate={animateProps}
        transition={animTransition}
        className="w-20 h-20 pointer-events-auto cursor-pointer flex items-center justify-center bg-[var(--color-surface)] border border-[var(--color-border-hairline)] rounded-full shadow-lg"
      >
        <svg viewBox="0 0 64 64" className="w-16 h-16 drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]">
          {/* Hair (Black Pixel Blocks) */}
          <rect x="20" y="8" width="24" height="4" fill="#18181B" />
          <rect x="16" y="12" width="32" height="4" fill="#18181B" />
          
          {/* Skin */}
          <rect x="20" y="16" width="24" height="16" fill="#FDBA74" />
          
          {/* Glasses Frame (Gold Pixels) */}
          <rect x="16" y="20" width="32" height="2" fill="#D4AF37" />
          <rect x="20" y="22" width="8" height="6" fill="none" stroke="#D4AF37" strokeWidth="2" />
          <rect x="36" y="22" width="8" height="6" fill="none" stroke="#D4AF37" strokeWidth="2" />
          
          {/* Eyes (Black Dots that move with scroll) */}
          <rect x="23" y={24 + eyeOffset} width="2" height="2" fill="#000" />
          <rect x="39" y={24 + eyeOffset} width="2" height="2" fill="#000" />

          {/* Mustache and Beard (Dark grey pixel texture) */}
          <rect x="20" y="32" width="24" height="2" fill="#27272A" />
          <rect x="16" y="34" width="32" height="6" fill="#27272A" />
          <rect x="20" y="40" width="24" height="4" fill="#27272A" />
          
          {/* Mouth (Peach/dark spot inside beard) */}
          <rect x="28" y="35" width="8" height="2" fill="#71717A" />

          {/* Clothes (Vintage green editorial vest) */}
          <rect x="16" y="44" width="32" height="12" fill="#065F46" />
          {/* Golden pocket watch detail */}
          <rect x="20" y="48" width="2" height="2" fill="#D4AF37" />

          {/* Cup of Chai / Book held in hand */}
          <rect x="42" y="42" width="8" height="8" fill="#D4AF37" rx="1" />
          <rect x="44" y="44" width="4" height="4" fill="#FAF5FF" />
          {/* Steaming heat line */}
          <path d="M44,38 Q45,36 44,34 T46,30" stroke="#FAF5FF" strokeWidth="1" fill="none" className="animate-pulse" />
        </svg>
      </motion.div>
    </div>
  );
}
