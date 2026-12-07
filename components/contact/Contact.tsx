import { Button, Container, FormField, Icon, Label, RecDot } from "@/components/ui";
import { categories, categoryLabels, site, whatsappUrl } from "@/lib/content";

const projectTypes = [...categories.map((c) => ({ value: c, label: categoryLabels[c] })), { value: "other", label: "Other" }];
const budgets = ["Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+"].map((b) => ({ value: b, label: b }));
const timelines = ["This week", "2 – 4 weeks", "1 – 2 months", "Flexible"].map((t) => ({ value: t, label: t }));

export const Contact = () => (
  <section id="contact" aria-labelledby="contact-title" className="py-(--section-y)">
    <Container className="grid gap-16 lg:grid-cols-12">
      <div className="grid content-start gap-8 lg:col-span-5">
        <RecDot label="Taking projects · IST" />
        <h2 id="contact-title" className="text-display-l">
          Let&apos;s <span className="accent">roll.</span>
        </h2>
        <p className="text-body-l text-paper-dim">Tell me about your project. I reply within one working day, wherever you are.</p>
        <div className="grid gap-3 sm:flex sm:flex-wrap">
          <Button href={whatsappUrl(site.whatsapp)}>
            <Icon name="chat" className="size-4" /> WhatsApp
          </Button>
          <Button href={`mailto:${site.email}`} variant="ghost">
            <Icon name="mail" className="size-4" /> Email
          </Button>
          <Button href={site.socials[0].url} variant="ghost">
            <Icon name="link" className="size-4" /> LinkedIn
          </Button>
        </div>
        <Label>
          {site.basedIn} · {site.timezone}
        </Label>
      </div>
      <form aria-labelledby="book-title" className="grid gap-8 border border-ink-line bg-ink-raised p-6 md:p-10 lg:col-span-7">
        <div className="flex items-baseline justify-between gap-4">
          <h3 id="book-title" className="text-h3">
            Book a project
          </h3>
          <Label>Take 1</Label>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <FormField id="c-name" label="Name" name="name" autoComplete="name" required />
          <FormField id="c-email" label="Email" name="email" type="email" autoComplete="email" required />
          <FormField id="c-type" label="Project type" name="type" kind="select" options={projectTypes} placeholder="Choose one" defaultValue="" />
          <FormField id="c-budget" label="Budget" name="budget" kind="select" options={budgets} placeholder="Choose a range" defaultValue="" />
          <FormField id="c-time" label="Timeline" name="timeline" kind="select" options={timelines} placeholder="When" defaultValue="" className="md:col-span-2" />
        </div>
        <FormField id="c-msg" label="Message" name="message" kind="textarea" placeholder="Links, references, what it is for." />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Label>Replies within 24 h</Label>
          <Button type="submit">
            Send brief <Icon name="arrow" className="size-4" />
          </Button>
        </div>
      </form>
    </Container>
  </section>
);
