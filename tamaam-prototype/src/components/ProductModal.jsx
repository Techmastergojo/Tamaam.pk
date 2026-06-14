import React from 'react';
import { motion } from 'framer-motion';
import { X, ShoppingCart, MessageCircle, BookOpen, Layers, CheckCircle } from 'lucide-react';

export function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  // Generate dynamic metadata for book specs based on title and category
  const getSpecs = () => {
    const isSet = product.title.toLowerCase().includes('set') || product.title.toLowerCase().includes('collection');
    return {
      pages: isSet ? "600 - 1500 pages (Set)" : "250 - 450 pages",
      binding: isSet ? "Premium Box Set / Hardcover" : "Tactile Cream Paper / Paperback",
      language: "English Edition",
      shipping: "Nationwide (2-3 Days via TCS)",
      synopsis: getSynopsis(product.title)
    };
  };

  const getSynopsis = (title) => {
    const lower = title.toLowerCase();
    if (lower.includes("garth nix")) {
      return "Step into the magical Old Kingdom with Garth Nix's classic dark fantasy series. Includes Sabriel, Lirael, Abhorsen, and Clariel. A masterpiece of dark fantasy featuring necromancy, charter magic, and deeply immersive worldbuilding.";
    }
    if (lower.includes("investing")) {
      return "A curated bundle combining Benjamin Graham's timeless value investing principles with modern stock market psychology. Master the mental barriers that prevent average investors from beating the market.";
    }
    if (lower.includes("alchemist")) {
      return "Paulo Coelho's masterpiece in a special collector's hardcover. Follow Santiago, the Andalusian shepherd boy, as he journeys to Egypt in search of a worldly treasure, discovering the true treasure within.";
    }
    if (lower.includes("atomic habits")) {
      return "James Clear's legendary guide to building good habits and breaking bad ones. Extremely practical advice backed by psychology, designed to make massive changes through 1% daily improvements.";
    }
    if (lower.includes("playing to win")) {
      return "Written by Lafley and Martin (former CEO of P&G and Dean of Rotman), this book outlines the strategic choices that drove P&G's massive growth. Learn the five key questions to define your strategy.";
    }
    if (lower.includes("meaning")) {
      return "Viktor Frankl's memoir of surviving Nazi concentration camps, combined with his description of logotherapy. A profound meditation on finding purpose in the face of suffering.";
    }
    if (lower.includes("zero to one")) {
      return "Peter Thiel's controversial and brilliant manifesto on startup success. Learn how to build a monopoly, create new value, and see the future through unique, contrarian truths.";
    }
    if (lower.includes("rich dad")) {
      return "Robert Kiyosaki's classic on personal finance and financial independence. Challenges the myth that you need a high income to become rich, teaching you how to make money work for you.";
    }
    return "A highly recommended literary edition curated for readers of Tamaam.pk. Features high-quality cream print paper, elegant typesetting, and premium binding. Perfect for collectors and serious readers.";
  };

  const specs = getSpecs();
  
  // WhatsApp order link builder
  const whatsappUrl = `https://wa.me/923277833098?text=${encodeURIComponent(
    `Assalam-o-Alaikum Tamaam.pk! I would like to order: "${product.title}" for Rs. ${product.price}. Please confirm availability.`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-md">
      {/* Modal backdrop closer */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Modal container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="bg-[#0A0A0C] border border-[var(--color-border-hairline)] w-full max-w-4xl rounded-md overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.9)] relative z-10 max-h-[90vh] flex flex-col md:flex-row"
      >
        {/* Decorative film grain */}
        <div className="absolute inset-0 noise-bg mix-blend-overlay opacity-[0.03] pointer-events-none"></div>

        {/* Left Side: Media Display */}
        <div className="w-full md:w-[45%] bg-[#060608] flex items-center justify-center p-8 relative border-b md:border-b-0 md:border-r border-[var(--color-border-hairline)] min-h-[300px] md:min-h-0">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>
          
          {/* Subtle gold halo behind book */}
          <div className="absolute w-48 h-48 rounded-full bg-[var(--color-accent)]/5 blur-3xl"></div>

          {/* 3D Tilting Book Cover Container */}
          <motion.div
            className="relative select-none"
            style={{ perspective: 1200 }}
            whileHover={{ rotateY: -12, rotateX: 6, scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 80, damping: 20 }}
          >
            <img 
              src={product.image || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop"} 
              alt={product.title} 
              className="h-64 md:h-80 w-auto object-contain rounded shadow-[5px_15px_35px_rgba(0,0,0,0.9)] border border-white/5 relative z-10"
            />
            {/* 3D Pages styling */}
            <div className="absolute top-0 right-0 w-[8px] h-[99%] bg-stone-300 opacity-20 transform skew-y-6 origin-right translate-x-[8px] rounded-r z-0 shadow-md"></div>
          </motion.div>
        </div>

        {/* Right Side: Product Details & Purchase Actions */}
        <div className="w-full md:w-[55%] p-6 md:p-8 overflow-y-auto flex flex-col justify-between">
          
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-text/50 hover:text-text hover:bg-white/5 p-1.5 rounded-full transition-colors z-20"
          >
            <X size={20} />
          </button>

          {/* Details header */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] font-sans font-bold tracking-[0.3em] uppercase text-[var(--color-accent)]">
                {product.category}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]/40"></span>
              <span className="text-[9px] font-sans text-text/40 uppercase tracking-wider">
                Limited Stock
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-serif font-light text-[var(--color-text-primary)] tracking-wide leading-tight mb-4">
              {product.title}
            </h2>

            <p className="text-2xl font-sans font-semibold text-[var(--color-accent)] mb-6">
              Rs. {product.price}
            </p>

            <div className="h-[1px] w-full bg-[var(--color-border-hairline)] mb-6"></div>

            {/* Synopsis */}
            <div className="mb-6">
              <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-text/40 mb-2">Synopsis</h4>
              <p className="font-serif italic text-text/80 text-sm leading-relaxed">
                "{specs.synopsis}"
              </p>
            </div>

            {/* Book specs */}
            <div className="grid grid-cols-2 gap-y-4 gap-x-6 mb-8 text-xs font-sans">
              <div className="flex items-center gap-2">
                <BookOpen size={14} className="text-[var(--color-accent)]/60" />
                <span className="text-text/55">Pages:</span>
                <span className="text-text/90 font-medium">{specs.pages}</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers size={14} className="text-[var(--color-accent)]/60" />
                <span className="text-text/55">Binding:</span>
                <span className="text-text/90 font-medium">{specs.binding}</span>
              </div>
              <div className="flex items-center gap-2 col-span-2">
                <CheckCircle size={14} className="text-emerald-500/60" />
                <span className="text-text/55">Shipping:</span>
                <span className="text-emerald-400 font-medium">{specs.shipping}</span>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => {
                onAddToCart();
                onClose();
              }}
              className="flex-1 flex items-center justify-center gap-2 bg-[var(--color-accent)] hover:bg-[#cfa52f] text-[#0A0A0C] font-sans font-bold tracking-wider uppercase text-xs py-3.5 px-6 rounded-sm transition-colors duration-300"
            >
              <ShoppingCart size={15} />
              Add to Bag
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#060608] hover:bg-[#128C7E]/10 border border-[#128C7E]/40 hover:border-[#128C7E] text-[#128C7E] font-sans font-bold tracking-wider uppercase text-xs py-3.5 px-6 rounded-sm transition-all duration-300"
            >
              <MessageCircle size={15} />
              Order via WhatsApp
            </motion.a>
          </div>
          
        </div>
      </motion.div>
    </div>
  );
}
