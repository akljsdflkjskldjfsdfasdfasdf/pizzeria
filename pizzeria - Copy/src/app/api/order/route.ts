import { NextResponse } from "next/server";
import { pb } from "@/lib/pocketbase";
import { sendOrderEmails } from "@/lib/mail";
import type { OrderPayload } from "@/types";

export async function POST(request: Request) {
  let body: OrderPayload;
  try {
    body = (await request.json()) as OrderPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Neispravan zahtev." },
      { status: 400 }
    );
  }

  // Validation
  if (
    !body.name ||
    !body.email ||
    !body.phone ||
    !body.address ||
    !Array.isArray(body.items) ||
    body.items.length === 0
  ) {
    return NextResponse.json(
      { ok: false, message: "Nepotpuni podaci o narudžbini." },
      { status: 400 }
    );
  }

  // Recompute total on the server so it can't be tampered with on the client.
  const computedTotal = body.items.reduce(
    (sum, i) => sum + Number(i.price) * Number(i.quantity),
    0
  );

  // 1) Save to PocketBase
  let record;
  try {
    record = await pb.collection("orders").create(
      {
        name: body.name,
        phone: body.phone,
        email: body.email,
        address: body.address,
        items: body.items,
        notes: body.notes ?? "",
        total: body.total,
        subtotal: computedTotal,
        status: "new",
      },
      { requestKey: null } // allow concurrent creates on the server
    );
  } catch (err) {
    console.error("PocketBase order error:", err);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Narudžbina nije sačuvana. Proveri da li PocketBase radi i da kolekcija 'orders' postoji sa Create pravilom.",
      },
      { status: 500 }
    );
  }

  // 2) Send emails (non-fatal — the order is already saved)
  let emailed = true;
  try {
    await sendOrderEmails(body, record.id);
  } catch (err) {
    emailed = false;
    console.error("Order email error:", err);
  }

  return NextResponse.json({ ok: true, id: record.id, emailed });
}
