"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Pizza } from "lucide-react";
import { pauseOffscreen } from "@/lib/animation";

interface MarqueeProps {
  items: string[];
  reverse?: boolean;
  className?: string;
}

/**
 * Infinite scrolling banner driven by GSAP (works reliably on mobile, unlike a
 * pure-CSS marquee). The content is duplicated so moving the track by exactly
 * one copy (xPercent 50) loops seamlessly.
 */
export default function Marquee({ items, reverse = false, className = "" }: MarqueeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const loop = [...items, ...items];

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;
      const duration = Math.max(items.length * 3.5, 14);
      const anim = gsap.fromTo(
        track,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration, ease: "none", repeat: -1, paused: true }
      );
      // Only scroll the banner while it's actually on screen.
      pauseOffscreen(rootRef.current, anim);
    },
    { scope: rootRef, dependencies: [reverse] }
  );

  return (
    <div ref={rootRef} className={`relative overflow-hidden border-y border-charcoal-line bg-charcoal-soft py-5 ${className}`}>
      <div ref={trackRef} className="flex w-max will-change-transform">
        {loop.map((text, i) => (
          <span
            key={i}
            className="flex items-center whitespace-nowrap font-display text-2xl italic text-cream-dim sm:text-3xl"
          >
            <span className="mx-6">{text}</span>
            <Pizza size={18} className="text-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}
