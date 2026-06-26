# Axiom AI | Premium AI-Powered Data Automation Platform

Axiom AI is a production-ready, ultra-premium AI SaaS landing page built for high-end engineering products. This platform is designed to look and feel like elite products such as Vercel, Linear, Stripe, and Apple.

---

## 🛠 Tech Stack & Design Architecture

- **Framework**: Next.js 15 (App Router, Strict TypeScript)
- **Styling**: Tailwind CSS v4 & Native CSS Utility classes
- **Motion**: Web Animations API (WAAPI) & Native CSS keyframes (Strictly **zero** runtime animation libraries for maximum performance)
- **Aesthetic**: Matte Dark Background (`#172B36`), fine engineering grid structures, thin slate borders, glowing accents, and glassmorphism.
- **Typography**: `JetBrains Mono` (Headings) and `Inter` (Body).

---

## 💎 Premium Hackathon Features Included

### 1. Dynamic Regional Pricing Engine (`/pricing-engine/engine.ts`)
- Pre-calculates plan rates for **Starter**, **Professional**, and **Enterprise** tiers dynamically.
- Support for **USD**, **INR**, and **EUR** with built-in **Purchasing Power Parity (PPP)** multipliers.
- Integrates a **20% annual billing discount** dynamically.
- Utilizes React's `useMemo` and memoized sub-components to prevent any unnecessary DOM re-renders on selection changes.

### 2. Bento Grid to Accordion Fluid Resizing (`/components/FeatureShowcase.tsx`)
- On Desktop: Renders an interactive, hover-reactive **Bento Grid**.
- On Mobile: Automatically converts into a keyboard-accessible **Accordion**.
- **Synchronized State**: State is preserved across screen size changes. If you select a feature in the Bento Grid and resize the window to mobile, the corresponding Accordion automatically opens.

### 3. SVG Ingestion Stream & Pipeline Simulation (`/components/AISolution.tsx`)
- Fully interactive inline SVG architecture diagram displaying database sources, central AI processing cores, and cloud storage targets.
- SVG flows change dynamically depending on the selected step, animating dash-offsets using pure CSS transitions.

### 4. Zero-Dependency Animation Framework (`/animations/waapi.ts`)
- Leverages the modern browser **Web Animations API (WAAPI)**.
- Staggered load sequences and card scale hovers are managed via React refs, achieving Framer-Motion-like fidelity with **0 KB** additional JavaScript weight.

### 5. Web Accessibility & SEO (`/seo/metadata.ts`, `/app/robots.ts`)
- Target Lighthouse: **Performance 95+, Accessibility 100, SEO 100, Best Practices 100**.
- Complete keyboard focus visible support on all interactive nodes.
- Semantic HTML structure (`header`, `nav`, `main`, `section`, `article`, `footer`, `table`).
- Embedded **JSON-LD Schema** markup for SaaS products.

---

## 🚀 Running Locally

Initialize the Next.js development server:

```bash
npm run dev
```

Build and validate the production package:

```bash
npm run build
```
