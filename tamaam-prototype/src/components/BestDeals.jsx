import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageCircle, ArrowRight } from 'lucide-react';
import { SpotlightCard } from './ReactBits/SpotlightCard';
export function BestDeals({ products, onProductClick, onAddToCart }) {
  // Filter for Book Deals
  const deals = products.filter(p => p.category === 'Book Deals').slice(0, 4);

  return (
    <section className="py-24 px-6 bg-[var(--color-surface)] border-t border-[var(--color-border-hairline)] relative overflow-hidden">
      
      {/* Decorative background gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[var(--color-accent)]/[0.02] blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
          <div className="text-center md:text-left">
            <span className="text-[10px] font-sans font-bold tracking-[0.4em] uppercase text-[var(--color-accent)] mb-3 block">
              Curated Bundles
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-light text-[var(--color-text-primary)]">
              Best Deals in the Town!
            </h2>
          </div>
          <div className="h-[1px] flex-1 bg-[var(--color-border-hairline)] mx-8 hidden md:block"></div>
          <div className="flex gap-2 items-center text-[var(--color-accent)] text-xs font-sans tracking-widest uppercase">
            <Sparkles size={14} />
            <span>Limited Time Collections</span>
          </div>
        </div>

        {/* Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {deals.map((deal) => {
            const whatsappUrl = `https://wa.me/923277833098?text=${encodeURIComponent(
              `Assalam-o-Alaikum Tamaam.pk! I am interested in ordering the deal: "${deal.title}" for Rs. ${deal.price}.`
            )}`;

            return (
              <motion.div
                key={deal.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4 }}
                onClick={() => onProductClick(deal)}
                className="cursor-pointer group h-full"
              >
                <SpotlightCard className="p-6 flex flex-col sm:flex-row gap-6 h-full justify-between hover:border-[var(--color-accent)]/30">
                  {/* Image */}
                  <div className="w-full sm:w-[35%] flex justify-center items-center bg-[#070709] p-4 rounded-sm border border-white/5 relative z-10">
                    <img 
                      src={deal.image} 
                      alt={deal.title}
                      className="h-36 w-auto object-contain rounded-sm shadow-[0_12px_24px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform duration-500 relative z-10" 
                    />
                    {/* Pages styling */}
                    <div className="absolute top-0 right-0 w-[4px] h-full bg-stone-300 opacity-10 transform skew-y-3 translate-x-[2px] z-0"></div>
                  </div>

                  {/* Details */}
                  <div className="w-full sm:w-[65%] flex flex-col justify-between relative z-10">
                    <div>
                      <span className="text-[9px] font-sans font-semibold tracking-widest text-[var(--color-accent)] uppercase block mb-1">
                        Box Set Collection
                      </span>
                      <h3 className="font-serif text-base text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors duration-300 leading-snug line-clamp-2">
                        {deal.title}
                      </h3>
                      
                      <div className="flex items-center gap-3 mt-4">
                        <span className="text-lg font-sans font-bold text-[var(--color-text-primary)]">
                          Rs. {deal.price}
                        </span>
                        <span className="text-[10px] font-sans text-emerald-400 font-medium bg-emerald-500/10 px-2 py-0.5 rounded">
                          Special Pricing
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2.5 mt-6 pt-4 border-t border-[var(--color-border-hairline)]" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => onAddToCart(deal)}
                        className="flex-1 bg-[var(--color-accent)] hover:bg-[#cfa52f] text-[#0A0A0C] font-sans font-bold uppercase text-[9px] py-2 px-3 rounded-sm transition-colors duration-300 tracking-wider relative z-20"
                      >
                        Add to Bag
                      </button>
                      
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center p-2 bg-[#060608] hover:bg-[#128C7E]/10 border border-[#128C7E]/30 text-[#128C7E] rounded-sm transition-all relative z-20"
                      >
                        <MessageCircle size={13} />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
