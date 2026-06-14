# Spec: Tamaam.pk Premium Bookstore Redesign

## 1. Goal & Vision
Overhaul the Tamaam.pk store to shed any generic, cookie-cutter "AI slop" or template-like feel. This is a premium digital bookstore designed as an editorial showcase ("Velvet Parchment" theme). 

Key visual and interactive updates:
*   **Background Loop Hero**: Completely remove the standalone curtain gate / entry video intro. Place the video (`docs/vid/A_fast_paced_dynamic_D_moti.mp4`) as an autoplaying, looping background inside the main Hero section, fully muted with no sound controls, overlaid with a premium gradient.
*   **Mascot (Ali Bhai)**: Replace the book mascot ("Kitaabi") with a retro pixel-art mascot representing the store owner, Ali Bhai (with glasses, beard, holding a cup of tea/book). The mascot docks at the bottom-right and moves, waves, or reacts at specific scroll/interaction checkpoints.
*   **Paper Animations**: Integrate a paper-peel (corner curl) hover animation on product cards and a subtle background effect of floating/drifting pages.
*   **High-End Typography & Color Palette**: Move completely away from system defaults or standard `Space Grotesk`. Pair a classic serif (`Cormorant Garamond`) with a luxurious geometric sans-serif (`Plus Jakarta Sans`) on a matte velvet canvas.

---

## 2. Design System & Style Tokens

### Color Palette ("Velvet Parchment")
*   `--color-background`: `#0A0A0C` (Matte Ink Black - textured solid velvet)
*   `--color-surface`: `#141418` (Warm Linen Charcoal - solid card backgrounds)
*   `--color-surface-hover`: `#1C1C22` (Elevated Matte Charcoal)
*   `--color-accent`: `#D4AF37` (Brushed Antique Gold - CTAs, highlight borders, prices)
*   `--color-accent-hover`: `#B3922E` (Deep Gold)
*   `--color-text-primary`: `#F4F4F6` (Alabaster White)
*   `--color-text-secondary`: `#9E9EA8` (Muted Cashmere Gray)
*   `--color-border-hairline`: `rgba(197, 168, 128, 0.15)` (Fine gold-tinted hairline boundaries)

### Typography
*   `font-serif`: `Cormorant Garamond`, serif (literary headings, titles, category callouts)
*   `font-sans`: `Plus Jakarta Sans`, sans-serif (interface buttons, navigation, product titles, prices)

### Visual Effects
*   **Film Grain Overlay**: Subtle SVG-based CSS noise texture overlay for a physical paper texture.
*   **Solid Editorial Divides**: Grid layouts bordered by 1px solid antique gold hairline strokes. No drop-shadow glow or generic blur overlays.

---

## 3. Component Structure & Actions

### 3.1 Hero Section (`components/HeroSection.jsx`)
*   **Role**: Replace the intro gate. Located directly at the top of the main screen.
*   **Structure**: 
    - Full-bleed background video container running `A_fast_paced_dynamic_D_moti.mp4`.
    - Always muted, autoplaying, looping, no sound/mute toggles.
    - Soft dark gradient overlay (`to-bottom`, from `rgba(10, 10, 12, 0.4)` to solid `#0A0A0C`) for readability.
    - Centered typography: Title *"TAMAAM"* in large `Cormorant Garamond` serif and a premium CTA button *"Explore Collection"* to scroll to the catalog.

### 3.2 Mascot (`components/Mascot.jsx`)
*   **Visual Representation**: Custom pixel-art SVG character of Ali Bhai (glasses, beard, book/tea cup).
*   **Checkpoint Triggers**:
    1.  **Landing/Hero Scroll Checkpoint**: Ali Bhai waves and displays speech bubble: *"Assalam-o-Alaikum! Welcome to my library. Let me know if you need help finding anything!"*
    2.  **Category Filter Checkpoint**: When scrolling to or clicking a category filter, he pops up: *"Aha! Deep reading is a fine choice."*
    3.  **Cart Interactions**: Performs a joyful pixel-hop animation when an item is added to the cart: *"Oho! Excellent taste. That one is a masterpiece."*
    4.  **Checkout Phase**: Wears a retro shipping cap: *"Delivery on its way! Direct from my personal library."*

### 3.3 Product Catalog & Staggered Cards (`components/EditorialGrid.jsx` & `components/ProductCard.jsx`)
*   **Asymmetric Layout**: Alternating vertical heights/staggering for an editorial magazine layout.
*   **Hover Page-Peel**: CSS/SVG hover effect simulating a curling paper corner in the bottom-right of the book card.
*   **Drifting Leaves**: A background canvas rendering slowly drifting, semi-transparent book page SVGs that float downwards as the user scrolls.

---

## 4. Implementation Plan

1.  **Update Theme CSS**: Update `src/index.css` to configure Cormorant Garamond, Plus Jakarta Sans, Velvet Parchment CSS variables, and remove Space Grotesk.
2.  **Rework App.jsx**: Remove `HeroIntro.jsx` completely. Embed the looping background video inside a revised Hero header section.
3.  **Create Ali Bhai Pixel Mascot**: Redesign `Mascot.jsx` to render the SVG pixel art character and implement scroll-depth + action speech bubbles.
4.  **Polish Layout & Animations**: Redesign navigation, cards with the page-peel hover transition, and write a light background component for drifting pages.
