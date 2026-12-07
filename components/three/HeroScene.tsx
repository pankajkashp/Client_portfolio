"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { Group } from "three";
import { ClapModel } from "./ClapModel";
import { palette } from "./palette";
import { ReelModel } from "./ReelModel";

type Pointer = { x: number; y: number };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const Rig = ({ compact, pointer, onReady }: { compact: boolean; pointer: React.RefObject<Pointer>; onReady: () => void }) => {
  const rig = useRef<Group>(null);
  const reel = useRef<Group>(null);
  const stick = useRef<Group>(null);
  const invalidate = useThree((s) => s.invalidate);
  const gl = useThree((s) => s.gl);
  const intro = useRef(1);
  const spin = useRef(0);
  const frames = useRef(0);

  useEffect(() => {
    const onScroll = () => invalidate();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onScroll);
    };
  }, [invalidate]);

  useFrame((_, delta) => {
    const g = rig.current;
    if (!g) return;
    const k = Math.min(1, delta * 4);
    intro.current = lerp(intro.current, 0, Math.min(1, delta * 1.6));
    const p = pointer.current;
    const ty = p.x * (compact ? 0.6 : 0.28) - intro.current * 1.1;
    const tx = -p.y * (compact ? 0.3 : 0.16);
    g.rotation.y = lerp(g.rotation.y, ty, k);
    g.rotation.x = lerp(g.rotation.x, tx, k);
    const target = window.scrollY * 0.004 + intro.current * 2.4;
    spin.current = lerp(spin.current, target, k);
    if (reel.current) reel.current.rotation.z = -spin.current;
    if (stick.current) stick.current.rotation.z = 0.34 * (1 - intro.current) + 0.02 + Math.min(0.3, window.scrollY * 0.0006);
    const moving = Math.abs(g.rotation.y - ty) > 0.0005 || Math.abs(g.rotation.x - tx) > 0.0005 || Math.abs(spin.current - target) > 0.0005 || intro.current > 0.001;
    if (moving) invalidate();
    frames.current += 1;
    if (frames.current === 2) {
      onReady();
      document.documentElement.dataset.heroCalls = String(gl.info.render.calls);
    }
    if (frames.current < 3) invalidate();
  });

  return (
    <group ref={rig}>
      {compact ? (
        <ReelModel spinRef={reel} position={[0, 0.35, 0]} rotation={[0.2, -0.35, 0.05]} scale={1.15} />
      ) : (
        <>
          <ReelModel spinRef={reel} position={[0.05, 0.62, 0]} rotation={[0.16, -0.38, 0.04]} scale={0.92} />
          <ClapModel stickRef={stick} position={[0.5, -1.12, 0.6]} rotation={[0.06, -0.45, 0.1]} scale={0.72} />
        </>
      )}
    </group>
  );
};

export const HeroScene = ({ compact, onReady }: { compact: boolean; onReady: () => void }) => {
  const pointer = useRef<Pointer>({ x: 0, y: 0 });
  const wrap = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);

  useEffect(() => {
    if (compact) return;
    const onMove = (e: PointerEvent) => {
      pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [compact]);

  const dragHandlers = compact
    ? {
        onPointerDown: (e: React.PointerEvent) => {
          drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
        },
        onPointerMove: (e: React.PointerEvent) => {
          const d = drag.current;
          if (!d || d.id !== e.pointerId || !wrap.current) return;
          const w = wrap.current.clientWidth;
          pointer.current = { x: Math.max(-1.4, Math.min(1.4, ((e.clientX - d.x) / w) * 2.4)), y: Math.max(-1, Math.min(1, ((e.clientY - d.y) / w) * 1.2)) };
        },
        onPointerUp: () => {
          drag.current = null;
          pointer.current = { x: 0, y: 0 };
        },
        onPointerCancel: () => {
          drag.current = null;
          pointer.current = { x: 0, y: 0 };
        },
      }
    : {};

  return (
    <div ref={wrap} className="absolute inset-0 touch-pan-y" {...dragHandlers}>
      <Canvas
        frameloop="demand"
        dpr={[1, 1.5]}
        gl={{ antialias: !compact, alpha: true, powerPreference: "low-power" }}
        camera={{ position: [0, 0, compact ? 5.4 : 6], fov: 34 }}
        aria-hidden="true"
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 5]} intensity={3} color={palette.paper} />
        <directionalLight position={[-4, 1, -3]} intensity={1.6} color={palette.brass} />
        <pointLight position={[-2.5, -1.5, 2]} intensity={4} color={palette.brass} distance={9} />
        <Rig compact={compact} pointer={pointer} onReady={onReady} />
      </Canvas>
    </div>
  );
};
