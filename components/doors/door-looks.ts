export type DoorKind = "cinema" | "lab" | "deco" | "lacquer" | "theatre";

export type DoorLook = {
  kind: DoorKind;
  name: string;
  leaf: string;
  frame: string;
  ink: boolean;
};

const mixc = (a: string, pct: number, b: string) => `color-mix(in srgb, ${a} ${pct}%, ${b})`;

const cream = mixc(mixc("var(--paper)", 82, "var(--brass)"), 80, "var(--ink)");

export const doorLooks: DoorLook[] = [
  {
    kind: "cinema",
    name: "Oxblood leather",
    leaf: `linear-gradient(90deg, ${mixc("var(--rec)", 22, "var(--ink)")}, ${mixc("var(--rec)", 36, "var(--ink)")} 45%, ${mixc("var(--rec)", 20, "var(--ink)")})`,
    frame: mixc("var(--brass)", 30, "var(--ink)"),
    ink: false,
  },
  {
    kind: "lab",
    name: "Riveted steel",
    leaf: `linear-gradient(90deg, ${mixc("var(--steel)", 30, "var(--ink)")}, ${mixc("var(--steel)", 48, "var(--ink)")} 50%, ${mixc("var(--steel)", 28, "var(--ink)")})`,
    frame: mixc("var(--steel)", 22, "var(--ink)"),
    ink: false,
  },
  {
    kind: "deco",
    name: "Cream enamel",
    leaf: `linear-gradient(90deg, ${mixc(cream, 88, "var(--ink)")}, ${cream} 45%, ${mixc(cream, 84, "var(--ink)")})`,
    frame: mixc("var(--brass)", 55, "var(--ink)"),
    ink: true,
  },
  {
    kind: "theatre",
    name: "Walnut",
    leaf: `repeating-linear-gradient(92deg, rgba(12,11,10,0.18) 0 2px, transparent 2px 9px, rgba(12,11,10,0.12) 9px 10px, transparent 10px 17px), linear-gradient(90deg, ${mixc("var(--brass)", 26, "var(--ink)")}, ${mixc("var(--brass)", 40, "var(--ink)")} 50%, ${mixc("var(--brass)", 24, "var(--ink)")})`,
    frame: mixc("var(--brass)", 20, "var(--ink)"),
    ink: false,
  },
  {
    kind: "lacquer",
    name: "Black lacquer",
    leaf: `linear-gradient(90deg, var(--ink), ${mixc("var(--paper)", 7, "var(--ink)")} 48%, var(--ink))`,
    frame: mixc("var(--brass)", 70, "var(--ink)"),
    ink: false,
  },
];

export const doorLook = (index: number): DoorLook => doorLooks[index % doorLooks.length];
