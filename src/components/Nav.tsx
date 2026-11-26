"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/data";

export function Logo() {
  return (
    <a href="#top" className="group flex items-center whitespace-nowrap font-display text-[18px] font-semibold tracking-[-0.02em] text-white" aria-label="Muhammad Ahmad, home">
      <span className="hidden lg:inline">Muhammad Ahmad</span>
      <span className="lg:hidden">M. Ahmad</span>
      <span className="ml-1.5 inline-block h-[18px] w-[8px] bg-cyan animate-blink" />
    </a>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-white/[0.06] bg-ink/75 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-5 md:flex lg:gap-8" aria-label="Primary">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-[14px] font-medium text-white/75 transition-colors hover:text-white lg:text-[15px]">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${site.email}?subject=Project%20inquiry`}
            className="hidden rounded-lg bg-white px-4 py-2.5 text-[14px] font-semibold text-ink transition hover:bg-cyan sm:inline-flex"
          >
            Start a project
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-white/[0.06] bg-ink/95 px-5 pb-6 pt-2 backdrop-blur-xl md:hidden">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-3 text-lg font-medium text-white/85">
              {n.label}
            </a>
          ))}
          <a
            href={`mailto:${site.email}?subject=Project%20inquiry`}
            className="mt-3 inline-flex rounded-lg bg-white px-4 py-2.5 text-[14px] font-semibold text-ink"
          >
            Start a project
          </a>
        </div>
      )}
    </header>
  );
}
