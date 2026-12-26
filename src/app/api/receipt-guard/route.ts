import { checkReceipt, GuardError, writeMessage } from "@/lib/receipt-guard";

export const maxDuration = 40;

const WINDOW_MS = 10 * 60_000;
const LIMIT = 30;
const hits = new Map<string, number[]>();

/** Per visitor and per server instance: enough to stop a script from using up the key. */
function tooMany(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.delete(hits.keys().next().value!);
  return recent.length > LIMIT;
}

const text = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);
const day = (v: unknown) => (typeof v === "string" && /^20\d{2}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) ? v : null);
const money = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 && v < 1e6 ? v : null);
const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(req: Request) {
  if (req.headers.get("sec-fetch-site") !== "same-origin") return fail("Open the page to use this.", 403);
  if (tooMany(req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local")) return fail("That was a lot of receipts. Please wait a few minutes.", 429);
  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 30_000) return fail("This text is too long. Paste one receipt.", 413);
    body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return fail("The request could not be read.", 400);
  }

  try {
    if (body.action === "check") {
      const receipt = text(body.text, 20_000);
      if (!receipt || receipt.length < 10) return fail("Paste the text of a receipt or an order email first.", 400);
      return Response.json(await checkReceipt({ text: receipt, purchaseDate: day(body.purchaseDate), member: body.member === true }));
    }
    if (body.action === "message") {
      const store = text(body.store, 80);
      const purchaseDate = day(body.purchaseDate);
      const item = text(body.item, 200);
      const kind = body.kind === "price" ? "price" : "return";
      const now = money(body.now);
      if (!store || !purchaseDate || !item || (kind === "price" && now === null)) return fail("Some details are missing.", 400);
      return Response.json(await writeMessage({
        kind, store, purchaseDate, item, now,
        deliveryDate: day(body.deliveryDate), channel: body.channel === "in_store" ? "in_store" : "online", member: body.member === true, order: text(body.order, 80), paid: money(body.paid),
      }));
    }
    return fail("Unknown action.", 400);
  } catch (err) {
    console.error("receipt-guard", err instanceof Error ? err.message : err);
    return fail(err instanceof GuardError ? "The store rules service could not answer this one. Please try again." : "The store rules service did not answer in time. Please try again.", 502);
  }
}
