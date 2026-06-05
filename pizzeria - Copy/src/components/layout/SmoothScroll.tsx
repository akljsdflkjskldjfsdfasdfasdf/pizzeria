"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerGsap } from "@/lib/animation";
import { useAppReady } from "@/components/providers/LoadingProvider";

registerGsap();

/**
 * Wraps the app in a Lenis smooth-scroll instance and keeps GSAP ScrollTrigger
 * in sync. Scrolling stays parked until the preloader hands off (`ready`), and
 * resets to the top on every route change (Lenis keeps its own scroll value, so
 * without this a new page can open scrolled to the bottom).
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const ready = useAppReady();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      // `lerp` gives a weighted, glassy glide (more luxurious than a fixed
      // duration) while a sub-1 wheel multiplier keeps it calm, not twitchy.
      lerp: 0.09,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      // Leave touch scrolling native — it's smoother and lighter on phones than
      // JS-synced touch, which is where most "laggy on mobile" reports come from.
    });
    lenisRef.current = lenis;
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;

    // Stay parked until the preloader is done (avoids scrolling mid-load).
    if (!ready) lenis.stop();

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Smooth in-page anchor links (#id) through Lenis.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest('a[href*="#"]');
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const hash = href.includes("#") ? `#${href.split("#")[1]}` : "";
      const samePage = href.startsWith("#") || href.startsWith("/#");
      if (samePage && hash.length > 1 && document.querySelector(hash)) {
        e.preventDefault();
        lenis.scrollTo(hash, { offset: -80 });
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
      delete (window as Window & { __lenis?: Lenis }).__lenis;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Release the scroll lock once the preloader hands off, then recompute
  // triggers now that the real (loaded) layout is in place.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (ready) {
      lenis.start();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    } else {
      lenis.stop();
    }
  }, [ready]);

  // Reset to the top on navigation (unless the URL targets an anchor).
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash) return;
    const lenis = lenisRef.current;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    // After layout settles, recompute triggers.
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname]);

  return <>{children}</>;
}
