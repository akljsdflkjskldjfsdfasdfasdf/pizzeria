import OrderForm from "@/components/ui/OrderForm";

export const metadata = {
  title: "Bestellen · Rosso Mille Miglia",
  description: "Bestelle deine Pizza online — Lieferung in 30–45 Minuten.",
};

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<{ pizza?: string; item?: string }>;
}) {
  const { pizza, item } = await searchParams;

  return (
    <div className="min-h-screen px-5 pb-28 pt-32 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 text-center">
          <p className="section-label mb-3">Ordina Ora</p>
          <h1 className="text-5xl text-cream sm:text-7xl">
            Pizza <span className="text-gradient-gold">bestellen</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-cream-dim">
            Wähle deine Pizzen, gib deine Adresse ein — den Rest übernehmen wir.
            Barzahlung bei Lieferung.
          </p>
        </header>

        <OrderForm initialItemId={item ?? pizza} />
      </div>
    </div>
  );
}
