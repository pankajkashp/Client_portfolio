"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import { ClapStub } from "./ClapStub";
import { DoorHall } from "./DoorHall";
import { ReelStub } from "./ReelStub";

type Scene = "hall" | "props";

export const AssetsCanvas = ({ initial = "hall" as Scene }) => {
  const [scene, setScene] = useState<Scene>(initial);
  const [info, setInfo] = useState("");

  return (
    <div className="grid gap-3">
      <div role="tablist" aria-label="Scene" className="flex gap-2">
        {(["hall", "props"] as const).map((s) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={scene === s}
            onClick={() => setScene(s)}
            className={`min-h-11 border px-4 font-mono text-label uppercase ${scene === s ? "border-brass text-brass" : "border-ink-line text-paper-dim"}`}
          >
            {s === "hall" ? "Door hall" : "Prop stubs"}
          </button>
        ))}
      </div>
      <div className="aspect-video w-full border border-ink-line bg-ink">
        <Canvas
          frameloop="demand"
          dpr={[1, 1.5]}
          gl={{ antialias: true, powerPreference: "default" }}
          camera={{ position: scene === "hall" ? [0, 1.7, 8.4] : [0, 0.3, 4.2], fov: 38 }}
          key={scene}
          onCreated={({ gl, camera }) => {
            camera.lookAt(0, scene === "hall" ? 1.15 : 0, 0);
            window.setTimeout(() => setInfo(`draw calls ${gl.info.render.calls} · triangles ${gl.info.render.triangles}`), 800);
          }}
        >
          <color attach="background" args={["#0C0B0A"]} />
          <Suspense fallback={null}>
            {scene === "hall" ? (
              <DoorHall labels={["01", "02", "03", "04", "05"]} openIndex={2} nearIndex={1} />
            ) : (
              <>
                <ambientLight intensity={0.35} />
                <directionalLight position={[3, 4, 5]} intensity={2.2} color="#E9E2D3" />
                <pointLight position={[-3, 1, -2]} intensity={8} color="#C8963E" />
                <ReelStub position={[-0.9, 0.1, 0]} />
                <ClapStub position={[1.2, -0.1, -0.4]} />
              </>
            )}
          </Suspense>
        </Canvas>
      </div>
      <p className="font-mono text-label uppercase text-steel" aria-live="polite">
        {info || "measuring…"}
      </p>
    </div>
  );
};
