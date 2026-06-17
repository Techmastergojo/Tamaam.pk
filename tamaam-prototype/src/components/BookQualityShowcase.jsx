import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Info, Award, Eye, BookOpen } from 'lucide-react';
import { ShinyText } from './ReactBits/ShinyText';

export function BookQualityShowcase() {
  const [sliderVal, setSliderVal] = useState(50); // percentage 0-100
  const sliderRef = useRef(null);
  const [activeHotspot, setActiveHotspot] = useState('paper');
  const [isDragging, setIsDragging] = useState(false);

  const hotspots = {
    paper: {
      title: "Signature Ivory Cream Paper",
      subtitle: "85gsm Premium Swedish Cream Wood-free",
      desc: "Specially tinted warm ivory tone designed to reduce eye fatigue. The matte, low-glare surface scatters light evenly, allowing you to read for hours without headache. Thickness guarantees zero show-through (ink ghosting) from the flip side.",
      benefit: "Anti-Glare & Zero Bleed",
      icon: Eye,
      coords: { x: 72, y: 45 }
    },
    binding: {
      title: "Smyth-Sewn Binding",
      subtitle: "Traditional Linen-Thread Threaded Signatures",
      desc: "Our books are bound using authentic Smyth-sewing techniques. Individual sections of paper (signatures) are sewn together with premium linen thread, allowing the book to lay completely flat on a table without snapping shut or cracking the spine.",
      benefit: "Lay-Flat Comfort & Lifetime Durability",
      icon: BookOpen,
      coords: { x: 30, y: 78 }
    },
    ink: {
      title: "Rich Charcoal Ink & Precision Presswork",
      subtitle: "Deep Dye-Based Organic Pigment Ink",
      desc: "Unlike standard cheap digital toners that look shiny and reflect light, we utilize deep matte charcoal pigment ink. This guarantees ultra-crisp serif details, no jagged lettering edges, and an immersive, premium reading texture.",
      benefit: "Ultra-Sharp Matte Typography",
      icon: Award,
      coords: { x: 55, y: 24 }
    }
  };

  const handleMove = (clientX) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderVal(percentage);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e) => {
    if (e.buttons === 1 || isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <section className="py-24 bg-[#0A0A0C] border-t border-[var(--color-border-hairline)] relative overflow-hidden">
      {/* Editorial Decorative Background Details */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[var(--color-accent)]/2 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#243040]/3 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/5 text-[var(--color-accent)] text-[10px] font-sans font-semibold tracking-widest uppercase mb-4">
            <Award size={10} /> Tamaam Craftsmanship Standard
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-text-primary)] tracking-wide mb-5">
            The Anatomy of a <ShinyText text="Premium Book" className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] to-[#fcd34d]" />
          </h2>
          <p className="text-sm font-sans text-[var(--color-text-secondary)] leading-relaxed max-w-xl mx-auto">
            We reject standard commercial mass-printing. Discover the structural differences that turn reading from a simple task into a luxurious ritual.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Interactive Diagram (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-[#101014] border border-[var(--color-border-hairline)] p-8 rounded-lg relative">
            <div className="absolute top-4 right-4 text-[9px] uppercase tracking-wider text-[var(--color-text-secondary)]/50 font-sans">
              Interactive Blueprint
            </div>
            
            <div className="relative flex-1 flex items-center justify-center min-h-[300px] select-none py-6">
              {/* Isometric Book Mockup Outline */}
              <div className="relative w-64 h-80 bg-[#16161c] border border-white/5 shadow-2xl rounded-sm overflow-visible transform rotate-3 hover:rotate-0 transition-transform duration-500 flex flex-col justify-between p-6">
                
                {/* Simulated Book Pages structure */}
                <div className="absolute top-0 right-0 bottom-0 w-3 bg-[#e6dcce] border-r border-[#cdbfab] transform skew-y-3 origin-right translate-x-3 rounded-r-[1px] shadow-sm flex flex-col justify-around py-4">
                  {[...Array(15)].map((_, i) => (
                    <div key={i} className="h-[1px] bg-black/10 w-full" />
                  ))}
                </div>
                <div className="absolute left-0 right-0 bottom-0 h-3 bg-[#e6dcce] border-b border-[#cdbfab] transform skew-x-3 origin-bottom translate-y-3 rounded-b-[1px] shadow-sm flex justify-around px-4">
                  {[...Array(15)].map((_, i) => (
                    <div key={i} className="w-[1px] bg-black/10 h-full" />
                  ))}
                </div>

                {/* Cover graphic */}
                <div className="w-full h-full border border-[var(--color-accent)]/10 p-4 rounded-sm flex flex-col justify-between relative bg-[#0E0E12]">
                  <div className="border-b border-[var(--color-accent)]/20 pb-2">
                    <div className="w-6 h-1 bg-[var(--color-accent)] mb-1"></div>
                    <div className="text-[9px] uppercase tracking-widest text-[var(--color-accent)] font-sans">Tamaam Press</div>
                  </div>

                  <div className="my-auto space-y-2">
                    <div className="h-3 bg-white/5 w-4/5 rounded"></div>
                    <div className="h-3 bg-white/5 w-3/4 rounded"></div>
                    <div className="h-2 bg-white/5 w-1/2 rounded"></div>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-white/5 text-[8px] text-[var(--color-text-secondary)]/60 font-sans">
                    <span>SEWN BINDING</span>
                    <span>CREAM PAPER</span>
                  </div>
                </div>

                {/* Hotspot Pulsing Markers */}
                {Object.entries(hotspots).map(([key, data]) => {
                  const isActive = activeHotspot === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveHotspot(key)}
                      style={{ left: `${data.coords.x}%`, top: `${data.coords.y}%` }}
                      className="absolute z-20 w-8 h-8 -ml-4 -mt-4 flex items-center justify-center focus:outline-none group"
                    >
                      {/* Pulse rings */}
                      <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 transition-all duration-300 ${
                        isActive 
                          ? "animate-ping bg-[var(--color-accent)]" 
                          : "bg-white/20 group-hover:bg-[var(--color-accent)]/50 group-hover:scale-110"
                      }`} />
                      <span className={`relative inline-flex rounded-full h-3.5 w-3.5 items-center justify-center text-[8px] font-bold shadow-md transition-colors duration-300 ${
                        isActive 
                          ? "bg-[var(--color-accent)] text-black" 
                          : "bg-white/90 text-black group-hover:bg-[var(--color-accent)] group-hover:text-black"
                      }`}>
                        +
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hotspot Info Panel (Framer Motion transitions) */}
            <div className="border-t border-[var(--color-border-hairline)] pt-6 min-h-[140px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {activeHotspot && (
                  <motion.div
                    key={activeHotspot}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      {React.createElement(hotspots[activeHotspot].icon, { className: "w-4 h-4 text-[var(--color-accent)]" })}
                      <h4 className="font-serif text-lg text-[var(--color-text-primary)] font-medium">
                        {hotspots[activeHotspot].title}
                      </h4>
                    </div>
                    <span className="text-[10px] tracking-wider uppercase text-[var(--color-accent)]/80 font-sans block mb-2">
                      {hotspots[activeHotspot].subtitle}
                    </span>
                    <p className="text-xs font-sans text-[var(--color-text-secondary)] leading-relaxed mb-3">
                      {hotspots[activeHotspot].desc}
                    </p>
                    <div className="inline-flex items-center gap-1.5 text-[10px] text-[var(--color-text-primary)] font-semibold font-sans bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-emerald-400">
                      <Check size={10} strokeWidth={3} /> Benefit: {hotspots[activeHotspot].benefit}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Comparison Slider (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#101014] border border-[var(--color-border-hairline)] p-8 rounded-lg">
            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-serif text-xl text-[var(--color-text-primary)] tracking-wide">
                  Stark White vs. Swedish Cream
                </h3>
                <span className="text-[9px] uppercase tracking-wider text-[var(--color-accent)] font-sans font-semibold">
                  Drag to Compare
                </span>
              </div>
              <p className="text-xs font-sans text-[var(--color-text-secondary)] leading-relaxed mb-6">
                Slide to witness how our premium ivory cream paper eliminates harsh glare, reduces reflection, and delivers comfortable typography compared to industry-standard bleached white copy paper.
              </p>
            </div>

            {/* Draggable Comparison Sandbox */}
            <div 
              ref={sliderRef}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              className="relative w-full h-[320px] rounded border border-white/5 overflow-hidden cursor-ew-resize select-none shadow-inner bg-stone-900"
            >
              {/* Left Side: Standard Harsh Bleached White Paper */}
              <div className="absolute inset-0 bg-white flex flex-col p-8 justify-between text-[#111111]">
                <div className="flex justify-between items-center border-b border-[#dddddd] pb-3">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-red-600">Standard White Paper</span>
                  <span className="text-[9px] font-sans text-stone-500">60gsm Bleached Bond</span>
                </div>
                
                <div className="flex-1 flex flex-col justify-center py-6 opacity-60">
                  <span className="font-serif text-lg font-bold mb-2">Chapter 1: The Glare</span>
                  <p className="font-serif text-xs leading-relaxed text-stone-700">
                    The sun beat down, reflecting fiercely off the bleached white sheet. High blue-white reflectivity (over 92%) triggers pupillary constriction, resulting in eye strain, headaches, and rapid fatigue. The ink bleeds slightly into the loose wood fibers.
                  </p>
                </div>

                <div className="text-[9px] font-mono text-stone-400 border-t border-[#dddddd] pt-3">
                  HIGH REFLECTION • GHOSTING VISIBLE • EYE FATIGUE
                </div>
              </div>

              {/* Right Side: Premium Tinted Cream Paper (Clipped Overlay) */}
              <div 
                className="absolute inset-0 bg-[#F9F5EB] flex flex-col p-8 justify-between text-[#2e2621]"
                style={{ clipPath: `polygon(${sliderVal}% 0, 100% 0, 100% 100%, ${sliderVal}% 100%)` }}
              >
                {/* Subtle paper grain texture pattern overlay */}
                <div 
                  className="absolute inset-0 pointer-events-none opacity-[0.03]"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
                  }}
                />

                <div className="relative z-10 flex justify-between items-center border-b border-[#e5dfd0] pb-3">
                  {/* Empty space on left since it will be clipped, but text is aligned right for visibility */}
                  <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#B45309]">Tamaam Signature Ivory</span>
                  <span className="text-[9px] font-sans text-[#78350F]">85gsm Swedish Cream</span>
                </div>

                <div className="relative z-10 flex-1 flex flex-col justify-center py-6">
                  <span className="font-serif text-lg font-bold mb-2 text-[#1a130f]">Chapter 1: The Comfort</span>
                  <p className="font-serif text-xs leading-relaxed text-[#3a3029]">
                    A soft, warm reflection that welcomes the eye. The ivory tone acts as a natural warm filter, absorbing high-frequency blue wavelengths. Printed letters stand out with absolute matte clarity, resting upon a premium, organic texture that is tactilely luxurious.
                  </p>
                </div>

                <div className="relative z-10 text-[9px] font-mono text-[#8b725c] border-t border-[#e5dfd0] pt-3">
                  ANTI-REFLECTIVE MATTE • ZERO SPOIL • EXTENDED READING
                </div>
              </div>

              {/* Slider Line Handler */}
              <div 
                className="absolute top-0 bottom-0 w-[2px] bg-[var(--color-accent)] z-30 pointer-events-none"
                style={{ left: `${sliderVal}%` }}
              >
                {/* Draggable Circle Pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#141418] border border-[var(--color-accent)] flex items-center justify-center shadow-[0_5px_15px_rgba(0,0,0,0.6)] cursor-ew-resize pointer-events-auto hover:bg-[var(--color-accent)] hover:text-black transition-colors duration-200">
                  <div className="flex gap-1 text-[var(--color-accent)] group-hover:text-black text-xs font-bold font-sans">
                    <span>‹</span><span>›</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Micro-metrics metrics display below slider */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-white/5 text-center">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-[var(--color-text-secondary)]/60 font-sans block mb-1">Density</span>
                <span className="text-xs font-bold text-[var(--color-text-primary)]">85 GSM vs 60 GSM</span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-[var(--color-text-secondary)]/60 font-sans block mb-1">Blue Reflection</span>
                <span className="text-xs font-bold text-emerald-400">-40% Eye Strain</span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-[var(--color-text-secondary)]/60 font-sans block mb-1">Spine Durability</span>
                <span className="text-xs font-bold text-[var(--color-text-primary)]">Lifetime Guarantee</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
