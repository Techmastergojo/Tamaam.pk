# Premium Bookstore Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign Tamaam.pk into a premium editorial "Velvet Parchment" e-commerce bookstore featuring a looping hero background video, an animated pixel art Ali Bhai mascot, staggered masonry grid, page-peel hover effects, and floating paper page animations.

**Architecture:** 
1. Configure new Velvet Parchment theme tokens and Google Fonts in `src/index.css`.
2. Replace the initial curtain-split fullscreen intro with a unified Hero section displaying the background looping video.
3. Build a scroll/interaction-state-aware pixel art Ali Bhai mascot.
4. Implement staggered product grid, 3D paper-peel corner hover effects, and drifting background pages.

**Tech Stack:** React, Tailwind CSS, Framer Motion, Lucide React, Vitest.

---

### Task 1: Theme & Color Palette Setup

**Files:**
- Modify: `tamaam-prototype/src/index.css`

- [ ] **Step 1: Update variables and typography in index.css**
  Replace standard Tailwind fonts and colors with Cormorant Garamond, Plus Jakarta Sans, and the Velvet Parchment color scheme.

  ```css
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=Plus+Jakarta+Sans:wght@300..800&display=swap');

  @tailwind base;
  @tailwind components;
  @tailwind utilities;

  :root {
    --color-background: #0A0A0C;
    --color-surface: #141418;
    --color-surface-hover: #1C1C22;
    --color-accent: #D4AF37;
    --color-accent-hover: #B3922E;
    --color-text-primary: #F4F4F6;
    --color-text-secondary: #9E9EA8;
    --color-border-hairline: rgba(197, 168, 128, 0.15);

    --font-serif: 'Cormorant Garamond', serif;
    --font-sans: 'Plus Jakarta Sans', sans-serif;
  }

  body {
    background-color: var(--color-background);
    color: var(--color-text-primary);
    font-family: var(--font-sans);
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-serif);
  }

  /* Thin line divider utility */
  .border-editorial {
    border: 1px solid var(--color-border-hairline);
  }

  /* Film grain overlay opacity tweak */
  .noise-bg {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
    opacity: 0.04;
    mix-blend-mode: overlay;
    pointer-events: none;
    z-index: 999;
  }
  ```

- [ ] **Step 2: Commit**
  ```bash
  git add tamaam-prototype/src/index.css
  git commit -m "style: configure Cormorant Garamond and Velvet Parchment palette"
  ```

---

### Task 2: Remove Intro Gate & Set Up App Layout

**Files:**
- Modify: `tamaam-prototype/src/App.jsx`
- Delete: `tamaam-prototype/src/components/HeroIntro.jsx`

- [ ] **Step 1: Delete HeroIntro.jsx**
  Remove the standalone curtain-split gate file.

- [ ] **Step 2: Rework App.jsx to load directly into the store**
  Remove references to `HeroIntro` and default `introFinished` state to `true` (or remove the toggle state altogether). Set up layout container structure.

  ```jsx
  // In src/App.jsx
  import React, { useState } from 'react';
  import { AnimatePresence } from 'framer-motion';
  import { Navbar } from './components/Navbar';
  import { HeroSection } from './components/HeroSection';
  import { EditorialGrid } from './components/EditorialGrid';
  import { CartDrawer } from './components/CartDrawer';
  import { CheckoutAnimation } from './components/CheckoutAnimation';
  import { Mascot } from './components/Mascot';
  import { DriftingPages } from './components/DriftingPages';

  // Make sure we export App
  ```

- [ ] **Step 3: Commit**
  ```bash
  git rm tamaam-prototype/src/components/HeroIntro.jsx
  git add tamaam-prototype/src/App.jsx
  git commit -m "feat: remove HeroIntro and prepare main App layout"
  ```

---

### Task 3: Background Video Hero Section

**Files:**
- Create: `tamaam-prototype/src/components/HeroSection.jsx`
- Modify: `tamaam-prototype/src/App.jsx`

- [ ] **Step 1: Create HeroSection component**
  Construct the inline hero block that loops `A_fast_paced_dynamic_D_moti.mp4` muted with no overlay control buttons, displaying luxurious serif typography.

  ```jsx
  import React from 'react';
  import { motion } from 'framer-motion';

  export function HeroSection({ onExploreClick }) {
    return (
      <section className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center border-b border-[var(--color-border-hairline)]">
        {/* Background Video Loop */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-[1.02] filter brightness-[0.4]"
            src="/A_fast_paced_dynamic_D_moti.mp4"
          />
          {/* Velvet Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0C]/20 via-[#0A0A0C]/70 to-[#0A0A0C] z-10" />
        </div>

        {/* Editorial Text Overlay */}
        <div className="relative z-20 text-center max-w-4xl px-6 flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 0.6, y: 0 }}
            transition={{ duration: 1 }}
            className="font-sans text-xs uppercase tracking-[0.4em] text-[var(--color-accent)] mb-4"
          >
            Curated Pakistani Literary Archives
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="font-serif text-6xl md:text-8xl text-[var(--color-text-primary)] font-light leading-none mb-6 italic"
          >
            Tamaam
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-serif text-lg md:text-xl text-[var(--color-text-secondary)] italic max-w-xl mb-10 leading-relaxed font-light"
          >
            A cinematic gateway to the subcontinent's most treasured prints and intellectual collections.
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={onExploreClick}
            className="px-8 py-4 border border-[var(--color-accent)] text-[var(--color-accent)] font-sans text-xs uppercase tracking-[0.2em] hover:bg-[var(--color-accent)] hover:text-[#0A0A0C] transition-all duration-300 font-semibold"
          >
            Explore Library
          </motion.button>
        </div>
      </section>
    );
  }
  ```

