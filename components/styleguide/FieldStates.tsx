import { FormField, Label } from "@/components/ui";

const projectTypes = [
  { value: "edits-reels", label: "Edits / Reels" },
  { value: "ai-video", label: "AI Video" },
  { value: "motion-graphics", label: "Motion Graphics" },
  { value: "ads-brand", label: "Ads / Brand" },
  { value: "short-film", label: "Short Film" },
  { value: "other", label: "Other" },
];

export const FieldStates = () => (
  <div className="grid gap-10">
    <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
      <FormField id="sg-name" label="Name" placeholder="Your name" autoComplete="off" />
      <FormField id="sg-email" label="Email" type="email" defaultValue="studio@example.com" hint="I reply within one working day." />
      <FormField id="sg-focus" label="Focus state" defaultValue="Brass line" data-demo="focus" />
      <FormField id="sg-error" label="Email" type="email" defaultValue="studio@" error="Email needs a domain, like name@studio.com." />
      <FormField id="sg-type" label="Project type" kind="select" options={projectTypes} placeholder="Choose one" defaultValue="" />
      <FormField id="sg-disabled" label="Disabled" defaultValue="Locked" disabled />
    </div>
    <FormField id="sg-message" label="Message" kind="textarea" placeholder="Tell me about your project." />
    <Label>Error = icon + text + red underline. Never color alone.</Label>
  </div>
);
