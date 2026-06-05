import Image from "next/image";
import Link from "next/link";
import { Music, PartyPopper, Building2, CalendarHeart } from "lucide-react";

export const metadata = {
  title: "Events · Rosso Mille Miglia",
  description:
    "Music & Events bei Rosso Mille Miglia in München. Private Feiern, Firmenevents und Weihnachtsfeiern mit individuellem Menü.",
};

const offerings = [
  { icon: PartyPopper, title: "Private Feiern", text: "Geburtstage, Jubiläen und Taufen in stilvollem Ambiente." },
  { icon: Building2, title: "Firmenevents", text: "Weihnachtsfeiern und Business-Dinner mit individuellem Menü." },
  { icon: CalendarHeart, title: "Besondere Anlässe", text: "Hochzeiten und Verlobungen — wir machen deinen Tag unvergesslich." },
  { icon: Music, title: "Music & Events", text: "Regelmäßige Live-Abende mit italienischer Musik und Aperitivo." },
];

export default function EventsPage() {
  return (
    <div className="min-h-screen px-5 pb-28 pt-32 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-12 text-center">
          <p className="section-label mb-3">Feste & Feiern</p>
          <h1 className="text-5xl text-cream sm:text-7xl">
            Music & <span className="text-gradient-gold">Events</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-cream-dim">
            Ob ausgelassene Familienfeier oder elegantes Firmenevent — in unserem
            separaten Eventbereich feierst du italienisch. Mit individuell
            abgestimmtem Menü und der nötigen Portion Rennfieber.
          </p>
        </header>

        <div className="relative mb-14 h-72 overflow-hidden rounded-3xl border border-charcoal-line sm:h-96">
          <Image
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=80"
            alt="Eventbereich im Rosso Mille Miglia"
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-charcoal via-charcoal/30 to-transparent" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {offerings.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-2xl border border-charcoal-line bg-charcoal-soft p-6 transition-colors hover:border-gold/40"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-linear-to-br from-gold/20 to-tomato/20 text-gold transition-transform group-hover:scale-110">
                <Icon size={22} />
              </div>
              <h3 className="mb-1 text-xl text-cream">{title}</h3>
              <p className="text-sm leading-relaxed text-cream-dim">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-charcoal-line bg-charcoal-soft p-8 text-center sm:p-12">
          <h2 className="font-display text-3xl text-cream">Plane dein Event mit uns</h2>
          <p className="mx-auto mt-3 max-w-xl text-cream-dim">
            Erzähl uns von deiner Feier — Anzahl der Gäste, Anlass und Wünsche. Wir
            stellen ein passendes Menü zusammen.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/#kontakt" className="rounded-full bg-linear-to-r from-gold to-tomato px-8 py-4 font-semibold text-charcoal transition-transform hover:scale-[1.02]">
              Anfrage senden
            </Link>
            <a href="tel:+498924883139" className="rounded-full border border-cream/30 px-8 py-4 font-semibold text-cream transition-colors hover:border-gold hover:text-gold">
              089 24 88 31 39
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
