"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { heroWords, site, tunnelShots } from "@/lib/data";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function useTyping(words: string[]) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [text, setText] = useState(words[0]);
  const [phase, setPhase] = useState<"hold" | "del" | "type">("hold");

  useEffect(() => {
    if (reduce) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    if (phase === "hold") t = setTimeout(() => setPhase("del"), 2200);
    else if (phase === "del") {
      if (text.length === 0)
        t = setTimeout(() => {
          setI((v) => (v + 1) % words.length);
          setPhase("type");
        }, 180);
      else t = setTimeout(() => setText(text.slice(0, -1)), 28);
    } else {
      const next = words[i];
      if (text === next) t = setTimeout(() => setPhase("hold"), 0);
      else t = setTimeout(() => setText(next.slice(0, text.length + 1)), 55);
    }
    return () => clearTimeout(t);
  }, [text, phase, i, words, reduce]);

  return text;
}

function Coverflow() {
  const shots = tunnelShots.slice(0, 8);
  const step = 360 / shots.length;
  return (
    <div className="pointer-events-none relative mx-auto mt-28 h-[230px] w-full max-w-[1100px] [perspective:1800px] sm:h-[300px]" aria-hidden>
      <div className="absolute left-1/2 top-0 h-full w-[300px] -translate-x-1/2 [transform-style:preserve-3d] sm:w-[420px]">
        <div className="coverspin h-full w-full [transform-style:preserve-3d]">
          {shots.map((src, idx) => (
            <div
              key={src}
              className="absolute inset-x-0 top-0 overflow-hidden rounded-xl border border-white/10 bg-ink-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] [backface-visibility:hidden]"
              style={{ transform: `rotateY(${idx * step}deg) translateZ(clamp(380px, 52vw, 620px))`, aspectRatio: "16 / 7.2" }}
            >
              <Image src={src} alt="" fill sizes="420px" className="object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent" />
      <style>{`@keyframes coverspin { from { transform: rotateY(0deg); } to { transform: rotateY(-360deg); } } .coverspin { animation: coverspin 70s linear infinite; } @media (prefers-reduced-motion: reduce) { .coverspin { animation: none; } }`}</style>
    </div>
  );
}

export function Hero() {
  const typed = useTyping(heroWords);
  const reduce = useReducedMotion();
  const [show3d, setShow3d] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (idle) idle(() => setShow3d(true));
    else setTimeout(() => setShow3d(true), 300);
  }, []);

  const fade = (d: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <section id="top" className="relative overflow-hidden pt-[68px]">
      <div className="relative mx-3 mt-3 overflow-hidden rounded-[28px] border border-white/[0.07] bg-[radial-gradient(ellipse_at_top,#101a33_0%,#070910_55%,#05060a_100%)] noise sm:mx-4">
        <div className="absolute inset-0 grid-bg opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="absolute inset-x-0 top-[-10%] mx-auto h-[720px] max-w-[1200px] opacity-80">{show3d && <HeroScene />}</div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,6,10,0.15)_0%,rgba(5,6,10,0.75)_70%)]" />

        <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center px-5 pb-10 pt-20 text-center sm:pt-28">
          <motion.div {...fade(0)} className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-1.5 pr-4 backdrop-blur">
            <span className="relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-white/20">
              <Image src="/images/mian-ahmad.webp" alt="Muhammad Ahmad" fill sizes="32px" className="object-cover object-top" priority />
            </span>
            <span className="text-[13px] font-semibold text-white">{site.name}</span>
            <span className="hidden text-[13px] text-white/55 sm:inline">AI Engineer & Full-Stack Developer</span>
            <span className="flex items-center gap-1.5 rounded-full bg-mint/10 px-2.5 py-0.5 text-[12px] font-medium text-mint">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-mint animate-pulse-ring" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
              </span>
              Available
            </span>
          </motion.div>

          <motion.h1 {...fade(0.08)} className="display w-full text-[clamp(1.55rem,7.4vw,2.6rem)] text-white sm:text-[clamp(2.6rem,7vw,6.6rem)]">
            <span className="block whitespace-nowrap">AI agents & SaaS products</span>
            <span className="block whitespace-nowrap">
              that{" "}
              <span className="serif-accent text-gradient pr-1 text-[1.08em]">
                {typed}
                <span className="ml-1 inline-block h-[0.78em] w-[0.42em] translate-y-[0.08em] bg-cyan/90 animate-blink align-baseline" />
              </span>
            </span>
          </motion.h1>

          <motion.p {...fade(0.18)} className="mt-8 max-w-[680px] text-[clamp(1rem,1.5vw,1.2rem)] leading-relaxed text-white/70">
            I build AI agents, RAG assistants, MCP servers and voice AI, plus the multi-tenant Next.js and MERN products
            behind them, with calling, payments and automation that hold up in production.
          </motion.p>

          <motion.div {...fade(0.26)} className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <a
              href={`mailto:${site.email}?subject=Project%20inquiry`}
              className="inline-flex h-12 items-center justify-center rounded-lg bg-white px-7 text-[15px] font-semibold text-ink shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_18px_50px_-12px_rgba(34,211,238,0.45)] transition hover:bg-cyan"
            >
              Start a project
            </a>
            <a
              href="#work"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/20 px-7 text-[15px] font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
            >
              See my work <ArrowRight size={16} />
            </a>
          </motion.div>

          <motion.div {...fade(0.34)} className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[12px] uppercase tracking-[0.14em] text-white/45">
            <span>AI agents</span>
            <span className="text-white/20">/</span>
            <span>RAG</span>
            <span className="text-white/20">/</span>
            <span>MCP</span>
            <span className="text-white/20">/</span>
            <span>Voice AI</span>
            <span className="text-white/20">/</span>
            <span>Next.js · MERN</span>
          </motion.div>

          <Coverflow />
        </div>
      </div>
    </section>
  );
}
