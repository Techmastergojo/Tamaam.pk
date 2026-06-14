import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EditorialGrid } from './components/EditorialGrid';
import { Mascot } from './components/Mascot';
import { DriftingPages } from './components/DriftingPages';

// Sample data extracted from live site
const PRODUCTS = [
  {
    id: 1,
    title: "Garth Nix 4 Books Set",
    category: "Fantasy",
    price: 3800,
    image: "https://tamaam.pk/wp-content/uploads/2026/05/deal-46.png",
  },
  {
    id: 2,
    title: "Intelligent Investing & Stock Market Psychology",
    category: "Business",
    price: 1350,
    image: "https://tamaam.pk/wp-content/uploads/2026/05/deal-47.png",
  },
  {
    id: 3,
    title: "The Alchemist Collector's Edition",
    category: "Fiction",
    price: 4500,
    image: "https://tamaam.pk/wp-content/uploads/2026/05/the-alchemist-1.png",
  },
  {
    id: 4,
    title: "Atomic Habits",
    category: "Productivity",
    price: 650,
    image: "https://tamaam.pk/wp-content/uploads/2025/09/Atomic-Habits.png",
  },
  {
    id: 5,
    title: "Playing to Win",
    category: "Business",
    price: 2300,
    image: "https://tamaam.pk/wp-content/uploads/2026/04/Playing-to-Win.png",
  },
  {
    id: 6,
    title: "Man's Search for Meaning",
    category: "Philosophy",
    price: 2000,
    image: "https://tamaam.pk/wp-content/uploads/2026/04/Mans-search-for-meaning-new.png",
  },
  {
    id: 7,
    title: "Zero to One",
    category: "Biography",
    price: 2000,
    image: "https://tamaam.pk/wp-content/uploads/2025/09/zero-to-one.png",
  },
  {
    id: 8,
    title: "Rich Dad Poor Dad",
    category: "Finance",
    price: 2800,
    image: "https://tamaam.pk/wp-content/uploads/2025/09/Rich-Dad-Poor-Dad.png",
  }
];

import { CartDrawer } from './components/CartDrawer';
import { CheckoutAnimation } from './components/CheckoutAnimation';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [mascotState, setMascotState] = useState('idle');
  const [mascotContext, setMascotContext] = useState(null);
  const [introFinished, setIntroFinished] = useState(true);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleAction = (type, product) => {
    if (type === 'add_to_cart' && product) {
      setCart((prev) => {
        const existing = prev.find(item => item.id === product.id);
        if (existing) {
          return prev.map(item => item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item);
        }
        return [...prev, { ...product, quantity: 1 }];
      });
    }
    
    setMascotContext(product);
    setMascotState(type);
    
    // Reset back to idle after a few seconds
    setTimeout(() => {
      setMascotState('idle');
      setMascotContext(null);
    }, 4000);
  };

  const handleUpdateQuantity = (id, quantity) => {
    setCart((prev) => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter(item => item.id !== id));
    handleAction('remove');
  };

  const handleCheckout = () => {
    handleAction('checkout');
    setIsCheckingOut(true);
    setIsCartOpen(false);
  };

  const handleCheckoutComplete = () => {
    setCart([]);
    setIsCheckingOut(false);
    handleAction('checkout_success');
  };

  const cartTotalItems = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);

  return (
    <div className="min-h-screen bg-background text-text selection:bg-accent selection:text-white relative">
      <div className="fixed inset-0 noise-bg mix-blend-overlay opacity-[0.05] pointer-events-none z-50"></div>
      
      <DriftingPages />

      <Navbar 
        cartCount={cartTotalItems} 
        onCartClick={() => setIsCartOpen(true)} 
        introFinished={introFinished} 
      />

      <HeroSection onExploreClick={() => document.getElementById('catalog-start')?.scrollIntoView({ behavior: 'smooth' })} />
      
      <main id="catalog-start">
        <EditorialGrid products={PRODUCTS} onAction={handleAction} introFinished={introFinished} />
      </main>

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      <AnimatePresence>
        {isCheckingOut && (
          <CheckoutAnimation onComplete={handleCheckoutComplete} />
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border-hairline)] py-16 px-6 mt-32 bg-[var(--color-surface)]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <p className="font-serif italic text-[var(--color-text-secondary)] text-xl">Tamaam.pk © 2026</p>
          <div className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-accent)] mt-4 md:mt-0">
            A Premium Reading Experience
          </div>
        </div>
      </footer>

      {/* Render Mascot directly if introFinished, or you can manage it internally. */}
      {introFinished && <Mascot currentAction={mascotState} contextData={mascotContext} />}
    </div>
  );
}

export default App;

