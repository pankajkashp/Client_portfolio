import Link from "next/link";

export default function Home() {
  return (
    <main className="grid min-h-dvh place-content-center gap-6 px-(--gutter)">
      <h1 className="text-display-l">
        Cut to the <span className="accent">feeling.</span>
      </h1>
      <p className="font-mono text-label uppercase text-steel">
        Build in progress · <Link className="text-brass underline underline-offset-4" href="/styleguide">Styleguide</Link>
      </p>
    </main>
  );
}
