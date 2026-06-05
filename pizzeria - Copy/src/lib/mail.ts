// Server-only module: imported exclusively from Route Handlers (app/api/*).
import nodemailer from "nodemailer";
import type { OrderPayload } from "@/types";

// ---------------------------------------------------------------------------
// Transporter (Gmail SMTP). Created lazily and reused across requests.
// ---------------------------------------------------------------------------
let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (transporter) return transporter;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error(
      "SMTP ist nicht konfiguriert. Prüfe SMTP_HOST, SMTP_USER und SMTP_PASS in .env.local."
    );
  }

  const port = Number(SMTP_PORT ?? 587);
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465, // 465 = SSL, 587 = STARTTLS
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

const eur = (n: number) =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(n);

// ---------------------------------------------------------------------------
// Branded HTML confirmation for the customer
// ---------------------------------------------------------------------------
function customerHtml(order: OrderPayload, orderId: string): string {
  const rows = order.items
    .map(
      (i) => `
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid #262420;color:#f5e6c8;">
          ${i.name} <span style="color:#c9bfa6;">× ${i.quantity}</span>
        </td>
        <td align="right" style="padding:10px 0;border-bottom:1px solid #262420;color:#f6b945;white-space:nowrap;">
          ${eur(i.price * i.quantity)}
        </td>
      </tr>`
    )
    .join("");

  return `
  <div style="background:#0d0d0d;padding:40px 0;font-family:Helvetica,Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#151513;border:1px solid #262420;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:36px 36px 12px;text-align:center;">
          <div style="font-size:13px;letter-spacing:6px;color:#f39c12;text-transform:uppercase;">Rosso</div>
          <div style="font-family:Georgia,serif;font-size:30px;color:#f5e6c8;margin-top:4px;">Mille Miglia</div>
        </td>
      </tr>
      <tr>
        <td style="padding:8px 36px 0;text-align:center;">
          <h1 style="font-family:Georgia,serif;color:#f5e6c8;font-size:24px;margin:18px 0 8px;">Grazie, ${order.name}! 🍕</h1>
          <p style="color:#c9bfa6;font-size:15px;line-height:1.6;margin:0 0 8px;">
            Deine Bestellung ist eingegangen und wird bereits zubereitet.
          </p>
          <p style="color:#7d766a;font-size:12px;margin:0 0 24px;">Bestellnummer: <b style="color:#f6b945;">#${orderId}</b></p>
        </td>
      </tr>
      <tr>
        <td style="padding:0 36px;">
          <table width="100%" cellpadding="0" cellspacing="0">${rows}
            <tr>
              <td style="padding:16px 0 0;color:#f5e6c8;font-size:18px;font-weight:bold;">Gesamt</td>
              <td align="right" style="padding:16px 0 0;color:#f39c12;font-size:18px;font-weight:bold;">${eur(order.total)}</td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 36px 8px;">
          <div style="background:#0d0d0d;border:1px solid #262420;border-radius:12px;padding:18px;">
            <div style="color:#7d766a;font-size:11px;letter-spacing:2px;text-transform:uppercase;margin-bottom:6px;">Lieferung</div>
            <div style="color:#f5e6c8;font-size:14px;line-height:1.6;">
              ${order.address}<br/>
              ${order.phone}
            </div>
            ${
              order.notes
                ? `<div style="color:#c9bfa6;font-size:13px;margin-top:10px;border-top:1px dashed #262420;padding-top:10px;"><i>Anmerkung: ${order.notes}</i></div>`
                : ""
            }
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 36px 36px;text-align:center;">
          <p style="color:#7d766a;font-size:12px;line-height:1.6;margin:0;">
            Rosso Mille Miglia · Sendlinger Str. 28 · 80331 München · 089 24 88 31 39<br/>
            Authentische italienische Küche seit 1970.
          </p>
        </td>
      </tr>
    </table>
  </div>`;
}

// ---------------------------------------------------------------------------
// Plain-text notification for the restaurant owner
// ---------------------------------------------------------------------------
function ownerText(order: OrderPayload, orderId: string): string {
  const lines = order.items
    .map((i) => `  - ${i.name} x${i.quantity}  =  ${eur(i.price * i.quantity)}`)
    .join("\n");

  return [
    `NEUE BESTELLUNG  #${orderId}`,
    `==============================`,
    ``,
    `Kunde:    ${order.name}`,
    `Telefon:  ${order.phone}`,
    `E-Mail:   ${order.email}`,
    `Adresse:  ${order.address}`,
    ``,
    `Artikel:`,
    lines,
    ``,
    `GESAMT:   ${eur(order.total)}`,
    ``,
    order.notes ? `Anmerkung: ${order.notes}` : `Anmerkung: -`,
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------
export async function sendOrderEmails(order: OrderPayload, orderId: string) {
  const t = getTransporter();
  const from = process.env.SMTP_FROM ?? process.env.SMTP_USER!;
  const ownerTo = process.env.ORDER_NOTIFICATION_EMAIL ?? process.env.SMTP_USER!;

  await Promise.all([
    t.sendMail({
      from,
      to: order.email,
      subject: `Bestellbestätigung #${orderId} · Rosso Mille Miglia`,
      html: customerHtml(order, orderId),
    }),
    t.sendMail({
      from,
      to: ownerTo,
      subject: `🍕 Neue Bestellung #${orderId} — ${order.name} (${eur(order.total)})`,
      text: ownerText(order, orderId),
      replyTo: order.email,
    }),
  ]);
}

export async function sendContactEmail(data: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}) {
  const t = getTransporter();
  const from = process.env.SMTP_FROM ?? process.env.SMTP_USER!;
  const ownerTo = process.env.ORDER_NOTIFICATION_EMAIL ?? process.env.SMTP_USER!;

  await t.sendMail({
    from,
    to: ownerTo,
    replyTo: data.email,
    subject: `✉️ ${data.subject ?? "Neue Nachricht"} — ${data.name}`,
    text: `Anliegen: ${data.subject ?? "-"}\nVon: ${data.name} <${data.email}>\n\n${data.message}`,
  });
}
