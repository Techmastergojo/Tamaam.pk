import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Mascot({ currentAction = 'idle', contextData = null }) {
  const generateMessage = (action, data) => {
    if (action === 'add_to_cart' && data) {
      const cat = (data.category || '').toLowerCase();
      if (cat.includes('psychology') || cat.includes('self')) {
        return `Zabardast! "${data.title}" added. Time to upgrade your perspective! 💡`;
      }
      if (cat.includes('fiction') || cat.includes('literature')) {
        return `Good choice! "${data.title}" will take you to another world. enjoy! ✨`;
      }
      return `Oho! "${data.title}" has been added to your bag. Ready to read? 📚`;
    }
    if (action === 'hover_product' && data) {
      return `Looking at "${data.title}"? That one is a masterpiece. Highly recommended!`;
    }
    if (action === 'checkout') {
      return "Bhai, ready to order? We have Cash on Delivery across Pakistan! 🇵🇰";
    }
    if (action === 'checkout_success') {
      return "Mubarak ho! Your order is placed. Grab your chai, books are coming! ☕✨";
    }
    if (action === 'remove') {
      return "Oye! Change of mind? Let's find something else for you. 😊";
    }
    return "Assalam-o-Alaikum! Ali Bhai here. Need any book recommendations? ☕";
  };

  const [message, setMessage] = useState(() => generateMessage(currentAction, contextData));
  const [scrollPercent, setScrollPercent] = useState(0);
  const actionLockRef = useRef(false);
  const lockTimeoutRef = useRef(null);
  const lastScrollZoneRef = useRef('top');

  useEffect(() => {
    if (currentAction !== 'idle') {
      actionLockRef.current = true;
      if (lockTimeoutRef.current) clearTimeout(lockTimeoutRef.current);
      const msg = generateMessage(currentAction, contextData);
      setMessage(msg);
      lockTimeoutRef.current = setTimeout(() => {
        actionLockRef.current = false;
      }, 4500);
    }
  }, [currentAction, contextData]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const pct = window.scrollY / totalHeight;
        setScrollPercent(pct);

        if (actionLockRef.current) return;

        let currentZone = 'top';
        if (pct > 0.75) {
          currentZone = 'bottom';
        } else if (pct > 0.3 && pct < 0.6) {
          currentZone = 'middle';
        }

        if (currentZone !== lastScrollZoneRef.current) {
          lastScrollZoneRef.current = currentZone;
          if (currentZone === 'top') {
            setMessage("Welcome back to the top! Let me know if you want to search again. ☕");
          } else if (currentZone === 'middle') {
            setMessage("Browsing the archives? Take your time, some great gems here! 📖");
          } else if (currentZone === 'bottom') {
            setMessage("Got questions? Fill out the contact form below or ping me on WhatsApp! 📞");
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (lockTimeoutRef.current) clearTimeout(lockTimeoutRef.current);
    };
  }, []);

  const [animateProps, setAnimateProps] = useState({ y: [0, -3, 0] });
  const [animTransition, setAnimTransition] = useState({ duration: 4, repeat: Infinity, ease: "easeInOut" });

  useEffect(() => {
    if (currentAction === 'add_to_cart') {
      setAnimateProps({ y: [0, -10, 0], rotate: [0, -3, 3, 0], scale: [1, 1.05, 1] });
      setAnimTransition({ duration: 0.6, ease: "easeOut" });
    } else if (currentAction === 'checkout') {
      setAnimateProps({ y: [0, -15, 0], scale: [1, 1.08, 1] });
      setAnimTransition({ duration: 0.8, ease: "easeInOut" });
    } else if (currentAction === 'remove') {
      setAnimateProps({ x: [0, -4, 4, -2, 2, 0] });
      setAnimTransition({ duration: 0.5, ease: "easeInOut" });
    } else {
      setAnimateProps({ y: [0, -3, 0], rotate: 0, scale: 1 });
      setAnimTransition({ duration: 4, repeat: Infinity, ease: "easeInOut" });
    }
  }, [currentAction]);

  const eyeXOffset = 0;
  const eyeYOffset = scrollPercent * 1.2;

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end pointer-events-none space-y-2">
      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="bg-[#141418] border border-[var(--color-accent)]/30 text-[var(--color-text-primary)] px-4 py-2.5 rounded-xl max-w-[240px] shadow-[0_15px_40px_rgba(0,0,0,0.8)] pointer-events-auto text-xs font-sans tracking-wide leading-relaxed relative"
          >
            <div className="absolute right-6 -bottom-1.5 w-3 h-3 bg-[#141418] border-r border-b border-[var(--color-accent)]/20 rotate-45"></div>
            {message}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={animateProps}
        transition={animTransition}
        className="w-28 h-28 pointer-events-auto cursor-pointer flex items-center justify-center overflow-visible relative group"
      >
        {/* Main Portrait Vector SVG matching logo */}
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Animated Steam lines from Chai cup */}
          <g className="steam-container">
            <path d="M 85,50 Q 82,42 86,36 T 83,28" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" className="animate-steam-1" />
            <path d="M 91,48 Q 94,40 90,34 T 93,26" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" className="animate-steam-2" />
          </g>

          {/* Background circular halo highlight */}
          <circle cx="60" cy="55" r="42" fill="rgba(212, 175, 55, 0.04)" stroke="rgba(212, 175, 55, 0.15)" strokeWidth="0.75" strokeDasharray="3 3" />

          {/* Suit Blazer / Shoulders (Chest up) */}
          <path d="M 20,105 L 100,105 L 94,84 C 92,78 86,75 80,74 L 60,78 L 40,74 C 34,75 28,78 26,84 Z" fill="#243040" stroke="#10151c" strokeWidth="0.5" />
          {/* Blazer Lapels */}
          <path d="M 40,74 L 46,92 L 34,88 Z" fill="#1b2532" stroke="#10151c" strokeWidth="0.5" />
          <path d="M 80,74 L 74,92 L 86,88 Z" fill="#1b2532" stroke="#10151c" strokeWidth="0.5" />
          {/* Kurta Mandarin Collar */}
          <path d="M 48,73 C 48,73 54,82 60,82 C 66,82 72,73 72,73 L 68,96 L 52,96 Z" fill="#161e29" />
          {/* Mandarin Collar Gold Lining Detail */}
          <path d="M 52,74 Q 60,79 68,74" fill="none" stroke="#D4AF37" strokeWidth="1" />
          {/* Kurta Buttons */}
          <circle cx="60" cy="86" r="1.5" fill="#df9b6d" />
          <circle cx="60" cy="92" r="1.5" fill="#df9b6d" />

          {/* Ears */}
          <circle cx="36" cy="52" r="5" fill="#e5bc94" />
          <circle cx="84" cy="52" r="5" fill="#e5bc94" />

          {/* Beard Base (behind face shape to form clean bounds) */}
          <path d="M 38,48 C 38,72 50,84 60,84 C 70,84 82,72 82,48 C 84,60 80,78 60,82 C 40,78 36,60 38,48 Z" fill="#2b2624" />

          {/* Face Shape */}
          <path d="M 38,46 Q 38,68 60,71 Q 82,68 82,46 Q 82,37 60,37 Q 38,37 38,46 Z" fill="#e5bc94" />

          {/* Hair Comb-over Style (Viewer's Left parting, sweeps Right) */}
          <path d="M 34,44 C 30,28 46,22 60,24 C 76,21 86,30 84,44 C 82,34 76,32 60,32 C 44,32 36,34 34,44 Z" fill="#1a1614" />
          <path d="M 60,24 C 70,24 82,28 84,40 C 78,32 68,30 60,30 Z" fill="#2e2724" />

          {/* Thick Eyebrows */}
          <path d="M 42,44 Q 48,40 54,43" fill="none" stroke="#1a1614" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 66,43 Q 72,40 78,44" fill="none" stroke="#1a1614" strokeWidth="3.2" strokeLinecap="round" />

          {/* Eyes (Look behavior, clean pupils) */}
          <ellipse cx={49 + eyeXOffset} cy={49 + eyeYOffset} rx="3" ry="3.5" fill="#ffffff" />
          <ellipse cx={71 + eyeXOffset} cy={49 + eyeYOffset} rx="3" ry="3.5" fill="#ffffff" />
          <circle cx={49 + eyeXOffset} cy={49 + eyeYOffset} r="2.2" fill="#1a1614" />
          <circle cx={71 + eyeXOffset} cy={49 + eyeYOffset} r="2.2" fill="#1a1614" />
          {/* White reflection highlights */}
          <circle cx={48 + eyeXOffset} cy={48 + eyeYOffset} r="0.8" fill="#ffffff" />
          <circle cx={70 + eyeXOffset} cy={48 + eyeYOffset} r="0.8" fill="#ffffff" />

          {/* Nose Line */}
          <path d="M 58,47 L 58,57 Q 60,60 62,58" fill="none" stroke="#ba916c" strokeWidth="1.5" strokeLinecap="round" />

          {/* Mouth / Smile */}
          <path d="M 54,64 Q 60,67 66,64" fill="none" stroke="#1a1614" strokeWidth="1.7" strokeLinecap="round" />

          {/* Beard Details (adds texture to beard contour) */}
          <path d="M 38,48 Q 40,68 60,78 Q 80,68 82,48 Q 85,58 78,70 Q 60,82 42,70 Q 35,58 38,48 Z" fill="#1d1917" />

          {/* Hand & Chai Glass */}
          {/* Transparent Chai Tumbler */}
          <path d="M 82,66 L 94,66 L 91,82 L 85,82 Z" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.5)" strokeWidth="0.75" />
          {/* Amber Tea Liquid */}
          <path d="M 83,69 L 93,69 L 90.5,81 L 85.5,81 Z" fill="#b45309" />
          {/* Tea highlight line */}
          <line x1="84" y1="71" x2="92" y2="71" stroke="#f59e0b" strokeWidth="0.5" opacity="0.6" />
          {/* Fingers wrapping around glass */}
          <path d="M 79,68 Q 83,69 83,71" fill="none" stroke="#e5bc94" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 78,72 Q 82,73 82,75" fill="none" stroke="#e5bc94" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 79,76 Q 83,77 83,79" fill="none" stroke="#e5bc94" strokeWidth="2.5" strokeLinecap="round" />
        </svg>

        {/* Steam animations */}
        <style>{`
          @keyframes steam-drift-1 {
            0% { transform: translateY(0) scaleX(0.9); opacity: 0; }
            15% { opacity: 0.7; }
            50% { transform: translateY(-10px) scaleX(1.3) translateX(-3px); opacity: 0.4; }
            100% { transform: translateY(-22px) scaleX(0.7) translateX(3px); opacity: 0; }
          }
          @keyframes steam-drift-2 {
            0% { transform: translateY(0) scaleX(1); opacity: 0; }
            20% { opacity: 0.8; }
            60% { transform: translateY(-12px) scaleX(0.8) translateX(4px); opacity: 0.4; }
            100% { transform: translateY(-26px) scaleX(1.2) translateX(-2px); opacity: 0; }
          }
          .animate-steam-1 {
            animation: steam-drift-1 3.2s infinite linear;
            transform-origin: bottom center;
          }
          .animate-steam-2 {
            animation: steam-drift-2 3.8s infinite linear;
            transform-origin: bottom center;
            animation-delay: 1.6s;
          }
        `}</style>
      </motion.div>
    </div>
  );
}
