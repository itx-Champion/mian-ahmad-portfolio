import { Check } from "lucide-react";
import { certifications, experience } from "@/lib/data";
import { Reveal } from "./ui";

export function Experience() {
  return (
    <section id="experience" className="relative bg-ink py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1300px] gap-14 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="display text-[clamp(2.8rem,6vw,5rem)] text-white">Experience</h2>
          <p className="mt-5 max-w-[360px] text-[17px] text-white/55">3+ years building AI features, SaaS products and automations for clients and product teams.</p>
          <div className="mt-10 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">Certifications</div>
            {certifications.map((c) => (
              <div key={c.name} className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                <div>
                  <div className="text-[15px] font-semibold text-white">{c.name}</div>
                  <div className="text-[13px] text-white/50">{c.issuer}</div>
                </div>
                <span className="font-mono text-[12px] text-white/45">{c.date}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="relative border-l border-white/10 pl-8 sm:pl-12">
          {experience.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.08} className="relative pb-16 last:pb-0">
              <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-white ring-4 ring-ink sm:-left-[53px]" />
              <div className="font-mono text-[12.5px] text-white/45">
                {e.period} · {e.type}
              </div>
              <h3 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white">{e.title}</h3>
              <div className="serif-accent mt-1 text-[22px] text-white/70">{e.org}</div>
              {e.points.length > 0 && (
                <ul className="mt-6 space-y-3">
                  {e.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[16px] leading-relaxed text-white/80">
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/10"><Check size={12} /></span>
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
