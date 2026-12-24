"use client";

import { LoopVideo } from "@/components/ui";
import type { VideoSources } from "@/lib/video-controller";
import { usePortalOpen } from "./portal-open";

export const PortalLoop = ({ sources, audio, className }: { sources: VideoSources; audio: string; className?: string }) => (
  <LoopVideo id="portal-loop" desktopOnly sources={sources} audio={audio} active={usePortalOpen()} className={className} />
);