- [ ] **Step 2: Render in App.jsx**
  Render `<HeroSection>` below `<Navbar>` in `src/App.jsx`.

- [ ] **Step 3: Commit**
  ```bash
  git add tamaam-prototype/src/components/HeroSection.jsx tamaam-prototype/src/App.jsx
  git commit -m "feat: implement looping video HeroSection with editorial typography"
  ```

---

### Task 4: Staggered Editorial Book Grid & Product Cards

**Files:**
- Modify: `tamaam-prototype/src/components/EditorialGrid.jsx`
- Modify: `tamaam-prototype/src/components/ProductCard.jsx`

- [ ] **Step 1: Rework EditorialGrid layout to be asymmetric**
  Modify columns to create staggered alignments and thin-line borders separating categories.

- [ ] **Step 2: Rework ProductCard with paper-peel corner hover animation**
  Implement an elegant book cover presentation with a simulated paper-curl corner in the bottom-right.

  ```jsx
  // Paper corner SVG overlay in ProductCard.jsx
  <div className="absolute bottom-2 right-2 w-6 h-6 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
    <svg className="w-full h-full transform rotate-90" viewBox="0 0 24 24" fill="none">
      <path d="M0 0 L24 24 L24 0 Z" fill="var(--color-surface)" />
      <path d="M0 0 L24 24" stroke="var(--color-accent)" strokeWidth="1" />
    </svg>
  </div>
  ```

- [ ] **Step 3: Commit**
  ```bash
  git add tamaam-prototype/src/components/EditorialGrid.jsx tamaam-prototype/src/components/ProductCard.jsx
  git commit -m "feat: build staggered editorial catalog with paper-peel hover effect"
  ```

---

### Task 5: Drifting Book Leaves Animation

**Files:**
- Create: `tamaam-prototype/src/components/DriftingPages.jsx`
- Modify: `tamaam-prototype/src/App.jsx`

- [ ] **Step 1: Implement DriftingPages background canvas**
  Create floating, falling translucent paper page SVGs that drift across the screen margins.

  ```jsx
  import React from 'react';
  import { motion } from 'framer-motion';

  export function DriftingPages() {
    const pages = Array.from({ length: 6 });
    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none opacity-[0.15]">
        {pages.map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-12 h-16 border border-[var(--color-text-secondary)] rounded-sm bg-[#0A0A0C]"
            initial={{ 
              x: `${Math.random() * 100}vw`, 
              y: '-10vh', 
              rotate: Math.random() * 360,
              opacity: 0 
            }}
            animate={{ 
              y: '110vh', 
              rotate: [0, 180, 360],
              opacity: [0, 1, 1, 0] 
            }}
            transition={{ 
              duration: 15 + Math.random() * 10, 
              repeat: Infinity, 
              delay: i * 4,
              ease: "linear" 
            }}
          >
            {/* Draw fine horizontal lines simulating book text */}
            <div className="w-4/5 h-[1px] bg-[var(--color-text-secondary)]/30 mx-auto mt-2" />
            <div className="w-3/4 h-[1px] bg-[var(--color-text-secondary)]/30 mx-auto mt-1" />
            <div className="w-4/5 h-[1px] bg-[var(--color-text-secondary)]/30 mx-auto mt-1" />
          </motion.div>
        ))}
      </div>
    );
  }
  ```

- [ ] **Step 2: Commit**
  ```bash
  git add tamaam-prototype/src/components/DriftingPages.jsx
  git commit -m "feat: add drifting background book pages animation"
  ```

---

### Task 6: Pixel Art Ali Bhai Mascot

**Files:**
- Modify: `tamaam-prototype/src/components/Mascot.jsx`
- Modify: `tamaam-prototype/src/components/Mascot.test.jsx`

- [ ] **Step 1: Rework Mascot with Ali Bhai Pixel Art SVG**
  Create the SVG for Ali Bhai (round glasses, pixel-styled beard, holding a golden book or tea cup) and coordinate speech bubbles.

- [ ] **Step 2: Implement scroll checkpoints**
  Add scroll position event listeners inside the Mascot component to dynamically trigger remarks when reaching coordinates.

- [ ] **Step 3: Commit**
  ```bash
  git add tamaam-prototype/src/components/Mascot.jsx tamaam-prototype/src/components/Mascot.test.jsx
  git commit -m "feat: replace book mascot with pixel art Ali Bhai scroll character"
  ```

---

### Task 7: Refine Cart Drawer & Checkout Flow

**Files:**
- Modify: `tamaam-prototype/src/components/CartDrawer.jsx`
- Modify: `tamaam-prototype/src/components/CheckoutAnimation.jsx`

- [ ] **Step 1: Align components with Velvet Gold theme**
  Rework active styles, checkout truck visual, and cart list styling to match the luxury gold and charcoal tokens.

- [ ] **Step 2: Run all tests to verify green state**
  Run `npx vitest run` to ensure Mascot and checkout transitions don't break existing tests.

- [ ] **Step 3: Commit**
  ```bash
  git add tamaam-prototype/src/components/CartDrawer.jsx tamaam-prototype/src/components/CheckoutAnimation.jsx
  git commit -m "feat: style CartDrawer and CheckoutAnimation with Velvet Gold theme"
  ```
