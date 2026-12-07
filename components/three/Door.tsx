"use client";

import { useEffect, useMemo } from "react";
import { type Texture } from "three";
import { makePlateTexture } from "./plate-texture";

export type DoorState = "closed" | "near" | "open";

type DoorProps = {
  number: string;
  state: DoorState;
  wood: Texture;
  position: [number, number, number];
  rotationY: number;
};

const W = 1.1;
const H = 2.4;
const D = 0.07;
const angles: Record<DoorState, number> = { closed: 0, near: (-8 * Math.PI) / 180, open: (-78 * Math.PI) / 180 };
const glow: Record<DoorState, number> = { closed: 0.05, near: 0.9, open: 1.6 };

export const Door = ({ number, state, wood, position, rotationY }: DoorProps) => {
  const plate = useMemo(() => makePlateTexture(number), [number]);
  useEffect(() => () => plate.dispose(), [plate]);
  const frameMat = <meshStandardMaterial color="#151311" emissive="#C8963E" emissiveIntensity={glow[state]} roughness={0.5} metalness={0.4} />;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, H / 2, -0.06]}>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial color="#C8963E" emissive="#C8963E" emissiveIntensity={state === "open" ? 0.55 : 0.08} roughness={1} />
      </mesh>
      <mesh position={[-W / 2 - 0.05, H / 2, 0]}>
        <boxGeometry args={[0.1, H + 0.1, 0.14]} />
        {frameMat}
      </mesh>
      <mesh position={[W / 2 + 0.05, H / 2, 0]}>
        <boxGeometry args={[0.1, H + 0.1, 0.14]} />
        {frameMat}
      </mesh>
      <mesh position={[0, H + 0.05, 0]}>
        <boxGeometry args={[W + 0.2, 0.1, 0.14]} />
        {frameMat}
      </mesh>
      <group position={[-W / 2, 0, 0]} rotation={[0, angles[state], 0]}>
        <mesh position={[W / 2, H / 2, 0]}>
          <boxGeometry args={[W, H, D]} />
          <meshStandardMaterial map={wood} roughness={0.62} metalness={0.05} />
        </mesh>
        <mesh position={[W - 0.14, H / 2, D / 2 + 0.03]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 0.06, 16]} />
          <meshStandardMaterial color="#C8963E" metalness={0.9} roughness={0.28} />
        </mesh>
        <mesh position={[W - 0.14, H / 2, D / 2 + 0.06]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.018, 0.018, 0.16, 16]} />
          <meshStandardMaterial color="#C8963E" metalness={0.9} roughness={0.28} />
        </mesh>
        <mesh position={[W / 2, H - 0.28, D / 2 + 0.002]}>
          <planeGeometry args={[0.32, 0.16]} />
          <meshStandardMaterial map={plate} roughness={0.4} metalness={0.3} />
        </mesh>
      </group>
    </group>
  );
};
