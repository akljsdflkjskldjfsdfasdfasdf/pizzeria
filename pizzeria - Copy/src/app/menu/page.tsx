"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { menu, lunchMenu, formatPrice } from "@/lib/pizzaData";
import type { CategoryId } from "@/types";

export default function MenuPage() {
  const [active, setActive] = useState<CategoryId>("pizza");
  const category = menu.find((c) => c.id === active)!;
  const listRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (bannerRef.current) {
        gsap.fromTo(
          bannerRef.current,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power4.out" }
        );
        gsap.fromTo(".banner-img", { scale: 1.25 }, { scale: 1.08, duration: 1.4, ease: "power3.out" });
        gsap.from(".banner-text > *", { y: 30, opacity: 0, stagger: 0.1, duration: 0.6, delay: 0.2, ease: "power3.out" });
      }
      gsap.from(".menu-item", { y: 24, opacity: 0, stagger: 0.04, duration: 0.5, ease: "power3.out" });
    },
    { scope: listRef, dependencies: [active] }
  );

  return (
    <div className="min-h-screen px-5 pb-28 pt-32 sm:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <header className="mb-10 text-center">
          <p className="section-label mb-3">La Carta</p>
          <h1 className="text-5xl text-cream sm:text-7xl">
            Speise<span className="text-gradient-gold">karte</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-cream-dim">
            Authentische italienische Küche aus München — Pizza, Pasta, Fleisch und
            Fisch vom Lavastein.
          </p>
        </header>

        {/* Mittagstisch */}
        <div className="mb-12 rounded-2xl border border-gold/30 bg-gold/5 p-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-2xl text-gold">Mittagstisch</h2>
            <span className="text-xs uppercase tracking-widest text-cream-dim">Mo – Fr</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {lunchMenu.map((item) => (
              <div key={item.id} className="flex items-baseline justify-between gap-3">
                <span className="text-cream">
                  {item.name} <span className="text-sm text-cream-dim">· {item.description}</span>
                </span>
                <span className="font-bold text-gold-soft">{formatPrice(item.price)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {menu.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`rounded-full border px-5 py-2 text-sm transition-all ${
                active === c.id
                  ? "border-gold bg-gold text-charcoal"
                  : "border-charcoal-line text-cream-dim hover:border-gold/50 hover:text-cream"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Big category banner */}
        <div ref={bannerRef} className="relative mb-8 h-72 overflow-hidden rounded-3xl border border-charcoal-line sm:h-96">
          <Image
            key={category.id}
            src={category.image}
            alt={category.label}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="banner-img object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-charcoal via-charcoal/30 to-transparent" />
          <div className="banner-text absolute bottom-7 left-7 right-7">
            <p className="section-label mb-2">{category.subtitle}</p>
            <h2 className="font-display text-5xl text-cream sm:text-6xl">{category.label}</h2>
            <p className="mt-2 text-sm text-cream-dim">{category.items.length} Gerichte</p>
          </div>
        </div>

        {active === "pizza" && (
          <p className="mb-6 text-center text-xs text-cream-dim">
            Alle Pizzen mit Tomatensauce, Mozzarella und unserem Spezialteig aus Mamas
            apulischer Küche von 1970. Benannt nach Rennlegenden.
          </p>
        )}

        {/* Items */}
        <div ref={listRef} className="space-y-1">
          {category.items.map((item) => {
            const row = (
              <div className="flex items-baseline gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-charcoal-soft">
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-cream">{item.name}</span>
                    {item.note && <span className="font-display text-xs italic text-gold-soft">{item.note}</span>}
                  </div>
                  <p className="text-sm text-cream-dim">{item.description}</p>
                </div>
                <span className="whitespace-nowrap font-bold text-cream">{formatPrice(item.price)}</span>
              </div>
            );
            return (
              <div key={item.id} className="menu-item">
                <Link href={`/order?item=${item.id}`} className="block">
                  {row}
                </Link>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link href="/order" className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-gold to-tomato px-8 py-4 font-semibold text-charcoal transition-transform hover:scale-[1.02]">
            Jetzt bestellen
          </Link>
        </div>
      </div>
    </div>
  );
}
