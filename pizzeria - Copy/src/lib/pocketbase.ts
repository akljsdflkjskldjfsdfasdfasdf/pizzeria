import PocketBase from "pocketbase";

const url =
  process.env.NEXT_PUBLIC_POCKETBASE_URL ?? "http://127.0.0.1:8090";

/**
 * Shared PocketBase client.
 * Used on the server (API routes) to create order/contact records, and can be
 * imported on the client for reads if needed.
 */
export const pb = new PocketBase(url);

// In the browser, disable auto-cancellation so quick successive requests
// (e.g. while typing) don't cancel each other.
if (typeof window !== "undefined") {
  pb.autoCancellation(false);
}
