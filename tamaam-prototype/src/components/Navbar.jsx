import React, { useEffect, useState } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ChevronDown } from 'lucide-react';

const CATEGORIES = [
  'Deals', 'Business', 'Children', 'Competitive Exam Preparation', 
  'Fiction', 'Literature', 'Non-Fiction', 'Philosophy', 'Romance', 'Self Help'
];

export function Navbar({ cartCount = 0, onCartClick, introFinished }) {
  const controls = useAnimation();
  const [isCategoryHovered, setIsCategoryHovered] = useState(false);

  useEffect(() => {
    if (introFinished) {
      controls.start("visible");
    }
  }, [introFinished, controls]);

  return (
    <motion.nav 
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { y: -80, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
      }}
      className="fixed top-0 left-0 w-full z-50 px-8 py-4 bg-[var(--color-surface)]/90 backdrop-blur-md border-b border-[var(--color-border-hairline)]"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center relative">
        <a href="/" className="text-xl font-serif font-light tracking-[0.3em] text-[var(--color-accent)] hover:text-[var(--color-text-primary)] transition-colors duration-300">
          TAMAAM.PK
        </a>
        
        <div className="hidden md:flex space-x-6 lg:space-x-8 items-center text-[11px] font-sans tracking-[0.2em] text-[var(--color-text-secondary)]">
          <a href="/" className="hover:text-[var(--color-accent)] transition-colors duration-300 uppercase">Home</a>
          <a href="#catalog-start" className="hover:text-[var(--color-accent)] transition-colors duration-300 uppercase">Shop</a>
          
          <div 
            className="relative py-2"
            onMouseEnter={() => setIsCategoryHovered(true)}
            onMouseLeave={() => setIsCategoryHovered(false)}
          >
            <button className="flex items-center gap-1 hover:text-[var(--color-accent)] transition-colors duration-300 uppercase cursor-pointer">
              Categories <ChevronDown size={12} className={`transition-transform duration-300 ${isCategoryHovered ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {isCategoryHovered && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-2 w-64 bg-[#141418] border border-[var(--color-border-hairline)] rounded-sm shadow-2xl py-2 z-50"
                >
                  {CATEGORIES.map(cat => (
                    <a 
                      key={cat} 
                      href={`#category-${cat.toLowerCase().replace(/ /g, '-')}`} 
                      className="block px-4 py-2 hover:bg-[#1C1C22] hover:text-[var(--color-accent)] transition-colors duration-200"
                    >
                      {cat}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <a href="#about" className="hover:text-[var(--color-accent)] transition-colors duration-300 uppercase">About Us</a>
          <a href="#contact" className="hover:text-[var(--color-accent)] transition-colors duration-300 uppercase">Contact</a>
          <a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-300 uppercase border-l border-[var(--color-border-hairline)] pl-6 lg:pl-8">Login</a>
        </div>
        
        <button 
          onClick={onCartClick}
          className="relative flex items-center gap-2 px-5 py-2 border border-[var(--color-accent)]/30 hover:border-[var(--color-accent)] bg-[var(--color-surface-hover)] text-[var(--color-accent)] rounded text-xs font-sans tracking-widest transition-all duration-300 uppercase font-medium"
        >
          <ShoppingBag size={14} />
          <span className="hidden sm:inline">Cart</span>
          {cartCount > 0 && (
            <motion.span 
              key={cartCount}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              className="absolute -top-1.5 -right-1.5 bg-[var(--color-accent)] text-[var(--color-background)] text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-sans font-bold shadow-lg"
            >
              {cartCount}
            </motion.span>
          )}
        </button>
      </div>
    </motion.nav>
  );
}
