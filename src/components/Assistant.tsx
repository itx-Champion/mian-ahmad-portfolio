"use client";

import { motion, useReducedMotion } from "motion/react";
import { AudioLines, CalendarCheck, ExternalLink, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { assistant } from "@/lib/data";

const OPEN = "assistant:open";
const END_CALL = "leadpilot:end-call";

type Tab = "talk" | "book";
const TABS: Record<Tab, { label: string; icon: ReactNode; embed: string; page: string }> = {
  talk: { label: `Talk to ${assistant.name}`, icon: <AudioLines size={15} />, embed: `${assistant.app}/embed/${assistant.slug}?theme=dark`, page: `${assistant.app}/talk/${assistant.slug}` },
  book: { label: "Book a call", icon: <CalendarCheck size={15} />, embed: `${assistant.app}/embed/${assistant.slug}/book?theme=dark`, page: `${assistant.app}/book/${assistant.slug}` },
};

/** Opens the panel from anywhere on the page, on the assistant or on the booking calendar. */
export function AskAssistant({ tab = "talk", className, children, onClick }: { tab?: Tab; className?: string; children: ReactNode; onClick?: () => void }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClick?.();
        window.dispatchEvent(new CustomEvent<Tab>(OPEN, { detail: tab }));
      }}
    >
      {children}
    </button>
  );
}

/**
 * The live AI receptionist and the booking calendar: a button in the corner and the panel it opens. Both run in
 * LeadPilot and are shown in a frame, which is only loaded when its tab is first opened. Closing keeps the chat, but
 * ends a voice call.
 */
export function Assistant() {
  const [loaded, setLoaded] = useState<Tab[]>([]);
  const [tab, setTab] = useState<Tab>("talk");
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const frame = useRef<HTMLIFrameElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const endCall = useCallback(() => frame.current?.contentWindow?.postMessage(END_CALL, assistant.app), []);
  const choose = useCallback((next: Tab) => {
    if (next !== "talk") endCall();
    setLoaded((all) => (all.includes(next) ? all : [...all, next]));
    setTab(next);
  }, [endCall]);
  const close = useCallback(() => {
    endCall();
    setOpen(false);
    opener.current?.focus({ preventScroll: true });
  }, [endCall]);

  useEffect(() => {
    const show = (e: Event) => {
      opener.current = document.activeElement as HTMLElement | null;
      choose((e as CustomEvent<Tab>).detail);
      setOpen(true);
    };
    window.addEventListener(OPEN, show);
    return () => window.removeEventListener(OPEN, show);
  }, [choose]);

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <>
      <AskAssistant
        className={`fixed bottom-4 right-4 z-40 inline-flex h-14 items-center gap-3 rounded-full border border-white/15 bg-ink-3/90 pl-2 pr-5 text-left shadow-[0_18px_50px_-12px_rgba(34,211,238,0.5)] backdrop-blur-xl transition hover:border-cyan/60 sm:bottom-6 sm:right-6 ${open ? "invisible" : ""}`}
      >
        <Orb />
        <span>
          <span className="block text-[14px] font-semibold leading-tight text-white">Talk to {assistant.name}</span>
          <span className="block text-[12px] leading-tight text-white/60">or book a call with me</span>
        </span>
      </AskAssistant>

      {loaded.length > 0 && (
        <motion.div
          role="dialog"
          aria-label={`Talk to ${assistant.name} or book a call`}
          initial={false}
          animate={open ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: reduce ? 0 : 24, transitionEnd: { visibility: "hidden" } }}
          transition={{ duration: reduce ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] flex flex-col overflow-hidden bg-ink-3 sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(660px,calc(100dvh-3rem))] sm:w-[410px] sm:rounded-3xl sm:border sm:border-white/12 sm:shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]"
        >
          <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
            <div className="grid min-w-0 flex-1 grid-cols-2 gap-1 rounded-xl bg-white/[0.06] p-1" role="group" aria-label="Choose">
              {(Object.keys(TABS) as Tab[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={t === tab}
                  onClick={() => choose(t)}
                  className={`inline-flex h-9 items-center justify-center gap-2 rounded-lg text-[13.5px] font-semibold whitespace-nowrap transition ${t === tab ? "bg-white text-ink" : "text-white/70 hover:text-white"}`}
                >
                  {TABS[t].icon} {TABS[t].label}
                </button>
              ))}
            </div>
            <a href={TABS[tab].page} target="_blank" rel="noopener noreferrer" aria-label="Open in a new tab" className="grid h-9 w-9 place-items-center rounded-lg text-white/60 transition hover:bg-white/10 hover:text-white">
              <ExternalLink size={16} />
            </a>
            <button ref={closeButton} type="button" onClick={close} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-lg text-white/60 transition hover:bg-white/10 hover:text-white">
              <X size={18} />
            </button>
          </div>
          {loaded.map((t) => (
            <iframe
              key={t}
              ref={t === "talk" ? frame : undefined}
              src={TABS[t].embed}
              title={TABS[t].label}
              allow={t === "talk" ? "microphone" : undefined}
              className={`min-h-0 w-full flex-1 bg-[#17191d] ${t === tab ? "" : "hidden"}`}
            />
          ))}
        </motion.div>
      )}
    </>
  );
}

function Orb() {
  return (
    <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#22d3ee,#6366f1_60%,#8b5cf6)] text-white" aria-hidden>
      <span className="absolute inset-0 rounded-full bg-cyan/40 animate-pulse-ring" />
      <AudioLines size={18} className="relative" />
    </span>
  );
}
