# Design Specification: Tamaam.pk Cinematic Upgrades & Mascot Alignment

**Date**: 2026-06-14  
**Status**: Approved  

---

## 1. Executive Summary
This document specifies the high-end editorial updates to Tamaam.pk storefront prototype. The goals are:
1. Re-aligning the floating interactive mascot (`Mascot.jsx`) to exactly replicate the official "Ali Bhai" brand logo portrait (no glasses, thick arched brows, beard, dark blue blazer over navy kurta) while drinking a hot cup of chai with active steam animations.
2. Implementing a 3D Hover tilt interaction for book items (`ProductCard.jsx`) to simulate real physical book depth.
3. Adding a **Book Quality Showcase** component (`BookQualityShowcase.jsx`) to visually demonstrate the premium print craftsmanship (imported cream paper, thread-stitched flat lay) over low-cost competitors.

---

## 2. Mascot Overhaul (Ali Bhai)
* **Visual Styling**:
  * Body shape changed to a chest-up portrait (as seen in logo) instead of a circular head bubble.
  * Wearing a deep charcoal/navy blazer with lapel details and a gold pin/inner highlight.
  * Wearing a mandarin-collar dark blue kurta inside with traditional buttons.
  * Head details: comb-over dark hair styled to the side, thick black arched eyebrows, clean upper lip, full dark beard connecting to sideburns.
  * Hands & Cup: Left arm raised, holding a traditional Pakistani cutting-chai glass filled with amber-brown tea.
* **Animations**:
  * Idle: Gentle breathing/bobbing motion.
  * Steam: Dual gold wave lines drifting upwards from the chai glass via continuous CSS keyframes.
* **Dialogues**:
  * Retained the smart scroll-zone aware dialogues and action-triggered remarks (e.g. cart insertions).

---

## 3. 3D Hover Book Tilt (`ProductCard.jsx`)
* **3D Mechanics**:
  * Perspective base container (`perspective: 1000px`).
  * Mouse movement calculates offsets relative to the card's center (`rotateX` and `rotateY` mapping to cursor offsets).
  * A custom transform style is applied to the book cover image dynamically.
  * Shadow offset shifts in the opposite direction of the hover to simulate physical altitude.
  * A simulated cream paper edge thickness is rendered on the side of the card when tilted to represent the pages.

---

## 4. Book Quality Showcase (`BookQualityShowcase.jsx`)
* **Layout**:
  * Full-width split layout with a luxurious, warm velvet/parchment background.
  * Left Column: Rich editorial headers, value propositions (imported paper, thread binding, durable covers).
  * Right Column: Interactive book cross-section illustration.
* **Interactive Features**:
  * **Paper Comparison Slider**: A toggle to switch between "Standard White Copy Paper" (low-contrast blue-white tint with ink bleed) and "Premium Cream Book Paper" (warm ivory tint, high legibility, comfortable reading).
  * **Interactive Hotspots**: Three glowing gold spots showing:
    * *Hotspot 1 (Thread Binding)*: Highlighting flat-lay stitched signature binding.
    * *Hotspot 2 (Cream Ivory Paper)*: Details on imported wood-free cream 80gsm paper.
    * *Hotspot 3 (High-Density Print)*: Laser engraving detail.

---

## 5. Architecture & File Strategy
* **Mascot File**: Modify existing `src/components/Mascot.jsx`.
* **Product Card File**: Modify `src/components/ProductCard.jsx`.
* **Book Quality File**: Create `src/components/BookQualityShowcase.jsx`.
* **Orchestration**: Import and place `BookQualityShowcase` inside `src/App.jsx` right under the Best Deals section.
