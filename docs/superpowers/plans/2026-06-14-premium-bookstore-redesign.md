# Tamaam.pk Premium Bookstore Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the Tamaam.pk web prototype into a premium, tactile, editorial e-commerce bookstore with a custom animated SVG mascot and immersive video intro.

**Architecture:** We use a centralized cart and mascot state in `App.jsx`. Visual aesthetics rely on high-contrast matte ink surfaces, fine-line gold borders, and Playfair Display typography. Interactive elements trigger custom Urdu/English comments from the mascot.

**Tech Stack:** React 19, Tailwind CSS v3, Framer Motion, Lucide Icons, Vitest, React Testing Library.

---

### Task 1: Refine Core Design System and Style Tokens

**Files:**
- Modify: `tamaam-prototype/tailwind.config.js`
- Modify: `tamaam-prototype/src/index.css`

- [ ] **Step 1: Update `tailwind.config.js` with style tokens**
  Modify the `theme.extend` section of `tailwind.config.js` to define our exact color tokens (gold, background, surface, accent, text) and font configurations.
  ```javascript
  /** @type {import('tailwindcss').Config} */
  export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          background: '#09090b',
          surface: '#131316',
          'surface-hover': '#1c1c20',
          accent: '#c2410c',
          gold: '#d97706',
          text: '#f4f4f5',
          muted: '#a1a1aa',
          'border-hairline': 'rgba(255, 255, 255, 0.07)',
          'border-gold': 'rgba(217, 119, 6, 0.2)'
        },
        fontFamily: {
          serif: ['"Playfair Display"', 'serif'],
          sans: ['"Space Grotesk"', 'sans-serif'],
        }
      },
    },
    plugins: [],
  }
  ```

- [ ] **Step 2: Update `src/index.css` with Google Fonts and Global Textures**
  Ensure the `@theme` and custom global rules (like film grain overlay and scrollbar) are set up.
  ```css
  @import "tailwindcss";

  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Space+Grotesk:wght@300..700&display=swap');

  body {
    background-color: #09090b;
    color: #f4f4f5;
    font-family: 'Space Grotesk', sans-serif;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Playfair Display', serif;
  }

  /* Custom Scrollbar */
  ::-webkit-scrollbar {
    width: 6px;
  }

  ::-webkit-scrollbar-track {
    background: #09090b;
  }

  ::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 3px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #d97706;
  }

  /* Persistent Film Grain Noise Overlay */
  .noise-bg {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
    opacity: 0.035;
    mix-blend-mode: overlay;
    pointer-events: none;
    z-index: 999;
  }
  ```

- [ ] **Step 3: Commit Changes**
  ```bash
  git add tamaam-prototype/tailwind.config.js tamaam-prototype/src/index.css
  git commit -m "style: establish premium velvet editorial theme colors, fonts and grain overlay"
  ```

---

### Task 2: Re-engineer the Mascot ("Kitaabi") SVG & Scroll Logic

**Files:**
- Modify: `tamaam-prototype/src/components/Mascot.jsx`
- Modify: `tamaam-prototype/src/components/Mascot.test.jsx`

- [ ] **Step 1: Write the updated test cases first (TDD)**
  Update the tests to represent our scroll-aware mascot state and bilingual actions.
  ```javascript
  import { render, screen } from '@testing-library/react';
  import { describe, it, expect } from 'vitest';
  import { Mascot } from './Mascot';
  import React from 'react';

  describe('Mascot Component', () => {
    it('displays welcome message on idle startup', () => {
      render(<Mascot currentAction="idle" />);
      expect(screen.getByText(/Kese ho/i)).toBeInTheDocument();
    });

    it('displays witty Urglish line when a self-help book is added', async () => {
      const product = { title: "Atomic Habits", category: "Psychology" };
      render(<Mascot currentAction="add_to_cart" contextData={product} />);
      expect(screen.getByText(/fixing your life/i)).toBeInTheDocument();
    });
  });
  ```

