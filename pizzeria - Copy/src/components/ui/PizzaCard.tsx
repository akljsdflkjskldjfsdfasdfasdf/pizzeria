"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Plus } from "lucide-react";
import type { Pizza } from "@/types";
import { formatPrice } from "@/lib/pizzaData";

export default function PizzaCard({ pizza }: { pizza: Pizza }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      const inner = innerRef.current;
      const glare = glareRef.current;
      if (!card || !inner || !glare) return;
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

      const rotX = gsap.quickTo(inner, "rotationX", { duration: 0.4, ease: "power2" });
      const rotY = gsap.quickTo(inner, "rotationY", { duration: 0.4, ease: "power2" });

      const onMove = (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        rotY(px * 16);
        rotX(-py * 16);
        gsap.to(glare, { opacity: 0.18, x: px * 60, y: py * 60, duration: 0.4 });
      };
      const onEnter = () => gsap.to(inner, { scale: 1.03, duration: 0.4 });
      const onLeave = () => {
        rotX(0);
        rotY(0);
        gsap.to(inner, { scale: 1, duration: 0.5 });
        gsap.to(glare, { opacity: 0, duration: 0.5 });
      };

      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseenter", onEnter);
      card.addEventListener("mouseleave", onLeave);
      return () => {
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseenter", onEnter);
        card.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: cardRef }
  );

  return (
    <div ref={cardRef} className="group relative h-full" style={{ perspective: "900px" }}>
      <div
        ref={innerRef}
        className="relative h-full overflow-hidden rounded-2xl border border-charcoal-line bg-charcoal-soft will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="relative h-52 w-full overflow-hidden">
          <Image
            src={pizza.image}
            alt={pizza.name}
            fill
            sizes="(max-width: 768px) 100vw, 380px"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-charcoal-soft via-transparent to-transparent" />
          {pizza.note && (
            <span className="absolute left-4 top-4 rounded-full bg-tomato/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-cream">
              {pizza.note}
            </span>
          )}
          <div
            ref={glareRef}
            className="pointer-events-none absolute inset-0 opacity-0"
            style={{ background: "radial-gradient(circle at center, rgba(255,255,255,0.8), transparent 60%)" }}
          />
        </div>

        <div className="flex flex-col gap-3 p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-xl text-cream">{pizza.name}</h3>
            <span className="text-gradient-gold whitespace-nowrap text-xl font-bold">
              {formatPrice(pizza.price)}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-cream-dim">{pizza.description}</p>

          <Link
            href={`/order?pizza=${pizza.id}`}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-gold"
          >
            <Plus size={16} /> In den Warenkorb
          </Link>
        </div>
      </div>
    </div>
  );
}
