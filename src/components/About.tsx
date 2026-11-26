import Image from "next/image";
import { site } from "@/lib/data";
import { Reveal } from "./ui";

const facts = [
  ["Based in", "Okara, Pakistan · remote worldwide"],
  ["Focus", "AI agents, MCP, voice AI, SaaS"],
  ["Stack", "Next.js, React, Node.js, MongoDB, Postgres"],
  ["Languages", "English, Urdu"],
];

const how = [
  "Start from the business problem: what should happen, for whom, and how we'll know it works.",
  "Clear scope and milestones, regular updates and a working demo before handoff.",
  "Clean, maintainable code and integrations that retry instead of failing silently.",
  "Documentation and a proper handover so your team can run and extend it.",
];

export function About() {
  return (
    <section id="about" className="relative bg-paper py-24 text-ink sm:py-32">
      <div className="mx-auto grid max-w-[1300px] items-start gap-14 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[28px] bg-[#0b1020] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.55)]">
            <Image src="/images/mian-ahmad.webp" alt="Portrait of Muhammad Ahmad" fill sizes="(max-width: 1024px) 90vw, 460px" className="object-cover object-top" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6">
              <div className="text-[20px] font-semibold text-white">{site.name}</div>
              <div className="text-[14px] text-white/70">{site.role}</div>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3 py-1 text-[12px] font-semibold text-emerald-300">
                <i className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Available for new projects
              </span>
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <h2 className="display text-[clamp(2.8rem,6.4vw,5.4rem)]">Hi, I&apos;m Muhammad Ahmad.</h2>
            <p className="mt-2 font-mono text-[13px] uppercase tracking-[0.16em] text-black/45">Most people call me Mian</p>
            <p className="serif-accent mt-2 text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02] text-black/55">I turn ideas into AI products that ship.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-8 max-w-[640px] space-y-4 text-[17px] leading-relaxed text-black/70">
              <p>
                I&apos;m an AI engineer and full-stack developer with about 4 years of hands-on experience. Day to day I work
                on a multi-tenant construction-management SaaS, building MCP servers and tools that let AI agents act on real
                business data, integrating agent frameworks and building real-time calling and voice features.
              </p>
              <p>
                I work with founders building an MVP, product teams adding AI to an existing app, agencies that need a
                dependable developer, and businesses automating lead handling and internal workflows.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.14}>
            <dl className="mt-10 grid max-w-[640px] grid-cols-1 gap-3 sm:grid-cols-2">
              {facts.map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-black/10 bg-white/60 px-4 py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-black/45">{k}</dt>
                  <dd className="mt-1 text-[15px] font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 max-w-[640px]">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-black/45">How I work</div>
              <ol className="mt-4 space-y-3">
                {how.map((h, i) => (
                  <li key={h} className="flex gap-4 text-[16px] leading-relaxed text-black/75">
                    <span className="font-mono text-[13px] text-black/35">0{i + 1}</span>
                    {h}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
