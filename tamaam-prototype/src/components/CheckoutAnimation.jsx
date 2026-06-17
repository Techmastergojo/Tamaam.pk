import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, BookOpen, ShieldCheck, Sparkles } from 'lucide-react';

const PARTICLES = [
  { id: 1, x: "12%", y: "15%", size: 2, duration: 4.2, delay: 0.1 },
  { id: 2, x: "85%", y: "22%", size: 3, duration: 5.1, delay: 0.5 },
  { id: 3, x: "45%", y: "8%", size: 2, duration: 3.8, delay: 0.2 },
  { id: 4, x: "65%", y: "45%", size: 1.5, duration: 4.7, delay: 0.9 },
  { id: 5, x: "20%", y: "60%", size: 2.5, duration: 5.5, delay: 0.3 },
  { id: 6, x: "78%", y: "70%", size: 2, duration: 4.0, delay: 0.7 },
  { id: 7, x: "32%", y: "38%", size: 1.8, duration: 4.9, delay: 0.4 },
  { id: 8, x: "90%", y: "80%", size: 2.2, duration: 5.3, delay: 0.8 },
  { id: 9, x: "10%", y: "85%", size: 3, duration: 4.5, delay: 1.1 },
  { id: 10, x: "50%", y: "90%", size: 1.5, duration: 5.0, delay: 0.6 },
  { id: 11, x: "92%", y: "50%", size: 2.5, duration: 4.8, delay: 1.3 },
  { id: 12, x: "28%", y: "72%", size: 2, duration: 4.1, delay: 0.2 },
  { id: 13, x: "60%", y: "20%", size: 1.7, duration: 5.2, delay: 1.5 },
  { id: 14, x: "72%", y: "10%", size: 2.8, duration: 4.6, delay: 0.4 },
  { id: 15, x: "38%", y: "52%", size: 2.1, duration: 5.0, delay: 0.8 },
];

