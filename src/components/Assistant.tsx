"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AudioLines, CalendarCheck, ExternalLink, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { assistant } from "@/lib/data";
import { Robot } from "./Robot";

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
      <Greeting opened={loaded.length > 0} />
      <AskAssistant className={`group fixed bottom-4 right-4 z-40 flex items-center text-left sm:bottom-6 sm:right-6 ${open ? "invisible" : ""}`}>
        <span className="-mr-9 hidden rounded-full border border-white/15 bg-ink-3/90 py-2.5 pl-5 pr-12 shadow-[0_18px_50px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl transition group-hover:border-cyan/60 sm:block">
          <span className="block text-[14px] font-semibold leading-tight text-white">Talk to {assistant.name}</span>
          <span className="mt-0.5 block text-[12px] leading-tight text-white/60">AI receptionist</span>
        </span>
        <span className="relative rounded-full shadow-[0_14px_44px_-6px_rgba(34,211,238,0.65)] transition duration-300 group-hover:-translate-y-1 group-hover:scale-105">
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-cyan/30" aria-hidden />
          <Robot className="h-[72px] w-[72px] sm:h-20 sm:w-20" />
          <Online className="absolute bottom-1 right-1 h-4 w-4 border-[3px]" />
        </span>
        <span className="sr-only sm:hidden">Talk to {assistant.name}, AI receptionist</span>
      </AskAssistant>

      {loaded.length > 0 && (
        <motion.div
          role="dialog"
          aria-label={`Talk to ${assistant.name} or book a call`}
          initial={false}
          animate={open ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: reduce ? 0 : 24, transitionEnd: { visibility: "hidden" } }}
          transition={{ duration: reduce ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] flex flex-col overflow-hidden bg-ink-3 sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(720px,calc(100dvh-3rem))] sm:w-[410px] sm:rounded-3xl sm:border sm:border-white/12 sm:shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]"
        >
          <div className="flex items-center gap-3 px-4 pt-3.5">
            <Robot className="h-12 w-12" />
            <div className="min-w-0 flex-1">
              <div className="text-[16px] font-semibold leading-tight text-white">{assistant.name}</div>
              <div className="mt-1 flex items-center gap-1.5 text-[12.5px] leading-tight text-white/60">
                <Online className="h-2 w-2" /> AI receptionist, online 24/7
              </div>
            </div>
            <a href={TABS[tab].page} target="_blank" rel="noopener noreferrer" aria-label="Open in a new tab" className="grid h-9 w-9 place-items-center rounded-lg text-white/60 transition hover:bg-white/10 hover:text-white">
              <ExternalLink size={16} />
            </a>
            <button ref={closeButton} type="button" onClick={close} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-lg text-white/60 transition hover:bg-white/10 hover:text-white">
              <X size={18} />
            </button>
          </div>
          <div className="mx-4 mt-3.5 mb-3 grid grid-cols-2 gap-1 rounded-xl bg-white/[0.06] p-1" role="group" aria-label="Choose">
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

function Online({ className }: { className: string }) {
  return <span className={`rounded-full border-ink bg-mint ${className}`} aria-hidden />;
}

const SEEN = "ava-greeting";
/** Long enough to read, short enough not to stay in the way. */
const GREETING_MS = 16_000;

function remember() {
  try {
    sessionStorage.setItem(SEEN, "1");
  } catch {}
}

/** What Sophia says a moment after the page opens: once per visit, and never after the visitor opened or closed her. */
function Greeting({ opened }: { opened: boolean }) {
  const [step, setStep] = useState<"no" | "typing" | "said">("no");
  const reduce = useReducedMotion();
  const hide = useCallback(() => {
    remember();
    setStep("no");
  }, []);

  useEffect(() => {
    if (opened) return remember();
    try {
      if (sessionStorage.getItem(SEEN)) return;
    } catch {}
    const timers = [
      setTimeout(() => setStep("typing"), 2200),
      setTimeout(() => setStep("said"), 3600),
      setTimeout(hide, 3600 + GREETING_MS),
    ];
    return () => timers.forEach(clearTimeout);
  }, [opened, hide]);

  const hour = step === "said" ? new Date().getHours() : 0;
  return (
    <AnimatePresence>
      {step !== "no" && !opened && (
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 12, scale: reduce ? 1 : 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-[104px] right-4 z-40 w-[min(310px,calc(100vw-2rem))] origin-bottom-right rounded-2xl rounded-br-md bg-white p-4 text-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] sm:bottom-[120px] sm:right-6"
          role="status"
        >
          {step === "typing" ? (
            <span className="flex h-5 items-center gap-1.5" aria-label={`${assistant.name} is typing`}>
              {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-indigo/60" style={{ animationDelay: `${i * 0.15}s` }} />)}
            </span>
          ) : (
            <>
              <button type="button" onClick={hide} aria-label="Close this message" className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-lg text-ink/45 transition hover:bg-black/5 hover:text-ink">
                <X size={15} />
              </button>
              <p className="pr-7 text-[15px] font-semibold">{hour < 5 ? "Hello" : hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"}! 👋</p>
              <p className="mt-1 text-[14px] leading-relaxed text-ink/75">I&apos;m {assistant.name}, Ahmad&apos;s AI receptionist. Ask me about projects and prices, or book a free call.</p>
              <div className="mt-3 flex gap-2">
                <AskAssistant className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-ink text-[13.5px] font-semibold text-white transition hover:bg-indigo">{TABS.talk.icon} {TABS.talk.label}</AskAssistant>
                <AskAssistant tab="book" className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-black/15 text-[13.5px] font-semibold transition hover:border-black/50">{TABS.book.icon} {TABS.book.label}</AskAssistant>
              </div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
