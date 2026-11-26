import type { Metadata } from "next";
import Link from "next/link";
import { certifications, site } from "@/lib/data";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = {
  title: "CV",
  description: "CV of Muhammad Ahmad, AI Engineer & Full-Stack Developer: AI agents, RAG, MCP servers, voice AI and multi-tenant SaaS.",
  alternates: { canonical: "/cv" },
};

const skills: [string, string][] = [
  ["AI & LLM", "AI agents with tool calling, RAG with citations, MCP servers, OpenAI / Claude / Gemini APIs, Vercel AI SDK, prompt design and evals"],
  ["Frontend", "React 19, Next.js (App Router), TypeScript, Tailwind CSS, Redux Toolkit, Zustand, Framer Motion / Motion, Three.js"],
  ["Backend", "Node.js, Express.js, REST and GraphQL APIs, webhooks, Redis + BullMQ job queues, authentication (JWT, OAuth)"],
  ["Data", "MongoDB, PostgreSQL (Drizzle ORM), Supabase, multi-tenant data models, role-based access control, audit logs"],
  ["Voice, messaging & payments", "Twilio (calls, SMS), LiveKit, ElevenLabs, GoHighLevel voice agents, Stripe (checkout, invoices, webhooks)"],
  ["Tooling", "Git / GitHub, Vercel, CI, Vitest, Zod, Figma-to-code"],
];

const projects: { name: string; meta: string; points: string[]; link?: string }[] = [
  {
    name: "CooperBuild: AI-powered CRM & business OS for construction",
    meta: "Multi-tenant SaaS in production · MERN, TypeScript, Redis, BullMQ, Twilio, LiveKit, Stripe, MCP",
    points: [
      "Full-stack & AI developer on the product team: AI agent integration and MCP tools that let agents act on live CRM data.",
      "Built calling and messaging features (Twilio, LiveKit): AI receptionist, call history, voicemails and SMS logged to contacts and projects.",
      "React/TypeScript dashboards for contacts, tasks, projects and workforce in a multi-tenant app with roles and permissions.",
    ],
  },
  {
    name: "Savora: restaurant operating system with an AI copilot",
    meta: "Designed and built end to end · Next.js 16, React 19, TypeScript, Postgres, Drizzle, Vercel AI SDK",
    points: [
      "Multi-tenant POS, kitchen display, QR and online ordering, reservations, inventory with reorder suggestions, staff rota, loyalty and P&L.",
      "AI copilot that answers from live data through 21 audited tools, also exposed as an MCP server and a REST API with scoped keys.",
      "123 automated tests, CI and Vercel deploys.",
    ],
    link: "savora-six-beta.vercel.app",
  },
  {
    name: "Lumora: AI agent, CRM and help desk",
    meta: "Next.js 16, Vercel AI SDK, Gemini, Postgres, Drizzle",
    points: [
      "RAG answers with citations over company documents; agents that open tickets and draft replies.",
      "Multi-tenant Postgres CRM with RBAC, audit log, automations, REST API and an MCP server.",
    ],
    link: "lumora-ai-agent.vercel.app",
  },
  {
    name: "Judiciary of The Bahamas: online case filing",
    meta: "Full-stack developer",
    points: ["Multi-step case-filing forms for the public and lawyers, with validation, document uploads and case tracking."],
  },
  {
    name: "AI voice agents (GoHighLevel) for a client",
    meta: "Voice AI · GoHighLevel · WhatsApp · CRM workflows",
    points: ["Agents that answer inbound calls, book appointments into the calendar and make outbound follow-up calls, with outcomes saved to the CRM."],
  },
  {
    name: "Cyber: e-commerce storefront",
    meta: "Next.js 16, TypeScript, Tailwind, Zustand, Zod, Vitest",
    points: ["URL-synced filters, Ctrl+K search, cart, validated guest checkout and order history."],
    link: "cyber-e-commerce-blond.vercel.app",
  },
];

