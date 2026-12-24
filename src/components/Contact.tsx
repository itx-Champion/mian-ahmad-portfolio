"use client";

import { useEffect, useRef, useState } from "react";
import { AudioLines, CalendarCheck, Check, Copy, Mail } from "lucide-react";
import { siGithub } from "simple-icons";
import { assistant, site } from "@/lib/data";
import { AskAssistant } from "./Assistant";
import { LinkedInIcon, Reveal, UpworkIcon } from "./ui";

function ParticleGlobe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = 1400;
    const pts: [number, number, number][] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      pts.push([Math.cos(golden * i) * r, y, Math.sin(golden * i) * r]);
    }
    let raf = 0;
    let a = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (canvas.width !== Math.round(w * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.46;
      const cx = w / 2, cy = h / 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      const tilt = 0.35, ct = Math.cos(tilt), st = Math.sin(tilt);
      for (const [x, y, z] of pts) {
        const x1 = x * ca - z * sa;
        const z1 = x * sa + z * ca;
        const y2 = y * ct - z1 * st;
        const z2 = y * st + z1 * ct;
        const depth = (z2 + 1) / 2;
        ctx.globalAlpha = 0.12 + depth * 0.7;
        ctx.fillStyle = depth > 0.55 ? "#a5f3fc" : "#8b93b8";
        const s = 0.6 + depth * 1.3;
        ctx.fillRect(cx + x1 * R, cy + y2 * R, s, s);
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      if (visible) {
        a += 0.0025;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };
    if (reduce) draw();
    else raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="absolute left-1/2 top-1/2 h-[min(900px,120vw)] w-[min(900px,120vw)] -translate-x-1/2 -translate-y-1/2 opacity-95" aria-hidden />;
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const socials = [
    { label: "Upwork", href: site.links.upwork, icon: <UpworkIcon className="h-4 w-4" /> },
    { label: "LinkedIn", href: site.links.linkedin, icon: <LinkedInIcon className="h-4 w-4" /> },
    { label: "GitHub", href: site.links.github, icon: <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d={siGithub.path} /></svg> },
    ...(site.links.fiverr ? [{ label: "Fiverr", href: site.links.fiverr, icon: <span className="text-[13px] font-bold">fi</span> }] : []),
    { label: "CV", href: "/cv", icon: <span className="text-[12px] font-bold">CV</span> },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-32 sm:py-44">
      <ParticleGlobe />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,6,10,0.45)_0%,rgba(5,6,10,0.15)_40%,rgba(5,6,10,0.9)_75%)]" />
      <div className="relative mx-auto max-w-[1000px] px-5 text-center">
        <Reveal>
          <h2 className="display text-[clamp(2.8rem,7.4vw,6.4rem)] text-white">Have a project in mind?</h2>
          <p className="serif-accent mt-1 text-[clamp(2.8rem,7.4vw,6.4rem)] leading-none text-gradient">Let&apos;s build it.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-[560px] text-[17px] leading-relaxed text-white/65">
            Tell me what you&apos;re building (or what&apos;s broken), your current stack and your timeline. You&apos;ll get a
            straight answer on what I&apos;d build, how long it takes and what it costs.
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <AskAssistant tab="book" className="inline-flex h-12 items-center gap-2 rounded-lg bg-white px-7 text-[15px] font-semibold text-ink transition hover:bg-cyan">
              <CalendarCheck size={16} /> Book a call
            </AskAssistant>
            <a href={`mailto:${site.email}?subject=Project%20inquiry`} className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/25 px-6 text-[15px] font-semibold text-white transition hover:border-white/60">
              <Mail size={16} /> Email me
            </a>
            <button onClick={copy} className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/25 px-6 text-[15px] font-semibold text-white transition hover:border-white/60">
              {copied ? <Check size={16} className="text-mint" /> : <Copy size={16} />}
              {copied ? "Copied!" : site.email}
            </button>
            <AskAssistant className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/25 px-6 text-[15px] font-semibold text-white transition hover:border-white/60">
              <AudioLines size={16} /> Talk to {assistant.name}
            </AskAssistant>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-[14px] font-medium text-white/80 transition hover:border-white/40 hover:text-white">
                {s.icon} {s.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
