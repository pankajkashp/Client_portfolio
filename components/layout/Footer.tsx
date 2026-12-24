import Link from "next/link";
import { Monogram } from "@/components/ui";
import { site } from "@/lib/content";

export const Footer = () => (
  <footer className="border-t border-ink-line pb-24 md:pb-0">
    <div className="mx-auto grid max-w-(--container) gap-8 px-(--gutter) py-12 md:grid-cols-[auto_1fr_auto] md:items-center">
      <Monogram />
      <ul className="flex flex-wrap gap-x-8 gap-y-3">
        {site.socials.map((s) => (
          <li key={s.label}>
            <a href={s.url} className="inline-flex min-h-6 items-center font-mono text-label uppercase text-paper-dim hover:text-paper" rel="noopener noreferrer" target="_blank">
              {s.label}
            </a>
          </li>
        ))}
        <li>
          <Link href="/credits" className="inline-flex min-h-6 items-center font-mono text-label uppercase text-paper-dim hover:text-paper">
            Credits
          </Link>
        </li>
      </ul>
      <div className="grid gap-2 md:justify-items-end">
        <p className="font-mono text-label uppercase text-steel">© 2026 {site.name} · {site.basedIn}</p>
        <p className="font-mono text-label uppercase text-steel">
          Portfolio created by{" "}
          <a href="https://www.pankajkashyap.me" className="inline-flex min-h-6 items-center text-brass underline decoration-brass/50 underline-offset-4 hover:text-paper" rel="noopener" target="_blank">
            Pankaj
          </a>
        </p>
      </div>
    </div>
  </footer>
);
