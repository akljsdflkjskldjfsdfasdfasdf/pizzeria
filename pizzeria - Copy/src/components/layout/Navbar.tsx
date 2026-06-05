"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Menu, X, Pizza } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const links = [
  { label: "Home", href: "/" },
  { label: "Über uns", href: "/ueber-uns" },
  { label: "Speisekarte", href: "/menu" },
  { label: "Events", href: "/events" },
  { label: "Kontakt", href: "/#kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useGSAP(
    () => {
      if (!overlayRef.current) return;
      if (open) {
        gsap.set(overlayRef.current, { display: "flex" });
        gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" });
        gsap.fromTo(
          ".mobile-link",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: 0.5, delay: 0.1, ease: "power3.out" }
        );
      } else {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => {
            if (overlayRef.current) overlayRef.current.style.display = "none";
          },
        });
      }
    },
    { dependencies: [open] }
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-charcoal-line bg-charcoal/85 py-3 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-linear-to-br from-gold to-tomato text-charcoal">
              <Pizza size={18} />
            </span>
            <span className="leading-none">
              <span className="block font-display text-lg tracking-tight text-cream">
                Rosso<span className="text-tomato">.</span>
              </span>
              <span className="block text-[9px] uppercase tracking-[0.3em] text-cream-dim">
                Mille Miglia
              </span>
              <span className="mt-1 block h-[2px] w-full rounded-full tricolore opacity-80" />
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group relative text-sm text-cream-dim transition-colors hover:text-cream">
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <MagneticButton href="/order" className="rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-gold">
              Bestellen
            </MagneticButton>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-charcoal-line text-cream md:hidden"
            aria-label="Menü"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        ref={overlayRef}
        style={{ display: "none" }}
        className="fixed inset-0 z-40 hidden flex-col items-center justify-center gap-2 bg-charcoal/97 backdrop-blur-xl md:!hidden"
      >
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="mobile-link font-display text-4xl text-cream transition-colors hover:text-gold"
          >
            {l.label}
          </Link>
        ))}
        <Link
          href="/order"
          onClick={() => setOpen(false)}
          className="mobile-link mt-6 rounded-full bg-linear-to-r from-gold to-tomato px-8 py-4 font-semibold text-charcoal"
        >
          Bestellen
        </Link>
      </div>
    </>
  );
}
