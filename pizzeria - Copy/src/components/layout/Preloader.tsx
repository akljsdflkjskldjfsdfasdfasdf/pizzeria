"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/animation";

/**
 * First-visit loading screen. It locks scrolling, shows a luxe brand animation
 * while the page (images, fonts) loads, then lifts away like a curtain — and
 * only at that moment does it call `onReveal()` so the Hero choreography starts
 * on a fully-loaded, jank-free page. Shown once per browser session.
 */
export default function Preloader({ onReveal }: { onReveal: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      // Already shown this session → skip straight to the site.
      let seen = false;
      try {
        seen = sessionStorage.getItem("rosso:loaded") === "1";
      } catch {
        /* sessionStorage can throw in private mode — just show the loader */
      }
      if (seen) {
        el.style.display = "none";
        onReveal();
        return;
      }

      const reduced = prefersReducedMotion();
      document.documentElement.classList.add("is-loading");
      window.scrollTo(0, 0);

      const progress = { v: 0 };
      const render = () => {
        if (barRef.current)
          barRef.current.style.transform = `scaleX(${progress.v / 100})`;
        if (numRef.current)
          numRef.current.textContent = String(Math.round(progress.v));
      };

      // Crawl toward 90% so the bar feels alive while assets stream in.
      const crawl = gsap.to(progress, {
        v: 90,
        duration: reduced ? 0.4 : 2.4,
        ease: "power1.out",
        onUpdate: render,
      });

      const start = performance.now();
      const minVisible = reduced ? 200 : 1100;
      let done = false;

      const reveal = () => {
        if (done) return;
        done = true;
        try {
          sessionStorage.setItem("rosso:loaded", "1");
        } catch {
          /* ignore */
        }
        crawl.kill();

        const tl = gsap.timeline({
          onComplete: () => {
            if (el) el.style.display = "none";
          },
        });
        tl.to(progress, {
          v: 100,
          duration: 0.35,
          ease: "power2.out",
          onUpdate: render,
        });
        // Hand off to the page the instant the curtain begins to lift, so the
        // Hero animates in behind the rising panel.
        tl.add(() => {
          document.documentElement.classList.remove("is-loading");
          onReveal();
        });
        tl.to(
          ".pl-content",
          { opacity: 0, y: -12, duration: reduced ? 0.2 : 0.5, ease: "power2.out" },
          "<",
        );
        tl.to(
          el,
          { yPercent: -100, duration: reduced ? 0.25 : 0.9, ease: "power4.inOut" },
          reduced ? "<" : "-=0.15",
        );
      };

      const finish = () => {
        const wait = Math.max(0, minVisible - (performance.now() - start));
        gsap.delayedCall(wait / 1000, reveal);
      };

      if (document.readyState === "complete") finish();
      else window.addEventListener("load", finish, { once: true });
      // Safety net: never trap the user if `load` never fires (a stalled image).
      const safety = window.setTimeout(finish, 7000);

      return () => {
        window.removeEventListener("load", finish);
        clearTimeout(safety);
        document.documentElement.classList.remove("is-loading");
      };
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[100000] flex items-center justify-center bg-charcoal"
      aria-hidden
    >
      <div className="pl-content flex flex-col items-center gap-7 px-6">
        {/* Spinning plate ring around a gold monogram */}
        <div className="relative grid h-24 w-24 place-items-center">
          <span className="plate-ring absolute inset-0 rounded-full animate-[spin_1.4s_linear_infinite]" />
          <span className="font-display text-4xl text-gradient-gold leading-none">R</span>
        </div>

        <div className="text-center">
          <p className="font-display text-2xl tracking-tight text-cream">
            Rosso<span className="text-tomato">.</span>
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.4em] text-cream-dim">
            Mille Miglia
          </p>
          <span className="mx-auto mt-3 block h-[3px] w-20 rounded-full tricolore" />
        </div>

        {/* Progress */}
        <div className="mt-1 flex w-56 items-center gap-3">
          <span className="relative h-px flex-1 overflow-hidden bg-charcoal-line">
            <span
              ref={barRef}
              className="absolute inset-0 origin-left bg-linear-to-r from-gold to-tomato"
              style={{ transform: "scaleX(0)" }}
            />
          </span>
          <span
            ref={numRef}
            className="w-8 text-right font-display text-xs tabular-nums text-cream-dim"
          >
            0
          </span>
        </div>
      </div>
    </div>
  );
}
