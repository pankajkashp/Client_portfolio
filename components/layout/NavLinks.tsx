"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const links = [
  { id: "work", label: "Work" },
  { id: "clients", label: "Clients" },
  { id: "words", label: "Reviews" },
];

const useActive = () => {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => setActive((prev) => (e.isIntersecting ? e.target.id : prev === e.target.id ? "" : prev))),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
};

export const NavLinks = ({ base }: { base: string }) => {
  const active = useActive();
  return links.map((l) => (
    <Link
      key={l.id}
      href={`${base}#${l.id}`}
      aria-current={active === l.id ? "location" : undefined}
      className={cn("nav-link flex min-h-11 items-center font-mono text-label uppercase transition-colors duration-200 hover:text-paper", active === l.id ? "text-brass" : "text-paper-dim")}
    >
      {l.label}
    </Link>
  ));
};

export const MobileLinks = ({ base }: { base: string }) => {
  const active = useActive();
  return links.map((l) => (
    <li key={l.id}>
      <Link
        href={`${base}#${l.id}`}
        aria-current={active === l.id ? "location" : undefined}
        className={cn("grid h-14 place-content-center border-t-2 font-mono text-[11px] uppercase tracking-[0.08em]", active === l.id ? "border-brass text-brass" : "border-transparent text-paper-dim")}
      >
        {l.label}
      </Link>
    </li>
  ));
};