export function CheckoutAnimation({ onComplete }) {
  // 0: cover closed, 1: opening cover, 2: page 1 flip, 3: page 2 flip, 4: page 3 flip / stamp, 5: final success screen
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Stage Transitions (Snappy & Elegant)
    const t1 = setTimeout(() => setStep(1), 300);   // Start opening cover
    const t2 = setTimeout(() => setStep(2), 1100);  // Flip Page 1 (Cream Paper)
    const t3 = setTimeout(() => setStep(3), 1900);  // Flip Page 2 (Smyth-Sewn)
    const t4 = setTimeout(() => setStep(4), 2700);  // Flip Page 3 (Foil Emboss & Stamp)
    const t5 = setTimeout(() => setStep(5), 4100);  // Reveal final success receipt

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[150] bg-[#0A0A0C]/98 backdrop-blur-md flex flex-col items-center justify-center overflow-hidden p-6 select-none">
      {/* Luxury gold hair border overlay */}
      <div className="absolute inset-4 border border-[var(--color-accent)]/10 pointer-events-none rounded"></div>

      {/* Gold Dust Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.1, y: "110%" }}
            animate={{
              opacity: [0.1, 0.7, 0.1],
              y: ["110%", "-10%"],
              x: ["0%", p.id % 2 === 0 ? "5%" : "-5%", "0%"]
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute rounded-full bg-[var(--color-accent)]/30 blur-[0.5px]"
            style={{
              left: p.x,
              width: p.size,
              height: p.size,
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step < 5 ? (
          <motion.div
            key="book-stage"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center w-full max-w-lg"
          >
            {/* The 3D Book */}
            <div 
              className="relative w-[360px] h-[240px] flex items-center justify-center mb-10"
              style={{ perspective: '1500px' }}
            >
              {/* Underlay Ambient Shadow */}
              <div className="absolute w-[380px] h-[255px] bg-[#000000]/70 blur-xl rounded-lg -z-20"></div>

              {/* Left Cover (Static underneath cover backing) */}
              <div 
                className="absolute left-1/2 w-[180px] h-[240px] bg-[#141418] border border-[var(--color-accent)]/20 rounded-l origin-right"
                style={{ transform: 'translateX(-100%) rotateY(-180deg)', zIndex: -5 }}
              >
                <div className="absolute inset-1 border border-[var(--color-accent)]/5 rounded-l bg-[#0F0F12]"></div>
              </div>

              {/* Right Cover (Static underneath backing) */}
              <div 
                className="absolute left-1/2 w-[180px] h-[240px] bg-[#141418] border border-[var(--color-accent)]/20 rounded-r origin-left"
                style={{ transform: 'rotateY(0deg)', zIndex: -5 }}
              >
                <div className="absolute inset-1 border border-[var(--color-accent)]/5 rounded-r bg-[#0F0F12]"></div>
              </div>

              {/* STATIC LEFT PAGE */}
              <div 
                className="absolute left-1/2 w-[176px] h-[232px] bg-[#fbf9f4] border border-[#d4af37]/20 rounded-l origin-right p-4 flex flex-col justify-between shadow-[inset_-8px_0_15px_rgba(0,0,0,0.05)]"
                style={{ transform: 'translateX(-100%) rotateY(0deg)', zIndex: -2 }}
              >
                <div>
                  <span className="font-serif text-[8px] tracking-widest text-[#d4af37]/80 uppercase block mb-1">TAMAAM EDITIONS</span>
                  <h3 className="font-serif text-[11px] font-bold text-[#1c1917] leading-tight mb-2">The Craftsmanship Standard</h3>
                  <p className="font-sans text-[8px] text-[#1c1917]/70 leading-relaxed">
                    Every volume is Smyth-Sewn and printed on premium Swedish cream paper. We reject standard mass-printing.
                  </p>
                </div>
                <div className="border-t border-[#d4af37]/10 pt-2 flex justify-between items-center text-[#1c1917]/50 font-sans text-[7px]">
                  <span>VOL. I</span>
                  <span>EST. 2024</span>
                </div>
              </div>

              {/* STATIC RIGHT PAGE (Order Details) */}
              <div 
                className="absolute left-1/2 w-[176px] h-[232px] bg-[#fbf9f4] border border-[#d4af37]/20 rounded-r origin-left p-4 flex flex-col justify-between shadow-[inset_8px_0_15px_rgba(0,0,0,0.05)]"
                style={{ transform: 'rotateY(0deg)', zIndex: -3 }}
              >
                <div>
                  <span className="font-serif text-[8px] tracking-widest text-[#d4af37]/80 uppercase block mb-1">DISPATCH LOG</span>
                  <h3 className="font-serif text-[11px] font-bold text-[#1c1917] leading-tight mb-2">Order Finalized</h3>
                  <div className="space-y-1.5 mt-4 text-[#1c1917]/80 font-sans text-[8px]">
                    <div className="flex justify-between border-b border-[#d4af37]/10 pb-0.5">
                      <span>Method:</span>
                      <span className="font-semibold text-emerald-800">Cash on Delivery</span>
                    </div>
                    <div className="flex justify-between border-b border-[#d4af37]/10 pb-0.5">
                      <span>Wrap:</span>
                      <span className="font-semibold">Premium Kraft</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <span className="font-semibold text-[#d4af37]">En Route</span>
                    </div>
                  </div>
                </div>
                <div className="border-t border-[#d4af37]/10 pt-2 flex justify-between items-center text-[#1c1917]/50 font-sans text-[7px]">
                  <span>TAMAAM.PK</span>
                  <span>ARCHIVE</span>
                </div>
              </div>

              {/* FLIPPING PAGE 1 (Cream Paper - Flips at step >= 2) */}
              <motion.div
                className="absolute left-1/2 w-[176px] h-[232px] origin-left"
                style={{ 
                  transformStyle: 'preserve-3d', 
                  zIndex: step >= 2 ? 5 : 12 
                }}
                animate={{ rotateY: step >= 2 ? -180 : 0 }}
                transition={{ duration: 0.85, ease: "easeInOut" }}
              >
                {/* Front Side */}
                <div 
                  className="absolute inset-0 bg-[#fbf9f4] border border-[#d4af37]/20 rounded-r p-4 flex flex-col justify-between shadow-md"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div>
                    <span className="font-sans text-[8px] uppercase tracking-widest text-[#d4af37] font-semibold block mb-1">01 / PREPARATION</span>
                    <h4 className="font-serif text-[11px] font-bold text-[#1c1917] mb-2">Selecting Swedish Cream</h4>
                    <p className="font-sans text-[8px] text-[#1c1917]/70 leading-relaxed">
                      Selecting glare-free cream paper to ensure ultimate reading comfort.
                    </p>
                  </div>
                  <div className="w-full bg-[#1c1917]/5 h-1 rounded-full overflow-hidden">
                    <div className="bg-[#d4af37] h-full w-1/3"></div>
                  </div>
                </div>

                {/* Back Side */}
                <div 
                  className="absolute inset-0 bg-[#fbf9f4] border border-[#d4af37]/20 rounded-l p-4 flex flex-col justify-between shadow-md"
                  style={{ 
                    backfaceVisibility: 'hidden', 
                    transform: 'rotateY(180deg)' 
                  }}
                >
                  <div>
                    <span className="font-sans text-[8px] uppercase tracking-widest text-[#d4af37] font-semibold block mb-1">STAGE 01 SIGNED</span>
                    <h4 className="font-serif text-[11px] font-bold text-[#1c1917] mb-2">Paper Curated</h4>
                    <p className="font-sans text-[8px] text-emerald-800 leading-relaxed font-semibold">
                      ✓ Glare-free 85 GSM sheet stack prepared.
                    </p>
                  </div>
                  <span className="text-right text-[#1c1917]/30 text-[7px] font-sans">PAGE 1</span>
                </div>
              </motion.div>

              {/* FLIPPING PAGE 2 (Smyth-Sewn - Flips at step >= 3) */}
              <motion.div
                className="absolute left-1/2 w-[176px] h-[232px] origin-left"
                style={{ 
                  transformStyle: 'preserve-3d', 
                  zIndex: step >= 3 ? 6 : 11
                }}
                animate={{ rotateY: step >= 3 ? -180 : 0 }}
                transition={{ duration: 0.85, ease: "easeInOut" }}
              >
                {/* Front Side */}
                <div 
                  className="absolute inset-0 bg-[#fbf9f4] border border-[#d4af37]/20 rounded-r p-4 flex flex-col justify-between shadow-md"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div>
                    <span className="font-sans text-[8px] uppercase tracking-widest text-[#d4af37] font-semibold block mb-1">02 / BINDING</span>
                    <h4 className="font-serif text-[11px] font-bold text-[#1c1917] mb-2">Smyth-Sewn Spine</h4>
                    <p className="font-sans text-[8px] text-[#1c1917]/70 leading-relaxed">
                      Binding pages with traditional linen threads to ensure a perfect lay-flat spine.
                    </p>
                  </div>
                  <div className="w-full bg-[#1c1917]/5 h-1 rounded-full overflow-hidden">
                    <div className="bg-[#d4af37] h-full w-2/3"></div>
                  </div>
                </div>

                {/* Back Side */}
                <div 
                  className="absolute inset-0 bg-[#fbf9f4] border border-[#d4af37]/20 rounded-l p-4 flex flex-col justify-between shadow-md"
                  style={{ 
                    backfaceVisibility: 'hidden', 
                    transform: 'rotateY(180deg)' 
                  }}
                >
                  <div>
                    <span className="font-sans text-[8px] uppercase tracking-widest text-[#d4af37] font-semibold block mb-1">STAGE 02 SIGNED</span>
                    <h4 className="font-serif text-[11px] font-bold text-[#1c1917] mb-2">Smyth-Sewn Secure</h4>
                    <p className="font-sans text-[8px] text-emerald-800 leading-relaxed font-semibold">
                      ✓ Hand-threaded book signatures complete.
                    </p>
                  </div>
                  <span className="text-right text-[#1c1917]/30 text-[7px] font-sans">PAGE 2</span>
                </div>
              </motion.div>

              {/* FLIPPING PAGE 3 (Foil Stamp - Flips at step >= 4) */}
              <motion.div
                className="absolute left-1/2 w-[176px] h-[232px] origin-left"
                style={{ 
                  transformStyle: 'preserve-3d', 
                  zIndex: step >= 4 ? 7 : 10
                }}
                animate={{ rotateY: step >= 4 ? -180 : 0 }}
                transition={{ duration: 0.85, ease: "easeInOut" }}
              >
                {/* Front Side */}
                <div 
                  className="absolute inset-0 bg-[#fbf9f4] border border-[#d4af37]/20 rounded-r p-4 flex flex-col justify-between shadow-md"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div>
                    <span className="font-sans text-[8px] uppercase tracking-widest text-[#d4af37] font-semibold block mb-1">03 / EMBOSS</span>
                    <h4 className="font-serif text-[11px] font-bold text-[#1c1917] mb-2">Luxury Hot Foil Stamp</h4>
                    <p className="font-sans text-[8px] text-[#1c1917]/70 leading-relaxed">
                      Embellishing the catalog cover with our official hot gold foil brand stamp.
                    </p>
                  </div>
                  <div className="w-full bg-[#1c1917]/5 h-1 rounded-full overflow-hidden">
                    <div className="bg-[#d4af37] h-full w-full"></div>
                  </div>
                </div>

                {/* Back Side (Wax Seal Approval Stamp!) */}
                <div 
                  className="absolute inset-0 bg-[#fbf9f4] border border-[#d4af37]/20 rounded-l p-4 flex flex-col justify-between shadow-md"
                  style={{ 
                    backfaceVisibility: 'hidden', 
                    transform: 'rotateY(180deg)' 
                  }}
                >
                  <div className="flex flex-col items-center justify-center h-full gap-2">
                    {/* The Gold Seal Stamp */}
                    <motion.div 
                      initial={{ scale: 2, opacity: 0 }}
                      animate={step >= 4 ? { scale: 1, opacity: 1 } : {}}
                      transition={{ type: "spring", damping: 10, stiffness: 120, delay: 0.35 }}
                      className="w-14 h-14 rounded-full border-2 border-dashed border-[#d4af37] bg-[#fbf9f4] flex items-center justify-center relative shadow-sm"
                    >
                      <div className="absolute inset-1 rounded-full border border-[#d4af37]/30"></div>
                      <Check size={24} className="text-[#d4af37] stroke-[2.5]" />
                    </motion.div>
                    
                    <h4 className="font-serif text-[10px] font-bold text-[#1c1917] tracking-wider uppercase">TAMAAM SEAL</h4>
                    <span className="font-sans text-[7px] text-emerald-800 font-bold uppercase tracking-widest">DISPATCH APPROVED</span>
                  </div>
                </div>
              </motion.div>

              {/* BOOK COVER FRONT (Flips to open when step >= 1) */}
              <motion.div
                className="absolute left-1/2 w-[180px] h-[240px] origin-left"
                style={{ 
                  transformStyle: 'preserve-3d', 
                  zIndex: step >= 1 ? 4 : 20 
                }}
                animate={{ rotateY: step >= 1 ? -180 : 0 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
              >
                {/* Front Cover Card */}
                <div 
                  className="absolute inset-0 bg-[#16161a] border border-[#d4af37]/40 rounded-r p-6 flex flex-col justify-between shadow-2xl"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="absolute inset-2 border border-[#d4af37]/10 rounded-r pointer-events-none"></div>
                  
                  <div className="flex flex-col items-center text-center mt-6">
                    <BookOpen className="text-[#d4af37] mb-3" size={32} strokeWidth={1.2} />
                    <h2 className="font-serif text-lg text-white font-light tracking-[0.2em] uppercase">TAMAAM</h2>
                    <span className="font-sans text-[8px] text-[#d4af37] tracking-[0.3em] font-semibold mt-1">LIBRARY CATALOGUE</span>
                  </div>

                  <div className="text-center font-sans text-[7px] text-white/40 tracking-[0.2em] uppercase">
                    © 2026 EDITION
                  </div>
                </div>

                {/* Back Cover lining */}
                <div 
                  className="absolute inset-0 bg-[#141418] border border-[#d4af37]/20 rounded-l p-4 flex flex-col justify-between"
                  style={{ 
                    backfaceVisibility: 'hidden', 
                    transform: 'rotateY(180deg)' 
                  }}
                >
                  <div className="absolute inset-1 border border-[#d4af37]/5 rounded-l bg-[#0F0F12]"></div>
                </div>
              </motion.div>
            </div>

            {/* Stepped Text Indicator */}
            <div className="h-6 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={step}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 0.8, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="font-sans text-xs text-[#d4af37] tracking-[0.2em] uppercase font-semibold text-center"
                >
                  {step === 0 && "Sealing Book spine..."}
                  {step === 1 && "Opening Editorial Log..."}
                  {step === 2 && "Validating Swedish Cream sheets..."}
                  {step === 3 && "Binding with Smyth Linen thread..."}
                  {step === 4 && "Applying gold monogram seal..."}
                </motion.p>
              </AnimatePresence>
            </div>
            <p className="font-sans text-[9px] text-text/40 tracking-[0.35em] uppercase mt-2">
              Tamaam Editorial Registry
            </p>
          </motion.div>
        ) : (
          /* SUCCESS SCREEN */
          <motion.div
            key="success-stage"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            className="flex flex-col items-center text-center w-full max-w-md bg-[#141418]/90 border border-[var(--color-border-hairline)] p-8 rounded-sm shadow-2xl relative"
          >
            {/* Elegant luxury overlay borders */}
            <div className="absolute inset-2 border border-[var(--color-accent)]/5 rounded pointer-events-none"></div>

            {/* Sparkles / Gold Burst */}
            <div className="relative mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 12, stiffness: 100, delay: 0.15 }}
                className="text-[var(--color-accent)] bg-[var(--color-accent)]/5 border border-[var(--color-accent)]/30 p-5 rounded-full relative shadow-[0_0_30px_rgba(212,175,55,0.15)]"
              >
                <ShieldCheck size={48} className="stroke-[1.2]" />
              </motion.div>
              
              {/* Floating Sparkle Icon */}
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [0, 15, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-1 -right-1 text-[var(--color-accent)]"
              >
                <Sparkles size={16} />
              </motion.div>
            </div>

            <h2 className="font-serif text-2xl md:text-3xl text-[var(--color-text-primary)] font-light tracking-wide mb-3">
              Order Dispatched
            </h2>
            
            <p className="font-sans text-xs text-[var(--color-text-secondary)] mb-6 max-w-sm leading-relaxed">
              Bhai, ready ho jao! Your books have been successfully packaged and sent via <strong className="text-[var(--color-accent)]">Cash on Delivery</strong>.
            </p>

            {/* Receipt Summary Card */}
            <div className="w-full bg-[#0D0D11]/90 border border-[var(--color-border-hairline)] p-4 rounded-sm mb-8 text-left space-y-2">
              <div className="flex justify-between items-center text-[10px] font-sans text-white/50 border-b border-[var(--color-border-hairline)] pb-1.5">
                <span>ARCHIVE ID</span>
                <span className="font-semibold text-white">#TM-843920</span>
              </div>
              <div className="flex justify-between items-center text-[10px] font-sans text-white/50 border-b border-[var(--color-border-hairline)] pb-1.5">
                <span>ESTIMATED DELIVERY</span>
                <span className="font-semibold text-[var(--color-accent)]">2-3 Working Days</span>
              </div>
              <div className="flex justify-between items-center text-[10px] font-sans text-white/50">
                <span>PAYMENT METHOD</span>
                <span className="font-semibold text-emerald-500">COD (Cash on Delivery)</span>
              </div>
            </div>

            {/* Premium Button */}
            <motion.button
              whileHover={{ scale: 1.02, borderColor: 'var(--color-accent)' }}
              whileTap={{ scale: 0.98 }}
              onClick={onComplete}
              className="w-full py-3.5 border border-[var(--color-accent)]/20 hover:border-[var(--color-accent)] text-[var(--color-accent)] rounded-sm font-sans text-[10px] tracking-[0.25em] uppercase bg-[var(--color-accent)]/5 hover:bg-[var(--color-accent)]/10 transition-all duration-300 font-semibold shadow-md"
            >
              Return to Library
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
