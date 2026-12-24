"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarCheck, Check, FileCheck2, Mic, PhoneCall, Upload } from "lucide-react";
import { siGithub } from "simple-icons";
import { projects, type Project } from "@/lib/data";
import { Reveal } from "./ui";

function Gallery({ p }: { p: Project }) {
  const items = p.gallery ?? [];
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length < 2) return;
    const id = setInterval(() => setI((v) => (v + 1) % items.length), 3800);
    return () => clearInterval(id);
  }, [paused, items.length]);

  const host = p.live ? new URL(p.live).host : `app.${p.slug}.ai`;

  return (
    <div className="flex h-full flex-col" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f16] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-2.5">
          <span className="flex gap-1.5">
            <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </span>
          <span className="ml-2 rounded-md bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-white/55">{host}</span>
        </div>
        <div className="relative aspect-[16/7.1] w-full">
          <AnimatePresence initial={false}>
            <motion.div key={items[i]?.src} initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0">
              {items[i] && <Image src={items[i].src} alt={`${p.name} – ${items[i].label}`} fill sizes="(max-width: 768px) 100vw, 720px" className="object-cover object-top" />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      {items.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {items.map((g, k) => (
            <button
              key={g.src}
              onClick={() => setI(k)}
              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition ${k === i ? "bg-white text-ink" : "border border-white/15 text-white/65 hover:text-white"}`}
            >
              {g.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function JudiciaryMock() {
  const steps = ["Case type", "Parties", "Documents", "Review & file"];
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#f7f8fa] text-ink shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between border-b border-black/10 bg-white px-5 py-3">
        <span className="flex items-center gap-2 text-[13px] font-semibold"><FileCheck2 size={16} className="text-[#0e7490]" /> e-Filing · New case</span>
        <span className="rounded-full bg-[#0e7490]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0e7490]">Draft saved</span>
      </div>
      <div className="flex gap-2 px-5 pt-4">
        {steps.map((s, i) => (
          <div key={s} className="flex-1">
            <div className={`h-1.5 rounded-full ${i < 3 ? "bg-[#0e7490]" : "bg-black/10"}`} />
            <div className={`mt-1.5 text-[11px] font-medium ${i === 2 ? "text-[#0e7490]" : "text-black/45"}`}>{i + 1}. {s}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-3 p-5 sm:grid-cols-2">
        {[["Court", "Supreme Court · Civil"], ["Case type", "Civil claim"], ["Filed by", "Attorney"], ["Hearing preference", "In person"]].map(([k, v]) => (
          <div key={k} className="rounded-lg border border-black/10 bg-white px-3 py-2">
            <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-black/40">{k}</div>
            <div className="text-[13px] font-medium">{v}</div>
          </div>
        ))}
        <div className="rounded-lg border-2 border-dashed border-[#0e7490]/30 bg-[#0e7490]/[0.04] p-3 sm:col-span-2">
          <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#0e7490]"><Upload size={14} /> Supporting documents</div>
          <div className="mt-2 space-y-1.5">
            {["Statement_of_claim.pdf", "Affidavit.pdf", "Exhibit_A.pdf"].map((f) => (
              <div key={f} className="flex items-center justify-between rounded-md bg-white px-2.5 py-1.5 text-[12px]">
                {f}
                <Check size={13} className="text-emerald-600" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-black/10 bg-white px-5 py-3">
        <span className="text-[11.5px] text-black/45">Validated · 3 of 4 steps</span>
        <span className="rounded-lg bg-[#0e7490] px-3.5 py-1.5 text-[12.5px] font-semibold text-white">Continue</span>
      </div>
    </div>
  );
}

function VoiceMock() {
  const lines: [string, string][] = [
    ["AI", "Thanks for calling! How can I help today?"],
    ["Caller", "I'd like to book a consultation this week."],
    ["AI", "Sure. Wednesday at 11 or Thursday at 2?"],
    ["Caller", "Thursday at 2 works."],
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-[1.25fr_1fr]">
      <div className="rounded-2xl border border-white/10 bg-[#140e08] p-5 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
        <div className="mb-4 flex items-center justify-between">
          <span className="flex items-center gap-2 text-[13px] font-semibold text-white"><PhoneCall size={15} className="text-amber-300" /> Inbound call</span>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300"><i className="h-1.5 w-1.5 rounded-full bg-emerald-300" />AI answering</span>
        </div>
        <div className="space-y-2.5">
          {lines.map(([who, t], k) => (
            <motion.div
              key={k}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: k * 0.35 }}
              className={`max-w-[88%] rounded-2xl px-3.5 py-2 text-[13px] ${who === "AI" ? "bg-[#f3e3cf] text-[#2b1d10]" : "ml-auto bg-white/10 text-white/90"}`}
            >
              <div className="text-[10px] font-semibold uppercase tracking-[0.12em] opacity-60">{who === "AI" ? "AI agent" : "Caller"}</div>
              {t}
            </motion.div>
          ))}
        </div>
        <div className="mt-4 flex h-6 items-end justify-center gap-[3px]">
          {Array.from({ length: 28 }).map((_, i) => (
            <motion.span key={i} className="w-[3px] rounded-full bg-amber-200/70" animate={{ height: [3, 6 + ((i * 5) % 16), 3] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.04 }} />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <div className="rounded-2xl bg-white p-4 text-ink">
          <div className="flex items-center gap-2 text-[12.5px] font-semibold"><CalendarCheck size={15} className="text-emerald-600" /> Appointment booked</div>
          <div className="mt-2 text-[22px] font-semibold tracking-tight">Thu · 2:00 PM</div>
          <div className="text-[12px] text-black/50">Added to calendar · SMS sent</div>
        </div>
        <div className="glass rounded-2xl p-4 text-[12.5px] text-white/80">
          <div className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/40">CRM workflow</div>
          {["Contact created", "Call outcome saved", "Follow-up scheduled"].map((s) => (
            <div key={s} className="flex items-center justify-between py-1">
              {s}
              <Check size={13} className="text-mint" />
            </div>
          ))}
        </div>
        <div className="glass flex items-center gap-3 rounded-2xl p-4">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-amber-200/90 text-[#3b2a1a]"><Mic size={18} /></span>
          <div className="text-[12.5px] text-white/75">Outbound follow-ups over phone & WhatsApp</div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <div className="lg:sticky" style={{ top: 84 + i * 14 }}>
      <article className={`relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-gradient-to-br ${p.theme} p-6 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.8)] sm:p-10`}>
        <div className="absolute inset-0 dot-bg opacity-30" />
        <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col">
            <span className="font-mono text-[12.5px] text-white/45">
              {p.index} / {String(projects.length).padStart(2, "0")} · {p.category}
            </span>
            <h3 className="mt-3 font-serif text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.95] tracking-[-0.01em] text-white">
              {p.name}
            </h3>
            <p className="mt-2 text-[17px] font-medium text-white/80">{p.tagline}</p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-white/60">{p.body}</p>
            {p.role && <p className="mt-3 text-[14.5px] leading-relaxed text-white/55"><span className="font-semibold text-white/80">My role:</span> {p.role.replace(/^[^:]+:\s*/, "")}</p>}
            <ul className="mt-5 space-y-2">
              {p.checks.map((c) => (
                <li key={c} className="flex items-start gap-3 text-[15px] text-white/90">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/10"><Check size={12} /></span>
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono text-[11.5px] text-white/70">{s}</span>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-[14.5px] font-semibold text-ink transition hover:bg-cyan">
                  {p.liveLabel ?? "Visit live site"} <ArrowUpRight size={16} />
                </a>
              )}
              {p.code && (
                <a href={p.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-[14.5px] font-semibold text-white transition hover:border-white/50">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d={siGithub.path} /></svg> Code
                </a>
              )}
              {p.note && <span className="font-mono text-[11.5px] text-white/40">{p.note}</span>}
            </div>
          </div>
          <div className="relative">
            {p.gallery ? <Gallery p={p} /> : p.mock === "judiciary" ? <JudiciaryMock /> : <VoiceMock />}
            {p.mock && <p className="mt-3 font-mono text-[11px] text-white/35">Illustrative UI · client systems are private</p>}
          </div>
        </div>
      </article>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="relative bg-ink pb-32 pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-5">
        <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="display text-[clamp(2.8rem,7vw,6rem)] text-white">
            Selected <span className="serif-accent text-gradient">work</span>
          </h2>
          <p className="max-w-[440px] text-[17px] text-white/55">
            Products in production, client systems and builds I designed end to end. Live links where the product is public.
          </p>
        </Reveal>
        <div className="space-y-10">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
