"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const obj = { val: 0 };
      gsap.to(obj, {
        val: to,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
        onUpdate: () => {
          el.textContent = obj.val.toFixed(decimals) + suffix;
        },
      });
    },
    { scope: ref }
  );

  return <span ref={ref}>0{suffix}</span>;
}

const stats = [
  { to: 55, suffix: "+", label: "Jahre Tradition" },
  { to: 32, suffix: "", label: "Pizzen nach Rennlegenden" },
  { to: 8, suffix: "", label: "Menü-Kategorien" },
  { to: 4.9, suffix: "", label: "Gäste-Bewertung", decimals: 1 },
];

export default function AboutSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".about-text > *", {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about-text", start: "top 80%", once: true },
      });

      // Clip-path reveal of the main image
      gsap.from(".about-frame", {
        clipPath: "inset(100% 0% 0% 0%)",
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: { trigger: ".about-frame", start: "top 80%", once: true },
      });

      gsap.to(".about-img", {
        yPercent: -14,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.to(".about-badge", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        {/* Text */}
        <div className="about-text">
          <p className="section-label mb-3">La Nostra Storia</p>
          <h2 className="text-4xl text-cream sm:text-5xl">
            Cucinare è amore — <span className="text-gradient-gold">Kochen ist Liebe</span>
          </h2>
          <p className="mt-6 leading-relaxed text-cream-dim">
            Seit 1970 bringen wir die Lebensfreude Italiens nach München. Alles begann
            in Mamas apulischer Küche — mit frischem Teig, San-Marzano-Tomaten und
            Rezepten, die von Generation zu Generation weitergegeben werden.
          </p>
          <p className="mt-4 leading-relaxed text-cream-dim">
            Unser Familienbetrieb verbindet authentische italienische Küche — rund um
            Pizza, Pasta, Fisch und Fleisch vom Lavastein — mit der Leidenschaft der
            legendären Mille Miglia. Jede Pizza trägt den Namen einer Rennlegende,
            denn gutes Essen braucht gute Gesellschaft und ein bisschen Rennfieber.
          </p>

          <p className="mt-6 font-script text-4xl text-gold-soft">Famiglia Rosso</p>

          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-gradient-gold text-3xl font-bold sm:text-4xl">
                  <Counter to={s.to} suffix={s.suffix} decimals={s.decimals} />
                </div>
                <div className="mt-1 text-xs uppercase tracking-wide text-cream-dim">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Image with reveal + parallax */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full border-2 border-dashed border-gold/40" />
          <div className="absolute -bottom-8 -right-6 h-32 w-32 rounded-full border border-tomato/30" />

          <div className="about-frame relative overflow-hidden rounded-[2rem] border border-charcoal-line">
            <Image
              src="https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?auto=format&fit=crop&w=900&q=85"
              alt="Authentische italienische Pizza"
              width={900}
              height={1100}
              className="about-img h-[520px] w-full scale-115 object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-charcoal/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="font-display text-2xl text-cream">Forno a legna</p>
              <p className="text-sm text-cream-dim">Steinofen · München</p>
            </div>
          </div>

          <div className="about-badge absolute -right-4 top-10 grid h-24 w-24 place-items-center rounded-full bg-linear-to-br from-gold to-tomato text-center text-charcoal shadow-xl sm:-right-8">
            <div>
              <div className="font-display text-2xl font-bold leading-none">1970</div>
              <div className="text-[9px] uppercase tracking-widest">Est.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
