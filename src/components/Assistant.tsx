"use client";

import { motion, useReducedMotion } from "motion/react";
import { AudioLines, ExternalLink, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { assistant } from "@/lib/data";

const OPEN = "assistant:open";
const embedUrl = `${assistant.app}/embed/${assistant.slug}?theme=dark`;

/** Opens the assistant from anywhere on the page. */
export function AskAssistant({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN))}>
      {children}
    </button>
  );
}

/**
 * The live AI receptionist: a button in the corner and the panel it opens. The assistant itself runs in LeadPilot and
 * is shown in a frame, which is only loaded on the first click. Closing keeps the chat, but ends a voice call.
 */
export function Assistant() {
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const frame = useRef<HTMLIFrameElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const show = () => {
      opener.current = document.activeElement as HTMLElement | null;
      setLoaded(true);
      setOpen(true);
    };
    window.addEventListener(OPEN, show);
    return () => window.removeEventListener(OPEN, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    frame.current?.contentWindow?.postMessage("leadpilot:end-call", assistant.app);
    setOpen(false);
    opener.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <AskAssistant
        className={`fixed bottom-4 right-4 z-40 inline-flex h-14 items-center gap-3 rounded-full border border-white/15 bg-ink-3/90 pl-2 pr-5 text-left shadow-[0_18px_50px_-12px_rgba(34,211,238,0.5)] backdrop-blur-xl transition hover:border-cyan/60 sm:bottom-6 sm:right-6 ${open ? "invisible" : ""}`}
      >
        <Orb />
        <span>
          <span className="block text-[14px] font-semibold leading-tight text-white">Talk to {assistant.name}</span>
          <span className="block text-[12px] leading-tight text-white/60">My AI receptionist</span>
        </span>
      </AskAssistant>

      {loaded && (
        <motion.div
          role="dialog"
          aria-label={`${assistant.name}, AI receptionist`}
          initial={false}
          animate={open ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: reduce ? 0 : 24, transitionEnd: { visibility: "hidden" } }}
          transition={{ duration: reduce ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] flex flex-col overflow-hidden bg-ink-3 sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(660px,calc(100dvh-3rem))] sm:w-[410px] sm:rounded-3xl sm:border sm:border-white/12 sm:shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]"
        >
          <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
            <Orb />
            <div className="min-w-0 flex-1">
              <div className="text-[15px] font-semibold text-white">{assistant.name}</div>
              <div className="truncate text-[12.5px] text-white/55">AI receptionist · voice or chat</div>
            </div>
            <a href={`${assistant.app}/talk/${assistant.slug}`} target="_blank" rel="noopener noreferrer" aria-label="Open in a new tab" className="grid h-9 w-9 place-items-center rounded-lg text-white/60 transition hover:bg-white/10 hover:text-white">
              <ExternalLink size={16} />
            </a>
            <button ref={closeButton} type="button" onClick={close} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-lg text-white/60 transition hover:bg-white/10 hover:text-white">
              <X size={18} />
            </button>
          </div>
          <iframe ref={frame} src={embedUrl} title={`Chat with ${assistant.name}`} allow="microphone" className="min-h-0 w-full flex-1 bg-[#17191d]" />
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
