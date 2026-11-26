"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Bot, CalendarCheck, Check, CreditCard, FileText, MessageSquare, Mic, PhoneCall, Sparkles, Zap } from "lucide-react";
import { services, type Service } from "@/lib/data";
import { Reveal } from "./ui";

const gradients: Record<Service["visual"], string> = {
  agent: "from-[#0d1530] via-[#0b1124] to-[#070a16]",
  mcp: "from-[#0f1a1a] via-[#0a1414] to-[#060c0c]",
  voice: "from-[#24160c] via-[#1a1009] to-[#0e0905]",
  automation: "from-[#101a10] via-[#0b130b] to-[#070b07]",
  saas: "from-[#14102a] via-[#0e0b1f] to-[#080614]",
  payments: "from-[#1a0f22] via-[#120a18] to-[#09060d]",
};

function AgentVisual() {
  return (
    <div className="relative w-full max-w-[420px] space-y-3">
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-white/90 px-4 py-2.5 text-[14px] text-ink">
        Can annual plans be refunded?
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass rounded-2xl rounded-bl-md p-4">
        <div className="mb-2 flex items-center gap-2 text-[12px] text-white/50">
          <Bot size={14} className="text-cyan" /> AI agent
        </div>
        <p className="text-[14px] leading-relaxed text-white/90">
          Yes, within 30 days<sup className="ml-0.5 rounded bg-cyan/20 px-1 text-[10px] text-cyan">1</sup>, prorated after that for Enterprise<sup className="ml-0.5 rounded bg-violet/25 px-1 text-[10px] text-violet">2</sup>.
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-white/60">
          <span className="rounded-md border border-white/10 px-2 py-1">1 · Billing policy.pdf p.4</span>
          <span className="rounded-md border border-white/10 px-2 py-1">2 · Enterprise MSA §7.2</span>
        </div>
      </motion.div>
      <div className="space-y-2">
        {["searchDocs(\"refund policy\")", "createTicket(P2, Support)", "draftEmail → customer"].map((t, i) => (
          <motion.div key={t} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + i * 0.25 }} className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-3 py-2 font-mono text-[12px] text-white/75">
            {t}
            <Check size={14} className="text-mint" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function McpVisual() {
  const tools = ["get_sales_summary", "list_open_orders", "forecast_demand", "get_stock_alerts", "create_task", "log_call"];
  return (
    <div className="w-full max-w-[440px] overflow-hidden rounded-2xl border border-white/10 bg-black/40">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="font-mono text-[12px] text-white/50">.mcp.json</span>
        <span className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <i className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <i className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        </span>
      </div>
      <pre className="px-4 py-3 font-mono text-[12.5px] leading-6 text-white/80">
        <span className="text-white/40">{"{"}</span>
        {"\n  "}<span className="text-cyan">&quot;mcpServers&quot;</span>: {"{"}
        {"\n    "}<span className="text-cyan">&quot;your-app&quot;</span>: {"{"}
        {"\n      "}<span className="text-violet">&quot;type&quot;</span>: <span className="text-amber-300">&quot;http&quot;</span>,
        {"\n      "}<span className="text-violet">&quot;url&quot;</span>: <span className="text-amber-300">&quot;https://app/api/mcp&quot;</span>
        {"\n    }"}
        {"\n  }"}
        {"\n"}<span className="text-white/40">{"}"}</span>
      </pre>
      <div className="border-t border-white/10 px-4 py-3">
        <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">Tools your agent gets</div>
        <div className="flex flex-wrap gap-1.5">
          {tools.map((t, i) => (
            <motion.span key={t} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 + i * 0.12 }} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-white/75">
              {t}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}

function VoiceVisual() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((v) => v + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const mm = String(Math.floor((t + 47) / 60)).padStart(2, "0");
  const ss = String((t + 47) % 60).padStart(2, "0");
  return (
    <div className="relative flex w-full max-w-[460px] flex-col items-center">
      <div className="absolute right-0 top-0 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-[12px] font-semibold text-white">
        <PhoneCall size={13} className="text-mint" /> Live call · {mm}:{ss}
      </div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass mb-6 mr-auto mt-10 max-w-[260px] rounded-2xl px-4 py-3">
        <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">Caller</div>
        <div className="text-[14px] text-white/90">&ldquo;Can I come in this week for a site visit?&rdquo;</div>
      </motion.div>
      <div className="relative grid h-36 w-36 place-items-center">
        {[0, 1, 2].map((i) => (
          <span key={i} className="absolute inset-0 rounded-full border border-amber-200/25 animate-pulse-ring" style={{ animationDelay: `${i * 0.8}s` }} />
        ))}
        <div className="relative grid h-24 w-24 place-items-center rounded-full bg-[#f3e3cf] shadow-[0_0_60px_rgba(243,227,207,0.35)]">
          <Mic className="text-[#3b2a1a]" size={26} />
        </div>
        <div className="absolute -bottom-1 flex h-6 items-end gap-[3px]">
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.span key={i} className="w-[3px] rounded-full bg-amber-100/80" animate={{ height: [4, 8 + ((i * 7) % 16), 4] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.05 }} />
          ))}
        </div>
      </div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="ml-auto mt-6 max-w-[270px] rounded-2xl bg-[#f3e3cf] px-4 py-3 text-[#2b1d10]">
        <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2b1d10]/60">AI agent</div>
        <div className="text-[14px]">&ldquo;Of course. Tuesday at 10 or Thursday at 3?&rdquo;</div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1 }} className="mt-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-ink">
        <CalendarCheck size={15} className="text-emerald-600" /> Booked: Tue, 10:00 AM
      </motion.div>
    </div>
  );
}

