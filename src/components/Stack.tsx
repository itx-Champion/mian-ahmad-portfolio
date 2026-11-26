import {
  siAnthropic, siDocker, siDrizzle, siElevenlabs, siExpress, siFigma, siFirebase, siGithub, siGooglegemini, siGraphql,
  siHubspot, siJavascript, siLivekit, siMongodb, siN8n, siNextdotjs, siNodedotjs, siPostgresql, siPrisma, siReact,
  siRedis, siRedux, siSocketdotio, siStripe, siSupabase, siTailwindcss, siThreedotjs, siTypescript, siVercel, siWebflow,
  siZapier, siZod,
} from "simple-icons";
import { Reveal } from "./ui";

type Icon = { title: string; path: string; hex: string };

const rowA: (Icon | string)[] = [siNextdotjs, siReact, siTypescript, siNodedotjs, siExpress, siMongodb, siPostgresql, siRedis, siSupabase, siPrisma, siDrizzle, siGraphql, siTailwindcss, siThreedotjs, siRedux, siZod, siJavascript];
const rowB: (Icon | string)[] = ["OpenAI", siAnthropic, siGooglegemini, "MCP", siElevenlabs, siLivekit, "Twilio", siStripe, "GoHighLevel", siHubspot, siWebflow, siZapier, siN8n, "BullMQ", siSocketdotio, siFirebase, siDocker, siVercel, siGithub, siFigma];

function luminance(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function Tile({ item }: { item: Icon | string }) {
  if (typeof item === "string") {
    return (
      <div className="flex h-[84px] min-w-[84px] shrink-0 items-center justify-center rounded-2xl border border-white/[0.07] bg-white/[0.035] px-5 font-display text-[15px] font-semibold text-white/85">
        {item}
      </div>
    );
  }
  const color = luminance(item.hex) < 0.22 ? "#f5f5f5" : `#${item.hex}`;
  return (
    <div className="grid h-[84px] w-[84px] shrink-0 place-items-center rounded-2xl border border-white/[0.07] bg-white/[0.035]" title={item.title}>
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill={color} role="img" aria-label={item.title}>
        <path d={item.path} />
      </svg>
    </div>
  );
}

function Row({ items, reverse }: { items: (Icon | string)[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="mask-fade-x overflow-hidden">
      <div className={`flex w-max gap-4 ${reverse ? "animate-marquee-rev" : "animate-marquee"} hover:[animation-play-state:paused]`}>
        {doubled.map((it, i) => (
          <Tile key={i} item={it} />
        ))}
      </div>
    </div>
  );
}

export function Stack() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 sm:py-32" aria-label="Tech stack">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 lg:grid-cols-[1.05fr_1.3fr]">
        <Reveal>
          <h2 className="display text-[clamp(2.6rem,5.2vw,4.6rem)] text-white">
            Whatever your stack, <span className="serif-accent text-gradient">I connect it.</span>
          </h2>
          <p className="mt-6 max-w-[460px] text-[17px] leading-relaxed text-white/60">
            AI models, CRMs, voice, messaging, payments and databases. If it has an API I can wire it in, and if it
            doesn&apos;t, there&apos;s usually still a way.
          </p>
        </Reveal>
        <div className="space-y-4">
          <Row items={rowA} />
          <Row items={rowB} reverse />
        </div>
      </div>
    </section>
  );
}
