"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export function GlowOrbs() {
  const orb1Ref = useRef<THREE.PointLight>(null);
  const orb2Ref = useRef<THREE.PointLight>(null);

  useFrame(({ clock, pointer }) => {
    const time = clock.getElapsedTime();
    
    if (orb1Ref.current) {
      orb1Ref.current.position.x = Math.sin(time * 0.5) * 5 + pointer.x * 2;
      orb1Ref.current.position.y = Math.cos(time * 0.3) * 2 + 1;
    }
    
    if (orb2Ref.current) {
      orb2Ref.current.position.x = Math.cos(time * 0.4) * 6 - pointer.x * 2;
      orb2Ref.current.position.y = Math.sin(time * 0.6) * 3 - 1;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight ref={orb1Ref} color="#C36A4D" intensity={2} distance={20} />
      <pointLight ref={orb2Ref} color="#8DA089" intensity={1.5} distance={15} />
    </>
  );
}
