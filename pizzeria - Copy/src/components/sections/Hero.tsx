"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import RotatingPizza from "@/components/ui/RotatingPizza";
import MagneticButton from "@/components/ui/MagneticButton";
import { useAppReady } from "@/components/providers/LoadingProvider";
import { isLowPowerDevice, pauseOffscreen, prefersReducedMotion } from "@/lib/animation";

// A whole top-down pizza on a dark surface — fills the rotating circle so no
// stray background shows.
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=85";

// Atmospheric background: a red Ferrari 458 on the road — clearly visible.
const HERO_BG =
  "https://4kwallpapers.com/images/wallpapers/ferrari-omologata-supercars-black-background-2020-5k-2560x2560-2783.jpg";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const steamRef = useRef<HTMLDivElement>(null);
  const ready = useAppReady();

  useGSAP(
    () => {
      // Nothing animates until the preloader has handed off a fully-loaded page.
      if (!ready) return;
      const reduced = prefersReducedMotion();

      // Cinematic reveal of the content (skipped under reduced motion, where the
      // elements simply stay in their final, visible state).
      if (!reduced) {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          delay: 0.2,
        });
        tl.from(".hero-sub", { y: 20, opacity: 0, duration: 1 })
          .from(
            ".hero-line",
            { yPercent: 115, duration: 1.25, stagger: 0.14, ease: "power4.out" },
            "-=0.3",
          )
          .from(
            ".hero-pizza",
            { scale: 0.5, opacity: 0, duration: 1.2, ease: "back.out(1.5)" },
            "-=0.7",
          )
          .from(".hero-year", { y: 16, opacity: 0, duration: 0.7 }, "-=0.8")
          .from(
            ".hero-cta",
            { y: 16, opacity: 0, stagger: 0.12, duration: 0.6 },
            "-=0.4",
          )
          .from(
            ".hero-tricolore",
            { scaleX: 0, duration: 0.7, ease: "power3.out" },
            "-=0.6",
          );
      }

      // Looping decoration — built paused and only run while the hero is in view
      // (saves frames/battery once you've scrolled past).
      const loops: gsap.core.Animation[] = [];

      if (!reduced) {
        // Very subtle float so it doesn't crowd the surrounding text.
        loops.push(
          gsap.to(".hero-pizza", {
            y: -6,
            duration: 4.5,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            paused: true,
          }),
        );

        if (steamRef.current) {
          // Same drifting steam everywhere — just fewer puffs on small / weak
          // devices (a centred subset, so it still reads as rising from the
          // middle of the pizza).
          const all = gsap.utils.toArray<HTMLElement>(".steam");
          const count =
            window.matchMedia("(max-width: 640px)").matches || isLowPowerDevice()
              ? 4
              : all.length;
          const startIdx = Math.floor((all.length - count) / 2);
          all.slice(startIdx, startIdx + count).forEach((p, i) => {
            loops.push(
              gsap.fromTo(
                p,
                { y: 0, x: 0, opacity: 0, scale: 0.6 },
                {
                  y: -130,
                  x: () => gsap.utils.random(-26, 26),
                  opacity: 0,
                  scale: 1.7,
                  duration: gsap.utils.random(2.6, 4),
                  repeat: -1,
                  delay: i * 0.5,
                  ease: "power1.out",
                  keyframes: { opacity: [0, 0.5, 0] },
                  paused: true,
                },
              ),
            );
          });
        }
      }

      pauseOffscreen(root.current, loops);

      // Slow parallax drift of the background car (scroll-driven → idle off-screen).
      gsap.to(".hero-bg", {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section
      ref={root}
      className="relative flex h-[100svh] min-h-[600px] items-center justify-center overflow-hidden pt-20 sm:pt-24"
    >
      {/* Background: 4K Ferrari. The image is square with a black background, so
          object-contain on mobile shows the WHOLE car (both headlights) and the
          letterbox blends into the dark theme; object-cover fills on desktop. */}
      <div className="hero-bg pointer-events-none absolute inset-0">
        <Image
          src={HERO_BG}
          alt=""
          fill
          priority
          sizes="100vw"
          quality={70}
          className="object-contain object-center opacity-50 sm:object-cover"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-charcoal/35" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(192,57,43,0.10),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_56%,#0d0d0d_100%)]" />
      <div className="pointer-events-none absolute inset-0 grain-soft" />
      {/* Tricolore racing stripes flush to the left & right edges */}
      <div className="tricolore-v pointer-events-none absolute inset-y-0 left-0 z-20 w-[6px] opacity-70" />
      <div className="tricolore-v pointer-events-none absolute inset-y-0 right-0 z-20 w-[6px] opacity-70" />

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center px-5 text-center [text-shadow:0_2px_24px_rgba(0,0,0,0.6)]">
        <p className="hero-sub section-label mb-3">
          Cucina Italiana · München · seit 1970
        </p>

        <h1 className="font-display leading-[0.82] tracking-tight text-cream">
          <span className="block overflow-hidden">
            <span className="hero-line inline-block text-[15vw] sm:text-[16vw] md:text-[128px]">
              ROSS<span className="text-gradient-gold">O</span>
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line mt-1 inline-block text-base tracking-[0.4em] text-gold-soft sm:text-2xl">
              MILLE MIGLIA
            </span>
          </span>
        </h1>
        <span className="hero-tricolore mx-auto mt-3 block h-1 w-24 rounded-full tricolore" />

        {/* Real spinning pizza with steam */}
        <div className="hero-pizza relative mt-5">
          <div
            ref={steamRef}
            className="pointer-events-none absolute left-1/2 top-1 z-20 -translate-x-1/2"
          >
            {Array.from({ length: 7 }).map((_, i) => (
              <span
                key={i}
                className="steam absolute block h-14 w-14 rounded-full bg-cream/20 blur-xl"
                style={{ left: `${(i - 3) * 20}px`, opacity: 0 }}
              />
            ))}
          </div>
          <RotatingPizza
            src={HERO_IMAGE}
            alt="Frisch gebackene Pizza"
            priority
            className="mx-auto w-[52vw] max-w-[210px] sm:max-w-[360px]"
          />
        </div>

        <p className="hero-year mt-5 max-w-md text-sm text-cream-dim sm:text-base">
          Wo Geschmack auf{" "}
          <span className="font-display italic text-gold-soft">Rennfieber</span>{" "}
          trifft.
        </p>

        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <MagneticButton
            href="/order"
            strength={0.5}
            className="rounded-full bg-linear-to-r from-gold to-tomato px-7 py-3.5 font-semibold text-charcoal shadow-lg shadow-tomato/20 hover:shadow-tomato/40"
          >
            <span className="hero-cta">Jetzt bestellen</span>
          </MagneticButton>
          <MagneticButton
            href="/menu"
            strength={0.5}
            className="rounded-full border border-cream/40 px-7 py-3.5 font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
          >
            <span className="hero-cta">Zur Speisekarte</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
