import "server-only";
import type { GuardItem, GuardMessage, GuardResult, Recall, RecallCheck, ToolCall } from "./receipt-guard-types";

/**
 * Receipt Guard: what a shopper can still get back from one receipt. Store rules, deadlines, recalls and
 * messages come from the Pricemend MCP server. With PRICEMEND_API_KEY it knows every store of the plan,
 * without it the open example stores (Best Buy, Target and others) still work.
 */
const MCP_URL = "https://pricemend.com/mcp";
const MAX_ITEMS = 8;

type Json = Record<string, unknown>;
export class GuardError extends Error {}

/** One MCP tool call. The server is stateless, so no session is opened first. */
async function callTool<T>(name: string, args: Json, log: ToolCall[]): Promise<T> {
  const started = Date.now();
  const entry: ToolCall = { tool: name, ms: 0, ok: false };
  log.push(entry);
  const key = process.env.PRICEMEND_API_KEY;
  try {
    const res = await fetch(MCP_URL, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json, text/event-stream", ...(key && { authorization: `Bearer ${key}` }) },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }),
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    });
    const raw = await res.text();
    // The answer is plain JSON or the last "data:" line of an event stream.
    const line = raw.trimStart().startsWith("{") ? raw : raw.split("\n").filter((l) => l.startsWith("data:")).pop()?.slice(5);
    const message = line ? (JSON.parse(line) as { result?: { isError?: boolean; structuredContent?: unknown; content?: { text?: string }[] }; error?: { message?: string } }) : null;
    const text = message?.result?.content?.[0]?.text;
    if (!res.ok || !message?.result || message.result.isError) throw new GuardError(text ?? message?.error?.message ?? `The rules service answered ${res.status}`);
    entry.ok = true;
    return (message.result.structuredContent ?? JSON.parse(text ?? "null")) as T;
  } finally {
    entry.ms = Date.now() - started;
  }
}

type ParsedItem = { description: string; price: number | null; final_sale: boolean };
type PolicyItem = {
  description: string; price: number | null; verdict: string; eligible: boolean; decided_by?: string | null; deadline: string | null; days_left: number | null; deadline_is_earliest: boolean;
  exceptions?: { rule: string; detail: string; shop_says?: string }[];
  rule?: { quote: string | null; source_url: string | null; read_on: string | null } | null;
  notes?: string[];
};
type Parsed = {
  retailer: { id: string; name: string } | null;
  retailer_candidates: { id: string; name: string }[];
  purchase_date: string | null;
  channel: string;
  order_number: string | null;
  items: ParsedItem[];
  policy: { currency: string; country: string; items: PolicyItem[] } | null;
  price_adjustment?: { offered: boolean; window_days: number | null; deadline: string | null };
  notes?: string[];
};
type RecallAnswer = {
  recalls: { confidence: string; title: string; product?: string; firms?: string[]; recall_date: string; hazards?: string[]; remedies?: string[]; remedy_options?: string[]; consumer_contact?: string; sold_at?: string[]; url: string; source_name: string }[];
};

const MONTHS = "jan feb mar apr may jun jul aug sep oct nov dec".split(" ");
const MONTH = "(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?";
const iso = (y: string, m: string, d: string) => `${y}-${String(MONTHS.indexOf(m.toLowerCase()) + 1).padStart(2, "0")}-${d.padStart(2, "0")}`;

