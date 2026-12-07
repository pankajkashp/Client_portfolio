"use client";

import { useEffect, useMemo } from "react";
import { BufferGeometry, CatmullRomCurve3, DoubleSide, ExtrudeGeometry, Float32BufferAttribute, Path, Shape, Vector3 } from "three";
import type { Group } from "three";
import { filmStripTexture } from "./film-textures";
import { mix, palette } from "./palette";

type Vec3 = [number, number, number];

const flangeShape = (): Shape => {
  const shape = new Shape();
  shape.absarc(0, 0, 1, 0, Math.PI * 2, false);
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const hole = new Path();
    hole.absarc(Math.cos(a) * 0.56, Math.sin(a) * 0.56, 0.2, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }
  const hub = new Path();
  hub.absarc(0, 0, 0.11, 0, Math.PI * 2, true);
  shape.holes.push(hub);
  return shape;
};

const ribbon = (points: Vec3[], width: number, segments: number): BufferGeometry => {
  const curve = new CatmullRomCurve3(points.map((p) => new Vector3(...p)));
  const pts = curve.getSpacedPoints(segments);
  const length = curve.getLength();
  const pos: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  pts.forEach((p, i) => {
    const t = i / segments;
    pos.push(p.x, p.y, p.z - width / 2, p.x, p.y, p.z + width / 2);
    uv.push(t * length * 3, 0, t * length * 3, 1);
    if (i < segments) {
      const a = i * 2;
      index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  });
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  geo.setIndex(index);
  geo.computeVertexNormals();
  return geo;
};

const tail: Vec3[] = [
  [-0.78, 0, 0],
  [-1.08, -0.45, 0.04],
  [-1.22, -1.0, 0.18],
  [-1.0, -1.5, 0.4],
  [-0.45, -1.8, 0.7],
];

type ReelModelProps = { position?: Vec3; rotation?: Vec3; scale?: number; spinRef?: React.Ref<Group> };

export const ReelModel = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, spinRef }: ReelModelProps) => {
  const flange = useMemo(() => new ExtrudeGeometry(flangeShape(), { depth: 0.035, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2, curveSegments: 48 }), []);
  const film = useMemo(() => ribbon(tail, 0.2, 48), []);
  const strip = useMemo(() => filmStripTexture(), []);
  const metal = useMemo(() => mix(palette.ink, palette.paper, 0.3), []);
  const wound = useMemo(() => mix(palette.ink, palette.brass, 0.22), []);

  useEffect(
    () => () => {
      flange.dispose();
      film.dispose();
      strip.dispose();
    },
    [flange, film, strip],
  );

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <group ref={spinRef}>
        <mesh geometry={flange} position={[0, 0, 0.1]}>
          <meshStandardMaterial color={metal} metalness={0.35} roughness={0.5} />
        </mesh>
        <mesh geometry={flange} position={[0, 0, -0.135]}>
          <meshStandardMaterial color={metal} metalness={0.35} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.14]}>
          <torusGeometry args={[1, 0.022, 10, 72]} />
          <meshStandardMaterial color={palette.brass} metalness={0.85} roughness={0.28} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 0.34, 24]} />
          <meshStandardMaterial color={palette.brass} metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.78, 0.78, 0.2, 64, 1, true]} />
          <meshStandardMaterial color={wound} metalness={0.2} roughness={0.55} side={DoubleSide} />
        </mesh>
      </group>
      <mesh geometry={film}>
        <meshStandardMaterial map={strip} metalness={0.1} roughness={0.5} side={DoubleSide} />
      </mesh>
    </group>
  );
};
