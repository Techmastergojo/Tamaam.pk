import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Mascot({ currentAction = 'idle', contextData = null }) {
  // Dynamic dialogue generator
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

  // Track scroll height to pivot/animate eyes
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollPercent(window.scrollY / totalHeight);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [animateProps, setAnimateProps] = useState({
    y: [0, -6, 0],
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
        y: [0, -25, 0],
        rotate: [0, -15, 15, 0],
        scale: [1, 1.25, 1]
      });
      setAnimTransition({
        duration: 0.6,
        ease: "easeOut"
      });
    } else if (currentAction === 'checkout') {
      setAnimateProps({
        y: [0, -45, 0],
        rotate: [0, 360],
        scale: [1, 1.35, 1]
      });
      setAnimTransition({
        duration: 0.8,
        ease: "easeInOut"
      });
    } else if (currentAction === 'remove') {
      setAnimateProps({
        x: [0, -15, 15, -10, 10, 0]
      });
      setAnimTransition({
        duration: 0.5,
        ease: "easeInOut"
      });
    } else {
      // Default hover / idle float
      setAnimateProps({
        y: [0, -6, 0],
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

  // eye offset based on scroll percent
  const eyeY = 44 + scrollPercent * 6; // slides from 44px to 50px

  return (
    <div className="fixed bottom-8 right-8 z-[60] flex flex-col items-end pointer-events-none space-y-3">
      {/* Witty Urdu/English Bubble */}
      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="bg-[#131316] border border-gold/40 text-text px-4 py-2.5 rounded-xl max-w-[240px] shadow-2xl pointer-events-auto text-xs font-sans tracking-wide leading-relaxed"
          >
            <div className="absolute right-6 -bottom-1.5 w-3 h-3 bg-[#131316] border-r border-b border-gold/40 rotate-45"></div>
            {message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic SVG Book Mascot ("Kitaabi") */}
      <motion.div
        animate={animateProps}
        transition={animTransition}
        className="w-24 h-24 pointer-events-auto cursor-pointer flex items-center justify-center"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_8px_16px_rgba(217,119,6,0.15)]">
          {/* Book Body (Matte dark red/gold velvet) */}
          <path d="M20,25 C20,25 35,20 50,25 C65,20 80,25 80,25 L80,75 C80,75 65,70 50,75 C35,70 20,75 20,75 Z" fill="#7f1d1d" stroke="#d97706" strokeWidth="2.5" />
          {/* Pages inside */}
          <path d="M22,28 C22,28 35,24 50,28 C65,24 78,28 78,28 L78,72 C78,72 65,68 50,72 C35,68 22,72 22,72 Z" fill="#fafaf9" />
          {/* Spine */}
          <line x1="50" y1="28" x2="50" y2="72" stroke="#d97706" strokeWidth="2" strokeDasharray="1 2" />
          
          {/* Cute Glasses */}
          <circle cx="38" cy="48" r="9" fill="none" stroke="#d97706" strokeWidth="2.5" />
          <circle cx="62" cy="48" r="9" fill="none" stroke="#d97706" strokeWidth="2.5" />
          <line x1="47" y1="48" x2="53" y2="48" stroke="#d97706" strokeWidth="2.5" />
          
          {/* Dynamic Eyes looking based on scroll */}
          <circle cx="38" cy={eyeY} r="3" fill="#09090b" />
          <circle cx="62" cy={eyeY} r="3" fill="#09090b" />

          {/* Bookmark tongue hanging out */}
          <path d="M48,72 L52,72 L52,82 L50,79 L48,82 Z" fill="#ea580c" />
        </svg>
      </motion.div>
    </div>
  );
}
