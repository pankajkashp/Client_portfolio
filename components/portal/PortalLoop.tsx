"use client";

import { LoopVideo } from "@/components/ui";
import type { VideoSources } from "@/lib/video-controller";
import { usePortalOpen } from "./portal-open";

export const PortalLoop = ({ sources, className }: { sources: VideoSources; className?: string }) => (
  <LoopVideo id="portal-loop" desktopOnly sources={sources} active={usePortalOpen()} className={className} />
);
