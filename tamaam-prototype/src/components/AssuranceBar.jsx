import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Sparkles, HeartHandshake } from 'lucide-react';
import { SpotlightCard } from './ReactBits/SpotlightCard';

const PERKS = [
  {
    icon: Truck,
    title: "Cash On Delivery",
    desc: "Pay when you receive. Nationwide safe delivery via TCS/Leopards.",
    variants: {
      hover: { x: 8, transition: { type: "spring", stiffness: 300, damping: 10 } }
    }
  },
  {
    icon: Sparkles,
    title: "Premium Print Quality",
    desc: "High-grade cream book paper, crisp printing, and robust bindings.",
    variants: {
      hover: { rotate: 180, scale: 1.25, transition: { type: "spring", stiffness: 200, damping: 10 } }
    }
  },
  {
    icon: ShieldCheck,
    title: "WhatsApp Ordering",
    desc: "Order directly by chatting with Ali Bhai. Fast & personalized support.",
    variants: {
      hover: { rotate: 12, scale: 1.15, transition: { type: "spring", stiffness: 250, damping: 10 } }
    }
  },
  {
    icon: HeartHandshake,
    title: "Satisfied Readers",
    desc: "Easy replacement policies if your copy has print defects.",
    variants: {
      hover: { scale: 1.18, y: -2, transition: { type: "spring", stiffness: 300, damping: 12 } }
    }
  }
];

export function AssuranceBar() {
  return (
    <section className="bg-[#0D0D11] border-y border-[var(--color-border-hairline)] py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PERKS.map((perk, idx) => {
          const Icon = perk.icon;
          return (
            <SpotlightCard
              key={idx}
              spotlightColor="rgba(212, 175, 55, 0.15)"
              className="bg-[#141418] border border-[var(--color-border-hairline)] p-6 rounded-sm h-full flex flex-col items-start gap-4 transition-colors duration-300 hover:border-[var(--color-accent)]/30 group cursor-pointer"
            >
              <motion.div 
                whileHover="hover" 
                className="w-full h-full flex flex-col items-start gap-4"
              >
                <div className="bg-[#0A0A0C] border border-[var(--color-accent)]/20 p-3 rounded-sm text-[var(--color-accent)] shrink-0 shadow-[0_0_15px_rgba(212,175,55,0.1)] transition-colors duration-300 group-hover:border-[var(--color-accent)]/40">
                  <motion.div variants={perk.variants}>
                    <Icon size={20} strokeWidth={1.5} />
                  </motion.div>
                </div>
                <div>
                  <h4 className="font-serif text-[15px] text-[var(--color-text-primary)] font-medium mb-2 tracking-wide transition-colors duration-300 group-hover:text-[var(--color-accent)]">
                    {perk.title}
                  </h4>
                  <p className="font-sans text-xs text-text/60 leading-relaxed">
                    {perk.desc}
                  </p>
                </div>
              </motion.div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
