"use client";

import { goToWork } from "./work-url";

type WorkLinkProps = { cat: string | null; className?: string; children: React.ReactNode; onNavigate?: () => void };

export const WorkLink = ({ cat, className, children, onNavigate }: WorkLinkProps) => (
  <a
    href={cat ? `/?cat=${cat}#work` : "/#work"}
    className={className}
    onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      onNavigate?.();
      goToWork(cat);
    }}
  >
    {children}
  </a>
);
