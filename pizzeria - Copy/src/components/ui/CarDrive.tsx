"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * A vintage Mille Miglia roadster that drives across the screen as you scroll
 * past this strip — wheels spinning, speed-lines trailing. Pure decorative joy.
 */
export default function CarDrive() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Drive across, tied to scroll
      gsap.fromTo(
        ".drive-car",
        { x: "-30vw" },
        {
          x: "118vw",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 },
        }
      );
      // Spinning wheels (continuous)
      gsap.to(".wheel", { rotation: 360, transformOrigin: "50% 50%", repeat: -1, duration: 0.5, ease: "none" });
      // Flickering speed lines
      gsap.to(".speed-line", { scaleX: 0.4, opacity: 0.2, transformOrigin: "right center", stagger: 0.08, yoyo: true, repeat: -1, duration: 0.5, ease: "power1.inOut" });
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

      {/* Road line */}
      <div className="absolute bottom-10 left-0 right-0 h-px bg-linear-to-r from-transparent via-charcoal-line to-transparent" />
      <div
        className="absolute bottom-[38px] left-0 right-0 h-px opacity-30"
        style={{ background: "repeating-linear-gradient(90deg, #f39c12 0 18px, transparent 18px 40px)" }}
      />

      {/* The car */}
      <div className="drive-car absolute bottom-5 left-0 w-52 sm:w-72">
        {/* speed lines */}
        <div className="absolute right-full top-6 flex w-24 flex-col gap-2 pr-2">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="speed-line block h-px w-full bg-linear-to-l from-gold to-transparent" />
          ))}
        </div>

        <svg viewBox="0 0 230 96" className="w-full drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]">
          <defs>
            <linearGradient id="carBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e74c3c" />
              <stop offset="55%" stopColor="#c0392b" />
              <stop offset="100%" stopColor="#8e2114" />
            </linearGradient>
          </defs>

          {/* Body */}
          <path
            d="M6 66 Q 18 44 60 42 Q 84 40 104 40 Q 120 26 150 28 Q 176 30 190 46 Q 206 50 222 56 Q 228 60 224 68 L 14 70 Q 4 70 6 66 Z"
            fill="url(#carBody)"
            stroke="#5e0f0a"
            strokeWidth="1.5"
          />
          {/* Windscreen / cockpit */}
          <path d="M118 40 Q 130 26 148 29 Q 158 31 160 41 Z" fill="#1a1815" opacity="0.85" />
          {/* Tricolore racing stripe (green + white; red is the body) */}
          <path d="M8 57 Q 90 47 212 55" fill="none" stroke="#2e8b46" strokeWidth="2.6" opacity="0.95" />
          <path d="M8 61 Q 90 51 212 59" fill="none" stroke="#f3ecda" strokeWidth="2.6" opacity="0.95" />
          {/* Door number roundel */}
          <circle cx="96" cy="56" r="11" fill="#f5e6c8" />
          <text x="96" y="60" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#c0392b" fontFamily="Georgia, serif">70</text>
          {/* Headlight */}
          <circle cx="214" cy="54" r="4" fill="#f6b945" />
          <circle cx="214" cy="54" r="8" fill="#f6b945" opacity="0.25" />

          {/* Wheels */}
          {[64, 174].map((cx) => (
            <g key={cx} className="wheel">
              <circle cx={cx} cy="70" r="17" fill="#0d0d0d" stroke="#262420" strokeWidth="2" />
              <circle cx={cx} cy="70" r="9" fill="#1a1815" stroke="#f5e6c8" strokeWidth="1.5" />
              <circle cx={cx} cy="70" r="2.5" fill="#f5e6c8" />
              {[0, 45, 90, 135].map((a) => (
                <line
                  key={a}
                  x1={cx}
                  y1="70"
                  x2={cx + 9 * Math.cos((a * Math.PI) / 180)}
                  y2={70 + 9 * Math.sin((a * Math.PI) / 180)}
                  stroke="#f5e6c8"
                  strokeWidth="1.2"
                />
              ))}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
