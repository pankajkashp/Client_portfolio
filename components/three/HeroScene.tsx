"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useRef } from "react";
import type { Group, ShaderMaterial } from "three";
import { ClapModel } from "./ClapModel";
import { palette } from "./palette";
import { PortraitModel, type PortraitSource } from "./PortraitModel";
import { ReelModel } from "./ReelModel";

type Pointer = { x: number; y: number; wx: number; wy: number };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const PORTRAIT = { width: 3.558, height: 3.302, x: 0.361 };
const VIEW_HEIGHT = 3.669;
const AWAY = 99;
const SWAY = 0.16;

type HeroSceneProps = { portrait: PortraitSource; compact: boolean; onReady: () => void };

const Rig = ({ portrait, compact, pointer, onReady }: HeroSceneProps & { pointer: React.RefObject<Pointer> }) => {
  const rig = useRef<Group>(null);
  const reel = useRef<Group>(null);
  const stick = useRef<Group>(null);
  const invalidate = useThree((s) => s.invalidate);
  const gl = useThree((s) => s.gl);
  const bust = useRef<Group>(null);
  const dots = useRef<ShaderMaterial>(null);
  const loaded = useRef(false);
  const clock = useRef(0);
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

  const onLoad = useCallback(() => {
    loaded.current = true;
  }, []);

  useFrame((_, raw) => {
    const g = rig.current;
    const b = bust.current;
    if (!b || !loaded.current) return;
    const delta = Math.min(raw, 0.05);
    const k = Math.min(1, delta * 4);
    intro.current = lerp(intro.current, 0, Math.min(1, delta * 1.6));
    const p = pointer.current;
    clock.current += delta;
    const by = Math.sin(clock.current * 0.7) * SWAY + p.x * (compact ? 0.45 : 0.26) - intro.current * 0.7;
    const bx = Math.sin(clock.current * 0.45) * 0.04 + p.y * 0.12;
    b.rotation.y = lerp(b.rotation.y, by, k);
    b.rotation.x = lerp(b.rotation.x, bx, k);
    const u = dots.current?.uniforms;
    if (u) {
      u.light.value.set(0.5 + p.x * 0.8 - b.rotation.y * 1.4, 0.5 - p.y * 0.5, 0.9);
      u.time.value = clock.current;
      u.form.value = intro.current * intro.current;
      u.scale.value = gl.domElement.height * 0.5;
      u.mouse.value.lerp({ x: p.wx - b.position.x, y: p.wy }, Math.min(1, delta * 8));
    }
    if (g) {
      g.rotation.y = lerp(g.rotation.y, p.x * 0.28 - intro.current * 1.1, k);
      g.rotation.x = lerp(g.rotation.x, p.y * 0.16, k);
    }
    const target = window.scrollY * 0.004 + intro.current * 2.4;
    spin.current = lerp(spin.current, target, k);
    if (reel.current) reel.current.rotation.z = -spin.current;
    if (stick.current) stick.current.rotation.z = 0.34 * (1 - intro.current) + 0.02 + Math.min(0.3, window.scrollY * 0.0006);
    if (window.scrollY < window.innerHeight) invalidate();
    frames.current += 1;
    if (frames.current === 4) {
      onReady();
      document.documentElement.dataset.heroCalls = String(gl.info.render.calls);
    }
    if (frames.current < 5) invalidate();
  });

  return (
    <>
      <PortraitModel {...portrait} compact={compact} groupRef={bust} dotsRef={dots} position={[compact ? 0 : PORTRAIT.x, 0, 0]} width={PORTRAIT.width} height={PORTRAIT.height} onLoad={onLoad} />
      {compact ? null : (
        <group ref={rig} position={[-1.02, -0.66, 0.9]} scale={0.41}>
          <ReelModel spinRef={reel} position={[0.05, 0.62, 0]} rotation={[0.16, -0.38, 0.04]} scale={0.92} />
          <ClapModel stickRef={stick} position={[0.5, -1.12, 0.6]} rotation={[0.06, -0.45, 0.1]} scale={0.72} />
        </group>
      )}
    </>
  );
};

export const HeroScene = ({ portrait, compact, onReady }: HeroSceneProps) => {
  const pointer = useRef<Pointer>({ x: 0, y: 0, wx: AWAY, wy: AWAY });
  const wrap = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);

  useEffect(() => {
    if (compact) return;
    const onMove = (e: PointerEvent) => {
      const r = wrap.current?.getBoundingClientRect();
      if (!r) return;
      const unit = VIEW_HEIGHT / r.height;
      pointer.current = { wx: (e.clientX - r.left - r.width / 2) * unit, wy: (r.top + r.height / 2 - e.clientY) * unit, x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 };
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
          pointer.current = { wx: AWAY, wy: AWAY, x: Math.max(-1.4, Math.min(1.4, ((e.clientX - d.x) / w) * 2.4)), y: Math.max(-1, Math.min(1, ((e.clientY - d.y) / w) * 1.2)) };
        },
        onPointerUp: () => {
          drag.current = null;
          pointer.current = { x: 0, y: 0, wx: AWAY, wy: AWAY };
        },
        onPointerCancel: () => {
          drag.current = null;
          pointer.current = { x: 0, y: 0, wx: AWAY, wy: AWAY };
        },
      }
    : {};

  return (
    <div ref={wrap} className="absolute inset-0 touch-pan-y" {...dragHandlers}>
      <Canvas
        frameloop="demand"
        dpr={[1, 1.5]}
        gl={{ antialias: !compact, alpha: true, powerPreference: "low-power" }}
        camera={{ position: [0, 0, 6], fov: 34 }}
        aria-hidden="true"
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 5]} intensity={3} color={palette.paper} />
        <directionalLight position={[-4, 1, -3]} intensity={1.6} color={palette.brass} />
        <pointLight position={[-2.5, -1.5, 2]} intensity={4} color={palette.brass} distance={9} />
        <Rig portrait={portrait} compact={compact} pointer={pointer} onReady={onReady} />
      </Canvas>
    </div>
  );
};
