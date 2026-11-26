"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { automations, type Automation } from "@/lib/data";
import { Reveal, StepIcon } from "./ui";

function WorkflowCard({ a, i }: { a: Automation; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <div ref={ref} className="w-[86vw] max-w-[440px] shrink-0 snap-center rounded-[26px] bg-[#1c1c1f] p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)]">
      <div className="h-full rounded-[20px] border border-white/[0.06] bg-[#232326] p-5 sm:p-6">
        <div className="mb-4 h-1 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full bg-white/70" initial={{ width: 0 }} animate={inView ? { width: "100%" } : {}} transition={{ duration: 2.4, ease: "linear" }} />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex -space-x-2">
            {a.steps.slice(0, 4).map((s) => (
              <span key={s.label} className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#232326] bg-white text-ink">
                <StepIcon name={s.icon} className="h-4 w-4" />
              </span>
            ))}
          </div>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[12px] text-white/60">
            {a.source === "Automation I build" ? "Built by " : ""}
            <span className="font-mono font-semibold text-white">{a.source === "Automation I build" ? "M. Ahmad" : a.source}</span>
          </span>
        </div>
        <h3 className="mt-5 text-[22px] font-semibold leading-tight tracking-tight text-white">{a.title}</h3>
        <p className="mt-2 text-[14px] text-white/55">
          <span className="font-semibold text-white/80">Problem:</span> {a.problem}
        </p>
        <div className="dot-bg mt-5 rounded-2xl border border-white/[0.06] bg-black/30 p-3">
          <div className="mb-2 flex items-center justify-between px-1 font-mono text-[11px] text-white/40">
            <span>workflow · {String(i + 1).padStart(2, "0")}</span>
            <span className="flex items-center gap-1.5 text-mint"><i className="h-1.5 w-1.5 rounded-full bg-mint" />running</span>
          </div>
          <div className="space-y-2">
            {a.steps.map((s, k) => (
              <div key={s.label} className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-ink">
                  <StepIcon name={s.icon} className="h-4 w-4" />
                </span>
                <span className="flex-1 rounded-lg border border-white/[0.06] bg-white/[0.04] px-3 py-1.5 text-[13.5px] text-white/85">{s.label}</span>
                <motion.span
                  className="grid h-6 w-6 place-items-center rounded-full bg-mint/15 text-mint"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={inView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ delay: 0.3 + k * 0.4, type: "spring", stiffness: 380, damping: 20 }}
                >
                  <Check size={13} />
                </motion.span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">Result</div>
            <div className="mt-1 text-[15px] font-medium leading-snug text-white">{a.result}</div>
          </div>
          <div className="shrink-0 text-right font-mono text-[11px] leading-5 text-white/45">{a.stack.join(" · ")}</div>
        </div>
      </div>
    </div>
  );
}

export function Automations() {
  const track = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);

  const go = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const w = card ? card.offsetWidth + 24 : 400;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const w = card ? card.offsetWidth + 24 : 400;
    setIdx(Math.round(el.scrollLeft / w));
  };

  return (
    <section id="automation" className="relative overflow-hidden bg-paper-2 py-24 text-ink sm:py-32">
      <div className="mx-auto grid max-w-[1300px] gap-8 px-5 md:grid-cols-2 md:items-end">
        <Reveal>
          <h2 className="display text-[clamp(2.4rem,6vw,5.2rem)]">
            Automations I build <span className="serif-accent">and keep running</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-[520px] text-[17px] leading-relaxed text-black/55 md:ml-auto">
            Real workflows from products I&apos;ve built and systems I set up for clients. Each card shows the problem, the
            workflow and what it delivers, around the clock.
          </p>
        </Reveal>
      </div>

      <div
        ref={track}
        onScroll={onScroll}
        className="scrollbar-none mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 sm:px-[max(20px,calc((100vw-1300px)/2+20px))]"
      >
        {automations.map((a, i) => (
          <WorkflowCard key={a.title} a={a} i={i} />
        ))}
        <div className="w-1 shrink-0" />
      </div>

      <div className="mx-auto mt-6 flex max-w-[1300px] items-center justify-center gap-5 px-5">
        <button onClick={() => go(-1)} aria-label="Previous automation" className="grid h-11 w-11 place-items-center rounded-full border border-black/15 transition hover:bg-black/5">
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-1.5">
          {automations.map((a, i) => (
            <span key={a.title} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-8 bg-ink" : "w-1.5 bg-black/25"}`} />
          ))}
        </div>
        <button onClick={() => go(1)} aria-label="Next automation" className="grid h-11 w-11 place-items-center rounded-full border border-black/15 transition hover:bg-black/5">
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