- [ ] **Step 2: Run tests and watch them fail**
  Run: `npx vitest run src/components/Mascot.test.jsx`
  Expected: FAIL (Welcome message text not matching or old SVG missing)

- [ ] **Step 3: Implement Mascot.jsx with animated SVG and scroll-awareness**
  We build `Kitaabi` as a floating animated book SVG in the bottom-right corner. It tracks scroll percentage, tilting and sliding eyes downward/upward. Witty messages are triggered based on the action/category.
  ```javascript
  import React, { useState, useEffect } from 'react';
  import { motion, AnimatePresence } from 'framer-motion';

  export function Mascot({ currentAction = 'idle', contextData = null }) {
    const [message, setMessage] = useState('Welcome to Tamaam! Kese ho? ready to read?');
    const [scrollPercent, setScrollPercent] = useState(0);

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
      return "Welcome to Tamaam! Kese ho? Scroll down to discover treasures.";
    };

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
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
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
  ```

- [ ] **Step 4: Re-run tests to verify passing**
  Run: `npx vitest run src/components/Mascot.test.jsx`
  Expected: PASS

- [ ] **Step 5: Commit changes**
  ```bash
  git add tamaam-prototype/src/components/Mascot.jsx tamaam-prototype/src/components/Mascot.test.jsx
  git commit -m "feat: implement scroll-aware bilingual SVG mascot"
  ```

---

### Task 3: Implement Cinematic Video Hero Intro

**Files:**
- Modify: `tamaam-prototype/src/components/HeroIntro.jsx`

- [ ] **Step 1: Renovation of HeroIntro.jsx to load video**
  We integrate the local file `/A_fast_paced_dynamic_D_moti.mp4` using standard `<video>` tag, handling skip options and sliding curtain transition exit when skip is clicked or video ends.
  ```javascript
  import React, { useRef, useState } from 'react';
  import { motion } from 'framer-motion';

  export function HeroIntro({ onComplete }) {
    const videoRef = useRef(null);
    const [isExiting, setIsExiting] = useState(false);

    const handleExit = () => {
      setIsExiting(true);
      setTimeout(onComplete, 1200); // Allow exit curtains transition to complete
    };

    return (
      <motion.div 
        className="fixed inset-0 z-[100] flex bg-background overflow-hidden animate-none"
        initial={{ opacity: 1 }}
        animate={isExiting ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Left Curtain */}
        <motion.div 
          className="w-1/2 h-full bg-background border-r border-gold/20 flex items-center justify-end"
          animate={isExiting ? { x: "-100%" } : { x: 0 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        />
        {/* Right Curtain */}
        <motion.div 
          className="w-1/2 h-full bg-background border-l border-gold/20 flex items-center justify-start"
          animate={isExiting ? { x: "100%" } : { x: 0 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        />

        {/* Video Player */}
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl aspect-video rounded-2xl border border-white/10 overflow-hidden shadow-2xl bg-black">
            <video 
              ref={videoRef}
              src="/A_fast_paced_dynamic_D_moti.mp4"
              className="w-full h-full object-cover"
              autoPlay
              muted
              playsInline
              onEnded={handleExit}
            />
            {/* Skip Button styled as a clean gold index tab */}
            <button 
              onClick={handleExit}
              className="absolute bottom-6 right-6 px-6 py-2.5 bg-surface border border-gold/50 text-gold hover:bg-gold hover:text-black font-sans text-xs tracking-widest uppercase transition-all duration-300 pointer-events-auto rounded-md shadow-lg"
            >
              Skip Intro
            </button>
          </div>
        </div>
      </motion.div>
    );
  }
  ```

- [ ] **Step 2: Commit changes**
  ```bash
  git add tamaam-prototype/src/components/HeroIntro.jsx
  git commit -m "feat: implement cinematic video intro and skipping curtains slide exit"
  ```

---

### Task 4: Storefront Renovations - ProductCard and EditorialGrid

