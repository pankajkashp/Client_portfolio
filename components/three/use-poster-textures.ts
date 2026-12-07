"use client";

import { useEffect, useState } from "react";
import { SRGBColorSpace, TextureLoader } from "three";
import type { Texture } from "three";

export const usePosterTextures = (urls: (string | null)[]): (Texture | null)[] => {
  const key = urls.join("|");
  const [textures, setTextures] = useState<(Texture | null)[]>(() => urls.map(() => null));

  useEffect(() => {
    const list = key.split("|").map((u) => u || null);
    const loader = new TextureLoader();
    const loaded: Texture[] = [];
    let alive = true;
    list.forEach((url, i) => {
      if (!url) return;
      loader.load(url, (t) => {
        t.colorSpace = SRGBColorSpace;
        loaded.push(t);
        if (alive) setTextures((prev) => prev.map((p, j) => (j === i ? t : p)));
      });
    });
    return () => {
      alive = false;
      loaded.forEach((t) => t.dispose());
    };
  }, [key]);

  return textures;
};