function AutomationVisual() {
  const nodes = [
    { icon: Zap, label: "Webhook" },
    { icon: Sparkles, label: "AI qualify" },
    { icon: MessageSquare, label: "SMS + email" },
    { icon: CalendarCheck, label: "Booked" },
  ];
  return (
    <div className="w-full max-w-[460px] space-y-5">
      <div className="flex items-center justify-between">
        {nodes.map((n, i) => (
          <div key={n.label} className="flex flex-1 items-center">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: i * 0.2 }} className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-ink shadow-lg">
              <n.icon size={20} />
            </motion.div>
            {i < nodes.length - 1 && (
              <div className="relative mx-1 h-px flex-1 border-t border-dashed border-white/25">
                <motion.span className="absolute -top-[3px] h-1.5 w-1.5 rounded-full bg-mint" animate={{ left: ["0%", "100%"] }} transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.35, ease: "linear" }} />
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-between font-mono text-[10.5px] text-white/50">
        {nodes.map((n) => (
          <span key={n.label} className="w-14 text-center">{n.label}</span>
        ))}
      </div>
      <div className="glass rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-white/45">
          <span>workflow · lead-follow-up</span>
          <span className="flex items-center gap-1.5 text-mint"><i className="h-1.5 w-1.5 rounded-full bg-mint" />running</span>
        </div>
        {["New lead from website form", "Duplicate check · enriched", "Routed to owner", "Follow-up sent in under a minute"].map((s, i) => (
          <motion.div key={s} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.3 }} className="flex items-center justify-between border-b border-white/[0.06] py-2 text-[13px] text-white/80 last:border-0">
            {s}
            <Check size={14} className="text-mint" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SaasVisual() {
  const bars = [38, 62, 45, 78, 56, 88, 70];
  return (
    <div className="w-full max-w-[460px] overflow-hidden rounded-2xl border border-white/10 bg-black/40">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[11px] text-white/70">app.yourproduct.com</span>
        <span className="ml-auto rounded-md bg-violet/20 px-2 py-0.5 text-[11px] text-violet">Workspace: Acme</span>
      </div>
      <div className="grid grid-cols-3 gap-2 p-4">
        {[["Revenue", "$48.2k"], ["Active users", "1,284"], ["Open tickets", "12"]].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="text-[10px] uppercase tracking-[0.12em] text-white/45">{k}</div>
            <div className="mt-1 text-[18px] font-semibold text-white">{v}</div>
          </div>
        ))}
      </div>
      <div className="flex h-32 items-end gap-2 px-4 pb-4">
        {bars.map((h, i) => (
          <motion.div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-indigo to-cyan" initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />
        ))}
      </div>
    </div>
  );
}

function PaymentsVisual() {
  return (
    <div className="relative w-full max-w-[440px] space-y-4">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-white p-5 text-ink shadow-2xl">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[13px] font-semibold"><FileText size={15} /> Invoice #1042</span>
          <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9 }} className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[12px] font-semibold text-emerald-700">Paid</motion.span>
        </div>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <div className="text-[11px] text-black/45">Amount</div>
            <div className="text-[26px] font-semibold tracking-tight">$4,250.00</div>
          </div>
          <span className="flex items-center gap-1.5 rounded-lg bg-[#635bff] px-3 py-1.5 text-[12px] font-semibold text-white"><CreditCard size={13} /> Stripe</span>
        </div>
      </motion.div>
      <div className="flex gap-3">
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="glass flex-1 rounded-2xl p-3 font-mono text-[11.5px] text-white/75">
          <div className="text-white/40">webhook</div>payment_intent.succeeded <Check size={12} className="inline text-mint" />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 }} className="glass flex-1 rounded-2xl p-3 text-[12px] text-white/80">
          <div className="font-mono text-[11px] text-white/40">Twilio SMS</div>Thanks! Your payment was received.
        </motion.div>
      </div>
    </div>
  );
}

