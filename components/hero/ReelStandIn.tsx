import { cn } from "@/lib/cn";

export const ReelStandIn = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 240 240" aria-hidden="true" className={cn("drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]", className)}>
    <defs>
      <radialGradient id="reel-metal" cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor="#E9E2D3" stopOpacity="0.14" />
        <stop offset="1" stopColor="#0C0B0A" />
      </radialGradient>
    </defs>
    <circle cx="120" cy="120" r="112" fill="url(#reel-metal)" stroke="#C8963E" strokeOpacity="0.55" strokeWidth="2" />
    <circle cx="120" cy="120" r="96" fill="none" stroke="#E9E2D3" strokeOpacity="0.08" strokeWidth="14" />
    {[0, 60, 120, 180, 240, 300].map((deg) => (
      <circle key={deg} cx={120 + 58 * Math.cos((deg * Math.PI) / 180)} cy={120 + 58 * Math.sin((deg * Math.PI) / 180)} r="22" fill="#0C0B0A" stroke="#C8963E" strokeOpacity="0.35" />
    ))}
    <circle cx="120" cy="120" r="16" fill="#C8963E" fillOpacity="0.85" />
    <circle cx="120" cy="120" r="5" fill="#0C0B0A" />
  </svg>
);
