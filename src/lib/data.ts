export const site = {
  name: "Muhammad Ahmad",
  role: "AI Engineer & Full-Stack Developer",
  url: "https://mian-ahmad.vercel.app",
  email: "ahmadsharif965@gmail.com",
  location: "Okara, Pakistan · Remote worldwide",
  links: {
    upwork: "https://www.upwork.com/freelancers/~010c610903c61fe4fc",
    linkedin: "https://www.linkedin.com/in/mian-ahmad-ai",
    github: "https://github.com/itx-Champion",
    fiverr: "https://www.fiverr.com/mianahmad121921" as string,
  },
};

/** The live AI receptionist. It runs in my LeadPilot app, which also stores the leads and sends me the email. */
export const assistant = {
  name: "Sophia",
  app: process.env.NEXT_PUBLIC_ASSISTANT_APP || "https://leadpilot-six-rouge.vercel.app",
  slug: "mian-ahmad",
  steps: [
    { icon: "message", label: "You talk or type", detail: "Your voice is turned into text in seconds" },
    { icon: "bot", label: "Sophia answers", detail: "Only from facts and prices I gave her" },
    { icon: "check", label: "She finds out what you need", detail: "Project, budget, timeline and how to reach you" },
    { icon: "database", label: "A lead lands in my CRM", detail: "With a summary, the transcript and a reply task" },
    { icon: "bell", label: "I get an email right away", detail: "So you hear back from me, not from a bot" },
  ],
};

