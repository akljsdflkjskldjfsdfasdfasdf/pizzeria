import { NextResponse } from "next/server";
import { pb } from "@/lib/pocketbase";
import { sendContactEmail } from "@/lib/mail";
import type { ContactPayload } from "@/types";

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Neispravan zahtev." },
      { status: 400 }
    );
  }

  if (!body.name || !body.email || !body.message) {
    return NextResponse.json(
      { ok: false, message: "Popuni sva polja." },
      { status: 400 }
    );
  }

  // 1) Save to PocketBase
  let record;
  try {
    record = await pb.collection("contacts").create(
      {
        name: body.name,
        email: body.email,
        subject: body.subject ?? "",
        message: body.message,
      },
      { requestKey: null }
    );
  } catch (err) {
    console.error("PocketBase contact error:", err);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Poruka nije sačuvana. Proveri da li PocketBase radi i da kolekcija 'contacts' postoji sa Create pravilom.",
      },
      { status: 500 }
    );
  }

  // 2) Notify the restaurant (non-fatal)
  try {
    await sendContactEmail(body);
  } catch (err) {
    console.error("Contact email error:", err);
  }

  return NextResponse.json({ ok: true, id: record.id });
}
