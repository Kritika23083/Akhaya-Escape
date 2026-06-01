"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { FluidBackground } from "./FluidBackground";

export default function AkhayaBackground() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-[-1]">
      <Canvas
        orthographic
        camera={{ position: [0, 0, 1], zoom: 1 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <FluidBackground />
        </Suspense>
      </Canvas>
    </div>
  );
}