**Files:**
- Modify: `tamaam-prototype/src/components/ProductCard.jsx`
- Modify: `tamaam-prototype/src/components/EditorialGrid.jsx`

- [ ] **Step 1: Rebuild ProductCard.jsx as a premium editorial block**
  Implement tactile styling: solid matte surface (`bg-surface`), ultra-sharp gold-amber hairline border, static soft cast shadow, and smooth translation on hover.
  ```javascript
  import React from 'react';
  import { motion } from 'framer-motion';

  export function ProductCard({ title, category, price, image, onAddToCart, onMouseEnter }) {
    return (
      <motion.div
        onMouseEnter={onMouseEnter}
        whileHover={{ y: -6 }}
        className="bg-surface border border-border-hairline hover:border-gold/30 rounded-lg p-5 flex flex-col justify-between transition-all duration-500 shadow-xl group h-full relative"
      >
        <div>
          {/* Cover Aspect frame */}
          <div className="relative aspect-[3/4.5] mb-6 bg-background rounded border border-white/5 overflow-hidden flex items-center justify-center p-4">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-contain filter drop-shadow-[0_15px_20px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-transform duration-700 ease-out" 
            />
            {/* Shadow overlay under book */}
            <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
          </div>

          <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-gold uppercase">{category}</span>
          <h3 className="text-lg font-serif mt-2 mb-3 leading-snug group-hover:text-gold transition-colors duration-300 line-clamp-2">
            {title}
          </h3>
        </div>

        <div className="mt-4 pt-4 border-t border-border-hairline flex items-center justify-between">
          <span className="text-sm font-sans tracking-wide text-muted">Rs. {price}</span>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart();
            }}
            className="px-4 py-2 border border-white/10 rounded font-sans text-[10px] tracking-widest uppercase hover:bg-gold hover:border-gold hover:text-black transition-all duration-300"
          >
            Add to Bag
          </button>
        </div>
      </motion.div>
    );
  }
  ```

- [ ] **Step 2: Update EditorialGrid.jsx to use newly written ProductCard**
  ```javascript
  import React, { useEffect } from 'react';
  import { motion, useAnimation } from 'framer-motion';
  import { ProductCard } from './ProductCard';

  export function EditorialGrid({ products, onAction }) {
    const controls = useAnimation();

    useEffect(() => {
      // Start page fade-in
      controls.start("visible");
    }, [controls]);

    return (
      <div className="max-w-7xl mx-auto px-6 py-24 relative z-20">
        <div className="flex flex-col items-center mb-20 text-center">
          <motion.h2 
            className="text-4xl md:text-6xl font-serif tracking-tight mb-4"
            initial="hidden"
            animate={controls}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } }
            }}
          >
            Curated Literature
          </motion.h2>
          <motion.p
            className="text-xs font-sans tracking-[0.3em] text-gold uppercase"
            initial="hidden"
            animate={controls}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { delay: 0.3 } }
            }}
          >
            Premium collection from our store
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              custom={index}
              initial="hidden"
              animate={controls}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: i => ({
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: Math.min(i * 0.1, 1),
                    duration: 0.8,
                    ease: "easeOut"
                  }
                })
              }}
            >
              <ProductCard 
                title={product.title}
                category={product.category}
                price={product.price}
                image={product.image}
                onAddToCart={() => onAction('add_to_cart', product)}
                onMouseEnter={() => onAction('hover_product', product)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    );
  }
  ```

- [ ] **Step 3: Commit changes**
  ```bash
  git add tamaam-prototype/src/components/ProductCard.jsx tamaam-prototype/src/components/EditorialGrid.jsx
  git commit -m "feat: replace layout with tactile paper grid cards and composable product grids"
  ```

---

### Task 5: Implement CartDrawer and Refresh Navbar

**Files:**
- Create: `tamaam-prototype/src/components/CartDrawer.jsx`
- Modify: `tamaam-prototype/src/components/Navbar.jsx`
- Modify: `tamaam-prototype/src/components/Navbar.test.jsx`

