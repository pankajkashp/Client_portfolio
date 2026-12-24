"use client";

import { useEffect } from "react";
import { shutter } from "@/lib/sfx";

export const ClickSound = () => {
  useEffect(() => {
    window.addEventListener("click", shutter);
    return () => window.removeEventListener("click", shutter);
  }, []);
  return null;
};
