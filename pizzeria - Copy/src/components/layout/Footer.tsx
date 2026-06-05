"use client";

import Link from "next/link";
import { Pizza, Phone, MapPin, Clock } from "lucide-react";

// Brand logos were removed from lucide-react, so we inline them.
function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-charcoal-soft">
      {/* Tricolore top edge */}
      <div className="tricolore h-1 w-full" />
      <div className="pointer-events-none absolute -right-20 -top-24 opacity-[0.04]">
        <Pizza size={360} className="animate-[spin_40s_linear_infinite] text-gold" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-linear-to-br from-gold to-tomato text-charcoal">
              <Pizza size={18} />
            </span>
            <span className="font-display text-xl text-cream">
              Rosso<span className="text-tomato">.</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed text-cream-dim">
            Authentische italienische Küche aus München — seit 1970. Wo Geschmack auf
            Rennfieber trifft.
          </p>
          <div className="flex gap-3">
            {[
              { icon: InstagramIcon, href: "https://instagram.com" },
              { icon: FacebookIcon, href: "https://facebook.com" },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-charcoal-line text-cream-dim transition-all hover:border-gold hover:text-gold hover:-translate-y-1"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="mb-4 text-sm uppercase tracking-widest text-gold">Navigation</h4>
          <ul className="space-y-2.5 text-sm">
            {[
              { label: "Home", href: "/" },
              { label: "Über uns", href: "/ueber-uns" },
              { label: "Speisekarte", href: "/menu" },
              { label: "Events", href: "/events" },
              { label: "Bestellen", href: "/order" },
              { label: "Kontakt", href: "/#kontakt" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-cream-dim transition-colors hover:text-cream">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="mb-4 flex items-center gap-2 text-sm uppercase tracking-widest text-gold">
            <Clock size={14} /> Öffnungszeiten
          </h4>
          <ul className="space-y-2.5 text-sm text-cream-dim">
            <li className="flex justify-between gap-4"><span>Mo – Do</span><span className="text-cream">11–14:30 · 17:30–23</span></li>
            <li className="flex justify-between gap-4"><span>Freitag</span><span className="text-cream">11–14:30 · 17:30–23:30</span></li>
            <li className="flex justify-between gap-4"><span>Samstag</span><span className="text-cream">16:00 – 23:30</span></li>
            <li className="flex justify-between gap-4"><span>Sonntag</span><span className="text-cream">11:00 – 22:30</span></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-4 text-sm uppercase tracking-widest text-gold">Kontakt</h4>
          <ul className="space-y-3 text-sm text-cream-dim">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-tomato" />
              <span>Sendlinger Str. 28, 80331 München</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="shrink-0 text-tomato" />
              <a href="tel:+498924883139" className="transition-colors hover:text-cream">089 24 88 31 39</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-charcoal-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-cream-dim sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} Rosso Mille Miglia. Alle Rechte vorbehalten.</p>
          <p>Mit <span className="text-tomato">♥</span> und viel Mozzarella gemacht.</p>
        </div>
      </div>
    </footer>
  );
}
