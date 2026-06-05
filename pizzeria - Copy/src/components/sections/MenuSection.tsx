"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import RotatingPizza from "@/components/ui/RotatingPizza";
import { pizzas, formatPrice } from "@/lib/pizzaData";

gsap.registerPlugin(ScrollTrigger);

type LenisLike = { scrollTo: (target: HTMLElement | number, opts?: { offset?: number }) => void };

export default function MenuSection() {
  const root = useRef<HTMLElement>(null);
  const pizzaRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState(pizzas[0].id);
  const active = pizzas.find((p) => p.id === activeId)!;

  // On mobile the rotating pizza sits ABOVE the list, so tapping a pizza in the
  // list should scroll back up to it (to see which pizza + ingredients).
  const selectAndReveal = (id: string) => {
    setActiveId(id);
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(max-width: 1023px)").matches) return;
    const el = pizzaRef.current;
    if (!el) return;
    const lenis = (window as Window & { __lenis?: LenisLike }).__lenis;
    if (lenis) lenis.scrollTo(el, { offset: -90 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useGSAP(
    () => {
      gsap.from(".menu-head > *", {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".menu-head", start: "top 80%", once: true },
      });
      gsap.from(".menu-row", {
        y: 24,
        opacity: 0,
        stagger: 0.05,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: ".menu-list", start: "top 80%", once: true },
      });
    },
    { scope: root }
  );

  return (
    <section id="menu" ref={root} className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="menu-head mb-14 text-center">
          <p className="section-label mb-3">Le Pizze</p>
          <h2 className="text-4xl text-cream sm:text-6xl">
            Pizzen mit <span className="text-gradient-gold">Rennfieber</span>
          </h2>
          <span className="mx-auto mt-4 block h-1 w-20 rounded-full tricolore" />
          <p className="mx-auto mt-4 max-w-xl text-cream-dim">
            Jede Pizza trägt den Namen einer Rennlegende. Tippe oder fahre über eine
            Pizza — die rotierende Pizza wechselt live.
          </p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Rotating pizza — first & centred on mobile, right on desktop */}
          <div ref={pizzaRef} className="order-1 flex scroll-mt-24 flex-col items-center lg:order-2 lg:sticky lg:top-28">
            <RotatingPizza
              src={active.image}
              alt={active.name}
              className="w-[64vw] max-w-[300px] sm:max-w-[380px]"
            />
            <div className="mt-8 flex w-full max-w-sm flex-col items-center px-4 text-center">
              <p className="section-label mb-1">{active.note}</p>
              <h3 className="font-display text-3xl text-cream">{active.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream-dim">{active.description}</p>
              <Link
                href={`/order?pizza=${active.id}`}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-gold to-tomato px-7 py-3 text-sm font-semibold text-charcoal transition-transform hover:scale-105"
              >
                Bestellen · {formatPrice(active.price)}
              </Link>
            </div>
          </div>

          {/* List */}
          <div className="menu-list order-2 lg:order-1">
            <ul className="divide-y divide-charcoal-line/60">
              {pizzas.map((p, idx) => {
                const isActive = p.id === activeId;
                return (
                  <li key={p.id} className="menu-row">
                    <button
                      onMouseEnter={() => setActiveId(p.id)}
                      onFocus={() => setActiveId(p.id)}
                      onClick={() => selectAndReveal(p.id)}
                      className="group flex w-full items-stretch gap-3 py-4 text-left"
                    >
                      <span className={`w-7 shrink-0 pt-0.5 font-display text-sm tabular-nums transition-colors ${isActive ? "text-gold" : "text-cream-dim/50"}`}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className={`w-1 shrink-0 rounded-full transition-all duration-300 ${isActive ? "tricolore-v" : "bg-charcoal-line"}`} />
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline gap-x-2">
                          <span className={`text-lg transition-colors ${isActive ? "text-gold" : "text-cream"}`}>
                            {p.name}
                          </span>
                          <span className="font-display text-xs italic text-cream-dim">{p.note}</span>
                          <span className={`ml-auto font-bold transition-colors ${isActive ? "text-gradient-gold" : "text-cream"}`}>
                            {formatPrice(p.price)}
                          </span>
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-cream-dim">
                          {p.description}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <Link href="/menu" className="group mt-8 inline-flex items-center gap-2 text-sm text-gold transition-colors hover:text-gold-soft">
              Ganze Speisekarte
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
