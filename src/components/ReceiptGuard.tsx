"use client";

import { ArrowUpRight, CalendarPlus, Check, ChevronDown, Copy, LoaderCircle, MessageSquareText, TriangleAlert } from "lucide-react";
import { useRef, useState } from "react";
import type { GuardItem, GuardMessage, GuardResult, ToolCall } from "@/lib/receipt-guard-types";

const DAY = 86_400_000;
const usDate = (daysAgo: number) => new Date(Date.now() - daysAgo * DAY).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
const ukDate = (daysAgo: number) => new Date(Date.now() - daysAgo * DAY).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const SAMPLES: { label: string; text: () => string }[] = [
  {
    label: "An old order with a surprise",
    text: () => `BestBuy.com order confirmation
Best Buy
Order number: BBY01-806551234567
Order date: October 20, 2026

Dreo Space Heater DR-HSH015       $89.99
Sony WH-1000XM5 Headphones       $329.99

Subtotal                         $419.98
Tax                               $34.65
Total                            $454.63`,
  },
  {
    label: "Holiday shopping",
    text: () => `BestBuy.com order confirmation
Best Buy
Order number: BBY01-807712345678
Order date: ${usDate(18)}

Apple iPad Air 11 128GB          $599.00
Sony WH-1000XM5 Headphones       $329.99
Keurig K-Mini Coffee Maker        $79.99

Subtotal                       $1,008.98
Tax                               $83.24
Total                          $1,092.22`,
  },
  {
    label: "A store in the UK",
    text: () => `Thank you for your order from Argos
Order number: 98123456
Order date: ${ukDate(9)}
Delivered: ${ukDate(7)}

1 x Ninja Dual Zone Air Fryer AF300UK   £199.99
1 x LEGO Millennium Falcon 75257        £139.99

Total                                   £339.98`,
  },
];

