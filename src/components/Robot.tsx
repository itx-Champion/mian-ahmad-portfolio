import { useId } from "react";

/** Sophia's face: a robot that blinks and bobs, inside a slowly turning ring of light. Set the size with a class. */
export function Robot({ className = "h-11 w-11" }: { className?: string }) {
  const id = useId();
  return (
    <span className={`relative grid shrink-0 place-items-center rounded-full ${className}`} aria-hidden>
      <span className="absolute inset-0 animate-ring rounded-full bg-[conic-gradient(#22d3ee,#6366f1_30%,transparent_48%,#8b5cf6_62%,#22d3ee_80%,transparent_94%,#22d3ee)]" />
      <span className="absolute inset-[5%] rounded-full bg-[radial-gradient(circle_at_30%_20%,#26304d,#0b0d14_75%)]" />
      <svg viewBox="0 0 64 64" className="relative w-[64%] animate-bob">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#b9c3ec" />
          </linearGradient>
        </defs>
        <path d="M32 16V9" stroke="#cbd5f5" strokeWidth="3" strokeLinecap="round" />
        <circle cx="32" cy="7" r="4" fill="#22d3ee" />
        <rect x="4" y="27" width="7" height="14" rx="3.5" fill="#8b9ae0" />
        <rect x="53" y="27" width="7" height="14" rx="3.5" fill="#8b9ae0" />
        <rect x="10" y="15" width="44" height="38" rx="15" fill={`url(#${id})`} />
        <rect x="16" y="22" width="32" height="22" rx="10" fill="#0b0d14" />
        <g className="origin-center animate-blink-eyes [transform-box:fill-box]" fill="#22d3ee">
          <rect x="23" y="27" width="5" height="9" rx="2.5" />
          <rect x="36" y="27" width="5" height="9" rx="2.5" />
        </g>
        <path d="M28.5 39.5q3.5 2.4 7 0" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    </span>
  );
}
