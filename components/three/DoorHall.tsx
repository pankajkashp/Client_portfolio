"use client";

import { useTexture } from "@react-three/drei";
import { RepeatWrapping, SRGBColorSpace } from "three";
import { Door, type DoorState } from "./Door";

export type DoorHallProps = { labels: string[]; openIndex?: number; nearIndex?: number };

const arc = (i: number, n: number): { position: [number, number, number]; rotationY: number } => {
  const t = i - (n - 1) / 2;
  const angle = t * 0.16;
  return { position: [Math.sin(angle) * 9.5, 0, -Math.cos(angle) * 9.5 + 9.5 - 1.2], rotationY: -angle };
};

export const DoorHall = ({ labels, openIndex = -1, nearIndex = -1 }: DoorHallProps) => {
  const wood = useTexture("/textures/walnut-1k.webp", (t) => {
    t.colorSpace = SRGBColorSpace;
    t.wrapS = RepeatWrapping;
    t.wrapT = RepeatWrapping;
  });
  const openPos = openIndex >= 0 ? arc(openIndex, labels.length).position : null;

  return (
    <group>
      <ambientLight intensity={0.22} />
      <spotLight position={[0, 6, 4]} angle={0.7} penumbra={0.9} intensity={60} distance={18} decay={2} color="#E9E2D3" />
      {openPos ? <pointLight position={[openPos[0], 1.3, openPos[2] - 0.5]} intensity={6} distance={6} decay={2} color="#C8963E" /> : null}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#151311" roughness={0.85} metalness={0.1} />
      </mesh>
      <mesh position={[0, 3, -3.4]}>
        <planeGeometry args={[30, 8]} />
        <meshStandardMaterial color="#0C0B0A" roughness={1} />
      </mesh>

      {labels.map((label, i) => {
        const { position, rotationY } = arc(i, labels.length);
        const state: DoorState = i === openIndex ? "open" : i === nearIndex ? "near" : "closed";
        return <Door key={label} number={label} state={state} wood={wood} position={position} rotationY={rotationY} />;
      })}
    </group>
  );
};