const visuals = { agent: AgentVisual, mcp: McpVisual, voice: VoiceVisual, automation: AutomationVisual, saas: SaasVisual, payments: PaymentsVisual };

export function Services() {
  const [active, setActive] = useState(0);
  const s = services[active];
  const Visual = visuals[s.visual];
  const [before, after] = s.title.split(s.accent);

  return (
    <section id="services" className="relative bg-paper py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-[1300px] px-5">
        <Reveal className="text-center">
          <h2 className="display text-[clamp(2.4rem,6.4vw,5.6rem)]">Everything your business runs on</h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[17px] text-black/55">AI, automation and the software around it, built by one engineer to work together.</p>
        </Reveal>

        <div className="scrollbar-none mx-auto mt-10 flex max-w-full gap-2 overflow-x-auto pb-2 sm:justify-center" role="tablist" aria-label="Services">
          {services.map((sv, i) => (
            <button
              key={sv.key}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-full px-4 py-2 text-[14.5px] font-medium transition ${i === active ? "bg-ink text-white" : "text-black/60 hover:bg-black/5"}`}
            >
              {sv.tab}
            </button>
          ))}
        </div>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`relative grid min-h-[520px] overflow-hidden rounded-[28px] bg-gradient-to-br ${gradients[s.visual]} text-white md:grid-cols-2`}
            >
              <div className="absolute inset-0 dot-bg opacity-40" />
              <div className="relative flex flex-col justify-end p-8 sm:p-12">
                <span className="mb-4 font-mono text-[12px] uppercase tracking-[0.16em] text-white/45">
                  {String(active + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")} · {s.tab}
                </span>
                <h3 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1] tracking-[-0.035em]">
                  {before}
                  <span className="serif-accent text-[1.1em] text-gradient">{s.accent}</span>
                  {after}
                </h3>
                <p className="mt-5 max-w-[460px] text-[16px] leading-relaxed text-white/70">{s.body}</p>
                <ul className="mt-6 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[15px] text-white/85">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/10"><Check size={12} /></span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative flex items-center justify-center p-8 sm:p-12">
                <Visual />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
