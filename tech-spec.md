# UGCHub Landing Page — Technical Specification

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.0.0 | UI framework |
| react-dom | ^19.0.0 | React DOM renderer |
| vite | ^6.0.0 | Build tool / dev server |
| @vitejs/plugin-react | ^4.4.0 | Vite React plugin |
| typescript | ^5.7.0 | Type checking |
| tailwindcss | ^4.0.0 | Utility CSS |
| @tailwindcss/vite | ^4.0.0 | Tailwind Vite integration |
| gsap | ^3.12.0 | Core animation engine + ScrollTrigger plugin |
| lenis | ^1.2.0 | Smooth scroll |
| geist | ^1.3.0 | Geist Sans + Geist Mono font families |
| lucide-react | ^0.470.0 | Icon library (check, rocket, search, image, star, map-pin, clock, play, arrow-right) |

---

## Component Inventory

### Layout

| Component | Source | Notes |
|-----------|--------|-------|
| Navbar | Custom | Fixed top bar. Scroll-aware: background opacity 0.9 → 0.98 after 100px scroll. Uses Lenis scroll data or scroll listener. |
| Footer | Custom | 4-column grid + bottom bar. |

### Sections

| Component | Source | Notes |
|-----------|--------|-------|
| HeroSection | Custom | Contains BlobBackground SVG + HeroContent overlay. |
| Partners | Custom | Logo row with 6 monochrome brand logos. |
| HowItWorks | Custom | 3-column card grid with numbered steps. |
| CreatorShowcase | Custom | Horizontal scroll-snap container with 4 creator cards. |
| Features | Custom | 2-column layout: feature list left, dashboard mockup right. |
| SocialFeedPreview | Custom | 3-column grid of social post preview cards. |
| Pricing | Custom | 3-column pricing cards. Center card highlighted. |
| CTABanner | Custom | Full-width gradient banner. |

### Reusable Components

| Component | Source | Used By |
|-----------|--------|---------|
| BlobBackground | Custom (SVG) | HeroSection — SVG container with 5 animated circles + goo filter. |
| CreatorCard | Custom | CreatorShowcase — profile card with avatar, stats, tags, price. |
| PricingCard | Custom | Pricing — 3 variants (default, highlighted, custom price). |
| PostCard | Custom | SocialFeedPreview — social feed post preview. |
| FeatureItem | Custom | Features — icon circle + H3 + body text row. |
| StepCard | Custom | HowItWorks — number + icon + H3 + body. |

---

## Animation Implementation

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Gooey blob movement (5 circles, random organic drift) | GSAP | `gsap.to()` with `"random()"` strings for x/y, `sine.inOut`, `repeat: -1`, `yoyo: true`. Per-blob random duration (8-14s) and delay (0-4s). | Medium |
| Hero entrance sequence (label → headline → body → CTA → avatars) | GSAP | Timeline with `gsap.timeline()`. Sequential fade + translateY with stagger on headline lines. | Low |
| Section entrance fade+translate | GSAP ScrollTrigger | Reusable pattern: `gsap.from(el, { y: 30-40, opacity: 0, ... })` with ScrollTrigger `start: "top 80%"`. Applied to all sections. | Low |
| Partners logo entrance | GSAP ScrollTrigger | Fade + translateY(10px), triggered at 10% intersection. | Low |
| Creator cards slide-up stagger | GSAP ScrollTrigger | `gsap.from(cards, { y: 60, opacity: 0, stagger: 0.15 })`, start "top 80%". | Low |
| Features columns slide-in (left/right) | GSAP ScrollTrigger | Left column from x: -30, right from x: 30, 0.2s delay. | Low |
| Social post cards scale-in stagger | GSAP ScrollTrigger | `gsap.from(cards, { scale: 0.95, opacity: 0, stagger: 0.15 })`. | Low |
| Pricing cards rise stagger | GSAP ScrollTrigger | `gsap.from(cards, { y: 50, opacity: 0, stagger: 0.2 })`, 0.9s duration. | Low |
| CTA banner fade-in | GSAP ScrollTrigger | Fade + translateY(30px), start "top 80%". | Low |
| Navbar background transition | CSS transition | `transition: background 0.3s` + scroll listener toggling class at 100px. | Low |
| Smooth scroll | Lenis | Global Lenis instance, integrated with GSAP ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)`. | Low |

---

## State & Logic

### Scroll-Triggered Navbar Opacity
Navbar switches from `bg-opacity-90` to `bg-opacity-98` after 100px scroll. Implemented with a scroll event listener (throttled) or Lenis scroll callback. Use CSS transition for smooth visual change.

### Horizontal Scroll Container (CreatorShowcase)
Native CSS `scroll-snap-type: x mandatory` with `overflow-x: auto`. No JS library needed. Each card has `scroll-snap-align: start`. Hide scrollbar via CSS for clean look.

### Reduced Motion Fallback
When `prefers-reduced-motion: reduce` is active:
- Disable all GSAP animations (check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` before initializing)
- Blob animation: show static gradient background instead of moving blobs
- Entrance animations: show elements immediately in final state

---

## Other Key Decisions

### SVG Gooey Filter Architecture
The SVG with filter definition is rendered as an inline React component inside HeroSection. The 5 `<circle>` elements are separate DOM nodes targeted by GSAP. The filter uses the exact feGaussianBlur → feColorMatrix → feComposite chain specified in design.md. The SVG container is `position: absolute; inset: 0` within the relative hero section.

### Font Loading
Import `geist/font/sans` and `geist/font/mono` at the app entry point. Apply Geist Sans as the global font family, Geist Mono for labels/captions.

### Image Assets
All 10 images listed in design.md are generated via AI image generation and placed in `/public/assets/`. Creator photos and avatars use consistent neutral-background professional headshot style.

### No shadcn/ui Components
This project is a marketing landing page with fully custom components per design. No shadcn/ui primitives are needed — all components are custom-built with Tailwind CSS.
