import { useThree } from "@react-three/fiber";
import { useEffect, useState } from "react";
import type { BufferGeometry, Group, ShaderMaterial } from "three";
import { dotGrid, dotMaterial, loadPortrait } from "./portrait-dots";

const COLS = { desktop: 212, compact: 136 };

export type PortraitSource = { map: string; relief: string };

type PortraitModelProps = PortraitSource & {
  compact: boolean;
  groupRef: React.Ref<Group>;
  dotsRef: React.RefObject<ShaderMaterial | null>;
  position: [number, number, number];
  width: number;
  height: number;
  onLoad: () => void;
};

export const PortraitModel = ({ map, relief, compact, groupRef, dotsRef, position, width, height, onLoad }: PortraitModelProps) => {
  const [parts, setParts] = useState<{ dots: ShaderMaterial; grid: BufferGeometry } | null>(null);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    let live = true;
    let release = () => {};
    loadPortrait(map, relief)
      .then((t) => {
        const cols = compact ? COLS.compact : COLS.desktop;
        const dots = dotMaterial(t.map, t.relief, width / cols);
        const grid = dotGrid(width, height, cols);
        release = () => [t.map, t.relief, dots, grid].forEach((x) => x.dispose());
        if (!live) return release();
        setParts({ dots, grid });
        onLoad();
        invalidate();
      })
      .catch(() => {});
    return () => {
      live = false;
      release();
    };
  }, [map, relief, compact, width, height, onLoad, invalidate]);

  return (
    <group ref={groupRef} position={position}>
      {parts ? (
        <points geometry={parts.grid} frustumCulled={false}>
          <primitive object={parts.dots} attach="material" ref={dotsRef} />
        </points>
      ) : null}
    </group>
  );
};
