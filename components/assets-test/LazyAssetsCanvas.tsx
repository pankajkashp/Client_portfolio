"use client";

import dynamic from "next/dynamic";

export const LazyAssetsCanvas = dynamic(() => import("@/components/three/AssetsCanvas").then((m) => m.AssetsCanvas), {
  ssr: false,
  loading: () => <div className="aspect-video w-full border border-ink-line bg-ink-raised" />,
});
