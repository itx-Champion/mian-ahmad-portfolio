import { ArrowRight, ArrowUpRight, AudioLines, CalendarCheck } from "lucide-react";
import { assistant } from "@/lib/data";
import { AskAssistant } from "./Assistant";
import { Eyebrow, Reveal, StepIcon } from "./ui";

export function LiveDemo() {
  return (
    <section id="demo" className="relative bg-ink px-3 py-24 sm:px-4 sm:py-32">
      <div className="noise relative mx-auto max-w-[1300px] overflow-hidden rounded-[28px] border border-white/[0.08] bg-[radial-gradient(ellipse_at_top_left,#0f2a3a_0%,#0b0d14_50%,#0a0a14_100%)] px-6 py-14 sm:px-12 sm:py-20">
        <div className="relative z-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <Eyebrow>Live demo</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.4rem,6vw,5rem)] text-white">
              Don&apos;t read about it. <span className="serif-accent text-gradient pr-1">Talk to it.</span>
            </h2>
            <p className="mt-6 max-w-[540px] text-[17px] leading-relaxed text-white/65">
              {assistant.name} is the AI receptionist I built for myself. Ask what I do, what it costs or whether I can help with your project, by voice or in writing. Or pick a time and meet me on a free video or audio call.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
              <AskAssistant className="inline-flex h-12 items-center gap-2.5 rounded-lg bg-white px-7 text-[15px] font-semibold text-ink transition hover:bg-cyan">
                <AudioLines size={17} /> Talk to {assistant.name}
              </AskAssistant>
              <AskAssistant tab="book" className="inline-flex h-12 items-center gap-2.5 rounded-lg border border-white/25 px-6 text-[15px] font-semibold text-white transition hover:border-white/60">
                <CalendarCheck size={17} /> Book a call
              </AskAssistant>
              <span className="text-[14px] text-white/50">No sign-up. Works in your browser.</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ol className="space-y-2.5" aria-label="What happens when you talk to the assistant">
              {assistant.steps.map((s) => (
                <li key={s.label} className="glass flex items-center gap-3.5 rounded-2xl px-4 py-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-ink">
                    <StepIcon name={s.icon} className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold text-white">{s.label}</span>
                    <span className="block text-[13.5px] leading-snug text-white/55">{s.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5 text-[14px] font-medium text-white/70">
              <a href={`${assistant.app}/demo?next=/receptionist`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-white">
                See where the lead lands <ArrowUpRight size={15} />
              </a>
              <a href="#contact" className="inline-flex items-center gap-1.5 transition hover:text-white">
                Want one for your business? <ArrowRight size={15} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
