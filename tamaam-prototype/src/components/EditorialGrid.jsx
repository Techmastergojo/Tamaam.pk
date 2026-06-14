import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { ProductCard } from './ProductCard';

export function EditorialGrid({ products, onAction, introFinished }) {
  const controls = useAnimation();

  useEffect(() => {
    if (introFinished) {
      controls.start("visible");
    }
  }, [introFinished, controls]);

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
    <div className="max-w-7xl mx-auto px-8 py-32 md:py-48 relative z-20">
      {/* Editorial Title Section */}
      <div className="flex flex-col items-center mb-28">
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

      {/* Asymmetric Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-x-12 md:gap-y-24 pb-16">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            custom={index}
            initial="hidden"
            animate={controls}
            className={getCardLayoutClass(index)}
            variants={{
              hidden: { opacity: 0, y: 60 },
              visible: i => ({
                opacity: 1,
                y: 0,
                transition: {
                  delay: i * 0.1,
                  duration: 0.9,
                  ease: [0.215, 0.610, 0.355, 1] // EaseOutCubic
                }
              })
            }}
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
      </div>
    </div>
  );
}
