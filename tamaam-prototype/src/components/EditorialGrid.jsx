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

  return (
    <div className="max-w-7xl mx-auto px-8 py-32 relative z-20">
      <div className="flex flex-col items-center mb-24">
        <motion.h2 
          className="text-5xl md:text-7xl font-serif font-light text-center mb-6 tracking-tight text-text"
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
          className="w-24 h-[1px] bg-gold/50"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { scaleX: 0 },
            visible: { scaleX: 1, transition: { duration: 1.2, delay: 0.4, ease: "easeInOut" } }
          }}
        ></motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            custom={index}
            initial="hidden"
            animate={controls}
            variants={{
              hidden: { opacity: 0, y: 60 },
              visible: i => ({
                opacity: 1,
                y: 0,
                transition: {
                  delay: i * 0.1,
                  duration: 0.8,
                  ease: [0.25, 1, 0.5, 1] // premium easeOutQuart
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
