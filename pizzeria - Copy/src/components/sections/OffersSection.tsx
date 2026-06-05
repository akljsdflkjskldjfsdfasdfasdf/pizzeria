"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PizzaCard from "@/components/ui/PizzaCard";
import { pizzas } from "@/lib/pizzaData";

gsap.registerPlugin(ScrollTrigger);

export default function OffersSection() {
  const root = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".offers-head > *", {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".offers-head", start: "top 85%", once: true },
      });

      // Pinned horizontal scroll on ALL screen sizes — the cards slide
      // right-to-left automatically as the page scrolls (no manual swipe).
      const track = trackRef.current;
      if (!track) return;
      const distance = () => Math.max(track.scrollWidth - window.innerWidth + 40, 1);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: root }
  );

  return (
    <section id="offers" ref={root} className="relative">
      <div className="flex h-[100svh] min-h-[600px] flex-col justify-center overflow-hidden">
        <div className="offers-head mb-8 px-5 text-center sm:mb-10 sm:px-8">
          <p className="section-label mb-3">Le Specialità</p>
          <h2 className="text-4xl text-cream sm:text-6xl">
            Unsere <span className="text-gradient-gold">Favoriten</span>
          </h2>
          <span className="mx-auto mt-4 block h-1 w-20 rounded-full tricolore" />
          <p className="mx-auto mt-4 max-w-xl text-cream-dim">
            Die gefragtesten Pizzen aus unserem Steinofen — sie ziehen vorbei,
            während du scrollst.
          </p>
        </div>

        <div ref={trackRef} className="flex w-max gap-5 px-5 will-change-transform sm:gap-6 sm:px-8">
          {pizzas.map((p) => (
            <div key={p.id} className="w-[78vw] max-w-[300px] shrink-0 sm:w-[340px]">
              <PizzaCard pizza={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