const longDay = (iso: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
const shortDay = (iso: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
function money(value: number | null, currency: string | null) {
  if (value === null) return "";
  return currency ? new Intl.NumberFormat("en-US", { style: "currency", currency }).format(value) : value.toFixed(2);
}
const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

async function post<T>(body: object): Promise<T> {
  let res: Response;
  try {
    res = await fetch("/api/receipt-guard", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  } catch {
    throw new Error("No connection. Check your internet and try again.");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error ?? "Something went wrong. Please try again.");
  return data as T;
}

/** A reminder two days before the last day, as a file every calendar opens. */
function calendarFile(item: GuardItem, store: string) {
  const last = new Date(`${item.deadline}T00:00:00Z`);
  const start = new Date(Math.max(last.getTime() - 2 * DAY, Math.min(Date.now(), last.getTime())));
  const stamp = (d: Date) => d.toISOString().slice(0, 10).replaceAll("-", "");
  const escape = (s: string) => s.replace(/([\\;,])/g, "\\$1").replace(/\r?\n/g, "\\n");
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Receipt Guard//EN", "BEGIN:VEVENT",
    `UID:${item.id}-${stamp(last)}-${Date.now()}@receipt-guard`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, "")}`,
    `DTSTART;VALUE=DATE:${stamp(start)}`,
    `DTEND;VALUE=DATE:${stamp(new Date(start.getTime() + DAY))}`,
    `SUMMARY:${escape(`Return ${item.name} to ${store}, last day ${shortDay(item.deadline!)}`)}`,
    ...(item.sourceUrl ? [`DESCRIPTION:${escape(`Store rules: ${item.sourceUrl}`)}`] : []),
    "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Return reminder", "TRIGGER:PT9H", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ];
  const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "return-reminder.ics" });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const button = "inline-flex h-10 items-center gap-2 rounded-lg px-4 text-[14px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-50";

export function ReceiptGuard() {
  const [text, setText] = useState("");
  const [date, setDate] = useState("");
  const [member, setMember] = useState(false);
  const [result, setResult] = useState<GuardResult | null>(null);
  const [calls, setCalls] = useState<ToolCall[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const run = useRef(0);
  const output = useRef<HTMLDivElement>(null);

  async function check(receipt: string, purchaseDate = "") {
    const mine = ++run.current;
    setBusy(true);
    setError(null);
    try {
      const r = await post<GuardResult>({ action: "check", text: receipt, purchaseDate, member });
      if (mine !== run.current) return;
      setResult(r);
      setCalls(r.calls);
      if (window.innerWidth < 1024) requestAnimationFrame(() => output.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch (e) {
      if (mine !== run.current) return;
      setResult(null);
      setError((e as Error).message);
    } finally {
      if (mine === run.current) setBusy(false);
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void check(text, date);
        }}
        className="lg:sticky lg:top-6"
      >
        <div className="mb-5 text-[14px] text-black/60">
          Try a sample, or paste your own below:
          <div className="mt-2.5 flex flex-wrap gap-2">
            {SAMPLES.map((s) => (
              <button
                key={s.label}
                type="button"
                disabled={busy}
                onClick={() => {
                  const sample = s.text();
                  setText(sample);
                  setDate("");
                  void check(sample);
                }}
                className={`${button} h-9 border border-black/15 bg-white/60 px-3.5 font-medium text-black/80 hover:border-black/40`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-white px-5 pt-5 pb-8 shadow-[0_1px_2px_rgba(0,0,0,.08),0_18px_40px_-20px_rgba(0,0,0,.35)] [mask:conic-gradient(from_-45deg_at_bottom,#0000,#000_1deg_89deg,#0000_90deg)_50%/14px_100%]">
          <label htmlFor="receipt" className="font-mono text-[12px] text-black/55">Your receipt or order email</label>
          <textarea
            id="receipt"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={12}
            maxLength={20000}
            spellCheck={false}
            placeholder={"Best Buy\nOrder date: December 3, 2026\n\nSony WH-1000XM5   $329.99"}
            className="mt-2 block w-full resize-y bg-transparent font-mono text-[12.5px] leading-[1.75] whitespace-pre text-black outline-none placeholder:text-black/30"
          />
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-[14px]">
          <label className="inline-flex items-center gap-2 text-black/70">
            <input type="checkbox" checked={member} onChange={(e) => setMember(e.target.checked)} className="size-4 accent-ink" /> I&apos;m in the store&apos;s member program
          </label>
          {(result?.missing === "date" || date) && (
            <label className="inline-flex items-center gap-2 text-black/70">
              Bought on <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="h-9 rounded-md border border-black/20 bg-white px-2 [color-scheme:light]" />
            </label>
          )}
        </div>
        <button type="submit" disabled={busy || text.trim().length < 10} className={`${button} mt-5 h-12 w-full justify-center bg-ink text-[15px] text-white hover:bg-black/80`}>
          {busy ? <><LoaderCircle size={17} className="animate-spin" aria-hidden /> Checking the rules</> : "Check this receipt"}
        </button>
      </form>

      <div ref={output} aria-live="polite" aria-busy={busy} className={`scroll-mt-4 transition-opacity ${busy ? "opacity-50" : ""}`}>
        {error ? (
          <p role="alert" className="rounded-xl border border-red-700/25 bg-red-50 px-5 py-4 text-[15px] text-red-900">{error}</p>
        ) : result ? (
          <Result result={result} member={member} calls={calls} onCalls={(more) => setCalls((c) => [...c, ...more])} />
        ) : (
          <ul className="divide-y divide-black/10 border-y border-black/10 text-[15px] leading-relaxed text-black/65">
            <li className="py-5"><strong className="block text-ink">The last day for each item</strong>With holiday extensions, member rules and the store&apos;s own words next to it.</li>
            <li className="py-5"><strong className="block text-ink">Recalls that pay you back</strong>A recall can mean a refund or a new one, even when the return window is closed.</li>
            <li className="py-5"><strong className="block text-ink">The message, ready to send</strong>For a return, or for the difference when the price went down after you bought it.</li>
          </ul>
        )}
      </div>
    </div>
  );
}

/** What the notice offers, in plain words: "a refund or a replacement". */
function remedyWords(items: GuardItem[]): string | null {
  const words: Record<string, string> = { refund: "a refund", replace: "a replacement", repair: "a repair" };
  const found = [...new Set(items.flatMap((i) => i.recall?.options ?? []).map((o) => words[o.toLowerCase()]).filter(Boolean))];
  return found.length ? found.join(" or ") : null;
}

function headline(r: GuardResult): { title: string; note: string | null } {
  const recalledItems = r.items.filter((i) => i.state === "recalled");
  const recalled = recalledItems.length;
  const remedy = remedyWords(recalledItems);
  const open = r.items.filter((i) => i.status === "open");
  const store = r.store?.name;
  if (r.missing === "items") return { title: "No items found in this text.", note: "Paste the lines with the product names and prices." };
  if (r.missing === "store") return { title: "Which store is this?", note: "The name was not found. Add it as the first line and check again." };
  if (r.missing === "date") return { title: "When did you buy it?", note: `Add the date on the left and check again${store ? ` to see the days left at ${store}` : ""}.` };
  if (r.missing === "rules") return { title: `No return rules for ${store} yet.`, note: "The recall check below still counts." };
  const value = `${plural(open.length, "item")} worth ${money(r.openTotal, r.currency)}`;
  if (recalled) return { title: `${recalled === 1 ? "One item was" : `${recalled} items were`} recalled.`, note: open.length ? `${remedy ? `The recall gets you ${remedy}. ` : ""}You can also still return ${value} to ${store}.` : `The return window at ${store} is closed, but the recall ${remedy ? `still gets you ${remedy}` : "does not depend on it"}.` };
  if (open.length) return { title: `You can still return ${value}.`, note: `Bought at ${store} on ${longDay(r.purchaseDate!)}.` };
  return { title: "The return window is closed.", note: `Bought at ${store} on ${longDay(r.purchaseDate!)}. No recall was found.` };
}

function Result({ result: r, member, calls, onCalls }: { result: GuardResult; member: boolean; calls: ToolCall[]; onCalls: (c: ToolCall[]) => void }) {
  const { title, note } = headline(r);
  return (
    <div>
      <h2 className="display text-[clamp(1.7rem,3.4vw,2.5rem)] leading-[1.1]">{title}</h2>
      {note && <p className="mt-2.5 text-[16px] text-black/65">{note}</p>}
      <ul className="mt-7 space-y-4">
        {r.items.map((i) => <Item key={`${r.orderNumber}-${r.purchaseDate}-${i.id}`} item={i} result={r} member={member} onCalls={onCalls} />)}
      </ul>
      <details className="group mt-7 text-[13px] text-black/60">
        <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 hover:text-black">
          <ChevronDown size={15} className="transition-transform group-open:rotate-180" aria-hidden /> {plural(calls.length, "MCP call")} behind this answer
        </summary>
        <ol className="mt-3 space-y-1 font-mono text-[12px]">
          {calls.map((c, n) => <li key={n} className="flex justify-between gap-4 border-b border-black/5 pb-1"><span>{c.tool}</span><span className="tabular-nums">{c.ok ? `${c.ms} ms` : "no answer"}</span></li>)}
        </ol>
      </details>
    </div>
  );
}

function Countdown({ item: i }: { item: GuardItem }) {
  if (i.status === "open" && i.deadline) {
    const soon = (i.daysLeft ?? 99) <= 5;
    return (
      <div className={`shrink-0 text-right ${soon ? "text-red-700" : "text-ink"}`}>
        <span className="display block text-[30px] leading-none tabular-nums">{i.daysLeft === 0 ? "Today" : i.daysLeft}</span>
        <span className="mt-1 block text-[12px] text-black/60">{i.daysLeft === 0 ? "is the last day" : `day${i.daysLeft === 1 ? "" : "s"} left, until ${shortDay(i.deadline)}`}</span>
      </div>
    );
  }
  if (i.status === "closed" && i.deadline) return <p className="shrink-0 text-right text-[13px] text-black/55">Return window<br />closed {shortDay(i.deadline)}</p>;
  if (i.status === "ask") return <p className="shrink-0 text-right text-[13px] text-black/55">Ask the store</p>;
  return null;
}

function Item({ item: i, result: r, member, onCalls }: { item: GuardItem; result: GuardResult; member: boolean; onCalls: (c: ToolCall[]) => void }) {
  const [message, setMessage] = useState<GuardMessage | null>(null);
  const [pending, setPending] = useState<"return" | "price" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [asking, setAsking] = useState(false);
  const [now, setNow] = useState("");
  const recalled = i.state === "recalled";
  const store = r.store?.name ?? "the store";
  // Someone who holds a recalled product follows the recall, not the return desk.
  const canReturn = i.status === "open" && !recalled;
  const canDrop = canReturn && r.priceDrop !== null && i.price !== null;

  async function write(kind: "return" | "price") {
    setPending(kind);
    setError(null);
    try {
      const m = await post<GuardMessage>({
        action: "message", kind, store: r.store!.id, purchaseDate: r.purchaseDate, deliveryDate: r.deliveryDate, channel: r.channel, member, order: r.orderNumber, item: i.name, paid: i.price, now: kind === "price" ? Number(now) : null,
      });
      setMessage(m);
      onCalls(m.calls);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setPending(null);
    }
  }

  return (
    <li className={`rounded-2xl border bg-white p-5 sm:p-6 ${recalled ? "border-red-700/40" : "border-black/10"}`}>
      <div className="flex items-start justify-between gap-5">
        <div className="min-w-0">
          <h3 className="text-[17px] leading-snug font-semibold wrap-anywhere">{i.name}</h3>
          <p className="mt-0.5 text-[14px] text-black/55 tabular-nums">{money(i.price, r.currency)}</p>
        </div>
        <Countdown item={i} />
      </div>

      {i.recall && (
        <div className={`mt-4 rounded-xl px-4 py-3.5 text-[14.5px] leading-relaxed ${recalled ? "bg-red-50 text-red-950" : "bg-amber-50 text-amber-950"}`}>
          <p className="flex items-start gap-2 font-semibold">
            <TriangleAlert size={17} className="mt-0.5 shrink-0" aria-hidden />
            {recalled ? `Stop using it. Recalled on ${longDay(i.recall.date)}.` : "Possibly recalled. Compare the label with the notice."}
          </p>
          {recalled ? (
            <>
              {i.recall.hazard && <p className="mt-1.5">{i.recall.hazard}</p>}
              {i.recall.remedy && <p className="mt-1.5"><strong>What you get:</strong> {i.recall.remedy}</p>}
              {i.recall.contact && <p className="mt-1.5 wrap-anywhere"><strong>Who to contact:</strong> {i.recall.contact}</p>}
              {i.recall.soldAt && <p className="mt-1.5 text-[13px] opacity-75">{i.recall.soldAt}</p>}
            </>
          ) : (
            <p className="mt-1.5">{i.recall.title}</p>
          )}
          {i.recall.url && <Out href={i.recall.url} className="mt-2">Read the official notice</Out>}
        </div>
      )}

      {i.quote && (
        <p className="mt-4 text-[14px] leading-relaxed text-black/65">
          {store} says: &ldquo;{i.quote}&rdquo;{" "}
          {i.sourceUrl && <Out href={i.sourceUrl}>{i.readOn ? `store page, read ${shortDay(i.readOn)}` : "store page"}</Out>}
        </p>
      )}
      {i.status === "open" && (i.holiday || i.fee || i.earliest || i.conditions.length > 0) && (
        <ul className="mt-2 space-y-1 text-[14px] text-black/65">
          {i.holiday && i.deadline && <li>Holiday rule: things bought around this time can go back until {shortDay(i.deadline)}.</li>}
          {i.fee && <li>Possible restocking fee: {i.fee}</li>}
          {i.earliest && <li>The store counts from delivery, so your real last day can be later.</li>}
          {i.conditions.map((c) => <li key={c}>{c}</li>)}
        </ul>
      )}
      {i.state === "unchecked" && <p className="mt-2 text-[14px] text-amber-800">The recall check gave no answer for this item. Check again in a moment.</p>}

      {(canReturn || canDrop) && (
        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" disabled={pending !== null} onClick={() => void write("return")} className={`${button} bg-ink text-white hover:bg-black/80`}>
            {pending === "return" ? <LoaderCircle size={16} className="animate-spin" aria-hidden /> : <MessageSquareText size={16} aria-hidden />} Write the return message
          </button>
          {canDrop && !asking && <button type="button" onClick={() => setAsking(true)} className={`${button} border border-black/15 hover:border-black/40`}>It got cheaper</button>}
          {i.deadline && <button type="button" onClick={() => calendarFile(i, store)} className={`${button} border border-black/15 hover:border-black/40`}><CalendarPlus size={16} aria-hidden /> Remind me</button>}
        </div>
      )}
      {canDrop && asking && (
        <form
          className="mt-3 flex flex-wrap items-center gap-2 text-[14px]"
          onSubmit={(e) => {
            e.preventDefault();
            void write("price");
          }}
        >
          <label htmlFor={`now-${i.id}`} className="text-black/70">Price at {store} today</label>
          <input id={`now-${i.id}`} type="number" inputMode="decimal" min="0" max={i.price!} step="0.01" required autoFocus value={now} onChange={(e) => setNow(e.target.value)} className="h-10 w-28 rounded-lg border border-black/20 px-3 tabular-nums [color-scheme:light]" />
          <button type="submit" disabled={pending !== null} className={`${button} bg-ink text-white hover:bg-black/80`}>{pending === "price" ? <LoaderCircle size={16} className="animate-spin" aria-hidden /> : null} Ask for the difference</button>
          {r.priceDrop?.until && <span className="text-black/55">Possible until {shortDay(r.priceDrop.until)}</span>}
        </form>
      )}
      {error && <p role="alert" className="mt-3 text-[14px] text-red-800">{error}</p>}
      {message && <Message message={message} store={store} />}
    </li>
  );
}

function Message({ message: m, store }: { message: GuardMessage; store: string }) {
  const [copied, setCopied] = useState(false);
  if (!m.body) return <p className="mt-4 text-[14px] text-black/70">{m.action ?? `${store} has no written rule for this. Ask their support.`}</p>;
  return (
    <div className="mt-4 rounded-xl bg-paper px-4 py-4 text-[14px] leading-relaxed">
      {m.kind === "price" && m.amount !== null && <p className="mb-2 font-semibold">You can ask for {money(m.amount, m.currency)} back.</p>}
      <p className="font-semibold">{m.subject}</p>
      <p className="mt-2 whitespace-pre-line text-black/80">{m.body}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(m.body!);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            } catch {
              setCopied(false);
            }
          }}
          className={`${button} h-9 bg-ink text-white hover:bg-black/80`}
        >
          {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />} {copied ? "Copied" : "Copy message"}
        </button>
        {m.url && <Out href={m.url}>Send it on the {store} page</Out>}
        {m.phone && <span className="text-black/60">or call {m.phone}</span>}
      </div>
    </div>
  );
}

function Out({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-0.5 font-medium underline underline-offset-2 hover:no-underline ${className}`}>
      {children} <ArrowUpRight size={14} aria-hidden />
    </a>
  );
}