/** "10 December 2026", the way most of the world writes it. The receipt reader only knows month-first dates. */
function dayFirst(line: string): string | null {
  const m = new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+${MONTH},?\\s+(20\\d{2})\\b`, "i").exec(line);
  return m && iso(m[3], m[2], m[1]);
}
function monthFirst(line: string): string | null {
  const m = new RegExp(`\\b${MONTH}\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(20\\d{2})\\b`, "i").exec(line);
  return m && iso(m[3], m[1], m[2]);
}

export function readDates(text: string): { bought: string | null; delivered: string | null } {
  let bought: string | null = null;
  let delivered: string | null = null;
  for (const line of text.split("\n")) {
    if (/deliver|arriv/i.test(line)) delivered ??= dayFirst(line) ?? monthFirst(line);
    else bought ??= dayFirst(line);
  }
  return { bought, delivered };
}

/** The receipt reader finds the shop "Ember" inside "December" when it does not know the store, so months go out short. */
export const shortMonths = (text: string) => text.replace(/\b(sep|nov|dec)t?ember\b(?=,?\s+\d)/gi, "$1");

/** "Total" at the end of a receipt is a sum, not something that was bought. */
export const isSum = (name: string) => /^((grand|order|sub|basket|net)[ -]?)?total( (due|paid|amount))?\s*:?$/i.test(name.trim());
const clean = (name: string) => name.replace(/^\d+\s*x\s+/i, "").trim();
const link = (url: string | null | undefined) => (url && /^https:\/\//i.test(url) ? encodeURI(decodeURI(url)) : null);

async function findRecall(name: string, store: string | null, log: ToolCall[]): Promise<RecallCheck> {
  try {
    const r = await callTool<RecallAnswer>("check_recall", { receipt_line: name, ...(store && { retailer_id: store }) }, log);
    // "possible" compares words only, so an air fryer matches the recall of another brand's air fryer. Receipts put
    // the brand first: such a hit counts only when the notice has that word too.
    const brand = name.toLowerCase().match(/[\p{L}\d]{2,}/u)?.[0] ?? "";
    const names = (x: RecallAnswer["recalls"][number]) => ` ${[x.title, x.product, ...(x.firms ?? [])].join(" ").toLowerCase().replace(/[^\p{L}\d]+/gu, " ")} `;
    const hit = ["exact", "strong", "possible"].flatMap((c) => r.recalls.filter((x) => x.confidence === c && (c !== "possible" || names(x).includes(` ${brand} `))))[0];
    if (!hit) return { state: "none" };
    const recall: Recall = {
      title: hit.title,
      date: hit.recall_date,
      hazard: hit.hazards?.[0] ?? null,
      remedy: hit.remedies?.[0] ?? null,
      options: hit.remedy_options ?? [],
      soldAt: hit.sold_at?.[0]?.replace(/\s+/g, " ") ?? null,
      contact: hit.consumer_contact ?? null,
      url: link(hit.url),
      source: hit.source_name.replace(/\s*\(.*\)$/, ""),
    };
    return { state: hit.confidence === "possible" ? "maybe" : "recalled", recall };
  } catch {
    // The deadlines are still useful, so one failed check must not hide them. The page says it was not checked.
    return { state: "unchecked" };
  }
}

export async function checkReceipt(input: { text: string; purchaseDate: string | null; member: boolean }): Promise<GuardResult> {
  const calls: ToolCall[] = [];
  const dates = readDates(input.text);
  const bought = input.purchaseDate ?? dates.bought;
  const parsed = await callTool<Parsed>("parse_receipt", {
    text: shortMonths(input.text),
    member: input.member,
    ...(bought && { purchase_date: bought }),
    ...(dates.delivered && { delivery_date: dates.delivered }),
  }, calls);

  const store = parsed.retailer && { id: parsed.retailer.id, name: parsed.retailer.name };
  const lines = parsed.items.filter((i) => !isSum(i.description));
  const rules = parsed.policy?.items.filter((i) => !isSum(i.description)) ?? [];
  const recalls = await Promise.all(lines.slice(0, MAX_ITEMS).map((i) => findRecall(clean(i.description), store?.id ?? null, calls)));

  const items = lines.map((line, i): GuardItem => {
    const rule = rules[i]?.description === line.description ? rules[i] : null;
    const status = !rule ? "unknown" : rule.eligible ? "open" : rule.verdict === "expired" ? "closed" : "ask";
    return {
      id: i,
      name: clean(line.description),
      line: line.description,
      price: line.price,
      status,
      deadline: rule?.deadline ?? null,
      daysLeft: rule?.days_left ?? null,
      earliest: rule?.deadline_is_earliest ?? false,
      holiday: rule?.decided_by === "holiday_extension",
      fee: rule?.exceptions?.find((e) => e.rule === "restocking_fee")?.shop_says ?? null,
      conditions: rule?.exceptions?.filter((e) => e.rule !== "restocking_fee").map((e) => e.detail) ?? [],
      quote: rule?.rule?.quote ?? null,
      sourceUrl: link(rule?.rule?.source_url),
      readOn: rule?.rule?.read_on ?? null,
      notes: rule?.notes?.filter((n) => !/member=true|delivery_date/.test(n)) ?? [],
      ...(recalls[i] ?? { state: "unchecked" as const }),
    };
  });
  const rank = (i: GuardItem) => (i.state === "recalled" ? 0 : i.status === "open" ? 1 : i.status === "ask" ? 2 : 3);
  items.sort((a, b) => rank(a) - rank(b) || (a.daysLeft ?? 9999) - (b.daysLeft ?? 9999));

  const drop = parsed.price_adjustment;
  return {
    store,
    country: parsed.policy?.country ?? null,
    currency: parsed.policy?.currency ?? null,
    purchaseDate: parsed.purchase_date,
    deliveryDate: dates.delivered,
    channel: parsed.channel === "in_store" ? "in_store" : "online",
    orderNumber: parsed.order_number,
    items,
    openTotal: items.filter((i) => i.status === "open").reduce((sum, i) => sum + (i.price ?? 0), 0),
    priceDrop: drop?.offered ? { until: drop.deadline, days: drop.window_days } : null,
    missing: !items.length ? "items" : !store ? "store" : !parsed.purchase_date ? "date" : !parsed.policy ? "rules" : null,
    calls,
  };
}

type Claim = {
  status: string; amount: number | null; currency: string | null; deadline: string | null; action: string | null;
  file_with?: { how?: string; note?: string; channels?: { online?: string | null; phone?: string | null; in_store?: string | null } } | null;
  message?: { subject: string; body: string } | null;
};

export async function writeMessage(input: {
  kind: "return" | "price"; store: string; purchaseDate: string; deliveryDate: string | null; channel: string; member: boolean; order: string | null; item: string; paid: number | null; now: number | null;
}): Promise<GuardMessage> {
  const calls: ToolCall[] = [];
  const base = {
    retailer_id: input.store,
    purchase_date: input.purchaseDate,
    price_paid: input.paid,
    delivery_date: input.deliveryDate,
    order_number: input.order,
    item_description: input.item,
    channel: input.channel,
    member: input.member,
  };
  const c = input.kind === "price"
    ? await callTool<Claim>("prepare_claim", { ...base, claim_type: "price_adjustment", current_price: input.now }, calls)
    : await callTool<Claim>("start_return", base, calls);
  const url = c.file_with?.channels?.online;
  return {
    kind: input.kind,
    amount: c.amount,
    currency: c.currency,
    deadline: c.deadline,
    action: c.action,
    url: link(url),
    phone: c.file_with?.channels?.phone ?? null,
    inStore: c.file_with?.channels?.in_store ?? null,
    subject: c.message?.subject ?? null,
    body: c.message?.body ?? null,
    calls,
  };
}