- [ ] **Step 1: Write CartDrawer.jsx using solid matte black drawer panel**
  Create a slide-out panel drawer for reviewing order details under a premium editorial aesthetic.
  ```javascript
  import React from 'react';
  import { motion, AnimatePresence } from 'framer-motion';
  import { X, Trash2 } from 'lucide-react';

  export function CartDrawer({ isOpen, cartItems, onClose, onRemove, onCheckout }) {
    const total = cartItems.reduce((acc, item) => acc + item.price, 0);

    return (
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div 
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />

            {/* Drawer container */}
            <motion.div 
              className="fixed top-0 right-0 h-full w-full max-w-md bg-surface border-l border-gold/20 z-50 p-8 flex flex-col justify-between shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <div>
                <div className="flex justify-between items-center border-b border-border-hairline pb-4 mb-6">
                  <h3 className="text-2xl font-serif">Your Bag</h3>
                  <button onClick={onClose} className="p-2 text-muted hover:text-gold transition-colors">
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-4 overflow-y-auto max-h-[60vh] pr-2">
                  {cartItems.length === 0 ? (
                    <p className="text-sm text-muted font-sans italic py-10 text-center">Your bag is empty.</p>
                  ) : (
                    cartItems.map((item, index) => (
                      <div key={index} className="flex gap-4 p-3 bg-background border border-border-hairline rounded">
                        <img src={item.image} alt={item.title} className="w-12 h-16 object-contain" />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-serif truncate">{item.title}</h4>
                          <p className="text-[10px] font-sans text-muted mt-1">Rs. {item.price}</p>
                        </div>
                        <button onClick={() => onRemove(index)} className="text-muted hover:text-red-500 transition-colors p-1">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="border-t border-border-hairline pt-6">
                <div className="flex justify-between items-center mb-6 font-sans">
                  <span className="text-xs uppercase tracking-wider text-muted">Subtotal</span>
                  <span className="text-lg font-bold text-gold">Rs. {total}</span>
                </div>
                <button 
                  onClick={onCheckout}
                  disabled={cartItems.length === 0}
                  className="w-full py-4 bg-gold hover:bg-gold/90 disabled:opacity-50 disabled:hover:bg-gold text-black rounded font-sans text-xs tracking-widest uppercase font-bold transition-all duration-300"
                >
                  Place Order (Cash on Delivery)
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    );
  }
  ```

- [ ] **Step 2: Update Navbar.jsx to trigger Cart Drawer and read props**
  ```javascript
  import React from 'react';
  import { motion } from 'framer-motion';

  export function Navbar({ cartCount, onCartClick }) {
    return (
      <motion.nav 
        className="fixed top-0 left-0 w-full z-50 px-6 py-4 bg-background border-b border-border-hairline"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.5 }}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-xl font-serif tracking-widest text-text">
            Tamaam.pk
          </div>
          <button 
            onClick={onCartClick}
            className="px-5 py-2 border border-border-hairline hover:border-gold/40 hover:bg-gold/5 rounded font-sans text-xs tracking-widest transition-all duration-300 uppercase flex items-center gap-2"
          >
            Cart 
            {cartCount > 0 && (
              <span className="bg-gold text-black px-1.5 py-0.5 rounded-full text-[9px] font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </motion.nav>
    );
  }
  ```

- [ ] **Step 3: Update Navbar.test.jsx test suite to fit new Navbar**
  ```javascript
  import { render, screen } from '@testing-library/react';
  import { describe, it, expect } from 'vitest';
  import { Navbar } from './Navbar';
  import React from 'react';

  describe('Navbar Component', () => {
    it('renders the logo text', () => {
      render(<Navbar />);
      expect(screen.getByText('Tamaam.pk')).toBeInTheDocument();
    });

    it('displays the cart count if greater than 0', () => {
      render(<Navbar cartCount={3} />);
      expect(screen.getByText('3')).toBeInTheDocument();
    });
  });
  ```

