"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { tunnelShots } from "@/lib/data";

export function Tunnel() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [size, setSize] = useState({ w: 1200, h: 720 });

  useEffect(() => {
    const update = () => setSize({ w: Math.min(window.innerWidth * 0.92, 1500), h: Math.min(window.innerHeight * 0.9, 820) });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const depth = 3400;
  const z = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : depth]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.18, 0.3], [1, 1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.25]);
  const outro = useTransform(scrollYProgress, [0.82, 0.96], [0, 1]);

  const { w, h } = size;
  const pw = Math.min(w * 0.42, 560);
  const ph = pw * 0.44;

  const panels = [...tunnelShots, ...tunnelShots].map((src, i) => {
    const wall = i % 4;
    const zPos = -260 - i * 150;
    let transform = "";
    if (wall === 0) transform = `translate3d(${-w / 2}px, ${(i % 3) * 40 - 60}px, ${zPos}px) rotateY(90deg)`;
    if (wall === 1) transform = `translate3d(${w / 2}px, ${((i + 1) % 3) * 40 - 60}px, ${zPos}px) rotateY(-90deg)`;
    if (wall === 2) transform = `translate3d(${(i % 2 ? 1 : -1) * w * 0.16}px, ${h / 2}px, ${zPos}px) rotateX(90deg)`;
    if (wall === 3) transform = `translate3d(${(i % 2 ? -1 : 1) * w * 0.16}px, ${-h / 2}px, ${zPos}px) rotateX(-90deg)`;
    return { key: `${src}-${i}`, src, transform };
  });

  return (
    <section ref={ref} className="relative h-[300vh] bg-ink" aria-label="Built by Muhammad Ahmad">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-0 [perspective:900px] [perspective-origin:50%_50%]">
          <motion.div className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]" style={{ z }}>
            {panels.map((p) => (
              <div
                key={p.key}
                className="absolute overflow-hidden rounded-xl border border-white/10 bg-ink-2 shadow-[0_0_60px_rgba(34,211,238,0.08)]"
                style={{ width: pw, height: ph, marginLeft: -pw / 2, marginTop: -ph / 2, transform: p.transform }}
              >
                <Image src={p.src} alt="" fill sizes="560px" className="object-cover object-top" />
              </div>
            ))}
          </motion.div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,6,10,0.35)_45%,rgba(5,6,10,0.92)_80%)]" />

        <motion.div style={{ opacity: titleOpacity, scale: titleScale }} className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <span className="serif-accent text-[clamp(2.4rem,5vw,4.4rem)] text-white/90">Built by</span>
          <span className="mt-2 flex items-center whitespace-nowrap font-display text-[clamp(3.4rem,13vw,5rem)] font-bold leading-none tracking-[-0.045em] text-white sm:text-[clamp(3.6rem,9.4vw,9rem)]">
            <span className="hidden sm:inline">Muhammad Ahmad</span>
            <span className="sm:hidden">M. Ahmad</span>
            <span className="ml-2 inline-block h-[0.72em] w-[0.34em] bg-cyan animate-blink" />
          </span>
          <p className="mt-6 max-w-[520px] text-[16px] text-white/65">SaaS platforms, AI agents, voice AI and automations, live and in use.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            {["6 products", "AI agents & MCP", "3+ years"].map((t) => (
              <span key={t} className="rounded-full bg-white px-4 py-1.5 text-[13.5px] font-semibold text-ink">{t}</span>
            ))}
          </div>
        </motion.div>

        <motion.div style={{ opacity: outro }} className="absolute inset-x-0 bottom-16 flex justify-center">
          <a href="#work" className="pointer-events-auto rounded-lg border border-white/30 bg-ink/60 px-7 py-3 text-[15px] font-semibold text-white backdrop-blur transition hover:border-white">
            See the work
          </a>
        </motion.div>
      </div>
    </section>
  );
}
