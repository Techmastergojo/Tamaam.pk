import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EditorialGrid } from './components/EditorialGrid';
import { Mascot } from './components/Mascot';
import { DriftingPages } from './components/DriftingPages';
import { ProductModal } from './components/ProductModal';
import { FounderSection } from './components/FounderSection';
import { Testimonials } from './components/Testimonials';
import PRODUCTS from './data.json';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutAnimation } from './components/CheckoutAnimation';
import { AnnouncementBar } from './components/AnnouncementBar';
import { CategoryShowcase } from './components/CategoryShowcase';
import { AssuranceBar } from './components/AssuranceBar';
import { BestDeals } from './components/BestDeals';
import { BookQualityShowcase } from './components/BookQualityShowcase';
import { ContactForm } from './components/ContactForm';

function App() {
  // PERSISTED SHOPPING CART
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('tamaam_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [mascotState, setMascotState] = useState('idle');
  const [mascotContext, setMascotContext] = useState(null);
  const [introFinished, setIntroFinished] = useState(true);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  // Sync cart state to localStorage
  useEffect(() => {
    localStorage.setItem('tamaam_cart', JSON.stringify(cart));
  }, [cart]);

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
    if (quantity <= 0) {
      handleRemoveItem(id);
      return;
    }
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
      {/* Noise background */}
      <div className="fixed inset-0 noise-bg mix-blend-overlay opacity-[0.05] pointer-events-none z-50"></div>
      
      <DriftingPages />

      <AnnouncementBar />

      <Navbar 
        cartCount={cartTotalItems} 
        onCartClick={() => setIsCartOpen(true)} 
        introFinished={introFinished} 
      />

      <HeroSection onExploreClick={() => document.getElementById('catalog-start')?.scrollIntoView({ behavior: 'smooth' })} />
      
      <AssuranceBar />

      <CategoryShowcase onCategorySelect={(cat) => {
        setActiveCategory(cat);
        document.getElementById('catalog-start')?.scrollIntoView({ behavior: 'smooth' });
      }} />

      <main id="catalog-start">
        {/* Editorial Product Grid */}
        <EditorialGrid 
          products={PRODUCTS} 
          onAction={handleAction} 
          onProductClick={(product) => setSelectedProduct(product)}
          introFinished={introFinished} 
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />
        
        {/* Best Deals in the Town */}
        <BestDeals 
          products={PRODUCTS}
          onProductClick={(product) => setSelectedProduct(product)}
          onAddToCart={(product) => handleAction('add_to_cart', product)}
        />

        {/* Tactical Book Quality & Cream Paper Showcase */}
        <BookQualityShowcase />

        {/* Meet the Founder section */}
        <FounderSection />

        {/* Testimonials */}
        <Testimonials />

        {/* Contact and Request Form */}
        <ContactForm />
      </main>

      {/* Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={() => handleAction('add_to_cart', selectedProduct)}
          />
        )}
      </AnimatePresence>

      {/* Checkout Success Animation */}
      <AnimatePresence>
        {isCheckingOut && (
          <CheckoutAnimation onComplete={handleCheckoutComplete} />
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border-hairline)] py-16 px-6 bg-[var(--color-surface)]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <p className="font-serif italic text-[var(--color-text-secondary)] text-xl">Tamaam.pk © 2026</p>
          <div className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-accent)] mt-4 md:mt-0">
            A Premium Reading Experience
          </div>
        </div>
      </footer>

      {/* Mascot Ali Bhai */}
      {introFinished && <Mascot currentAction={mascotState} contextData={mascotContext} />}
    </div>
  );
}

export default App;