- [ ] **Step 4: Run Navbar tests to verify success**
  Run: `npx vitest run src/components/Navbar.test.jsx`
  Expected: PASS

- [ ] **Step 5: Commit changes**
  ```bash
  git add tamaam-prototype/src/components/CartDrawer.jsx tamaam-prototype/src/components/Navbar.jsx tamaam-prototype/src/components/Navbar.test.jsx
  git commit -m "feat: implement CartDrawer sidebar panel and fully update Navbar badge counter"
  ```

---

### Task 6: Assemble Dashboard & Wire App Logic

**Files:**
- Modify: `tamaam-prototype/src/App.jsx`

- [ ] **Step 1: Re-structure App.jsx to connect real scraped data and checkout flow**
  Wire real items, cart open/close operations, checkout state triggers, and custom bilingual responses.
  ```javascript
  import React, { useState } from 'react';
  import { motion, AnimatePresence } from 'framer-motion';
  import { Navbar } from './components/Navbar';
  import { HeroIntro } from './components/HeroIntro';
  import { EditorialGrid } from './components/EditorialGrid';
  import { Mascot } from './components/Mascot';
  import { CartDrawer } from './components/CartDrawer';
  import rawProducts from './data.json';

  function App() {
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [mascotState, setMascotState] = useState('idle');
    const [mascotContext, setMascotContext] = useState(null);
    const [introFinished, setIntroFinished] = useState(false);

    // Limit display items to 12 featured ones from scraped json
    const displayedProducts = rawProducts.slice(0, 12);

    const handleAction = (type, product) => {
      if (type === 'add_to_cart') {
        setCart([...cart, product]);
      }
      setMascotContext(product);
      setMascotState(type);

      // Back to idle status
      setTimeout(() => {
        setMascotState('idle');
        setMascotContext(null);
      }, 4000);
    };

    const handleRemoveCartItem = (indexToRemove) => {
      setCart(cart.filter((_, idx) => idx !== indexToRemove));
    };

    const handleCheckout = () => {
      handleAction('checkout', null);
      alert("Mubarak ho! Your Cash on Delivery order is placed successfully!");
      setCart([]);
      setIsCartOpen(false);
    };

    return (
      <div className="min-h-screen bg-background text-text selection:bg-gold selection:text-black relative">
        <div className="noise-bg"></div>
        
        <AnimatePresence>
          {!introFinished && <HeroIntro onComplete={() => setIntroFinished(true)} />}
        </AnimatePresence>

        <Navbar 
          cartCount={cart.length} 
          onCartClick={() => setIsCartOpen(true)} 
        />
        
        <main className="pt-16">
          <EditorialGrid products={displayedProducts} onAction={handleAction} />
        </main>

        <CartDrawer 
          isOpen={isCartOpen} 
          cartItems={cart} 
          onClose={() => setIsCartOpen(false)} 
          onRemove={handleRemoveCartItem} 
          onCheckout={handleCheckout} 
        />

        <footer className="border-t border-border-hairline py-16 px-6 mt-32 bg-surface">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
            <p className="font-serif italic text-muted text-lg">Tamaam.pk Premium Bookstore</p>
            <div className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted mt-4 md:mt-0">
              A Premium Reading Experience
            </div>
          </div>
        </footer>

        {/* Mascot starts showing once intro completes */}
        {introFinished && (
          <Mascot currentAction={mascotState} contextData={mascotContext} />
        )}
      </div>
    );
  }

  export default App;
  ```

- [ ] **Step 2: Run all unit tests to ensure everything is completely green**
  Run: `npx vitest run`
  Expected: All 4/4 tests pass successfully.

- [ ] **Step 3: Build & verify production compilation**
  Run: `npm run build`
  Expected: Successful compilation, no lint/TS failures.

- [ ] **Step 4: Commit changes**
  ```bash
  git add tamaam-prototype/src/App.jsx
  git commit -m "feat: complete application wiring with real products and cart operations"
  ```
