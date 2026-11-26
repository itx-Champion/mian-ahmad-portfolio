"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/data";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      const id = setTimeout(() => setV(to), 0);
      return () => clearTimeout(id);
    }
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, reduce]);

  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative py-24 sm:py-32" aria-label="Highlights">
      <p className="text-center text-[17px] text-white/55">Real numbers from real projects.</p>
      <div className="mx-auto mt-12 grid max-w-[1300px] grid-cols-2 gap-y-12 px-5 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-[clamp(3.2rem,8vw,7rem)] font-light leading-none tracking-[-0.05em] text-white">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="mx-auto mt-3 max-w-[200px] text-[15px] text-white/55">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
