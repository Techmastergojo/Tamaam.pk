# Tamaam.pk Cinematic Upgrades Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Elevate Tamaam.pk with a realistic 3D hover book-tilt effect, a new premium craftsmanship showcase component, and redesign the mascot to exactly match the Mohammad Ali "Ali Bhai" caricature logo with a steaming chai glass.

**Architecture:** 
1. Redesign `Mascot.jsx` using high-fidelity inline SVGs and absolute paths matching the logo's vector details (chest-up blazer, navy kurta, no glasses, thick eyebrows, full beard), introducing floating SVG steam paths.
2. Refactor `ProductCard.jsx` with active mouse-coordinate tracking to calculate tilt variables, adding a dynamic shadow shift and a simulated 3D cream paper thickness layer.
3. Build a standalone, interactive `BookQualityShowcase.jsx` split-screen view with compare selectors for paper quality and hotspots for print anatomy.
4. Mount the showcase component in `App.jsx` under `BestDeals` to form a cohesive, rich e-commerce layout.

**Tech Stack:** React, Tailwind CSS, Framer Motion, Lucide Icons

---

### Task 1: mascot Overhaul (Ali Bhai Alignment)

**Files:**
- Modify: `src/components/Mascot.jsx`
- Test: `src/components/Mascot.test.jsx`

- [ ] **Step 1: Update Mascot component layout & SVG**
  Replace the SVG inside `src/components/Mascot.jsx` to render the chest-up portrait of Mohammad Ali from the logo (blazer, navy kurta, thick brows, side-combed hair, holding a steaming Pakistani-style glass cup of chai).

  Write this code in `src/components/Mascot.jsx`:
  ```jsx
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
            {/* Blazer Outline & Body */}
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
  ```

- [ ] **Step 2: Verify compiling and rendering**
  Run `npm run build` to verify compiling.
  Expect success.

- [ ] **Step 3: Commit updates**
  ```bash
  git add src/components/Mascot.jsx
  git commit -m "feat(mascot): redesign Ali Bhai to match the official logo chest-up wearing blazer & kurta holding tea"
  ```

---

### Task 2: 3D Hover Book Tilt (`ProductCard.jsx`)

**Files:**
- Modify: `src/components/ProductCard.jsx`

