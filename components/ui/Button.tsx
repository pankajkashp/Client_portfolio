import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost";

const base =
  "inline-flex min-h-11 items-center justify-center gap-3 rounded-xs px-[22px] py-[14px] font-mono text-[0.8125rem] font-medium uppercase leading-none tracking-[0.14em] transition-[background-color,border-color,color,transform] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-paper disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 motion-reduce:transform-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-brass text-ink hover:-translate-y-0.5 hover:bg-brass-deep data-[demo=hover]:-translate-y-0.5 data-[demo=hover]:bg-brass-deep data-[demo=focus]:outline-2 data-[demo=focus]:outline-offset-3 data-[demo=focus]:outline-paper",
  ghost:
    "border border-paper-dim text-paper hover:-translate-y-0.5 hover:border-paper data-[demo=hover]:-translate-y-0.5 data-[demo=hover]:border-paper data-[demo=focus]:outline-2 data-[demo=focus]:outline-offset-3 data-[demo=focus]:outline-paper",
};

type Common = { variant?: Variant; children: ReactNode; className?: string };

type ButtonAsButton = Common & ComponentPropsWithoutRef<"button"> & { href?: undefined };
type ButtonAsLink = Common & Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "children"> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = ({ variant = "primary", className, children, ...rest }: ButtonProps) => {
  const classes = cn(base, variants[variant], className);
  if (typeof rest.href === "string") {
    return (
      <Link className={classes} {...(rest as Omit<ButtonAsLink, keyof Common>)}>
        {children}
      </Link>
    );
  }
  const { type = "button", ...buttonRest } = rest as Omit<ButtonAsButton, keyof Common>;
  return (
    <button type={type} className={classes} {...buttonRest}>
      {children}
    </button>
  );
};
