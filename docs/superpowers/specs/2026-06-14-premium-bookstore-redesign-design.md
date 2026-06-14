# Spec: Tamaam.pk Premium Bookstore Redesign

## 1. Goal & Vision
The objective is to overhaul the Tamaam.pk prototype into a high-end, immersive e-commerce bookstore. We aim for an "award-winning" digital experience that treats books like premium artifacts rather than generic items. 

Key visual pillars:
*   **Velvet Nocturne Aesthetic:** Cinematic obsidian tones, gold/amber glowing micro-highlights, editorial typography.
*   **Tactile Ink & Gold Minimalist UI:** Purge all generic "glassmorphism" (AI slop) in favor of solid matte surfaces, razor-sharp hair-thin gold and charcoal borders, and structured editorial divisions (simulating a premium physical publication layout).
*   **Immersive Video Hero:** Fullscreen video entrance using the provided video `docs/vid/A_fast_paced_dynamic_D_moti.mp4`, blending into the main shop.
*   **Animated Mascot ("Kitaabi"):** A custom scroll-aware, emotional SVG mascot that guides the user and breaks the fourth wall with witty Urdu/English remarks.

---

## 2. Design System & Style Tokens

### Color Palette
*   `--color-background`: `#09090b` (Deep Matte Obsidian - solid velvet texture)
*   `--color-surface`: `#131316` (Solid Ink Charcoal - matte surface, no transparency)
*   `--color-surface-hover`: `#1c1c20` (Elevated Matte Charcoal)
*   `--color-accent`: `#c2410c` (Electric Amber)
*   `--color-gold`: `#d97706` (Warm Muted Gold - tactile gold embossing)
*   `--color-text-primary`: `#f4f4f5` (Warm Ivory)
*   `--color-text-secondary`: `#a1a1aa` (Muted Bronze/Pewter)
*   `--color-border-hairline`: `rgba(255, 255, 255, 0.07)` (Ultra-sharp solid thin lines)
*   `--color-border-gold`: `rgba(217, 119, 6, 0.2)`

### Typography
*   `font-serif`: `Playfair Display`, serif (sophisticated, high-editorial titles)
*   `font-sans`: `Space Grotesk`, sans-serif (clean, geometric interface text, prices, and buttons)

### Visual Effects
*   **Editorial Borders:** Instead of blur effects, the site will use clean, solid grid dividers (like a newspaper or premium catalog).
*   **Film Grain Overlay:** A persistent, extremely subtle CSS noise texture overlay to create a tactile paper feel.
*   **Shadow Depth:** Soft, heavy solid shadows rather than glow effects to make cards feel like tangible books.

---

## 3. Component Architecture & Interactions

```mermaid
graph TD
  App[App.jsx] --> HeroIntro[components/HeroIntro.jsx]
  App --> Navbar[components/Navbar.jsx]
  App --> EditorialGrid[components/EditorialGrid.jsx]
  App --> Mascot[components/Mascot.jsx]
  App --> CartDrawer[components/CartDrawer.jsx]
  EditorialGrid --> ProductCard[components/ProductCard.jsx]
```

### 3.1 HeroIntro (`components/HeroIntro.jsx`)
*   **Functionality:** Fullscreen video player playing `docs/vid/A_fast_paced_dynamic_D_moti.mp4`.
*   **Interactions:** 
    *   Plays inline, muted, with autoplay.
    *   Features a solid layout transition—the video slides open from the center like theater curtains once finished or skipped.
    *   A skip button in the bottom-right corner styled like a book index tab.
    *   Upon completion or skipping, fades out with a custom sliding split transition.

### 3.2 Mascot (`components/Mascot.jsx`)
*   **Visual Structure:** Inline vector SVG of "Kitaabi" (a book with round glasses, expressive eyes, a bookmark tongue, and floating pages).
*   **Scroll Tracking:** Rather than tracking mouse movements, the mascot listens to window scroll percentage. As the user scrolls down, the mascot rotates and pivots its eyes/body downwards, looking at the content the user is reading.
*   **States & Dialogue:**
    *   `idle`: Gentlest hover/float animation. Witty text bubble appears occasionally.
    *   `add_to_cart`: Kitaabi does a celebratory spin, eyes turn to hearts, and speaks a comical line.
    *   `hover_product`: Kitaabi peeks over its glasses, looking interested.
    *   `checkout`: Kitaabi holds a miniature gold coin or coin bag, saying: *"Paisa phenk, tamaasha dekh!"*
*   **Sample Quotes:**
    *   *Add Self-Help:* *"Ah, another self-help book. Let me know if you actually finish this one."*
    *   *Add Business:* *"Trying to become a billionaire by next Tuesday? Respect."*
    *   *Add Book Deals:* *"Oho, looking for deals? Wholesale prices for retail dreams!"*
    *   *Add Fiction:* *"Escaping reality again? Don't worry, your secrets are safe with me."*

### 3.3 Navbar (`components/Navbar.jsx`)
*   **Visual:** Solid Matte Black bar with an ultra-thin gold divider line at the bottom.
*   **Cart Actions:** Clicking the cart button slides open the `CartDrawer`.

### 3.4 EditorialGrid (`components/EditorialGrid.jsx`)
*   **Functionality:** Displays the real scraped products from `src/data.json`.
*   **Layout:** Staggered, masonry-like editorial grid. Includes custom section headers.
*   **Animations:** Smooth reveal animations using Framer Motion when scrolling into view.

### 3.5 ProductCard (`components/ProductCard.jsx`)
*   **Visuals:** Premium border frame. Floating book cover that casts dynamic colored glows based on the primary color of the book cover.
*   **Interactions:** Hovering scales the book cover and moves it up (`y: -8`). Reveals a luxury gold-accented "Add to Cart" button.

### 3.6 CartDrawer (`components/CartDrawer.jsx`)
*   **Visuals:** Solid Matte Charcoal side panel (`w-96` on desktop) with thin gold border on the left side.
*   **Features:** List of cart items, custom count adjusters, item removal, and a glowing "Place Order (Cash on Delivery)" button.

---

## 4. Implementation Phase Order

1.  **Phase 1: Styles & Assets Configuration**
    *   Establish updated Tailwind variables in `index.css`.
    *   Import proper Playfair Display and Space Grotesk fonts.
2.  **Phase 2: Mascot Vector Design & Animation**
    *   Code the `Kitaabi` SVG component.
    *   Set up Framer Motion states for scrolling tracking, idling, and reaction triggers.
    *   Write the dialog picker engine with Urdu/English jokes.
3.  **Phase 3: Hero Intro Video Implementation**
    *   Embed the local MP4 video file.
    *   Coordinate the fading exit animations.
4.  **Phase 4: Storefront & Cart Renovation**
    *   Redesign `Navbar` and create `CartDrawer`.
    *   Update `EditorialGrid` and `ProductCard` to implement premium layouts, hover glows, and real product data from `src/data.json`.
5.  **Phase 5: Visual Polishing & Polish Review**
    *   Add overlay background noise, subtle gold particle dust, and smooth page transition animations.