export const nav = [
  { label: "Live demo", href: "#demo" },
  { label: "Work", href: "#work" },
  { label: "Automation", href: "#automation" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
];

export const heroWords = [
  "run your business.",
  "answer every call.",
  "never miss a lead.",
  "ship to production.",
];

export const stats = [
  { value: 3, suffix: "+", label: "Years building products" },
  { value: 6, suffix: "", label: "Products shipped & showcased" },
  { value: 21, suffix: "", label: "AI tools in one copilot" },
  { value: 123, suffix: "", label: "Automated tests in one codebase" },
];

export type Service = {
  key: string;
  tab: string;
  title: string;
  accent: string;
  body: string;
  points: string[];
  visual: "agent" | "mcp" | "voice" | "automation" | "saas" | "payments";
};

export const services: Service[] = [
  {
    key: "agents",
    tab: "AI agents & RAG",
    title: "AI that knows your business",
    accent: "knows",
    body: "Agents with tool calling and multi-step workflows, plus RAG assistants that answer from your documents and data with sources you can check.",
    points: ["Tool-calling agents (OpenAI, Claude, Gemini)", "RAG over docs, wikis and databases", "Answers with citations, hand-off to a human"],
    visual: "agent",
  },
  {
    key: "mcp",
    tab: "MCP servers",
    title: "Let AI act on real data",
    accent: "act",
    body: "MCP servers and scoped APIs that connect Claude, Cursor or your own agents to your CRM, database and internal tools, with every write audited.",
    points: ["MCP servers over your APIs and DBs", "Scoped keys and audit logs", "Same tools in-app and for external agents"],
    visual: "mcp",
  },
  {
    key: "voice",
    tab: "Voice AI & calling",
    title: "AI that answers the phone",
    accent: "answers",
    body: "AI receptionists and voice agents that pick up, qualify the caller, take messages and book appointments, with every call logged to the CRM.",
    points: ["Inbound & outbound voice agents", "Twilio, LiveKit, ElevenLabs, GoHighLevel", "Transcripts, voicemails and summaries"],
    visual: "voice",
  },
  {
    key: "automation",
    tab: "Automation & CRM",
    title: "Follow-up that never forgets",
    accent: "never",
    body: "Lead capture, routing, reminders and follow-ups that run on their own, wired into your CRM with webhooks, queues and retries.",
    points: ["Lead capture → qualify → route → follow up", "Webhooks, BullMQ queues, scheduled jobs", "GoHighLevel, HubSpot, custom CRMs"],
    visual: "automation",
  },
  {
    key: "saas",
    tab: "SaaS & web apps",
    title: "Products that hold up in production",
    accent: "production",
    body: "Multi-tenant SaaS, dashboards and admin panels with Next.js, React, Node.js, MongoDB and Postgres, from MVP to a product teams use every day.",
    points: ["Next.js / MERN, TypeScript end to end", "Multi-tenant, roles and permissions", "Figma to pixel-accurate, responsive UI"],
    visual: "saas",
  },
  {
    key: "payments",
    tab: "Payments & integrations",
    title: "Everything connected",
    accent: "connected",
    body: "Stripe payments and invoices, Twilio SMS and calls, email, calendars and third-party APIs, connected so data moves without copy-paste.",
    points: ["Stripe checkout, invoices, webhooks", "Twilio SMS & voice, email, calendars", "REST & GraphQL APIs, webhooks"],
    visual: "payments",
  },
];

export type Automation = {
  title: string;
  problem: string;
  steps: { label: string; icon: string }[];
  result: string;
  stack: string[];
  source: string;
};

export const automations: Automation[] = [
  {
    title: "AI receptionist → booked appointment",
    problem: "Calls came in while the team was busy and leads went to voicemail.",
    steps: [
      { label: "Inbound call", icon: "phone" },
      { label: "AI agent qualifies caller", icon: "bot" },
      { label: "Books into calendar", icon: "calendar" },
      { label: "SMS confirmation", icon: "message" },
      { label: "Outcome saved to CRM", icon: "database" },
    ],
    result: "Every call answered, every booking saved automatically",
    stack: ["GoHighLevel", "Voice AI", "WhatsApp"],
    source: "Client project",
  },
  {
    title: "Calls & SMS logged into the CRM",
    problem: "Call history lived in phones, not next to the customer and project.",
    steps: [
      { label: "Twilio call or SMS", icon: "phone" },
      { label: "Transcript + AI summary", icon: "sparkles" },
      { label: "Matched to contact & project", icon: "link" },
      { label: "Action items created", icon: "check" },
      { label: "Team notified in chat", icon: "bell" },
    ],
    result: "Full call history on every contact and project",
    stack: ["Twilio", "LiveKit", "Node.js", "MongoDB"],
    source: "CooperBuild",
  },
  {
    title: "Speed-to-lead follow-up",
    problem: "New leads waited hours for a first reply and went cold.",
    steps: [
      { label: "Form, ad or DM lead", icon: "users" },
      { label: "Dedupe & enrich", icon: "search" },
      { label: "Route to the right owner", icon: "route" },
      { label: "AI SMS + email reply", icon: "message" },
      { label: "Reminder if no answer", icon: "clock" },
    ],
    result: "No lead left without a reply",
    stack: ["Webhooks", "Twilio", "OpenAI", "CRM"],
    source: "Automation I build",
  },
  {
    title: "Knowledge base → cited AI answers",
    problem: "Support answered the same questions from scattered docs.",
    steps: [
      { label: "Docs uploaded", icon: "file" },
      { label: "Chunked & embedded", icon: "layers" },
      { label: "Vector search", icon: "search" },
      { label: "Answer with citations", icon: "sparkles" },
      { label: "Ticket if unsure", icon: "ticket" },
    ],
    result: "Answers with receipts, hand-off when the AI isn't sure",
    stack: ["Next.js", "Postgres", "AI SDK", "Gemini"],
    source: "Lumora",
  },
  {
    title: "Invoice → Stripe → books",
    problem: "Payments were chased by email and reconciled by hand.",
    steps: [
      { label: "Invoice issued", icon: "file" },
      { label: "Stripe payment link", icon: "card" },
      { label: "Webhook: paid", icon: "zap" },
      { label: "Ledger entry posted", icon: "database" },
      { label: "Receipt emailed", icon: "mail" },
    ],
    result: "Paid invoices reconcile themselves",
    stack: ["Stripe", "Webhooks", "Node.js"],
    source: "CooperBuild",
  },
  {
    title: "Stock levels → reorder suggestions",
    problem: "Ingredients ran out mid-service because nobody watched stock.",
    steps: [
      { label: "Sale on the POS", icon: "card" },
      { label: "Recipe stock deducted", icon: "layers" },
      { label: "Below par level?", icon: "alert" },
      { label: "Reorder suggestion", icon: "sparkles" },
      { label: "Purchase order drafted", icon: "file" },
    ],
    result: "Reorders suggested before anything runs out",
    stack: ["Next.js", "Postgres", "Drizzle"],
    source: "Savora",
  },
  {
    title: "AI content → Webflow CMS",
    problem: "Publishing posts meant copy-pasting between docs and the CMS.",
    steps: [
      { label: "Brief submitted", icon: "file" },
      { label: "AI drafts the post", icon: "sparkles" },
      { label: "Human review", icon: "check" },
      { label: "Published to Webflow CMS", icon: "globe" },
      { label: "Team notified", icon: "bell" },
    ],
    result: "From brief to published page in one flow",
    stack: ["OpenAI", "Webflow API", "Node.js"],
    source: "Automation I build",
  },
  {
    title: "Background jobs that retry, not fail",
    problem: "Syncs and imports failed silently and nobody noticed.",
    steps: [
      { label: "Job queued", icon: "layers" },
      { label: "Worker processes", icon: "zap" },
      { label: "Retry with backoff", icon: "refresh" },
      { label: "Dead-letter on failure", icon: "alert" },
      { label: "Alert the team", icon: "bell" },
    ],
    result: "Jobs that recover on their own and alert when they can't",
    stack: ["BullMQ", "Redis", "Node.js"],
    source: "CooperBuild",
  },
];

export type Project = {
  slug: string;
  index: string;
  category: string;
  name: string;
  tagline: string;
  body: string;
  role?: string;
  checks: string[];
  stack: string[];
  live?: string;
  /** The text of the live button, when it opens more than a website. */
  liveLabel?: string;
  code?: string;
  note?: string;
  gallery?: { label: string; src: string }[];
  mock?: "judiciary" | "voice";
  theme: string;
};

export const projects: Project[] = [
  {
    slug: "cooperbuild",
    index: "01",
    category: "Multi-tenant SaaS · Live in production",
    name: "CooperBuild",
    tagline: "AI-powered CRM & business OS for construction companies",
    body: "A multi-tenant platform that runs a construction business end to end: customers and leads, phone calls and SMS, email, team chat and meetings, projects with budgets and Gantt charts, procurement, finance and workforce tracking, with AI agents and an AI assistant built in.",
    role: "Full-stack & AI developer on the product team: AI agent integration and MCP tools that let agents act on CRM data, calling and messaging (Twilio, LiveKit), and React/TypeScript dashboards.",
    checks: [
      "AI receptionist answers, transcribes and logs every call",
      "MCP tools let AI agents act on live CRM data",
      "Stripe invoices, payments and reconciliation",
      "Multi-tenant workspaces with roles and permissions",
    ],
    stack: ["MERN", "TypeScript", "Redis", "BullMQ", "Twilio", "LiveKit", "Stripe", "MCP"],
    note: "Private SaaS · screenshots use demo data",
    gallery: [
      { label: "Dashboard", src: "/images/projects/cooper-dashboard.webp" },
      { label: "AI calls", src: "/images/projects/cooper-calls.webp" },
      { label: "Projects", src: "/images/projects/cooper-projects.webp" },
      { label: "Finance", src: "/images/projects/cooper-finance.webp" },
    ],
    theme: "from-[#0b1424] to-[#0a0f1c]",
  },
  {
    slug: "leadpilot",
    index: "02",
    category: "AI CRM · I run my own work on it",
    name: "LeadPilot",
    tagline: "The system behind the assistant on this page",
    body: "I built it for myself and use it every day. An AI receptionist talks to visitors and saves them as leads. They book a call, and we meet by video or audio in the browser. Replies from my Gmail land next to the right lead, and AI agents tell me by chat or voice who needs an answer.",
    checks: [
      "AI receptionist that turns a talk into a lead",
      "Booking page with video and audio calls",
      "Gmail inbox matched to leads and jobs",
      "Voice and chat agents that ask before they change anything",
    ],
    stack: ["Next.js 16", "TypeScript", "Postgres", "Drizzle", "LiveKit", "Groq", "Gmail API"],
    live: "https://leadpilot-six-rouge.vercel.app/demo",
    liveLabel: "Open the live demo",
    note: "No sign-up · demo data is fictional",
    gallery: [
      { label: "Today", src: "/images/projects/leadpilot-today.webp" },
      { label: "AI receptionist", src: "/images/projects/leadpilot-receptionist.webp" },
      { label: "Meetings", src: "/images/projects/leadpilot-meetings.webp" },
      { label: "Inbox", src: "/images/projects/leadpilot-inbox.webp" },
    ],
    theme: "from-[#07162a] to-[#070c18]",
  },
  {
    slug: "savora",
    index: "03",
    category: "Restaurant OS · AI copilot",
    name: "Savora",
    tagline: "Run the whole restaurant from one place",
    body: "A multi-tenant restaurant operating system I designed and built end to end: tablet POS, kitchen display, QR and online ordering, reservations, inventory with reorder suggestions, staff rota, loyalty and P&L. An AI copilot answers from live data through 21 audited tools, also exposed as an MCP server and REST API.",
    checks: ["AI copilot with 21 audited tools", "MCP server + REST API with scoped keys", "123 tests, CI and Vercel deploys"],
    stack: ["Next.js 16", "React 19", "TypeScript", "Postgres", "Drizzle", "AI SDK"],
    live: "https://savora-six-beta.vercel.app",
    code: "https://github.com/itx-Champion/savora",
    gallery: [
      { label: "Landing", src: "/images/projects/savora-hero.webp" },
      { label: "Modules", src: "/images/projects/savora-modules.webp" },
      { label: "MCP & API", src: "/images/projects/savora-mcp.webp" },
    ],
    theme: "from-[#1a0f08] to-[#0d0905]",
  },
  {
    slug: "lumora",
    index: "04",
    category: "AI agent · CRM · Help desk",
    name: "Lumora",
    tagline: "Your company's knowledge, answered by AI",
    body: "An AI agent, CRM and help desk in one product. Answers come from your documents with citations, agents open tickets and draft emails, and everything runs on a multi-tenant Postgres CRM with RBAC, an audit log and an MCP server.",
    checks: ["RAG answers with citations", "Agents that open tickets and draft replies", "Multi-tenant, RBAC, audit log, MCP server"],
    stack: ["Next.js 16", "AI SDK", "Gemini", "Postgres", "Drizzle", "Three.js"],
    live: "https://lumora-ai-agent.vercel.app",
    code: "https://github.com/itx-Champion/lumora",
    gallery: [
      { label: "Landing", src: "/images/projects/lumora-hero.webp" },
      { label: "Features", src: "/images/projects/lumora-features.webp" },
    ],
    theme: "from-[#0c0a1f] to-[#07061a]",
  },
  {
    slug: "judiciary",
    index: "05",
    category: "Government · Case filing",
    name: "Judiciary of The Bahamas",
    tagline: "Online case filing for the courts",
    body: "Full-stack work on the online case-filing system of the Judiciary of The Bahamas, where the public and lawyers file cases through many multi-step forms, with validation, document uploads and case tracking.",
    checks: ["Many multi-step filing forms", "Validation and document uploads", "Case tracking after submission"],
    stack: ["Full-stack", "Forms & validation", "File uploads"],
    mock: "judiciary",
    theme: "from-[#06141a] to-[#050d12]",
  },
  {
    slug: "voice-agents",
    index: "06",
    category: "Voice AI · GoHighLevel",
    name: "AI Voice Agents",
    tagline: "Calls answered and appointments booked, day or night",
    body: "Multiple AI voice agents in GoHighLevel that answer inbound calls, book appointments into the calendar and make outbound follow-up calls over phone lines and WhatsApp, connected to the client's contacts and CRM workflows.",
    checks: ["Inbound answering & booking", "Outbound follow-up calls", "Outcomes saved to CRM automatically"],
    stack: ["GoHighLevel", "Voice AI", "WhatsApp", "CRM workflows"],
    mock: "voice",
    theme: "from-[#1a1208] to-[#0f0a05]",
  },
  {
    slug: "cyber",
    index: "07",
    category: "E-commerce",
    name: "Cyber",
    tagline: "A production-style electronics storefront",
    body: "URL-synced filters, Ctrl+K search, cart, validated guest checkout and order history, built for speed and accessibility.",
    checks: ["URL-synced filters & Ctrl+K search", "Validated guest checkout", "Order history & tests"],
    stack: ["Next.js 16", "TypeScript", "Tailwind", "Zustand", "Zod", "Vitest"],
    live: "https://cyber-e-commerce-blond.vercel.app",
    code: "https://github.com/itx-Champion/cyber-e-commerce",
    gallery: [
      { label: "Home", src: "/images/projects/cyber-hero.webp" },
      { label: "Categories", src: "/images/projects/cyber-categories.webp" },
    ],
    theme: "from-[#0f1205] to-[#090b03]",
  },
];

export const tunnelShots = [
  "/images/projects/cooper-dashboard.webp",
  "/images/projects/leadpilot-today.webp",
  "/images/projects/savora-hero.webp",
  "/images/projects/lumora-hero.webp",
  "/images/projects/cooper-calls.webp",
  "/images/projects/cyber-hero.webp",
  "/images/projects/savora-modules.webp",
  "/images/projects/cooper-projects.webp",
  "/images/projects/lumora-features.webp",
  "/images/projects/savora-mcp.webp",
  "/images/projects/cooper-finance.webp",
  "/images/projects/cyber-categories.webp",
];

export const experience = [
  {
    period: "Aug 2023 — Present",
    type: "Freelance · Remote",
    title: "AI Engineer & Full-Stack Developer",
    org: "Clients & product teams worldwide",
    points: [
      "Build AI agents, RAG assistants and MCP servers that act on real business data",
      "Ship multi-tenant SaaS with Next.js, React, Node.js, MongoDB and Postgres",
      "Add calling, SMS, payments and CRM automation with Twilio, LiveKit, Stripe and GoHighLevel",
      "Turn Figma designs into fast, responsive, pixel-accurate interfaces",
    ],
  },
  {
    period: "2019 — 2023",
    type: "Education",
    title: "BS Software Engineering",
    org: "University of Okara",
    points: [] as string[],
  },
];

export const certifications = [
  { name: "NodeJs", issuer: "Simplilearn SkillUp", date: "Apr 2025" },
  { name: "Introduction to MERN Stack", issuer: "Simplilearn SkillUp", date: "Mar 2025" },
];
