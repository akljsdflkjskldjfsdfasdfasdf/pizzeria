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
        scrollTrigger: { trigger: ".offers-head", start: "top 80%" },
      });

      // Pinned horizontal scroll on desktop only.
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        if (!track) return;
        const distance = () => track.scrollWidth - window.innerWidth + 96;
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="offers" ref={root} className="relative py-24 sm:py-32 lg:py-0">
      <div className="lg:flex lg:min-h-screen lg:flex-col lg:justify-center">
        <div className="offers-head mb-12 px-5 text-center sm:px-8 lg:mb-10">
          <p className="section-label mb-3">Le Specialità</p>
          <h2 className="text-4xl text-cream sm:text-6xl">
            Unsere <span className="text-gradient-gold">Favoriten</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-cream-dim">
            Die gefragtesten Pizzen aus unserem Steinofen. Wische durch die Auswahl.
          </p>
        </div>

        {/* Track: pinned horizontal on desktop, native scroll on mobile */}
        <div className="overflow-x-auto pb-4 lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div ref={trackRef} className="flex w-max gap-6 px-5 sm:px-8 lg:px-12">
            {pizzas.map((p) => (
              <div key={p.id} className="w-[300px] shrink-0 sm:w-[340px]">
                <PizzaCard pizza={p} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
