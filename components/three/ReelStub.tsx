"use client";

const holes = [0, 1, 2, 3, 4, 5].map((i) => (i / 6) * Math.PI * 2);

export const ReelStub = ({ position = [0, 0, 0] as [number, number, number] }) => (
  <group position={position} rotation={[0.3, -0.5, 0]}>
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[1, 1, 0.08, 64]} />
      <meshStandardMaterial color="#151311" metalness={0.7} roughness={0.45} />
    </mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[1, 0.035, 12, 64]} />
      <meshStandardMaterial color="#C8963E" metalness={0.9} roughness={0.3} />
    </mesh>
    {holes.map((a) => (
      <mesh key={a} position={[Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.045]}>
        <circleGeometry args={[0.2, 32]} />
        <meshStandardMaterial color="#0C0B0A" roughness={1} />
      </mesh>
    ))}
    <mesh position={[0, 0, 0.05]}>
      <circleGeometry args={[0.14, 32]} />
      <meshStandardMaterial color="#C8963E" metalness={0.9} roughness={0.3} />
    </mesh>
  </group>
);
