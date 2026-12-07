"use client";

import { useEffect, useMemo } from "react";
import type { Group } from "three";
import { slateFaceTexture, stripeTexture } from "./film-textures";
import { palette } from "./palette";

type Vec3 = [number, number, number];

type ClapModelProps = { position?: Vec3; rotation?: Vec3; scale?: number; stickRef?: React.Ref<Group> };

const W = 1.6;

export const ClapModel = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, stickRef }: ClapModelProps) => {
  const face = useMemo(() => slateFaceTexture(), []);
  const stripes = useMemo(() => stripeTexture(), []);

  useEffect(
    () => () => {
      face.dispose();
      stripes.dispose();
    },
    [face, stripes],
  );

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh>
        <boxGeometry args={[W, 1.1, 0.06]} />
        <meshStandardMaterial color="#151311" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.031]}>
        <planeGeometry args={[W - 0.04, 1.06]} />
        <meshStandardMaterial map={face} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.66, 0]}>
        <boxGeometry args={[W, 0.2, 0.07]} />
        <meshStandardMaterial map={stripes} roughness={0.6} />
      </mesh>
      <group ref={stickRef} position={[-W / 2, 0.77, 0]} rotation={[0, 0, 0.34]}>
        <mesh position={[W / 2, 0.1, 0]}>
          <boxGeometry args={[W, 0.2, 0.07]} />
          <meshStandardMaterial map={stripes} roughness={0.6} />
        </mesh>
      </group>
      <mesh position={[-W / 2 + 0.06, 0.77, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.04, 16]} />
        <meshStandardMaterial color={palette.brass} metalness={0.85} roughness={0.3} />
      </mesh>
    </group>
  );
};
