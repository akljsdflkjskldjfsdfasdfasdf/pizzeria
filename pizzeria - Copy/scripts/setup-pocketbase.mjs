/**
 * Optional helper: creates the `orders` and `contacts` collections in PocketBase
 * automatically, so you don't have to click them together in the admin UI.
 *
 * Usage (PowerShell), with PocketBase already running (`.\pocketbase.exe serve`)
 * and a superuser/admin account created at http://127.0.0.1:8090/_/ :
 *
 *   $env:PB_ADMIN_EMAIL="admin@example.com"
 *   $env:PB_ADMIN_PASSWORD="your-admin-password"
 *   node scripts/setup-pocketbase.mjs
 *
 * Safe to run multiple times — it skips collections that already exist.
 */
import PocketBase from "pocketbase";

const url = process.env.NEXT_PUBLIC_POCKETBASE_URL || "http://127.0.0.1:8090";
const email = process.env.PB_ADMIN_EMAIL;
const password = process.env.PB_ADMIN_PASSWORD;

if (!email || !password) {
  console.error(
    "✗ Set PB_ADMIN_EMAIL and PB_ADMIN_PASSWORD env vars (your PocketBase admin login)."
  );
  process.exit(1);
}

const pb = new PocketBase(url);

async function authAdmin() {
  // PocketBase >= 0.23 stores admins in the _superusers collection.
  try {
    await pb.collection("_superusers").authWithPassword(email, password);
    return;
  } catch {
    // Fallback for older PocketBase versions.
    if (pb.admins?.authWithPassword) {
      await pb.admins.authWithPassword(email, password);
      return;
    }
    throw new Error("Admin login failed. Check email/password and PocketBase version.");
  }
}

const collections = [
  {
    name: "orders",
    type: "base",
    createRule: "", // public can create orders from the website
    listRule: null, // reads only from the admin UI
    viewRule: null,
    fields: [
      { name: "name", type: "text", required: true },
      { name: "phone", type: "text", required: true },
      { name: "email", type: "email", required: true },
      { name: "address", type: "text", required: true },
      { name: "items", type: "json", required: true, maxSize: 200000 },
      { name: "notes", type: "text" },
      { name: "subtotal", type: "number" },
      { name: "total", type: "number", required: true },
      { name: "status", type: "text" },
      { name: "created", type: "autodate", onCreate: true },
      { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
    ],
  },
  {
    name: "contacts",
    type: "base",
    createRule: "",
    listRule: null,
    viewRule: null,
    fields: [
      { name: "name", type: "text", required: true },
      { name: "email", type: "email", required: true },
      { name: "subject", type: "text" },
      { name: "message", type: "text", required: true, maxSize: 5000 },
      { name: "created", type: "autodate", onCreate: true },
    ],
  },
];

async function main() {
  await authAdmin();
  console.log("✓ Authenticated as admin");

  const existing = await pb.collections.getFullList();
  const existingNames = new Set(existing.map((c) => c.name));

  for (const col of collections) {
    if (existingNames.has(col.name)) {
      console.log(`• "${col.name}" already exists — skipping`);
      continue;
    }
    await pb.collections.create(col);
    console.log(`✓ Created collection "${col.name}"`);
  }

  console.log("\nDone! Orders and contacts collections are ready.");
}

main().catch((err) => {
  console.error("✗ Setup failed:", err?.message || err);
  process.exit(1);
});