- [ ] **Step 1: Write interactive 3D card tilt**
  Modify `src/components/ProductCard.jsx` to trace mouse movements over the container, rotating the card's main inner box with CSS transitions and showing simulated cream paper sheets.

  Write this code in `src/components/ProductCard.jsx`:
  ```jsx
  import React, { useState } from 'react';
  import { ShoppingBag, Eye } from 'lucide-react';

  export function ProductCard({ product, onAddToCart, onViewDetails, onHover }) {
    const [coords, setCoords] = useState({ rotateX: 0, rotateY: 0, shadowX: 0, shadowY: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e) => {
      const card = e.currentTarget;
      const box = card.getBoundingClientRect();
      const x = e.clientX - box.left - box.width / 2;
      const y = e.clientY - box.top - box.height / 2;

      // Cap maximum rotation to 12 degrees
      const rotY = (x / (box.width / 2)) * 12;
      const rotX = -(y / (box.height / 2)) * 12;

      // Shift shadow in opposite direction of mouse
      const shX = -(x / (box.width / 2)) * 10;
      const shY = -(y / (box.height / 2)) * 10;

      setCoords({ rotateX: rotX, rotateY: rotY, shadowX: shX, shadowY: shY });
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
      setCoords({ rotateX: 0, rotateY: 0, shadowX: 0, shadowY: 0 });
    };

    const handleMouseEnter = () => {
      setIsHovered(true);
      if (onHover) onHover(product);
    };

    return (
      <div 
        className="group relative flex flex-col justify-between h-full bg-[#0a0a0d] border border-[var(--color-border-hairline)] hover:border-[var(--color-accent)]/30 rounded-lg p-3 transition-colors duration-500 pointer-events-auto"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          perspective: '1000px',
        }}
      >
        {/* Tilting Cover Wrapper */}
        <div
          className="relative aspect-[3/4] w-full rounded overflow-hidden mb-3 transition-transform duration-200 ease-out"
          style={{
            transform: `rotateX(${coords.rotateX}deg) rotateY(${coords.rotateY}deg)`,
            transformStyle: 'preserve-3d',
            boxShadow: `${coords.shadowX}px ${coords.shadowY}px 25px rgba(0, 0, 0, 0.65)`,
          }}
        >
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-cover select-none"
            loading="lazy"
          />

          {/* Cream Paper Side Thickness Effect (Visible on Tilt) */}
          <div 
            className="absolute top-0 bottom-0 right-0 w-[4px] bg-[#f2ebd9] origin-right transition-opacity duration-300 opacity-0 group-hover:opacity-100"
            style={{
              transform: 'rotateY(-90deg) translateZ(1px)',
              backgroundImage: 'repeating-linear-gradient(0deg, #d8ccb4, #d8ccb4 2px, #f2ebd9 2px, #f2ebd9 4px)',
            }}
          />

          {/* Action Overlay */}
          <div className="absolute inset-0 bg-[#060608]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <button 
              onClick={() => onViewDetails(product)}
              className="p-2.5 rounded-full bg-[#141418] border border-[var(--color-border-hairline)] hover:border-[var(--color-accent)] text-text hover:text-[var(--color-accent)] transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
              title="Quick View"
            >
              <Eye size={16} />
            </button>
            <button 
              onClick={() => onAddToCart(product)}
              className="p-2.5 rounded-full bg-[var(--color-accent)] text-black hover:bg-[var(--color-accent)]/80 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-75"
              title="Add to Cart"
            >
              <ShoppingBag size={16} />
            </button>
          </div>
        </div>

        {/* Product Meta details */}
        <div className="flex-grow flex flex-col justify-between">
          <div>
            <span className="text-[9px] uppercase tracking-wider text-[var(--color-accent)] font-semibold mb-1 block">
              {product.category}
            </span>
            <h3 className="font-serif text-[13px] text-text font-medium leading-snug line-clamp-2 mb-1.5 group-hover:text-[var(--color-accent)] transition-colors duration-300">
              {product.title}
            </h3>
            {product.author && (
              <p className="text-[10px] text-text/50 font-sans mb-2">By {product.author}</p>
            )}
          </div>
          
          <div className="flex items-baseline gap-2 mt-1.5">
            <span className="text-xs font-semibold text-[var(--color-accent)] font-sans">
              Rs. {product.price}
            </span>
            {product.originalPrice && (
              <span className="text-[10px] text-text/30 line-through font-sans">
                Rs. {product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }
  ```

- [ ] **Step 2: Verify build status**
  Run `npm run build`.
  Expect PASS.

- [ ] **Step 3: Commit card features**
  ```bash
  git add src/components/ProductCard.jsx
  git commit -m "feat(product-card): implement 3D tilt interaction with simulated cream paper thickness page effect"
  ```

---

### Task 3: Book Quality Showcase Component (`BookQualityShowcase.jsx`)

**Files:**
- Create: `src/components/BookQualityShowcase.jsx`

