import type { ReactElement } from "react";
import { cn } from "@/lib/cn";

export type IconName = "play" | "pause" | "prev" | "next" | "volume" | "muted" | "fullscreen" | "arrow" | "close" | "chat" | "mail" | "link";

const paths: Record<IconName, ReactElement> = {
  play: <path d="M7 4.5v15l12-7.5z" fill="currentColor" />,
  pause: <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />,
  prev: <path d="M6 5h2v14H6zM19 5v14L9 12z" fill="currentColor" />,
  next: <path d="M16 5h2v14h-2zM5 5v14l10-7z" fill="currentColor" />,
  volume: <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM15.5 9a4 4 0 010 6M17.5 6.5a7.5 7.5 0 010 11" fill="none" stroke="currentColor" strokeWidth="1.6" />,
  muted: <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM15.5 9.5l5 5M20.5 9.5l-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />,
  fullscreen: <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" strokeWidth="1.6" />,
  arrow: <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" />,
  close: <path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" strokeWidth="1.6" />,
  chat: <path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />,
  mail: <path d="M3.5 6h17v12h-17zM3.5 6l8.5 7 8.5-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />,
  link: <path d="M10 14l4-4M8.5 11.5l-2 2a3 3 0 004.2 4.2l2-2M15.5 12.5l2-2a3 3 0 00-4.2-4.2l-2 2" fill="none" stroke="currentColor" strokeWidth="1.6" />,
};

type IconProps = { name: IconName; className?: string };

export const Icon = ({ name, className }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("size-5 shrink-0", className)}>
    {paths[name]}
  </svg>
);
