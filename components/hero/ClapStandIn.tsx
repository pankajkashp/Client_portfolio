import { cn } from "@/lib/cn";

export const ClapStandIn = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 220 180" aria-hidden="true" className={cn("drop-shadow-[0_30px_50px_rgba(0,0,0,0.6)]", className)}>
    <g transform="rotate(-14 20 52)">
      <rect x="14" y="30" width="196" height="26" fill="#0C0B0A" stroke="#E9E2D3" strokeOpacity="0.7" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${24 + i * 32} 30h16l-12 26h-16z`} fill="#E9E2D3" fillOpacity="0.85" />
      ))}
    </g>
    <rect x="14" y="58" width="196" height="26" fill="#0C0B0A" stroke="#E9E2D3" strokeOpacity="0.7" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <path key={i} d={`M${24 + i * 32} 58h16l-12 26h-16z`} fill="#E9E2D3" fillOpacity="0.85" />
    ))}
    <rect x="14" y="84" width="196" height="88" fill="#151311" stroke="#E9E2D3" strokeOpacity="0.5" />
    <path d="M14 114h196M112 114v58M14 144h196" stroke="#E9E2D3" strokeOpacity="0.2" />
    <circle cx="200" cy="66" r="3" fill="#C8963E" />
  </svg>
);
