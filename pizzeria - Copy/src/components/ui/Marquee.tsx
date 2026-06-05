"use client";

import { Pizza } from "lucide-react";

interface MarqueeProps {
  items: string[];
  reverse?: boolean;
  className?: string;
}

/**
 * An infinite racing-banner marquee. The content is duplicated so the CSS
 * translateX(-50%) loop is seamless.
 */
export default function Marquee({ items, reverse = false, className = "" }: MarqueeProps) {
  const loop = [...items, ...items];

  return (
    <div className={`relative overflow-hidden border-y border-charcoal-line bg-charcoal-soft py-5 ${className}`}>
      <div className={`flex w-max animate-marquee ${reverse ? "marquee-reverse" : ""}`}>
        {loop.map((text, i) => (
          <span key={i} className="flex items-center whitespace-nowrap font-display text-2xl italic text-cream-dim sm:text-3xl">
            <span className="mx-6">{text}</span>
            <Pizza size={18} className="text-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}
