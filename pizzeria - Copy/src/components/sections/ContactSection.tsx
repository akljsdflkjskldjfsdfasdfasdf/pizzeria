"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Phone, Mail, Clock, Loader2, Send, CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type ContactFields = { name: string; email: string; subject: string; message: string };
type Status = "idle" | "submitting" | "success" | "error";

const details = [
  { icon: MapPin, label: "Adresse", value: "Sendlinger Str. 28, 80331 München" },
  { icon: Phone, label: "Telefon", value: "089 24 88 31 39", href: "tel:+498924883139" },
  { icon: Mail, label: "E-Mail", value: "info@rosso-millemiglia.de", href: "mailto:info@rosso-millemiglia.de" },
  { icon: Clock, label: "Öffnungszeiten", value: "Mo–So · Mittag & Abend" },
];

export default function ContactSection() {
  const root = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errMsg, setErrMsg] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFields>();

  useGSAP(
    () => {
      gsap.from(".contact-reveal", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
      });
    },
    { scope: root }
  );

  const onSubmit = async (data: ContactFields) => {
    setStatus("submitting");
    setErrMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.message ?? "Fehler");
      setStatus("success");
      reset();
    } catch (err) {
      setStatus("error");
      setErrMsg(err instanceof Error ? err.message : "Etwas ist schiefgelaufen.");
    }
  };

  return (
    <section id="kontakt" ref={root} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="contact-reveal mb-14 text-center">
          <p className="section-label mb-3">Contattaci</p>
          <h2 className="text-4xl text-cream sm:text-6xl">
            Komm <span className="text-gradient-gold">vorbei</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-cream-dim">
            Reservierung, Abholung oder eine Frage? Schreib uns — wir antworten schnell.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left: details + map */}
          <div className="contact-reveal space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {details.map(({ icon: Icon, label, value, href }) => (
                <div
                  key={label}
                  className="group rounded-2xl border border-charcoal-line bg-charcoal-soft p-5 transition-colors hover:border-gold/40"
                >
                  <div className="mb-3 grid h-11 w-11 place-items-center rounded-full bg-linear-to-br from-gold/20 to-tomato/20 text-gold transition-transform group-hover:scale-110">
                    <Icon size={20} />
                  </div>
                  <p className="text-xs uppercase tracking-widest text-cream-dim">{label}</p>
                  {href ? (
                    <a href={href} className="text-cream transition-colors hover:text-gold">{value}</a>
                  ) : (
                    <p className="text-cream">{value}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl border border-charcoal-line">
              <iframe
                title="Standort München"
                className="h-64 w-full"
                style={{ filter: "invert(0.92) hue-rotate(180deg) saturate(0.7) brightness(0.95)" }}
                loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=11.560%2C48.128%2C11.578%2C48.141&layer=mapnik&marker=48.1345%2C11.5680"
              />
            </div>
          </div>

          {/* Right: form */}
          <div className="contact-reveal">
            {status === "success" ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-charcoal-line bg-charcoal-soft p-10 text-center">
                <CheckCircle2 className="mb-4 text-gold" size={56} />
                <h3 className="mb-2 text-2xl text-cream">Nachricht gesendet!</h3>
                <p className="text-cream-dim">Grazie! Wir melden uns in Kürze bei dir.</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 rounded-full border border-charcoal-line px-6 py-3 text-sm text-cream transition-colors hover:border-gold hover:text-gold"
                >
                  Neue Nachricht
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4 rounded-2xl border border-charcoal-line bg-charcoal-soft p-6 sm:p-8"
              >
                <div>
                  <input {...register("name", { required: "Bitte Namen eingeben" })} className={inputCls} placeholder="Dein Name" />
                  {errors.name && <p className="mt-1 text-xs text-tomato-bright">{errors.name.message}</p>}
                </div>
                <div>
                  <input
                    {...register("email", {
                      required: "Bitte E-Mail eingeben",
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Ungültige E-Mail" },
                    })}
                    className={inputCls}
                    placeholder="E-Mail"
                  />
                  {errors.email && <p className="mt-1 text-xs text-tomato-bright">{errors.email.message}</p>}
                </div>
                <div>
                  <select {...register("subject")} className={inputCls} defaultValue="Allgemeine Frage">
                    <option className="bg-charcoal">Bestellung zum Abholen</option>
                    <option className="bg-charcoal">Reservierung</option>
                    <option className="bg-charcoal">Allgemeine Frage</option>
                  </select>
                </div>
                <div>
                  <textarea
                    {...register("message", { required: "Bitte Nachricht eingeben" })}
                    rows={5}
                    className={`${inputCls} resize-none`}
                    placeholder="Deine Nachricht..."
                  />
                  {errors.message && <p className="mt-1 text-xs text-tomato-bright">{errors.message.message}</p>}
                </div>

                {status === "error" && errMsg && (
                  <p className="rounded-lg bg-tomato/10 px-3 py-2 text-sm text-tomato-bright">{errMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-gold to-tomato px-6 py-4 font-semibold text-charcoal transition-transform hover:scale-[1.02] disabled:opacity-60"
                >
                  {status === "submitting" ? (
                    <><Loader2 size={18} className="animate-spin" /> Senden...</>
                  ) : (
                    <><Send size={18} /> Nachricht senden</>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-xl border border-charcoal-line bg-charcoal px-4 py-3 text-cream placeholder:text-cream-dim/50 outline-none transition-colors focus:border-gold";
