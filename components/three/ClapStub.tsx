"use client";

const stripes = [0, 1, 2, 3, 4, 5];

const Stick = ({ y, tilt }: { y: number; tilt: number }) => (
  <group position={[-0.9, y, 0]} rotation={[0, 0, tilt]}>
    <mesh position={[0.9, 0, 0]}>
      <boxGeometry args={[1.8, 0.22, 0.06]} />
      <meshStandardMaterial color="#0C0B0A" roughness={0.6} />
    </mesh>
    {stripes.map((i) => (
      <mesh key={i} position={[0.18 + i * 0.29, 0, 0.032]} rotation={[0, 0, 0.5]}>
        <planeGeometry args={[0.1, 0.3]} />
        <meshStandardMaterial color="#E9E2D3" roughness={0.7} />
      </mesh>
    ))}
  </group>
);

export const ClapStub = ({ position = [0, 0, 0] as [number, number, number] }) => (
  <group position={position} rotation={[0.1, 0.5, 0.08]}>
    <Stick y={0.62} tilt={0.3} />
    <Stick y={0.38} tilt={0} />
    <mesh position={[0, -0.25, 0]}>
      <boxGeometry args={[1.8, 1.05, 0.06]} />
      <meshStandardMaterial color="#151311" roughness={0.75} />
    </mesh>
  </group>
);
