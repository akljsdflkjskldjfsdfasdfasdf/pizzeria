"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pauseOffscreen } from "@/lib/animation";

gsap.registerPlugin(ScrollTrigger);

const SPOKES = [0, 72, 144, 216, 288];

/**
 * A sleek red wedge supercar that drives across the screen as you scroll past
 * this strip — wheels spinning, speed-lines trailing, taillight glowing.
 */
export default function CarDrive() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Car position is driven by scroll (idle when off-screen by nature).
      gsap.fromTo(
        ".drive-car",
        { x: "-34vw" },
        {
          x: "122vw",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 },
        }
      );

      // Wheels + speed-lines loop forever — park them while the strip is off-screen.
      const wheels = gsap.to(".wheel", {
        rotation: 360,
        transformOrigin: "50% 50%",
        repeat: -1,
        duration: 0.45,
        ease: "none",
        paused: true,
      });
      const speedLines = gsap.to(".speed-line", {
        scaleX: 0.35,
        opacity: 0.15,
        transformOrigin: "right center",
        stagger: 0.07,
        yoyo: true,
        repeat: -1,
        duration: 0.45,
        ease: "power1.inOut",
        paused: true,
      });
      pauseOffscreen(root.current, [wheels, speedLines]);
    },
    { scope: root }
  );

  return (
    <div ref={root} className="relative h-36 overflow-hidden sm:h-44">
      {/* Big faint background word */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="font-display text-[16vw] font-bold uppercase tracking-tight text-cream/[0.03]">
          Mille Miglia
        </span>
      </div>

      {/* Road */}
      <div className="absolute bottom-9 left-0 right-0 h-px bg-linear-to-r from-transparent via-charcoal-line to-transparent" />
      <div
        className="absolute bottom-9 left-0 right-0 h-px opacity-25"
        style={{ background: "repeating-linear-gradient(90deg, #f39c12 0 18px, transparent 18px 40px)" }}
      />

      {/* The car */}
      <div className="drive-car absolute bottom-4 left-0 w-56 sm:w-80">
        {/* speed lines */}
        <div className="absolute right-full top-9 flex w-28 flex-col gap-2 pr-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="speed-line block h-px w-full bg-linear-to-l from-gold-soft to-transparent" />
          ))}
        </div>

        <svg viewBox="0 0 320 120" className="w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id="ferrariBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff5a48" />
              <stop offset="42%" stopColor="#d6382a" />
              <stop offset="100%" stopColor="#7e1a10" />
            </linearGradient>
            <radialGradient id="tail" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff3b30" />
              <stop offset="100%" stopColor="#ff3b30" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Ground shadow */}
          <ellipse cx="165" cy="108" rx="130" ry="6" fill="#000" opacity="0.35" />

          {/* Body — low wedge supercar */}
          <path
            d="M22 84 L 16 80 C 16 74, 30 70, 52 67 C 80 63, 104 61, 120 60 C 130 50, 146 44, 166 44 L 188 44 C 214 45, 232 50, 252 58 C 278 60, 298 62, 305 67 C 311 70, 310 80, 303 86 L 30 88 C 20 88, 20 86, 22 84 Z"
            fill="url(#ferrariBody)"
            stroke="#5e0f0a"
            strokeWidth="1.3"
          />

          {/* Lower skirt */}
          <path d="M30 86 L 303 86 L 301 90 L 32 90 Z" fill="#0d0a09" opacity="0.55" />

          {/* Glossy highlight along the upper body */}
          <path
            d="M44 66 C 92 60, 116 57, 134 53 C 150 46, 170 44, 190 46"
            fill="none"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Greenhouse / tinted windows */}
          <path d="M124 58 L 150 46 L 186 45 L 214 54 Z" fill="#13151b" opacity="0.92" />
          <path d="M124 58 L 150 46" stroke="rgba(255,255,255,0.25)" strokeWidth="1.4" />
          {/* Door line */}
          <line x1="170" y1="46" x2="162" y2="82" stroke="rgba(0,0,0,0.3)" strokeWidth="1.2" />
          {/* Ferrari-style side intake ahead of the rear wheel */}
          <path d="M214 56 L 238 58 L 231 69 L 216 67 Z" fill="#140d0b" opacity="0.9" />
          {/* Side mirror */}
          <path d="M122 52 L 132 49 L 132 55 Z" fill="#2a0d09" />

          {/* Tricolore sill stripe (verde · bianco · rosso) */}
          <path d="M70 74 C 150 70, 215 70, 256 73" fill="none" stroke="#2e8b46" strokeWidth="1.7" opacity="0.95" />
          <path d="M70 76.4 C 150 72.4, 215 72.4, 256 75.4" fill="none" stroke="#f3ecda" strokeWidth="1.7" opacity="0.95" />
          <path d="M70 78.8 C 150 74.8, 215 74.8, 256 77.8" fill="none" stroke="#9e1b10" strokeWidth="1.7" opacity="0.95" />

          {/* Headlight — sleek WHITE LED sliver on the front fender */}
          <path d="M34 65 L 54 59 L 57 62.5 L 38 68 Z" fill="#e8f4ff" />
          <path d="M38 65 L 53 60.5" stroke="#bcd9ff" strokeWidth="1.1" strokeLinecap="round" />

          {/* Taillight — red LED bar at the rear (inside the canvas) */}
          <ellipse cx="294" cy="63" rx="16" ry="6" fill="url(#tail)" />
          <rect x="285" y="60.5" width="15" height="4.5" rx="2.2" fill="#ff3b30" />

          {/* Wheels with arches */}
          {[80, 252].map((cx) => (
            <g key={cx}>
              {/* arch recess */}
              <circle cx={cx} cy="90" r="22" fill="#0d0a09" />
              <g className="wheel">
                <circle cx={cx} cy="90" r="19" fill="#0c0c0c" stroke="#1c1a18" strokeWidth="3.5" />
                <circle cx={cx} cy="90" r="11" fill="#cfd3d8" />
                <circle cx={cx} cy="90" r="11" fill="none" stroke="#2a2a2a" strokeWidth="1" />
                {SPOKES.map((a) => (
                  <line
                    key={a}
                    x1={cx}
                    y1="90"
                    x2={cx + 10.5 * Math.cos((a * Math.PI) / 180)}
                    y2={90 + 10.5 * Math.sin((a * Math.PI) / 180)}
                    stroke="#9aa0a8"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                ))}
                <circle cx={cx} cy="90" r="3.2" fill="#5a5d63" />
              </g>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
