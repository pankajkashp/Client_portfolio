import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = { as?: ElementType; className?: string; children: ReactNode };

export const Container = ({ as: Tag = "div", className, children }: ContainerProps) => (
  <Tag className={cn("mx-auto w-full max-w-(--container) px-(--gutter)", className)}>{children}</Tag>
);
