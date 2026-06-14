import React from 'react';
import { motion } from 'framer-motion';
import { ProductCard } from './ProductCard';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function BentoGrid({ products, onAddToCart }) {
  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="max-w-7xl mx-auto px-6 pt-32 pb-24 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 auto-rows-[300px] gap-6"
    >
      {products.map((product, idx) => (
        <motion.div key={product.id} variants={itemVariants} className={product.isLarge ? "col-span-1 md:col-span-2 row-span-2" : "col-span-1 row-span-1"}>
          <ProductCard 
            {...product} 
            onAddToCart={() => onAddToCart(product)} 
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
