---
name: performance-priority
description: User demands max GSAP/animation performance with zero jank on older/low-end devices, while keeping the luxury look and identical animations
metadata:
  type: project
---

For this pizzeria site the user repeatedly insists animations must never lag on older / low-end devices, but the luxury "powerful & professional" feel and the exact animations must stay the same. Optimize aggressively but do not remove or visibly alter effects.

**Why:** Their explicit priority is "optimizovan na maximum" — a site that bugs on an older device is unacceptable to them.

**How to apply:**
- Looping GSAP animations (marquees, car wheels/speed-lines, rotating pizzas, hero steam/float) are created `paused: true` and gated by `pauseOffscreen()` in [src/lib/animation.ts](../src/lib/animation.ts) so they never run off-screen. Reuse this helper for any new loop.
- `registerGsap()` sets `ScrollTrigger.config({ ignoreMobileResize: true })` — keep it; it kills mobile URL-bar resize jank.
- First-visit Preloader ([src/components/layout/Preloader.tsx](../src/components/layout/Preloader.tsx)) + `LoadingProvider` `ready` flag gate the Hero intro and Lenis start; nothing animates until `window.load`. Shown once per session via `sessionStorage`.
- Lenis tuned for a weighted luxury glide: `lerp: 0.09`, `wheelMultiplier: 0.9`, native touch.
- Biggest non-GSAP wins: dropped full-screen `mix-blend-mode` film grain on `(pointer: coarse)`, reduced Navbar `backdrop-blur-xl`→`.nav-blur` (none on touch), and `transition-all`→`transition-colors` to stop animating padding. Prefer `transform`/`opacity` (GPU-composited) over `filter: blur`/`backdrop-filter`/`mix-blend` on anything that changes during scroll.
- Full `prefers-reduced-motion` support (GSAP loops skipped + CSS guard).
