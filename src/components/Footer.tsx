import { nav, site } from "@/lib/data";
import { Logo } from "./Nav";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-ink">
      <div className="mx-auto flex max-w-[1300px] flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 max-w-[340px] text-[14px] text-white/45">{site.role}. AI agents, MCP, voice AI and SaaS that hold up in production.</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-[14px] text-white/55 hover:text-white">
              {n.label}
            </a>
          ))}
          <a href={site.links.upwork} target="_blank" rel="noopener noreferrer" className="text-[14px] text-white/55 hover:text-white">Upwork</a>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-[14px] text-white/55 hover:text-white">LinkedIn</a>
          <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="text-[14px] text-white/55 hover:text-white">GitHub</a>
        </nav>
      </div>
      <div className="mx-auto max-w-[1300px] px-5 pb-10 font-mono text-[12px] text-white/30">© {site.name}. Built with Next.js, Three.js and Motion.</div>
    </footer>
  );
}