- [ ] **Step 1: Write showcase component file**
  Create a visual demonstration section where customers compare paper quality and explore construction hotspots.

  Write this code in `src/components/BookQualityShowcase.jsx`:
  ```jsx
  import React, { useState } from 'react';
  import { motion, AnimatePresence } from 'framer-motion';
  import { Check, ShieldAlert, Sparkles, BookOpen } from 'lucide-react';

  const HOTSPOTS = [
    {
      id: 'binding',
      x: '35%',
      y: '50%',
      title: 'Flat-Lay Thread-Binding',
      desc: 'Our books are bound using premium thread-stitching signature sets. They stay completely flat on your desk and will never shed loose pages over years of use.'
    },
    {
      id: 'paper',
      x: '62%',
      y: '40%',
      title: 'Imported Cream Ivory Stock',
      desc: 'Crafted on 80gsm lightweight, wood-free imported cream stock. Specially tinted to cut down blue light glare and eliminate ink bleeds, letting you read for hours.'
    },
    {
      id: 'printing',
      x: '50%',
      y: '22%',
      title: 'Crisp Laser Ink Prints',
      desc: 'Printed at ultra-high dpi using specialized dense laser carbon inks, producing solid black letter contrast that won\'t fade or smudge under your fingertips.'
    }
  ];

  export function BookQualityShowcase() {
    const [paperType, setPaperType] = useState('cream'); // 'cream' or 'white'
    const [activeHotspot, setActiveHotspot] = useState(null);

    return (
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-[var(--color-border-hairline)] relative z-10 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Editorial Content Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 text-[10px] text-[var(--color-accent)] uppercase tracking-wider font-semibold">
              <Sparkles size={10} />
              <span>Tamaam Quality Standard</span>
            </div>
            
            <h2 className="font-serif text-3xl md:text-4xl text-text leading-tight font-medium">
              We Don't Just Print Books. <br />
              <span className="text-[var(--color-accent)]">We Build Heirlooms.</span>
            </h2>
            
            <p className="text-text/70 text-xs md:text-sm font-sans leading-relaxed">
              Standard commercial reprints in Pakistan use cheap, low-grade white copier paper that creates high glare, causes eye strain, and bleeds ink. Tamaam books are crafted to match international publishing standards.
            </p>

            {/* Compare Selector Switch */}
            <div className="p-1 bg-[#101014] border border-[var(--color-border-hairline)] rounded-lg inline-flex gap-2">
              <button
                onClick={() => setPaperType('white')}
                className={`px-4 py-2 text-xs font-sans font-medium rounded transition-all duration-300 ${paperType === 'white' ? 'bg-red-900/20 border border-red-500/30 text-red-300' : 'text-text/40 hover:text-text/70'}`}
              >
                Local White Reprint
              </button>
              <button
                onClick={() => setPaperType('cream')}
                className={`px-4 py-2 text-xs font-sans font-medium rounded transition-all duration-300 ${paperType === 'cream' ? 'bg-[var(--color-accent)]/20 border border-[var(--color-accent)]/30 text-[var(--color-accent)]' : 'text-text/40 hover:text-text/70'}`}
              >
                Tamaam Ivory Cream
              </button>
            </div>

            {/* Paper details Bullet Lists */}
            <div className="space-y-4 pt-2">
              {paperType === 'cream' ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <div className="flex items-start gap-2.5 text-xs text-text/80">
                    <Check size={14} className="text-emerald-500 mt-0.5 shrink-0" />
                    <span>Ivory color tone mimics parchment paper to minimize ocular fatigue.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-text/80">
                    <Check size={14} className="text-emerald-500 mt-0.5 shrink-0" />
                    <span>80gsm wood-free dense texture prevents backside shadowing or bleed.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-text/80">
                    <Check size={14} className="text-emerald-500 mt-0.5 shrink-0" />
                    <span>Thread-sewn binding allows the book to lay completely flat.</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <div className="flex items-start gap-2.5 text-xs text-text/80">
                    <ShieldAlert size={14} className="text-red-500 mt-0.5 shrink-0" />
                    <span>High bleach-white reflection causes headaches after 30 minutes of reading.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-text/80">
                    <ShieldAlert size={14} className="text-red-500 mt-0.5 shrink-0" />
                    <span>Thin 60gsm fiber paper bleeds highlighter markers easily.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-text/80">
                    <ShieldAlert size={14} className="text-red-500 mt-0.5 shrink-0" />
                    <span>Glued spine breaks under pressure, causing inner sheets to peel off.</span>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Interactive Illustration Column */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center relative">
            <div className="w-full max-w-lg aspect-square relative rounded-xl border border-[var(--color-border-hairline)] bg-[#0a0a0d] p-8 flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
              
              {/* Paper Visual Background Simulation based on toggle */}
              <motion.div 
                className="absolute inset-4 rounded-lg overflow-hidden transition-colors duration-700 flex items-center justify-center"
                style={{
                  backgroundColor: paperType === 'cream' ? '#f5f0e3' : '#fafafa',
                  boxShadow: 'inset 0 0 40px rgba(0,0,0,0.06)'
                }}
              >
                {/* Simulated book shape vector outline */}
                <svg viewBox="0 0 100 100" className="w-[80%] h-[80%] opacity-85">
                  {/* Left Page shadow */}
                  <path d="M 10,10 C 25,12 48,15 50,15 C 50,15 50,85 50,85 C 48,85 25,82 10,80 Z" fill={paperType === 'cream' ? '#eee5d0' : '#efefef'} />
                  {/* Right Page shadow */}
                  <path d="M 90,10 C 75,12 52,15 50,15 C 50,15 50,85 50,85 C 52,85 75,82 90,80 Z" fill={paperType === 'cream' ? '#fdfbf7' : '#ffffff'} />
                  
                  {/* Center spine gutter line */}
                  <line x1="50" y1="15" x2="50" y2="85" stroke="#ba9e6c" strokeWidth="2.5" opacity="0.65" />
                  
                  {/* Thread loops details */}
                  <path d="M 50,22 Q 47,24 50,26 M 50,42 Q 47,44 50,46 M 50,62 Q 47,64 50,66" fill="none" stroke="#684a25" strokeWidth="1" opacity="0.8" />
                  
                  {/* Text lines simulator */}
                  <path d="M 16,22 H 42 M 16,30 H 38 M 16,38 H 40 M 16,46 H 35 M 16,54 H 42 M 16,62 H 39 M 16,70 H 32" fill="none" stroke={paperType === 'cream' ? '#2d2d2d' : '#4f4f4f'} strokeWidth="1" opacity="0.3" strokeLinecap="round" />
                  <path d="M 58,22 H 84 M 58,30 H 80 M 58,38 H 82 M 58,46 H 77 M 58,54 H 84 M 58,62 H 81 M 58,70 H 74" fill="none" stroke={paperType === 'cream' ? '#2d2d2d' : '#4f4f4f'} strokeWidth="1" opacity="0.3" strokeLinecap="round" />

                  {/* Bleed simulator on low-quality paper mode */}
                  {paperType === 'white' && (
                    <g opacity="0.25">
                      <circle cx="28" cy="30" r="1.5" fill="#ef4444" />
                      <circle cx="70" cy="46" r="1.8" fill="#ef4444" />
                      <circle cx="36" cy="62" r="1.2" fill="#ef4444" />
                    </g>
                  )}
                </svg>

                {/* Hotspot triggers overlay */}
                {HOTSPOTS.map((hs) => (
                  <button
                    key={hs.id}
                    onClick={() => setActiveHotspot(hs)}
                    className="absolute w-5 h-5 rounded-full bg-[var(--color-accent)]/80 text-black flex items-center justify-center shadow-lg pointer-events-auto border border-black hover:scale-125 transition-transform duration-300 animate-pulse"
                    style={{ left: hs.x, top: hs.y }}
                  >
                    <span className="text-[9px] font-bold">+</span>
                  </button>
                ))}
              </motion.div>

              {/* Informational guide */}
              <div className="absolute bottom-4 left-6 text-[10px] text-text/40 font-sans tracking-wide">
                ℹ Click the floating buttons to analyze book structure.
              </div>
            </div>

            {/* Hotspot details Modal overlay inside card column */}
            <AnimatePresence>
              {activeHotspot && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  className="absolute bottom-10 left-6 right-6 p-5 rounded-lg border border-[var(--color-accent)]/40 bg-[#121216]/98 shadow-[0_15px_40px_rgba(0,0,0,0.9)] z-20 pointer-events-auto"
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <div className="flex items-center gap-2 text-[var(--color-accent)] font-serif font-semibold text-sm">
                      <BookOpen size={14} />
                      <span>{activeHotspot.title}</span>
                    </div>
                    <button
                      onClick={() => setActiveHotspot(null)}
                      className="text-text/40 hover:text-text/90 text-[11px] font-sans px-1"
                    >
                      ✕ Close
                    </button>
                  </div>
                  <p className="text-[11px] text-text/80 leading-relaxed font-sans">
                    {activeHotspot.desc}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>
    );
  }
  ```

- [ ] **Step 2: Verify compiling**
  Run `npm run build`.
  Expect SUCCESS.

- [ ] **Step 3: Commit files**
  ```bash
  git add src/components/BookQualityShowcase.jsx
  git commit -m "feat(showcase): create BookQualityShowcase component comparing paper quality & binding anatomy"
  ```

---

### Task 4: UI Assembly & Mount (`App.jsx`)

**Files:**
- Modify: `src/App.jsx`

- [ ] **Step 1: Mount BookQualityShowcase in App root**
  Edit `src/App.jsx` to import `BookQualityShowcase` and render it right below the `BestDeals` section.

  Write this code at line 14 of `src/App.jsx`:
  ```jsx
  import { BookQualityShowcase } from './components/BookQualityShowcase';
  ```

  Write this code at line 118 of `src/App.jsx` (inside return statement, below `<BestDeals ... />`):
  ```jsx
  <BookQualityShowcase />
  ```

- [ ] **Step 2: Test full app build**
  Run `npm run build` from root folder to verify that there are no bundle issues.
  Expect PASS.

- [ ] **Step 3: Commit assembly**
  ```bash
  git add src/App.jsx
  git commit -m "feat(assembly): mount BookQualityShowcase component below BestDeals in App root"
  ```
