"use client";

import { useEffect, useRef, useState } from "react";

type ScaledFrameProps = { src: string; width: number; title: string };

export const ScaledFrame = ({ src, width, title }: ScaledFrameProps) => {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(0.5);
  const [height, setHeight] = useState(900);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(Math.min(entry.contentRect.width / width, 1)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  const measure = () => {
    const doc = frame.current?.contentDocument;
    if (doc) setHeight(doc.documentElement.scrollHeight);
  };

  return (
    <div ref={box} className="w-full overflow-hidden border border-ink-line bg-ink" style={{ height: height * scale }}>
      <iframe
        ref={frame}
        src={src}
        title={title}
        onLoad={() => {
          measure();
          window.setTimeout(measure, 600);
        }}
        className="origin-top-left border-0"
        style={{ width, height, transform: `scale(${scale})` }}
      />
    </div>
  );
};
