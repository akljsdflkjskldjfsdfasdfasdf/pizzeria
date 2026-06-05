"use client";

import { useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Minus, Plus, Loader2, CheckCircle2, UtensilsCrossed } from "lucide-react";
import { menu, allMenuItems, formatPrice } from "@/lib/pizzaData";
import type { CategoryId, OrderLineItem } from "@/types";

type ContactFields = {
  name: string;
  phone: string;
  email: string;
  address: string;
  notes?: string;
};

type Status = "idle" | "submitting" | "success" | "error";

const DELIVERY_FEE = 3.5;
const FREE_DELIVERY_FROM = 30;

function categoryOf(itemId?: string): CategoryId {
  if (!itemId) return "pizza";
  const cat = menu.find((c) => c.items.some((i) => i.id === itemId));
  return cat?.id ?? "pizza";
}

export default function OrderForm({ initialItemId }: { initialItemId?: string }) {
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    initialItemId ? { [initialItemId]: 1 } : {}
  );
  const [activeCat, setActiveCat] = useState<CategoryId>(() => categoryOf(initialItemId));
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [orderId, setOrderId] = useState("");

  const listRef = useRef<HTMLDivElement>(null);
  const confettiRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFields>();

  const category = menu.find((c) => c.id === activeCat)!;

  const setQty = (id: string, delta: number) =>
    setQuantities((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      const copy = { ...prev };
      if (next === 0) delete copy[id];
      else copy[id] = next;
      return copy;
    });

  const items: OrderLineItem[] = useMemo(
    () =>
      allMenuItems
        .filter((p) => quantities[p.id] > 0)
        .map((p) => ({ pizzaId: p.id, name: p.name, price: p.price, quantity: quantities[p.id] })),
    [quantities]
  );

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.quantity, 0), [items]);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;
  const itemCount = items.reduce((n, i) => n + i.quantity, 0);

  // Animate the item list whenever the category changes
  useGSAP(
    () => {
      gsap.from(".order-item", { y: 18, opacity: 0, stagger: 0.03, duration: 0.4, ease: "power3.out" });
    },
    { scope: listRef, dependencies: [activeCat] }
  );

  // Success burst + confetti
  useGSAP(
    () => {
      if (status !== "success") return;
      if (successRef.current) {
        gsap.fromTo(
          successRef.current,
          { opacity: 0, scale: 0.85, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: "back.out(1.6)" }
        );
      }
      const host = confettiRef.current;
      if (host) {
        const colors = ["#f39c12", "#c0392b", "#f5e6c8", "#f6b945", "#e74c3c"];
        for (let i = 0; i < 60; i++) {
          const piece = document.createElement("span");
          piece.style.cssText = `position:absolute;top:40%;left:50%;width:10px;height:10px;border-radius:2px;background:${colors[i % colors.length]};`;
          host.appendChild(piece);
          gsap.to(piece, {
            x: gsap.utils.random(-320, 320),
            y: gsap.utils.random(-260, 360),
            rotation: gsap.utils.random(-360, 360),
            opacity: 0,
            duration: gsap.utils.random(0.9, 1.8),
            ease: "power3.out",
            onComplete: () => piece.remove(),
          });
        }
      }
    },
    { dependencies: [status] }
  );

  const onSubmit = async (data: ContactFields) => {
    if (items.length === 0) {
      setStatus("error");
      setServerMessage("Bitte wähle mindestens ein Gericht aus.");
      return;
    }
    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, items, total }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.message ?? "Fehler beim Senden der Bestellung.");
      setOrderId(json.id ?? "");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setServerMessage(err instanceof Error ? err.message : "Etwas ist schiefgelaufen. Bitte erneut versuchen.");
    }
  };

  if (status === "success") {
    return (
      <div className="relative mx-auto max-w-xl overflow-hidden rounded-3xl border border-charcoal-line bg-charcoal-soft p-10 text-center">
        <div ref={confettiRef} className="pointer-events-none absolute inset-0" />
        <div ref={successRef} className="relative">
          <CheckCircle2 className="mx-auto mb-4 text-gold" size={64} />
          <h2 className="mb-2 text-3xl text-cream">Grazie mille! 🍕</h2>
          <p className="mb-1 text-cream-dim">Deine Bestellung ist eingegangen — wir bereiten sie schon zu.</p>
          {orderId && (
            <p className="mb-6 text-sm text-cream-dim">
              Bestellnummer: <span className="text-gold">#{orderId}</span>
            </p>
          )}
          <p className="text-sm text-cream-dim">Eine Bestätigung ist in deinem Postfach. Bis gleich!</p>
          <button
            onClick={() => {
              setStatus("idle");
              setQuantities({});
            }}
            className="mt-8 rounded-full border border-charcoal-line px-6 py-3 text-sm text-cream transition-colors hover:border-gold hover:text-gold"
          >
            Neue Bestellung
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-8 lg:grid-cols-[1fr_360px]">
      {/* LEFT — menu selection (tabs) + contact */}
      <div className="space-y-8">
        <section>
          <h3 className="mb-4 flex items-center gap-2 text-lg text-cream">
            <UtensilsCrossed size={18} className="text-gold" /> Speisen auswählen
          </h3>

          {/* Category tabs */}
          <div className="mb-5 flex flex-wrap gap-2">
            {menu.map((c) => {
              const count = c.items.reduce((n, i) => n + (quantities[i.id] ?? 0), 0);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCat(c.id)}
                  className={`relative rounded-full border px-4 py-2 text-sm transition-all ${
                    activeCat === c.id
                      ? "border-gold bg-gold text-charcoal"
                      : "border-charcoal-line text-cream-dim hover:border-gold/50 hover:text-cream"
                  }`}
                >
                  {c.label}
                  {count > 0 && (
                    <span className="ml-2 inline-grid h-5 min-w-5 place-items-center rounded-full bg-tomato px-1 text-[11px] font-bold text-cream">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active category items */}
          <div ref={listRef} className="space-y-2">
            <p className="mb-1 font-display text-sm italic text-cream-dim">{category.subtitle}</p>
            {category.items.map((p) => {
              const qty = quantities[p.id] ?? 0;
              const active = qty > 0;
              return (
                <div
                  key={p.id}
                  className={`order-item flex items-center justify-between gap-4 rounded-xl border p-3 transition-colors ${
                    active ? "border-gold/50 bg-gold/5" : "border-charcoal-line bg-charcoal-soft"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-cream">
                      {p.name}{" "}
                      {p.note && <span className="font-display text-xs italic text-gold-soft">{p.note}</span>}
                      <span className="text-sm text-cream-dim"> · {formatPrice(p.price)}</span>
                    </p>
                    <p className="text-xs text-cream-dim">{p.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setQty(p.id, -1)}
                      disabled={qty === 0}
                      aria-label={`${p.name} reduzieren`}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-charcoal-line text-cream transition-colors hover:border-gold disabled:opacity-30"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center tabular-nums text-cream">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty(p.id, 1)}
                      aria-label={`${p.name} hinzufügen`}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-charcoal-line text-cream transition-colors hover:border-gold"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-lg text-cream">Lieferdaten</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" error={errors.name?.message}>
              <input {...register("name", { required: "Bitte Namen eingeben" })} className={inputCls} placeholder="Max Mustermann" />
            </Field>
            <Field label="Telefon" error={errors.phone?.message}>
              <input
                {...register("phone", { required: "Bitte Telefon eingeben", minLength: { value: 6, message: "Telefonnummer zu kurz" } })}
                className={inputCls}
                placeholder="+49 170 1234567"
              />
            </Field>
          </div>
          <Field label="E-Mail" error={errors.email?.message}>
            <input
              {...register("email", {
                required: "Bitte E-Mail eingeben",
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Ungültige E-Mail" },
              })}
              className={inputCls}
              placeholder="max@email.com"
            />
          </Field>
          <Field label="Lieferadresse" error={errors.address?.message}>
            <input {...register("address", { required: "Bitte Adresse eingeben" })} className={inputCls} placeholder="Straße, Hausnummer, PLZ München" />
          </Field>
          <Field label="Anmerkung (optional)">
            <textarea {...register("notes")} rows={3} className={`${inputCls} resize-none`} placeholder="Ohne Zwiebeln, bitte an der Tür klingeln..." />
          </Field>
        </section>
      </div>

      {/* RIGHT — sticky summary */}
      <aside className="lg:sticky lg:top-28 h-fit space-y-4 rounded-2xl border border-charcoal-line bg-charcoal-soft p-6">
        <h3 className="text-lg text-cream">Deine Bestellung</h3>

        {items.length === 0 ? (
          <p className="text-sm text-cream-dim">Noch nichts ausgewählt.</p>
        ) : (
          <ul className="max-h-64 space-y-2 overflow-y-auto">
            {items.map((i) => (
              <li key={i.pizzaId} className="flex justify-between gap-2 text-sm">
                <span className="text-cream-dim">{i.name} × {i.quantity}</span>
                <span className="whitespace-nowrap text-cream">{formatPrice(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="space-y-1 border-t border-charcoal-line pt-4 text-sm">
          <div className="flex justify-between text-cream-dim">
            <span>Zwischensumme</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-cream-dim">
            <span>Lieferung</span>
            <span>{delivery === 0 ? "Kostenlos" : formatPrice(delivery)}</span>
          </div>
          {subtotal > 0 && subtotal < FREE_DELIVERY_FROM && (
            <p className="pt-1 text-xs text-gold-soft">
              Noch {formatPrice(FREE_DELIVERY_FROM - subtotal)} bis zur kostenlosen Lieferung!
            </p>
          )}
        </div>

        <div className="flex items-end justify-between border-t border-charcoal-line pt-4">
          <span className="text-cream">Gesamt</span>
          <span className="text-gradient-gold text-2xl font-bold">{formatPrice(total)}</span>
        </div>

        {status === "error" && serverMessage && (
          <p className="rounded-lg bg-tomato/10 px-3 py-2 text-sm text-tomato-bright">{serverMessage}</p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-gold to-tomato px-6 py-4 font-semibold text-charcoal transition-transform hover:scale-[1.02] disabled:opacity-60"
        >
          {status === "submitting" ? (
            <><Loader2 size={18} className="animate-spin" /> Senden...</>
          ) : (
            <>Bestellen ({itemCount})</>
          )}
        </button>
        <p className="text-center text-xs text-cream-dim">Barzahlung bei Lieferung · 30–45 Min.</p>
      </aside>
    </form>
  );
}

const inputCls =
  "w-full rounded-xl border border-charcoal-line bg-charcoal px-4 py-3 text-cream placeholder:text-cream-dim/50 outline-none transition-colors focus:border-gold";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm text-cream-dim">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-tomato-bright">{error}</span>}
    </label>
  );
}