export default function CVPage() {
  return (
    <main className="min-h-screen bg-[#eceae4] py-8 print:bg-white print:py-0">
      <style>{`@page { size: A4; margin: 14mm; } @media print { html, body { background: #fff !important; } }`}</style>
      <div className="mx-auto mb-4 flex max-w-[860px] items-center justify-between px-4 print:hidden">
        <Link href="/" className="text-[14px] font-medium text-black/60 hover:text-black">← Portfolio</Link>
        <PrintButton />
      </div>
      <article className="mx-auto max-w-[860px] bg-white px-8 py-10 text-[#111] shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] sm:px-12 print:max-w-none print:px-0 print:py-0 print:shadow-none">
        <header className="border-b border-black/10 pb-5">
          <h1 className="font-display text-[34px] font-semibold leading-none tracking-[-0.03em]">Muhammad Ahmad</h1>
          <p className="mt-2 text-[16px] font-medium text-black/75">AI Engineer & Full-Stack Developer</p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-black/65">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.url}>mian-ahmad.vercel.app</a>
            <a href={site.links.linkedin}>linkedin.com/in/mian-ahmad-ai</a>
            <a href={site.links.github}>github.com/itx-Champion</a>
            <span>Okara, Pakistan · Remote</span>
          </p>
        </header>

        <section className="mt-5">
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-black/45">Summary</h2>
          <p className="mt-2 text-[14px] leading-relaxed text-black/80">
            Full-stack developer with 3+ years of production experience building AI features and SaaS products. I build AI agents with
            tool calling, RAG assistants and MCP servers that act on real business data, and the Next.js / MERN products around them:
            multi-tenant dashboards, calling and messaging (Twilio, LiveKit), payments (Stripe) and workflow automation.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-black/45">Experience</h2>
          <div className="mt-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[15px] font-semibold">AI Engineer & Full-Stack Developer · Freelance, Remote</h3>
              <span className="text-[13px] text-black/55">Aug 2023 – Present</span>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[14px] leading-relaxed text-black/80">
              <li>Build AI agents, RAG assistants and MCP servers that let AI act on CRM data, documents and internal APIs.</li>
              <li>Ship multi-tenant SaaS with Next.js, React, Node.js, MongoDB and Postgres, with roles, permissions and audit logs.</li>
              <li>Add calling, SMS, payments and CRM automation with Twilio, LiveKit, Stripe, GoHighLevel and BullMQ job queues.</li>
              <li>Turn Figma designs into fast, responsive interfaces; refactor legacy JavaScript to modern, maintainable code.</li>
            </ul>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-black/45">Selected projects</h2>
          <div className="mt-2 space-y-4">
            {projects.map((p) => (
              <div key={p.name} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[15px] font-semibold">{p.name}</h3>
                  {p.link && <a href={`https://${p.link}`} className="text-[12.5px] text-[#0e7490]">{p.link}</a>}
                </div>
                <p className="text-[12.5px] text-black/55">{p.meta}</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[13.5px] leading-relaxed text-black/80">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 break-inside-avoid">
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-black/45">Skills</h2>
          <dl className="mt-2 space-y-1.5">
            {skills.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[150px_1fr] gap-3 text-[13.5px] leading-relaxed">
                <dt className="font-semibold">{k}</dt>
                <dd className="text-black/80">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-6 grid gap-6 break-inside-avoid sm:grid-cols-2">
          <div>
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-black/45">Education</h2>
            <p className="mt-2 text-[14px] font-semibold">BS Software Engineering</p>
            <p className="text-[13.5px] text-black/70">University of Okara · 2019 – 2023</p>
          </div>
          <div>
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-black/45">Certifications & languages</h2>
            <ul className="mt-2 space-y-0.5 text-[13.5px] text-black/80">
              {certifications.map((c) => (
                <li key={c.name}>
                  {c.name} · {c.issuer} · {c.date}
                </li>
              ))}
              <li>English (fluent), Urdu (native)</li>
            </ul>
          </div>
        </section>
      </article>
    </main>
  );
}
