import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type LabelProps = {
  as?: ElementType;
  tone?: "steel" | "paper" | "brass";
  className?: string;
  children: ReactNode;
};

const tones = { steel: "text-steel", paper: "text-paper", brass: "text-brass" } as const;

export const Label = ({ as: Tag = "span", tone = "steel", className, children }: LabelProps) => (
  <Tag className={cn("font-mono text-label uppercase", tones[tone], className)}>{children}</Tag>
);
