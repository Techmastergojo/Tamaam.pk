import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

export function Navbar({ cartCount = 0, onCartClick, introFinished }) {
  const controls = useAnimation();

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
      className="fixed top-0 left-0 w-full z-50 px-8 py-4 bg-[#09090b]/90 backdrop-blur-md border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="/" className="text-xl font-serif font-light tracking-[0.3em] text-gold hover:text-text transition-colors duration-300">
          TAMAAM.PK
        </a>
        <div className="hidden md:flex space-x-8 text-[11px] font-sans tracking-[0.2em] text-[#8e9196]">
          <a href="#collections" className="hover:text-gold transition-colors duration-300 uppercase">Collections</a>
          <a href="#arrivals" className="hover:text-gold transition-colors duration-300 uppercase">New Arrivals</a>
          <a href="#about" className="hover:text-gold transition-colors duration-300 uppercase">About</a>
        </div>
        <button 
          onClick={onCartClick}
          className="relative flex items-center gap-2 px-5 py-2 border border-gold/30 hover:border-gold bg-[#131316] text-gold rounded text-xs font-sans tracking-widest transition-all duration-300 uppercase font-medium"
        >
          <ShoppingBag size={14} />
          Cart
          {cartCount > 0 && (
            <motion.span 
              key={cartCount}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              className="absolute -top-1.5 -right-1.5 bg-[#d97706] text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-sans font-bold"
            >
              {cartCount}
            </motion.span>
          )}
        </button>
      </div>
    </motion.nav>
  );
}
