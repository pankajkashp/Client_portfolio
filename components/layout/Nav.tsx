import Link from "next/link";
import { Button, Monogram, RecDot, SoundToggle, TimecodeClock } from "@/components/ui";
import { ScrollScale } from "./ScrollScale";

const links = [
  { href: "#work", label: "Work" },
  { href: "#clients", label: "Clients" },
  { href: "#contact", label: "Contact" },
];

export const Nav = ({ base = "" }: { base?: string }) => (
  <>
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink-line bg-ink/92">
      <div className="mx-auto flex h-16 max-w-(--container) items-center justify-between gap-6 px-(--gutter) md:h-18">
        <div className="flex items-center gap-4">
          <Link href="/" aria-label="Piyush Upadhyay, home">
            <Monogram className="size-10" />
          </Link>
          <span className="flex items-center gap-2 md:hidden lg:flex">
            <RecDot />
            <TimecodeClock className="text-label text-paper-dim" />
          </span>
        </div>
        <nav aria-label="Primary" className="hidden items-center gap-6 whitespace-nowrap md:flex lg:gap-8">
          {links.map((l) => (
            <Link key={l.href} href={`${base}${l.href}`} className="font-mono text-label uppercase text-paper-dim transition-colors duration-200 hover:text-paper">
              {l.label}
            </Link>
          ))}
          <SoundToggle />
          <Button href={`${base}#contact`}>Book a project</Button>
        </nav>
      </div>
      <ScrollScale />
    </header>
    <nav aria-label="Mobile" className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-line bg-ink/95 pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-[1fr_1fr_1fr_1.6fr] items-stretch">
        {links.slice(0, 3).map((l) => (
          <li key={l.href}>
            <Link href={`${base}${l.href}`} className="grid h-14 place-content-center font-mono text-[11px] uppercase tracking-[0.08em] text-paper-dim">
              {l.label}
            </Link>
          </li>
        ))}
        <li>
          <Link href={`${base}#contact`} className="grid h-14 place-content-center bg-brass px-2 text-center font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink">
            Book a project
          </Link>
        </li>
      </ul>
    </nav>
  </>
);
