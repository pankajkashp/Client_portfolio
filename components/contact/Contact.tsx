import { Container, Icon, Label, RecDot } from "@/components/ui";
import { cn } from "@/lib/cn";
import { site, whatsappUrl } from "@/lib/content";

const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}`;
const prettyPhone = site.whatsapp.replace(/^\+91(\d{5})(\d{5})$/, "+91 $1 $2");

type ChannelProps = { href: string; icon: "chat" | "mail"; take: string; title: string; value: string; hint: string; primary?: boolean };

const Channel = ({ href, icon, take, title, value, hint, primary }: ChannelProps) => (
  <a
    href={href}
    target={primary ? "_blank" : undefined}
    rel={primary ? "noopener noreferrer" : undefined}
    data-cursor="open"
    className={cn(
      "group relative grid min-h-64 content-between gap-10 overflow-hidden border p-6 transition-[translate,border-color,background-color] duration-300 hover:-translate-y-1 md:min-h-80 md:p-10",
      primary ? "border-brass bg-brass text-ink" : "border-ink-line bg-ink-raised text-paper hover:border-brass/60",
    )}
  >
    <span className="flex items-center justify-between gap-4">
      <span className={cn("font-mono text-label uppercase", primary ? "text-ink/70" : "text-brass")}>{take}</span>
      <Icon name={icon} className="size-7" />
    </span>
    <span className="grid gap-3">
      <span className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold uppercase leading-[0.88]">{title}</span>
      <span className={cn("break-all font-mono text-[0.95rem] tracking-[0.04em]", primary ? "text-ink/80" : "text-paper-dim")}>{value}</span>
    </span>
    <span className={cn("flex items-center justify-between gap-4 border-t pt-4 font-mono text-label uppercase", primary ? "border-ink/20" : "border-ink-line")}>
      {hint}
      <span aria-hidden="true" className="text-xl transition-transform duration-300 group-hover:translate-x-1.5">
        →
      </span>
    </span>
  </a>
);

export const Contact = () => (
  <section id="contact" aria-labelledby="contact-title" className="relative py-(--section-y)">
    <Container className="grid gap-12 md:gap-16">
      <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div className="grid gap-6">
          <RecDot label="Taking projects · IST" />
          <h2 id="contact-title" className="text-display-l">
            Let&apos;s <span className="accent">roll.</span>
          </h2>
        </div>
        <p className="max-w-[36ch] text-body-l text-paper-dim">Send the brief, a link or a voice note. I reply within one working day, wherever you are.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 md:gap-6">
        <Channel href={whatsappUrl(site.whatsapp)} icon="chat" take="Fastest · Take 1" title="WhatsApp" value={prettyPhone} hint="Opens a chat" primary />
        <Channel href={mailto} icon="mail" take="Briefs & files · Take 2" title="Email" value={site.email} hint="Opens your mail app" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink-line pt-6">
        <Label>
          {site.basedIn} · {site.timezone}
        </Label>
        <a href={site.socials[0].url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-mono text-label uppercase text-paper-dim hover:text-brass">
          <Icon name="link" className="size-4" /> {site.socials[0].label}
        </a>
      </div>
    </Container>
  </section>
);
