import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { SpotlightCard } from './ReactBits/SpotlightCard';
const REVIEWS = [
  {
    id: 1,
    name: "Ayesha Khan",
    city: "Lahore",
    text: "Received the Garth Nix box set today. The print quality is exceptionally crisp, and the gold accents on the covers look absolutely breathtaking on my bookshelf. Tamaam has become my go-to store!",
    rating: 5,
    date: "May 2026"
  },
  {
    id: 2,
    name: "Zainab Malik",
    city: "Islamabad",
    text: "The customer service via WhatsApp is incredibly helpful! Mohammad Ali himself helped me select a bundle of self-development books that fitted exactly what I wanted. Speedy delivery too.",
    rating: 5,
    date: "June 2026"
  },
  {
    id: 3,
    name: "Bilal Siddiqui",
    city: "Karachi",
    text: "As someone who collects hardcover editions, I am deeply impressed by the binding of their Premium series. Truly premium editions without the premium price tag. Highly recommended!",
    rating: 5,
    date: "April 2026"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 px-6 md:py-36 border-t border-[var(--color-border-hairline)] relative overflow-hidden bg-[#0A0A0C]">
      {/* Decorative lines */}
      <div className="absolute inset-0 noise-bg mix-blend-overlay opacity-[0.03] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section title */}
        <div className="flex flex-col items-center mb-20 text-center">
          <span className="text-[10px] font-sans font-bold tracking-[0.4em] uppercase text-[var(--color-accent)]/80 mb-3">
            Community Voices
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-[var(--color-text-primary)] italic">
            Readers' Whispers
          </h2>
          <div className="w-12 h-[1px] bg-[var(--color-accent)]/20 mt-4"></div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <SpotlightCard className="bg-[#0D0D11] p-8 rounded-sm h-full flex flex-col justify-between hover:border-[var(--color-accent)]/30">
                  {/* Card top elements */}
                  <div className="relative z-10">
                    <div className="flex items-center gap-1 text-[var(--color-accent)] mb-6">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={12} fill="currentColor" stroke="none" />
                      ))}
                    </div>
                    
                    <Quote size={24} className="text-[var(--color-accent)]/15 absolute top-0 right-0" />
                    
                    <p className="font-serif italic text-text/80 text-sm leading-relaxed mb-6">
                      "{review.text}"
                    </p>
                  </div>

                  {/* Card bottom details */}
                  <div className="pt-4 border-t border-[var(--color-border-hairline)] flex justify-between items-center text-[10px] font-sans relative z-10">
                    <div>
                      <span className="font-medium text-[var(--color-text-primary)]">{review.name}</span>
                      <span className="text-text/40 block mt-0.5">{review.city}, PK</span>
                    </div>
                    <span className="text-text/30 uppercase tracking-widest">{review.date}</span>
                  </div>
                </SpotlightCard>
              </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
