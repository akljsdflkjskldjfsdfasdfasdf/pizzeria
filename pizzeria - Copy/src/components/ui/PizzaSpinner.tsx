"use client";

import { useMemo, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import type { PizzaVisual, ToppingSpec } from "@/types";

// Deterministic PRNG so server and client render identical topping layouts
// (no hydration mismatch, stable per-pizza arrangement).
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

interface Piece {
  spec: ToppingSpec;
  x: number;
  y: number;
  rot: number;
}

function buildPieces(toppings: ToppingSpec[], seedKey: string): Piece[] {
  const rand = mulberry32(hash(seedKey));
  const pieces: Piece[] = [];
  let angle = rand() * Math.PI * 2;
  const golden = Math.PI * (3 - Math.sqrt(5)); // even, natural-looking spread

  toppings.forEach((spec) => {
    for (let i = 0; i < spec.count; i++) {
      angle += golden + (rand() - 0.5) * 0.6;
      const r = 16 + Math.sqrt(rand()) * 50;
      pieces.push({
        spec,
        x: 100 + Math.cos(angle) * r,
        y: 100 + Math.sin(angle) * r,
        rot: rand() * 360,
      });
    }
  });
  return pieces;
}

function Topping({ piece, cheese }: { piece: Piece; cheese: string }) {
  const { spec, x, y, rot } = piece;
  const s = spec.size;

  switch (spec.shape) {
    case "circle":
      return (
        <g transform={`translate(${x} ${y})`}>
          {spec.edge && <circle r={s} fill={spec.edge} />}
          <circle r={spec.edge ? s - 1.5 : s} fill={spec.color} />
          <circle r={s * 0.4} cx={-s * 0.25} cy={-s * 0.25} fill="rgba(255,255,255,0.18)" />
        </g>
      );
    case "ring":
      return (
        <g transform={`translate(${x} ${y})`}>
          <circle r={s} fill={spec.color} />
          <circle r={s * 0.5} fill={cheese} />
        </g>
      );
    case "square":
      return (
        <rect
          x={x - s / 2}
          y={y - s / 2}
          width={s}
          height={s}
          rx={s * 0.25}
          fill={spec.color}
          transform={`rotate(${rot} ${x} ${y})`}
        />
      );
    case "leaf":
      return (
        <g transform={`translate(${x} ${y}) rotate(${rot})`}>
          <path
            d={`M0 ${-s} C ${s * 0.8} ${-s * 0.4}, ${s * 0.8} ${s * 0.4}, 0 ${s} C ${-s * 0.8} ${s * 0.4}, ${-s * 0.8} ${-s * 0.4}, 0 ${-s} Z`}
            fill={spec.color}
          />
          <line x1="0" y1={-s * 0.7} x2="0" y2={s * 0.7} stroke="rgba(0,0,0,0.18)" strokeWidth="0.8" />
        </g>
      );
    case "crescent":
    default:
      return (
        <g transform={`translate(${x} ${y}) rotate(${rot})`}>
          <ellipse rx={s} ry={s * 0.62} fill={spec.color} />
          <ellipse rx={s * 0.62} ry={s * 0.34} fill="rgba(255,255,255,0.12)" />
        </g>
      );
  }
}

// Crust palettes — classic wood-fired vs squid-ink (schwarzer Teig).
const crusts = {
  classic: {
    stops: ["#e8b367", "#d99845", "#b5722c", "#8a4f1c"],
    stroke: "#7a431a",
    char: "#5e3413",
  },
  black: {
    stops: ["#3a3733", "#2a2723", "#1c1a17", "#0e0d0b"],
    stroke: "#000000",
    char: "#000000",
  },
};

interface PizzaSpinnerProps {
  visual: PizzaVisual;
  /** Stable key (pizza id) — seeds topping layout + triggers crossfade. */
  seedKey: string;
  size?: number;
  className?: string;
  spin?: boolean;
  glow?: boolean;
  dough?: "classic" | "black";
}

export default function PizzaSpinner({
  visual,
  seedKey,
  size = 460,
  className = "",
  spin = true,
  glow = true,
  dough = "classic",
}: PizzaSpinnerProps) {
  const rotorRef = useRef<SVGGElement>(null);
  const ingredientsRef = useRef<SVGGElement>(null);
  const crust = crusts[dough];

  const pieces = useMemo(
    () => buildPieces(visual.toppings, seedKey),
    [visual.toppings, seedKey]
  );

  const cheeseSpots = useMemo(() => {
    const rand = mulberry32(hash(seedKey + "spots"));
    return Array.from({ length: 16 }, () => {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * 70;
      return {
        x: 100 + Math.cos(a) * r,
        y: 100 + Math.sin(a) * r,
        rx: 4 + rand() * 7,
        ry: 3 + rand() * 5,
      };
    });
  }, [seedKey]);

  useGSAP(
    () => {
      if (!spin || !rotorRef.current) return;
      gsap.to(rotorRef.current, {
        rotation: 360,
        duration: 30,
        ease: "none",
        repeat: -1,
        svgOrigin: "100 100",
      });
    },
    { scope: rotorRef, dependencies: [spin] }
  );

  useGSAP(
    () => {
      if (!ingredientsRef.current) return;
      gsap.fromTo(
        ingredientsRef.current,
        { opacity: 0, scale: 0.9, transformOrigin: "100px 100px" },
        { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }
      );
    },
    { dependencies: [seedKey] }
  );

  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      data-cursor="pizza"
    >
      {glow && (
        <div
          className="absolute inset-0 rounded-full blur-3xl opacity-40"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(243,156,18,0.55), rgba(192,57,43,0.25) 45%, transparent 70%)",
          }}
        />
      )}
      <svg viewBox="0 0 200 200" width={size} height={size} className="relative drop-shadow-2xl">
        <defs>
          <radialGradient id={`crust-${seedKey}`} cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor={crust.stops[0]} />
            <stop offset="62%" stopColor={crust.stops[1]} />
            <stop offset="86%" stopColor={crust.stops[2]} />
            <stop offset="100%" stopColor={crust.stops[3]} />
          </radialGradient>
          <radialGradient id={`sauce-${seedKey}`} cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor={visual.sauce} stopOpacity="0.95" />
            <stop offset="100%" stopColor={visual.sauce} />
          </radialGradient>
          <filter id={`soft-${seedKey}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1.2" stdDeviation="1.2" floodOpacity="0.35" />
          </filter>
        </defs>

        <g ref={rotorRef}>
          {/* Crust */}
          <circle cx="100" cy="100" r="97" fill={`url(#crust-${seedKey})`} />
          <circle cx="100" cy="100" r="97" fill="none" stroke={crust.stroke} strokeWidth="1.5" opacity="0.6" />
          {Array.from({ length: 22 }).map((_, i) => {
            const a = (i / 22) * Math.PI * 2;
            return (
              <circle
                key={i}
                cx={100 + Math.cos(a) * 90}
                cy={100 + Math.sin(a) * 90}
                r={1.6 + (i % 3)}
                fill={crust.char}
                opacity="0.35"
              />
            );
          })}

          <g ref={ingredientsRef}>
            <circle cx="100" cy="100" r="84" fill={`url(#sauce-${seedKey})`} />
            <circle cx="100" cy="100" r="80" fill={visual.cheese} opacity="0.96" />
            {cheeseSpots.map((sp, i) => (
              <ellipse key={i} cx={sp.x} cy={sp.y} rx={sp.rx} ry={sp.ry} fill={visual.cheeseSpots} opacity="0.55" />
            ))}
            <g filter={`url(#soft-${seedKey})`}>
              {pieces.map((p, i) => (
                <Topping key={i} piece={p} cheese={visual.cheese} />
              ))}
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
