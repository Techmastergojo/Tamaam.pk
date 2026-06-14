import React from 'react';
import { motion } from 'framer-motion';

export function FounderSection() {
  return (
    <section className="py-24 px-6 md:py-36 border-t border-[var(--color-border-hairline)] bg-[var(--color-surface)] relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-accent)]/20 to-transparent"></div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section title */}
        <div className="flex flex-col items-center mb-20 text-center">
          <span className="text-[10px] font-sans font-bold tracking-[0.4em] uppercase text-[var(--color-accent)]/80 mb-3">
            Our Heritage
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-[var(--color-text-primary)]">
            Meet the Founder
          </h2>
          <div className="w-12 h-[1px] bg-[var(--color-accent)]/20 mt-4"></div>
        </div>

        <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-center">
          
          {/* Left Column: Portrait */}
          <div className="w-full md:w-[40%] flex justify-center">
            <motion.div 
              className="relative p-3 bg-[#0A0A0C] border border-[var(--color-border-hairline)] rounded shadow-2xl group max-w-[280px]"
              whileHover={{ rotate: 1, scale: 1.02 }}
              transition={{ duration: 0.5 }}
            >
              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[var(--color-accent)]/40 -translate-x-[2px] -translate-y-[2px]" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[var(--color-accent)]/40 translate-x-[2px] -translate-y-[2px]" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[var(--color-accent)]/40 -translate-x-[2px] translate-y-[2px]" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[var(--color-accent)]/40 translate-x-[2px] translate-y-[2px]" />

              <img 
                src="/founder_portrait.png" 
                alt="Mohammad Ali" 
                className="w-full h-auto object-cover rounded-sm grayscale group-hover:grayscale-0 transition-all duration-700 brightness-90 contrast-105"
              />
              
              <div className="mt-4 text-center">
                <p className="font-serif italic text-xs text-[var(--color-accent)]">Mohammad Ali</p>
                <p className="font-sans text-[9px] uppercase tracking-widest text-text/40 mt-1">Founder, Tamaam.pk</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Biography Content */}
          <div className="w-full md:w-[60%] flex flex-col justify-center">
            <h3 className="font-serif italic text-2xl md:text-3xl text-[var(--color-text-primary)] mb-6 font-light leading-snug">
              "To ensure everyone in Pakistan gets the opportunity to read, learn, and grow."
            </h3>

            <div className="font-serif text-sm md:text-base text-text/75 space-y-5 leading-relaxed">
              <p>
                <span className="font-serif text-4xl md:text-5xl float-left font-light mr-3 text-[var(--color-accent)] -mt-1 leading-[0.8]">A</span>
                t Tamaam.pk, our mission is simple — to ensure everyone in Pakistan gets the opportunity to read, learn, and grow. Founded by Mohammad Ali, a passionate book lover, Tamaam.pk is more than just an online bookstore; it is a platform dedicated to making books accessible to every reader. 
              </p>
              <p>
                Mohammad Ali’s vision for Tamaam.pk is to build a vibrant community of readers who believe in the power of knowledge and imagination. We strive to provide premium editions, curated boxes, and seamless nationwide delivery at competitive prices, spreading the love of reading to every corner of Pakistan.
              </p>
            </div>

            {/* Signature */}
            <div className="mt-8 flex items-center gap-4">
              <div className="h-[1px] w-8 bg-[var(--color-accent)]/20"></div>
              <span className="font-serif italic text-lg text-[var(--color-accent)]/80 tracking-wide">
                Mohammad Ali
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
