import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Über uns · Rosso Mille Miglia",
  description:
    "Authentische italienische Küche aus München — Familienbetrieb seit 1970. Cucinare è amore.",
};

export default function UeberUnsPage() {
  return (
    <div className="min-h-screen px-5 pb-28 pt-32 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-14 text-center">
          <p className="section-label mb-3">La Nostra Storia</p>
          <h1 className="text-5xl text-cream sm:text-7xl">
            Über <span className="text-gradient-gold">uns</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl font-display text-2xl italic text-gold-soft">
            Cucinare è amore — Kochen ist Liebe.
          </p>
        </header>

        <div className="relative mb-14 h-72 overflow-hidden rounded-3xl border border-charcoal-line sm:h-96">
          <Image
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80"
            alt="Rosso Mille Miglia Restaurant in München"
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-charcoal via-charcoal/30 to-transparent" />
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-5 text-cream-dim leading-relaxed">
            <p>
              Mitten in München, in der Sendlinger Straße, schlägt seit 1970 ein
              italienisches Herz. Was in Mamas apulischer Küche begann, ist heute ein
              Familienbetrieb, der von früh bis spät die Lebensfreude Italiens auf den
              Teller bringt.
            </p>
            <p>
              Wir kochen mit frischen Produkten, viel Leidenschaft und noch mehr
              Herzlichkeit — rund um Pizza, Pasta sowie Fisch- und Fleischgerichte vom
              Lavastein. Unser Teig ruht 48 Stunden, unsere Tomaten kommen aus San
              Marzano, und unser Espresso läuft, solange Gäste lachen.
            </p>
            <p>
              Italienisch zu sein heißt für uns: emotional, dynamisch, vielseitig. Bei
              uns ist immer etwas los — die Kellner wuseln zwischen den Tischen, neue
              Gäste kommen herein, die Espressomaschine summt. Denn gutes Essen braucht
              gute Gesellschaft.
            </p>
          </div>

          <div className="space-y-5 text-cream-dim leading-relaxed">
            <h2 className="font-display text-2xl text-cream">Wo Geschmack auf Rennfieber trifft</h2>
            <p>
              Unsere Leidenschaft fürs Detail teilen wir mit der Faszination der
              legendären Mille Miglia — dem schönsten Straßenrennen der Welt. Deshalb
              trägt jede unserer 32 Pizzen den Namen einer Rennlegende: vom kleinen{" "}
              <span className="text-gold-soft">Ape</span> bis zum königlichen{" "}
              <span className="text-gold-soft">Bugatti</span> mit schwarzem Teig.
            </p>
            <p>
              So unterschiedlich wie die Straßen, auf denen das Rennen ausgetragen wird,
              so vielfältig ist unsere Karte. Komm vorbei, nimm Platz und spür das
              Rennfieber — buon appetito!
            </p>

            <div className="rounded-2xl border border-charcoal-line bg-charcoal-soft p-6">
              <p className="font-display text-xl italic text-gold-soft">— Famiglia Rosso</p>
              <p className="mt-2 text-sm">München · seit 1970</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/menu" className="rounded-full border border-cream/30 px-8 py-4 font-semibold text-cream transition-colors hover:border-gold hover:text-gold">
            Zur Speisekarte
          </Link>
          <Link href="/order" className="rounded-full bg-linear-to-r from-gold to-tomato px-8 py-4 font-semibold text-charcoal transition-transform hover:scale-[1.02]">
            Jetzt bestellen
          </Link>
        </div>
      </div>
    </div>
  );
}
