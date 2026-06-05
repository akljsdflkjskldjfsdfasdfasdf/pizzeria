"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { pauseOffscreen } from "@/lib/animation";

interface RotatingPizzaProps {
  src: string;
  alt: string;
  /** Sizing is controlled by the parent via className (e.g. w-[78vw] max-w-90). */
  className?: string;
  spin?: boolean;
  /** Seconds per full rotation. */
  speed?: number;
  /** Load eagerly (use only for the above-the-fold hero pizza). */
  priority?: boolean;
}

/**
 * A real pizza photo masked into a circle that rotates continuously, with a
 * decorative spinning "plate" ring, a warm glow, and a smooth crossfade when
 * the `src` changes. Fully responsive — it fills the width given by the parent
 * and stays square via aspect-ratio (no fixed pixel size that breaks on mobile).
 */
export default function RotatingPizza({
  src,
  alt,
  className = "",
  spin = true,
  speed = 36,
  priority = false,
}: RotatingPizzaProps) {
  const rootEl = useRef<HTMLDivElement>(null);
  const rotor = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const imgWrap = useRef<HTMLDivElement>(null);

  // Force a centred square crop so a whole, round pizza fills the circle
  // (landscape crops show only a slice).
  const squareSrc = src.includes("ar=1:1") ? src : `${src}&ar=1:1&crop=center`;

  useGSAP(
    () => {
      if (!spin) return;
      const loops: gsap.core.Animation[] = [];
      if (rotor.current)
        loops.push(
          gsap.to(rotor.current, { rotation: 360, duration: speed, ease: "none", repeat: -1, paused: true })
        );
      if (ring.current)
        loops.push(
          gsap.to(ring.current, { rotation: -360, duration: speed * 0.65, ease: "none", repeat: -1, paused: true })
        );
      // Stop the (otherwise constant) spin while scrolled out of view.
      pauseOffscreen(rootEl.current, loops);
    },
    { scope: rootEl, dependencies: [spin, speed] }
  );

  useGSAP(
    () => {
      if (!imgWrap.current) return;
      gsap.fromTo(
        imgWrap.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }
      );
    },
    { dependencies: [src] }
  );

  return (
    <div ref={rootEl} className={`relative aspect-square ${className}`} data-cursor="pizza">
      {/* Warm glow */}
      <div
        className="absolute inset-0 rounded-full blur-3xl opacity-50"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(243,156,18,0.55), rgba(192,57,43,0.25) 45%, transparent 70%)",
        }}
      />

      {/* Spinning plate ring */}
      <div ref={ring} className="plate-ring absolute -inset-2 rounded-full sm:-inset-3" />

      {/* Rotating pizza photo */}
      <div ref={rotor} className="absolute inset-0">
        <div
          ref={imgWrap}
          className="absolute inset-0 overflow-hidden rounded-full border border-cream/10 shadow-2xl shadow-black/60"
        >
          <Image
            src={squareSrc}
            alt={alt}
            fill
            sizes="(max-width: 768px) 80vw, 460px"
            className="scale-[1.22] object-cover"
            priority={priority}
            loading={priority ? "eager" : "lazy"}
          />
          {/* Highlight + strong edge darkening so only the pizza shows (any
              background at the rim blends into a baked, charred edge). */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 36% 30%, rgba(255,255,255,0.16), transparent 38%), radial-gradient(circle at 50% 50%, transparent 56%, rgba(0,0,0,0.85) 100%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
