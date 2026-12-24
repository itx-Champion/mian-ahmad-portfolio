# Muhammad Ahmad — Portfolio

Personal portfolio of **Muhammad Ahmad**, AI Engineer & Full-Stack Developer: AI agents, RAG, MCP servers, voice AI and multi-tenant SaaS.

**Live:** https://mian-ahmad.vercel.app

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components) + React 19 + TypeScript
- Tailwind CSS v4
- Three.js / React Three Fiber for the hero network (client-only, paused when off-screen)
- Motion for scroll and reveal animations
- `next/og` for the social share image, plus sitemap, robots and JSON-LD

## Sections

Hero with 3D network and project carousel · Highlights · Live demo (AI receptionist) · Services · Automations · Tech stack · 3D "Built by" tunnel · Selected work (CooperBuild, Savora, Lumora, Judiciary of The Bahamas, AI Voice Agents, Cyber) · Experience · About · Contact

Content lives in `src/lib/data.ts`.

## Live AI receptionist

`Assistant.tsx` shows Sophia, my own AI receptionist, in a panel: visitors talk or type, and I get a lead in LeadPilot and an email. The page loads nothing of it until the first click. For local work, point `NEXT_PUBLIC_ASSISTANT_APP` at a local LeadPilot.

## Develop

```bash
npm install
npm run dev
```

## Notes

CooperBuild screenshots use demo data: names, contact details, amounts and project names were replaced on screen before capture.
