"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import {
  AlertTriangle, Bell, Bot, CalendarCheck, CheckCircle2, Clock, CreditCard, Database, FileText, Globe,
  Layers, Link2, Mail, MessageSquare, Phone, RefreshCw, Route, Search, Sparkles, Ticket, Users, Zap,
} from "lucide-react";

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, dark = true }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] ${
        dark ? "border border-white/10 bg-white/[0.03] text-white/60" : "border border-black/10 bg-black/[0.03] text-black/55"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
      {children}
    </span>
  );
}

const stepIcons = {
  phone: Phone,
  bot: Bot,
  calendar: CalendarCheck,
  message: MessageSquare,
  database: Database,
  sparkles: Sparkles,
  link: Link2,
  check: CheckCircle2,
  bell: Bell,
  users: Users,
  search: Search,
  route: Route,
  clock: Clock,
  file: FileText,
  layers: Layers,
  ticket: Ticket,
  card: CreditCard,
  zap: Zap,
  mail: Mail,
  alert: AlertTriangle,
  globe: Globe,
  refresh: RefreshCw,
} as const;

export function StepIcon({ name, className }: { name: string; className?: string }) {
  const Icon = stepIcons[name as keyof typeof stepIcons] ?? Sparkles;
  return <Icon className={className} strokeWidth={1.8} aria-hidden />;
}

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export function UpworkIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M18.56 13.27c-1.03 0-2-.44-2.88-1.15l.21-1.01.01-.04c.19-1.07.8-2.87 2.66-2.87a2.54 2.54 0 0 1 0 5.07zm0-7.66c-2.38 0-4.22 1.55-4.97 4.1-1.15-1.72-2.01-3.79-2.52-5.53H8.5v6.68a2.37 2.37 0 0 1-4.74 0V4.18H1.19v6.68a4.94 4.94 0 1 0 9.88 0v-1.12c.46.96 1.03 1.93 1.73 2.81l-1.46 6.88h2.63l1.06-4.99c.94.6 2.02.98 3.27.98a5.1 5.1 0 0 0 0-10.2z" />
    </svg>
  );
}
