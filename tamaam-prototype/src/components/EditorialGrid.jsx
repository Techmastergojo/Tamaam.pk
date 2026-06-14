import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { ProductCard } from './ProductCard';

export function EditorialGrid({ products, onAction, onProductClick, introFinished }) {
  const controls = useAnimation();
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    if (introFinished) {
      controls.start("visible");
    }
  }, [introFinished, controls]);

  const categories = [
    'All',
    'Book Deals',
    'Psychology',
    'Business & Wealth',
    'Fiction',
    'Islamic',
    'Philosophy & Society'
  ];

  // Filter products based on selected tab
  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  // Asymmetric staggering classes for a premium editorial layout
  const getCardLayoutClass = (index) => {
    if (index % 3 === 1) {
      return "md:translate-y-12";
    }
    if (index % 3 === 2) {
      return "md:translate-y-6";
    }
    return "";
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-28 md:py-40 relative z-20">

      {/* Editorial Title Section */}
      <div className="flex flex-col items-center mb-16">
        <motion.span
          className="font-sans text-[10px] uppercase tracking-[0.4em] text-[var(--color-accent)] mb-3"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 0.6, y: 0, transition: { duration: 1 } }
          }}
        >
          Selected Volumes
        </motion.span>

        <motion.h2
          className="text-5xl md:text-7xl font-serif font-light text-center mb-6 tracking-tight text-[var(--color-text-primary)] italic"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: "easeOut" } }
          }}
        >
          Curated Literature
        </motion.h2>

        <motion.div
          className="w-20 h-[1px] bg-[var(--color-accent)]/30"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { scaleX: 0 },
            visible: { scaleX: 1, transition: { duration: 1.2, delay: 0.4, ease: "easeInOut" } }
          }}
        ></motion.div>
      </div>

      {/* Category Tabs Selector */}
      <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-24 max-w-4xl mx-auto border-y border-[var(--color-border-hairline)] py-4 px-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`relative px-4 py-2 text-[10px] md:text-xs font-sans tracking-widest uppercase transition-all duration-300 ${activeCategory === cat
                ? 'text-[var(--color-accent)] font-semibold'
                : 'text-text/50 hover:text-text'
              }`}
          >
            {activeCategory === cat && (
              <motion.span
                layoutId="activeCategoryIndicator"
                className="absolute inset-0 bg-[var(--color-accent)]/[0.04] border-b-2 border-[var(--color-accent)] rounded-t-sm"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{cat === 'Book Deals' ? 'Deals' : cat}</span>
          </button>
        ))}
      </div>

      {/* Asymmetric Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-x-12 md:gap-y-24 pb-16 min-h-[500px]">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
              className={`${getCardLayoutClass(index)} h-full`}
              onClick={() => onProductClick(product)}
            >
              <ProductCard
                title={product.title}
                category={product.category}
                price={product.price}
                image={product.image}
                isLarge={false}
                onAddToCart={() => onAction('add_to_cart', product)}
                onMouseEnter={() => onAction('hover_product', product)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
